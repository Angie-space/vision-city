<template>
    <div class="panel-wrapper right-panel">
      <div class="tech-box">
        <div class="tech-title">场景控制中心</div>
        <div class="control-grid">
          
          <button class="tech-btn" :class="{ active: isRain }" @click="handleRain">
            <span class="icon">🌧</span>
            <span>气象仿真</span>
          </button>
  
          <button class="tech-btn" :class="{ active: isFlow }" @click="handleFlow">
            <span class="icon">🚗</span>
            <span>交通流线</span>
          </button>
          
          <button class="tech-btn" :class="{ active: isPlotting }" @click="handlePlot">
            <span class="icon">🎯</span>
            <span>交互标绘</span>
          </button>
  
          <button class="tech-btn warning" @click="handleReset">
            <span class="icon">🔄</span>
            <span>视角复位</span>
          </button>
  
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue';
  // ✅ 正确导入函数
  import { toggleRain, toggleFlow, startPlottingMode, flyToCity } from '../../core/CityViewer';
  
  const isRain = ref(false);
  const isFlow = ref(true);
  const isPlotting = ref(false);
  
  // 气象
  const handleRain = () => {
    isRain.value = !isRain.value;
    toggleRain(isRain.value); // 直接调用函数
  };
  
  // 流线
  const handleFlow = () => {
    isFlow.value = !isFlow.value;
    toggleFlow(isFlow.value); // 直接调用函数
  };
  
  // 标绘
  const handlePlot = () => {
    isPlotting.value = true;
    // 调用标绘逻辑
    startPlottingMode();
    
    // 5秒后自动让按钮变回未激活状态，方便下次点击
    setTimeout(() => { isPlotting.value = false; }, 2000);
  };
  
  // 复位
  const handleReset = () => {
    flyToCity();
  };
  </script>
  
  <style scoped lang="scss">
  .right-panel { right: 20px; position: absolute; top: 220px; width: 240px; z-index: 10; }
  .control-grid { display: flex; flex-direction: column; gap: 10px; }
  
  .tech-btn {
    background: rgba(0, 243, 255, 0.1);
    border: 1px solid var(--tech-primary);
    color: white;
    padding: 12px;
    cursor: pointer;
    display: flex; align-items: center; gap: 20px;
    font-family: 'Segoe UI', monospace;
    transition: all 0.3s;
    
    .icon { font-size: 1.2rem; }
    
    &:hover { background: rgba(0, 243, 255, 0.3); }
    
    &.active { 
        background: var(--tech-primary); 
        color: black; 
        box-shadow: 0 0 15px var(--tech-primary); 
    }
    
    &.warning { border-color: var(--tech-secondary); color: var(--tech-secondary); }
    &.warning:hover { background: var(--tech-secondary); color: black; }
  }
  </style>