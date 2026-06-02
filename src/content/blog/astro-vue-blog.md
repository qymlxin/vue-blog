---
title: '使用 Astro + Vue 搭建个人博客'
description: '本文介绍如何使用 Astro 框架结合 Vue 3 组件，从零搭建一个现代化的静态博客网站。'
pubDate: 2026-06-02
tags: ['Astro', 'Vue', '前端']
category: '技术'
---

## 为什么选择 Astro

在众多静态站点生成器中，Astro 以其**内容优先**的设计理念脱颖而出。它的 Islands 架构允许我们在保持页面轻量的同时，按需引入 Vue、React 等框架的交互组件。

### 核心优势

- **零 JavaScript 默认输出**：静态页面不发送任何 JS，加载速度极快
- **Islands 架构**：只在需要交互的地方引入框架组件
- **框架无关**：可以同时使用 Vue、React、Svelte 等
- **Content Collections**：类型安全的内容管理

## 项目结构

```
vue-blog/
├── src/
│   ├── components/    # 组件（Astro + Vue）
│   ├── content/       # Markdown 文章
│   ├── layouts/       # 布局组件
│   ├── pages/         # 页面路由
│   └── styles/        # 全局样式
├── public/            # 静态资源
└── astro.config.mjs   # Astro 配置
```

## 配置 Astro

在 `astro.config.mjs` 中，我们集成了 Vue、MDX、Tailwind CSS 和 Sitemap：

```js
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://example.com',
  integrations: [vue(), mdx(), tailwind()],
});
```

## Vue 组件集成

通过 `client:load` 指令，我们可以在 Astro 页面中使用 Vue 组件：

```astro
---
import DarkModeToggle from '../components/DarkModeToggle.vue';
---

<DarkModeToggle client:load />
```

这样，暗色模式切换按钮就是一个完全交互式的 Vue 组件，而页面其余部分保持纯静态 HTML。

## 总结

Astro + Vue 的组合让我们既能享受静态站点的性能优势，又能在需要交互的地方使用 Vue 的强大能力。这是构建现代博客的理想选择。
