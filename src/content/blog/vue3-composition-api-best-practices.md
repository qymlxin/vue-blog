---
title: 'Vue 3 Composition API 最佳实践'
description: '深入探讨 Vue 3 Composition API 的使用技巧与最佳实践，帮助你写出更优雅、可维护的 Vue 代码。'
pubDate: 2026-05-20
tags: ['Vue', 'JavaScript', '前端']
category: '技术'
---

## 从 Options API 到 Composition API

Vue 3 的 Composition API 为我们提供了一种更灵活的方式来组织组件逻辑。与 Options API 不同，Composition API 允许我们按照**功能**而非**选项类型**来组织代码。

### 基本对比

**Options API:**

```js
export default {
  data() {
    return { count: 0, name: '' }
  },
  computed: {
    doubleCount() { return this.count * 2 }
  },
  methods: {
    increment() { this.count++ }
  }
}
```

**Composition API:**

```vue
<script setup>
import { ref, computed } from 'vue'

const count = ref(0)
const name = ref('')
const doubleCount = computed(() => count.value * 2)
const increment = () => count.value++
</script>
```

## 最佳实践

### 1. 使用 `<script setup>` 语法糖

`<script setup>` 是 Composition API 的推荐写法，它更简洁、性能更好：

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'

const posts = ref([])

onMounted(async () => {
  posts.value = await fetchPosts()
})
</script>
```

### 2. 提取可复用的逻辑为 Composables

当逻辑需要在多个组件间共享时，提取为 composable 函数：

```ts
// composables/useMousePosition.ts
import { ref, onMounted, onUnmounted } from 'vue'

export function useMousePosition() {
  const x = ref(0)
  const y = ref(0)

  function update(event: MouseEvent) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}
```

### 3. 善用 `computed` 缓存计算结果

对于依赖其他响应式数据的派生值，使用 `computed` 而非 `watch`：

```ts
const filteredPosts = computed(() =>
  posts.value.filter(p => p.tags.includes(selectedTag.value))
)
```

### 4. TypeScript 支持

Composition API 天然对 TypeScript 友好，充分利用类型推导：

```ts
interface Post {
  id: number
  title: string
  tags: string[]
}

const posts = ref<Post[]>([])
```

## 总结

Composition API 是 Vue 3 的核心特性之一。通过 `<script setup>`、composables 和 TypeScript 的结合，我们可以写出更优雅、可维护、可复用的代码。
