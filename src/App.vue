<template>
  <div class="app-container">
    <CityScene />
    <HeaderPanel />
    <LeftPanel />
    <RightPanel />
    <FooterPanel /> 
  </div>
</template>

<script setup lang="ts">
import CityScene from './components/CityScene.vue';
import HeaderPanel from './components/HUD/HeaderPanel.vue';
import LeftPanel from './components/HUD/LeftPanel.vue';
import RightPanel from './components/HUD/RightPanel.vue';
import FooterPanel from './components/HUD/FooterPanel.vue'
</script>

<style>
/* 引入全局 SCSS */
@import './styles/main.scss';

.app-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}
</style>