<template>
    <div class="footer-bar">
      <div class="stat-item">
          <span class="label">LONG:</span>
          <span class="val">{{ coords.lon }}</span>
      </div>
      <div class="stat-item">
          <span class="label">LAT:</span>
          <span class="val">{{ coords.lat }}</span>
      </div>
      <div class="stat-item">
          <span class="label">ALT:</span>
          <span class="val">{{ coords.height }} m</span>
      </div>
      <div class="stat-item">
          <span class="label">REGION:</span>
          <span class="val region">MANHATTAN, NY, USA</span>
      </div>
      <div class="decoration"></div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import * as Cesium from 'cesium';
  import { viewerInstance } from '../../core/CityViewer';
  
  const coords = ref({ lon: '000.000', lat: '00.000', height: '0' });
  
  onMounted(() => {
      // 轮询或事件监听获取鼠标位置
      setInterval(() => {
          if (!viewerInstance) return;
          const camera = viewerInstance.camera;
          // 获取相机中心点坐标
          const position = camera.positionCartographic;
          coords.value = {
              lon: Cesium.Math.toDegrees(position.longitude).toFixed(4),
              lat: Cesium.Math.toDegrees(position.latitude).toFixed(4),
              height: position.height.toFixed(0)
          };
      }, 200); // 每200ms更新一次
  });
  </script>
  
  <style scoped lang="scss">
  .footer-bar {
      position: absolute;
      bottom: 0; left: 0; width: 100%; height: 40px;
      background: rgba(0,0,0,0.8);
      border-top: 1px solid var(--tech-primary);
      display: flex; align-items: center;
      padding: 0 20px;
      gap: 30px;
      z-index: 20;
      font-family: 'Courier New', monospace;
      
      .stat-item {
          display: flex; gap: 10px;
          .label { color: var(--tech-primary); opacity: 0.7; }
          .val { color: white; }
          .region { color: var(--tech-secondary); font-weight: bold; letter-spacing: 2px; }
      }
      
      .decoration {
          flex: 1;
          height: 5px;
          background: repeating-linear-gradient(90deg, transparent 0, transparent 10px, var(--tech-primary) 10px, var(--tech-primary) 12px);
          opacity: 0.3;
      }
  }
  </style>