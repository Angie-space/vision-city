// src/core/CityViewer.ts
import * as Cesium from 'cesium';

// --- 1. 全局状态变量 (单例模式) ---
export let viewerInstance: Cesium.Viewer | null = null;
let rainSystem: Cesium.ParticleSystem | null = null;
let rainStage: Cesium.PostProcessStage | null = null; // 新增：屏幕雨滴特效
let handler: Cesium.ScreenSpaceEventHandler | null = null;

// --- 2. 初始化类 (只负责创建地球) ---
export class CityViewer {
  constructor(containerId: string) {
    // ⚠️ 必填 Token ！！！
    Cesium.Ion.defaultAccessToken = 'token'; 

    // 如果已经存在实例，先销毁（防止热更新重影）
    if (viewerInstance) {
        viewerInstance.destroy();
        viewerInstance = null;
    }

    viewerInstance = new Cesium.Viewer(containerId, {
      terrain: Cesium.Terrain.fromWorldTerrain(),
      animation: false,
      baseLayerPicker: false,
      timeline: false,
      geocoder: false,
      homeButton: false,
      sceneModePicker: false,
      navigationHelpButton: false,
      infoBox: false,
      selectionIndicator: false,
      contextOptions: { webgl: { alpha: true } }
    });

    viewerInstance.cesiumWidget.creditContainer.style.display = "none";

    this._initScene();
  }

  private async _initScene() {
    const viewer = viewerInstance!;
    
    // 加载卫星图
    viewer.imageryLayers.removeAll();
    try {
       viewer.imageryLayers.addImageryProvider(await Cesium.IonImageryProvider.fromAssetId(2));
    } catch(e) {}

    
    // 开启泛光
    viewer.scene.postProcessStages.bloom.enabled = true;
    viewer.scene.postProcessStages.bloom.uniforms.contrast = 120;

    // 加载模型
    await loadCityModel();
    
    // 初始化流线 (默认显示)
    initFlowLines();

    // 飞向纽约
    flyToCity();
  }
}

// --- 3. 独立的操作函数 (供 Vue 组件调用) ---

// 内部: 加载模型
async function loadCityModel() {
    if (!viewerInstance) return;
    try {
        const tileset = await Cesium.Cesium3DTileset.fromIonAssetId(75343);
        viewerInstance.scene.primitives.add(tileset);
        tileset.style = new Cesium.Cesium3DTileStyle({
            color: {
                conditions: [
                    ['${Height} >= 300', 'rgba(0, 255, 255, 0.9)'],
                    ['${Height} >= 100', 'rgba(0, 150, 255, 0.7)'],
                    ['true', 'rgba(20, 30, 50, 0.9)']
                ]
            }
        });
    } catch (e) { console.error(e); }
}

// 外部调用: 飞向城市
export function flyToCity() {
    if (!viewerInstance) return;
    viewerInstance.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(-74.006, 40.7128, 1200),
        orientation: { heading: 0.3, pitch: -0.6, roll: 0 },
        duration: 3
    });
}

// 外部调用: 切换流线
export function toggleFlow(visible: boolean) {
    if (!viewerInstance) return;
    viewerInstance.entities.values.forEach(entity => {
        // @ts-ignore
        if (entity.isFlowLine) entity.show = visible;
    });
}

// 内部: 初始化流线
function initFlowLines() {
    if (!viewerInstance) return;
    const startLat = 40.7128;
    const startLon = -74.006;
    for (let i = 0; i < 20; i++) {
        const entity = viewerInstance.entities.add({
            polyline: {
                positions: Cesium.Cartesian3.fromDegreesArrayHeights([
                    startLon + (Math.random() - 0.5) * 0.05, startLat + (Math.random() - 0.5) * 0.05, 50,
                    startLon + (Math.random() - 0.5) * 0.05, startLat + (Math.random() - 0.5) * 0.05, 50
                ]),
                width: 4,
                material: new Cesium.PolylineGlowMaterialProperty({
                    glowPower: 0.2, taperPower: 0.5, color: Cesium.Color.CYAN,
                }),
            }
        });
        // @ts-ignore
        entity.isFlowLine = true; 
    }
}

