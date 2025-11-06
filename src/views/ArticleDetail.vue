<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 导航栏 -->
    <nav class="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <router-link to="/" class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
            <span
              class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              WEB3资讯
            </span>
          </router-link>
          <router-link to="/" class="text-gray-600 hover:text-blue-600">返回首页</router-link>
        </div>
      </div>
    </nav>

    <!-- 文章内容 -->
    <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <!-- 文章头部 -->
        <div class="p-8 border-b border-gray-200">
          <span
            :class="categoryClass"
            class="inline-block px-3 py-1 text-sm font-medium rounded-full mb-4"
          >
            {{ article.category }}
          </span>
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{{ article.title }}</h1>
          <div class="flex items-center space-x-4 text-gray-600">
            <span>{{ article.author }}</span>
            <span>•</span>
            <span>{{ article.date }}</span>
            <span>•</span>
            <span>{{ article.readTime }}</span>
          </div>
        </div>

        <!-- 文章正文 -->
        <div class="p-8 prose prose-lg max-w-none">
          <p class="text-xl text-gray-700 leading-relaxed mb-6">{{ article.summary }}</p>
          <div class="bg-gray-100 p-6 rounded-lg mb-6">
            <p class="text-gray-800">
              这里是文章的完整内容区域。在实际应用中，这里会显示从数据库获取的完整文章内容。
            </p>
          </div>

          <!-- 标签 -->
          <div class="flex flex-wrap gap-2 mt-8">
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              #{{ tag }}
            </span>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>

<script>
import { getArticleById } from '../data/articles.js'

export default {
  name: 'ArticleDetail',
  data() {
    return {
      article: {},
    }
  },
  computed: {
    categoryClass() {
      const classMap = {
        区块链技术: 'bg-blue-100 text-blue-800',
        DeFi: 'bg-green-100 text-green-800',
        NFT: 'bg-purple-100 text-purple-800',
        密码学: 'bg-orange-100 text-orange-800',
        DAO: 'bg-red-100 text-red-800',
      }
      return classMap[this.article.category] || 'bg-gray-100 text-gray-800'
    },
  },
  mounted() {
    // 从路由参数获取文章ID并加载对应文章
    const articleId = this.$route.params.id
    this.article = getArticleById(articleId) || {}
  },
}
</script>
