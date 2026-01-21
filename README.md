# CityViewer 🌆🌧️

一个基于 **Cesium + TypeScript** 的城市三维可视化示例项目，集成了 **3D 城市模型、流线特效、屏幕空间雨效、交互标绘** 等功能，适合作为智慧城市、数字孪生或可视化原型的基础框架。

---

## 📌 项目定位说明（Demo）

> **重要说明**：本项目为一个三维城市可视化 **Demo**，主要用于展示 Cesium 在城市级场景中的渲染效果、后处理能力与前端架构设计方式。
>
> 当前示例中的城市位置、模型资源、流线分布及交互数据均采用**固定配置或模拟生成方式**，不依赖真实业务数据，也不涉及后端服务或数据平台接入。
>
> 项目在结构上已对数据驱动方式预留扩展空间，适合作为智慧城市、数字孪生或可视化系统的前端原型基础。

---

## ✨ 功能特性

* 🌍 **Cesium 地球初始化**（World Terrain）
* 🛰️ **Ion 卫星影像加载**
* 🏙️ **3D Tiles 城市模型加载与高度分层着色**
* ✨ **Bloom 泛光后处理**
* 🌊 **城市流线效果（可开关）**
* 🌧️ **屏幕空间雨滴后处理 Shader**
* 📍 **交互式标绘（单点标记）**
* 🧩 **Viewer 单例管理，支持热更新**

---

## 🛠️ 技术栈

* [CesiumJS](https://cesium.com/platform/cesiumjs/)
* TypeScript
* Vue3
* WebGL / GLSL

---

## 🚀 快速开始

### 1️⃣ 安装依赖

```bash
pnpm i
```

---

### 2️⃣ 配置 Cesium Token

在 `src/core/CityViewer.ts` 中替换 Token：

```ts
Cesium.Ion.defaultAccessToken = 'YOUR_CESIUM_ION_TOKEN';
```

---

### 3️⃣ 启动项目

```bash
pnpm dev
```

---

## Demo 效果展示

### 数字地球
![数字地球](src/assets/demo1.jpg)

### 主界面
![主界面](src/assets/demo2.jpg)

---

## 📌 可扩展方向

* 🌫️ 雾效 / 雪效后处理
* 🚗 动态轨迹 / 人流模拟
* 🗺️ 行政区高亮与交互
* 📊 数据驱动可视化（热力图 / 柱状图）

---

## 🙌 致谢

* CesiumJS
* WebGL / GLSL 社区

如果这个项目对你有帮助，欢迎 ⭐ Star 或 Fork！