export function toggleRain(enable: boolean) {
    if (!viewerInstance) return;
    const scene = viewerInstance.scene;

    if (enable) {
        if (rainStage) return; // 防止重复开启

        console.log("🖥️ 启动屏幕雨效 (Shader模式)...");

        const rainShader = `
            in vec2 v_textureCoordinates;
            uniform sampler2D colorTexture;
            uniform float rainSpeed;
            
            // 伪随机函数 (生成噪点)
            float rand(vec2 co){
                return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
            }

            void main(void) {
                float time = czm_frameNumber / 60.0;
                vec2 uv = v_textureCoordinates;
                
                // 1. 坐标动画：让纹理坐标向上移动，视觉上雨滴就会向下掉
                // 如果觉得方向还是反的，把下面的 '+' 改成 '-'
                vec2 rainUV = uv;
                rainUV.y += time * rainSpeed; 
                
                // 2. 拉伸变形：将噪点横向压缩、纵向拉长，形成线条
                float scaleY = 20.0;  // 纵向拉伸倍数
                float scaleX = 100.0; // 横向密度
                
                rainUV.y *= scaleY; 
                rainUV.x *= scaleX; 
                
                // 3. 获取网格内的随机值
                float cellNoise = rand(floor(rainUV));
                
                // 4. 制造雨滴拖尾效果 (Gradient)
                float drop = 1.0 - fract(rainUV.y);
                
                // 5. 阈值过滤：只保留亮度最高的噪点作为雨滴
                if (cellNoise > 0.98) {
                    // 让雨滴更亮、更有层次
                    drop = pow(drop, 2.0) * 0.8; 
                } else {
                    drop = 0.0;
                }
                
                // 6. 混合原图
                vec4 color = texture(colorTexture, v_textureCoordinates);
                
                // 叠加白色雨滴 (color.rgb + vec3(drop))
                out_FragColor = vec4(color.rgb + vec3(drop), color.a);
            }
        `;

        // 创建后期处理阶段
        rainStage = new Cesium.PostProcessStage({
            fragmentShader: rainShader,
            uniforms: {
                // tiltAngle: 0.6, // 倾斜角度
                // rainSize: 0.3,  // 雨滴长度 (0.0-1.0)
                rainSpeed: 0.8  // 下落速度
            }
        });

        scene.postProcessStages.add(rainStage);

    } else {
        console.log("关闭雨效");
        if (rainStage) {
            scene.postProcessStages.remove(rainStage);
            rainStage = null;
        }
    }
}

function updateRain(scene: Cesium.Scene) {
    if (rainSystem) rainSystem.modelMatrix = Cesium.Matrix4.fromTranslation(scene.camera.position);
}


// 外部调用: 开启标绘模式
export function startPlottingMode() {
    if (!viewerInstance) return;
    
    // 这里的逻辑：只允许一次点击，点完就退出模式
    const canvas = viewerInstance.scene.canvas;
    canvas.style.cursor = 'crosshair'; // 改变鼠标为十字星

    // 如果之前有残留的 handler，先清理
    if (handler) { handler.destroy(); handler = null; }

    handler = new Cesium.ScreenSpaceEventHandler(canvas);
    
    // 左键点击事件
    handler.setInputAction((click: any) => {
        const cartesian = viewerInstance!.scene.pickPosition(click.position);
        if (cartesian) {
            // 插旗
            viewerInstance!.entities.add({
                position: cartesian,
                point: { pixelSize: 10, color: Cesium.Color.RED, outlineColor: Cesium.Color.WHITE, outlineWidth: 2 },
                // label: {
                //     text: "📍 标记点",
                //     font: "20px monospace",
                //     pixelOffset: new Cesium.Cartesian2(0, -20),
                //     showBackground: true,
                //     backgroundColor: new Cesium.Color(0,0,0,0.7)
                // }
            });
            
            // 标绘完成，退出模式
            canvas.style.cursor = 'default';
            handler?.destroy();
            handler = null;
        }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

    // 右键取消
    handler.setInputAction(() => {
        canvas.style.cursor = 'default';
        handler?.destroy();
        handler = null;
    }, Cesium.ScreenSpaceEventType.RIGHT_CLICK);
}