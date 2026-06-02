<script setup lang="ts">
import { ref, computed } from 'vue';

interface Post {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

const props = defineProps<{
  posts: Post[];
}>();

const query = ref('');
const isOpen = ref(false);

const results = computed(() => {
  if (!query.value.trim()) return [];
  const q = query.value.toLowerCase();
  return props.posts.filter(
    (post) =>
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
  );
});

function toggle() {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    query.value = '';
  }
}
</script>

<template>
  <div class="relative">
    <button
      @click="toggle"
      class="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="搜索"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
      </svg>
    </button>

    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
      @click.self="toggle"
    >
      <div class="absolute inset-0 bg-black/50" @click="toggle"></div>
      <div class="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div class="p-4 border-b border-gray-200 dark:border-gray-700">
          <input
            v-model="query"
            type="text"
            placeholder="搜索文章..."
            class="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border-0 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            autofocus
          />
        </div>
        <div v-if="results.length > 0" class="max-h-80 overflow-y-auto p-2">
          <a
            v-for="post in results"
            :key="post.slug"
            :href="`/blog/${post.slug}/`"
            class="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            @click="toggle"
          >
            <h3 class="font-medium text-gray-900 dark:text-white">{{ post.title }}</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">{{ post.description }}</p>
          </a>
        </div>
        <div v-else-if="query.trim()" class="p-8 text-center text-gray-500 dark:text-gray-400">
          没有找到匹配的文章
        </div>
        <div v-else class="p-8 text-center text-gray-400 dark:text-gray-500">
          输入关键词搜索文章标题、描述或标签
        </div>
      </div>
    </div>
  </div>
</template>
