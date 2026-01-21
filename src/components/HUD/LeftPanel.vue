<template>
    <div class="panel-wrapper left-panel">
      <!-- 模块 1: 综合评分 -->
      <div class="tech-box">
        <div class="tech-title">城市运行指数 (C.O.I)</div>
        <div class="score-container">
          <div class="score-circle">
              <span class="number">92</span>
              <span class="label">优</span>
          </div>
          <div class="score-desc">系统运行平稳，交通负荷适中</div>
        </div>
        <div ref="chartRef" class="chart-box"></div>
      </div>
      
      <!-- 模块 2: 详细参数 -->
      <div class="tech-box mt-4">
        <div class="tech-title">实时环境感知</div>
        <div class="data-grid">
          <div class="data-item">
              <span class="label">🌡️ 气温</span>
              <span class="value">24.5 °C</span>
          </div>
          <div class="data-item">
              <span class="label">💧 湿度</span>
              <span class="value">62 %</span>
          </div>
          <div class="data-item">
              <span class="label">🌫️ PM2.5</span>
              <span class="value warn">45 ug</span>
          </div>
          <div class="data-item">
              <span class="label">⚡ 电网负载</span>
              <span class="value">78 %</span>
          </div>
           <div class="data-item full">
              <span class="label">🚗 交通拥堵系数</span>
              <span class="value highlight">1.4 (畅通)</span>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { onMounted, ref } from 'vue';
  import * as echarts from 'echarts';
  
  const chartRef = ref<HTMLElement>();
  
  onMounted(() => {
    const chart = echarts.init(chartRef.value!);
    // 模拟一个简单的折线图展示趋势
    chart.setOption({
      grid: { top: 10, bottom: 20, left: 30, right: 10 },
      xAxis: { type: 'category', data: ['12:00', '13:00', '14:00', '15:00','16:00'], axisLabel: { color: '#fff' } },
      yAxis: { type: 'value', splitLine: { lineStyle: { color: '#333' } }, axisLabel: { color: '#fff' } },
      series: [{
          data: [82, 90, 92, 88, 87],
          type: 'line',
          smooth: true,
          areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#00f3ff'},{offset:1,color:'transparent'}]) },
          itemStyle: { color: '#00f3ff' }
      }]
    });
  });
  </script>
  
  <style scoped lang="scss">
  .panel-wrapper { position: absolute; top: 150px; left: 20px; width: 310px; z-index: 10; display: flex; flex-direction: column; gap: 15px; }
  .mt-4 { margin-top: 15px; }
  .chart-box { height: 120px; width: 100%; }
  
  .score-container {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-bottom: 10px;
      .score-circle {
          width: 70px; height: 70px;
          border: 3px solid var(--tech-primary);
          border-radius: 50%;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          box-shadow: 0 0 15px rgba(0,243,255,0.3);
          .number { font-size: 24px; font-weight: bold; color: white; }
          .label { font-size: 12px; color: var(--tech-primary); }
      }
      .score-desc { color: #ccc; font-size: 14px; flex: 1; }
  }
  
  .data-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      .data-item {
          background: rgba(255,255,255,0.05);
          padding: 8px;
          display: flex; flex-direction: column;
          gap: 6px; 
          border-left: 2px solid transparent;
          &:hover { border-left: 2px solid var(--tech-secondary); }
          &.full { grid-column: span 2; flex-direction: row; justify-content: space-between; align-items: center; }
          
          .label { color: #aaa; font-size: 12px; }
          .value { color: white; font-size: 16px; font-family: monospace; margin-left: 15px; }
          .value.highlight { color: var(--tech-primary); }
          .value.warn { color: var(--tech-secondary); }
      }
  }
  </style>