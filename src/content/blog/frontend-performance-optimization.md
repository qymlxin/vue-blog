---
title: '前端性能优化实战'
description: '从多个维度探讨前端性能优化策略，包括加载性能、运行时性能和用户体验优化。'
pubDate: 2026-03-28
tags: ['性能优化', '前端', 'JavaScript']
category: '技术'
---

## 性能指标

在开始优化之前，我们需要了解核心的 Web 性能指标：

- **LCP (Largest Contentful Paint)**：最大内容绘制，衡量加载性能
- **FID (First Input Delay)**：首次输入延迟，衡量交互性
- **CLS (Cumulative Layout Shift)**：累积布局偏移，衡量视觉稳定性

## 加载性能优化

### 1. 图片优化

图片通常是页面中最大的资源：

```html
<!-- 使用现代格式 WebP/AVIF -->
<picture>
  <source srcset="image.avif" type="image/avif" />
  <source srcset="image.webp" type="image/webp" />
  <img src="image.jpg" alt="描述" loading="lazy" />
</picture>
```

### 2. 代码分割

利用动态导入实现路由级别的代码分割：

```js
const routes = {
  '/blog': () => import('./pages/Blog.vue'),
  '/about': () => import('./pages/About.vue'),
}
```

### 3. 预加载关键资源

```html
<link rel="preload" href="/fonts/inter.woff2" as="font" crossorigin />
<link rel="prefetch" href="/next-page.js" />
```

## 运行时性能优化

### 1. 虚拟列表

对于大量数据的列表渲染，使用虚拟滚动：

```vue
<template>
  <div class="list-container" @scroll="handleScroll">
    <div :style="{ height: totalHeight + 'px' }">
      <div :style="{ transform: `translateY(${offset}px)` }">
        <div v-for="item in visibleItems" :key="item.id">
          {{ item.title }}
        </div>
      </div>
    </div>
  </div>
</template>
```

### 2. 防抖与节流

```js
function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// 搜索输入防抖
const handleSearch = debounce((query) => {
  fetchResults(query)
}, 300)
```

### 3. Web Worker

将计算密集型任务放到 Web Worker 中：

```js
const worker = new Worker('worker.js')
worker.postMessage({ data: largeDataset })
worker.onmessage = (e) => {
  updateUI(e.data.result)
}
```

## 用户体验优化

### 1. 骨架屏

在内容加载完成前展示骨架屏，减少感知等待时间。

### 2. 乐观更新

在发送 API 请求前先更新 UI，失败时回滚：

```js
async function likePost(id) {
  post.liked = true  // 乐观更新
  try {
    await api.like(id)
  } catch {
    post.liked = false  // 回滚
  }
}
```

## 总结

前端性能优化是一个持续的过程。从加载、运行时和用户体验三个维度入手，可以系统性地提升网站性能。记住：**先测量，再优化**。
