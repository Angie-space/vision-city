<template>
    <div class="header-container">
      <div class="title">CITY VISION <span class="sub">PRO SYSTEM</span></div>
      <!-- <div class="time">{{ currentTime }}</div> -->
    </div>
  </template>
    
  <script setup lang="ts">
  import { ref } from 'vue';
  import dayjs from 'dayjs'; // 建议安装 dayjs
  
  const currentTime = ref('');
  setInterval(() => {
    currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss');
  }, 1000);
  </script>
    
  <style scoped lang="scss">
  .header-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 80px;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.9), transparent);
    display: flex;
    justify-content: space-between;
    padding: 0 40px;
    align-items: center;
    z-index: 10;
    border-bottom: 1px solid rgba(0, 243, 255, 0.3);
  
    .title {
      font-size: 2rem;
      font-family: 'Impact', sans-serif;
      color: #dcfafa;
      letter-spacing: 2px;
      text-shadow:
        0 0 6px rgba(0, 255, 255, 0.8),
        0 0 12px rgba(0, 180, 255, 0.7),
        0 0 20px rgba(0, 160, 255, 0.5);
      letter-spacing: 4px;
  
      .sub {
        font-size: 1rem;
        color: var(--tech-primary);
        // color: white;
        text-shadow: 0 0 8px rgba(0, 255, 255, 0.4);
      }
    }
  
    .time {
      font-family: monospace;
      font-size: 1.5rem;
      color: var(--tech-primary);
      right: 2px;
  
    }
  }</style>