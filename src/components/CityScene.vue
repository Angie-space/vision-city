<template>
    <div id="cesium-container" class="absolute inset-0 z-0"></div>
  </template>
  
  <script setup lang="ts">
  import { onMounted } from 'vue';
  import { CityViewer } from '../core/CityViewer';
//   import { addFlowLines } from '../core/Effects';
  
  onMounted(() => {
    new CityViewer('cesium-container');
  });
  </script>

<style scoped>
#cesium-container {
  width: 100vw;   /* 强制全屏宽度 */
  height: 100vh;  /* 强制全屏高度 */
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;     /* 放在最底层 */
  background-color: #000; /* 如果 Cesium 没加载出来，至少显示黑色 */
}
</style>