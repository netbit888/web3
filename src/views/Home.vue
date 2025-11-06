<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
    <!-- 导航栏 -->
    <nav class="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- 网站Logo -->
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
            <span
              class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              WEB3资讯
            </span>
          </div>

          <!-- 导航菜单 -->
          <div class="hidden md:flex space-x-8">
            <router-link to="/" class="text-blue-600 font-medium transition-colors"
              >首页</router-link
            >
            <router-link
              to="/blockchain"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >区块链技术</router-link
            >
            <router-link
              to="/defi"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >DeFi</router-link
            >
            <router-link
              to="/nft"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >NFT</router-link
            >
            <router-link
              to="/about"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >关于我们</router-link
            >
          </div>

          <!-- 移动端菜单按钮 -->
          <button class="md:hidden p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>

    <!-- 主内容区域 -->
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- 网站标题和描述 -->
      <section class="text-center mb-16">
        <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          探索<span
            class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            WEB3 </span
          >未来
        </h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          专业解读区块链技术发展，深度分析去中心化应用生态，带你走进下一代互联网的革命性变革
        </p>
      </section>

      <!-- 特色分类 -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">🔗</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">区块链技术</h3>
          <p class="text-gray-600">深入解析共识机制、智能合约、Layer2扩容等核心技术</p>
        </div>

        <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">💰</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">去中心化金融</h3>
          <p class="text-gray-600">追踪DeFi协议创新、流动性挖矿、借贷市场最新动态</p>
        </div>

        <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <span class="text-2xl">🖼️</span>
          </div>
          <h3 class="text-xl font-semibold mb-3">数字资产</h3>
          <p class="text-gray-600">NFT、元宇宙、数字收藏品等新兴资产类别深度分析</p>
        </div>
      </section>

      <!-- 分类筛选栏 -->
      <section class="mb-12">
        <div class="flex flex-col items-center">
          <h2 class="text-2xl font-semibold text-gray-900 mb-6">文章分类</h2>

          <!-- 分类按钮组 -->
          <div class="flex flex-wrap justify-center gap-3 mb-8">
            <button
              v-for="category in categories"
              :key="category"
              @click="selectCategory(category)"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 shadow-md hover:shadow-lg hover:bg-blue-50',
              ]"
            >
              {{ category }}
            </button>
          </div>

          <!-- 搜索框 -->
          <div class="relative w-full max-w-md">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索文章标题..."
              class="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </section>

      <!-- 文章统计和排序 -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <p class="text-gray-600">
          显示 <span class="font-semibold">{{ filteredArticles.length }}</span> 篇文章
          <span v-if="selectedCategory !== '全部'" class="ml-2">
            - 分类: <span class="font-semibold">{{ selectedCategory }}</span>
          </span>
          <span v-if="searchQuery" class="ml-2">
            - 搜索: <span class="font-semibold">"{{ searchQuery }}"</span>
          </span>
        </p>

        <!-- 排序选项 -->
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-600">排序:</span>
          <select
            v-model="sortBy"
            class="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">最新发布</option>
            <option value="oldest">最早发布</option>
          </select>
        </div>
      </div>

      <!-- 文章列表 -->
      <section>
        <div
          v-if="filteredArticles.length > 0"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <article
            v-for="article in filteredArticles"
            :key="article.id"
            class="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group"
          >
            <div class="p-6">
              <span
                :class="getCategoryClass(article.category)"
                class="inline-block px-3 py-1 text-sm font-medium rounded-full mb-3"
              >
                {{ article.category }}
              </span>

              <h3
                class="font-semibold text-lg mb-3 group-hover:text-blue-600 transition-colors line-clamp-2"
              >
                {{ article.title }}
              </h3>

              <p class="text-gray-600 text-sm mb-4 line-clamp-2">
                {{ article.summary }}
              </p>

              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>{{ formatDate(article.date) }}</span>
                <router-link
                  :to="`/article/${article.id}`"
                  class="text-blue-600 hover:text-blue-800 font-medium"
                >
                  阅读全文 →
                </router-link>
              </div>
            </div>
          </article>
        </div>

        <!-- 无结果提示 -->
        <div v-else class="text-center py-12">
          <div class="w-24 h-24 mx-auto mb-4 text-gray-300">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
              />
            </svg>
          </div>
          <p class="text-gray-600 text-lg">没有找到符合条件的文章</p>
          <button @click="clearFilters" class="mt-4 text-blue-600 hover:text-blue-800 font-medium">
            清除筛选条件
          </button>
        </div>
      </section>
    </main>

    <!-- 页脚 -->
    <footer class="bg-white border-t border-gray-200 mt-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center text-gray-600">
          <p>© 2024 WEB3资讯 - 探索区块链技术的未来</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { getAllArticles, getCategories } from '../data/articles.js'

export default {
  name: 'HomeView',
  data() {
    return {
      allArticles: [],
      categories: [],
      selectedCategory: '全部',
      searchQuery: '',
      sortBy: 'newest',
    }
  },
  computed: {
    // 计算筛选后的文章
    filteredArticles() {
      let filtered = this.allArticles

      // 按分类筛选
      if (this.selectedCategory !== '全部') {
        filtered = filtered.filter((article) => article.category === this.selectedCategory)
      }

      // 按搜索词筛选
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(
          (article) =>
            article.title.toLowerCase().includes(query) ||
            article.summary.toLowerCase().includes(query),
        )
      }

      // 排序
      filtered = [...filtered].sort((a, b) => {
        if (this.sortBy === 'newest') {
          return new Date(b.date) - new Date(a.date)
        } else {
          return new Date(a.date) - new Date(b.date)
        }
      })

      return filtered
    },
  },
  mounted() {
    this.allArticles = getAllArticles()
    this.categories = getCategories()
  },
  methods: {
    // 选择分类
    selectCategory(category) {
      this.selectedCategory = category
    },

    // 获取分类样式
    getCategoryClass(category) {
      const classMap = {
        区块链技术: 'bg-blue-100 text-blue-800',
        DeFi: 'bg-green-100 text-green-800',
        NFT: 'bg-purple-100 text-purple-800',
        密码学: 'bg-orange-100 text-orange-800',
        DAO: 'bg-red-100 text-red-800',
      }
      return classMap[category] || 'bg-gray-100 text-gray-800'
    },

    // 格式化日期
    formatDate(dateString) {
      return dateString
    },

    // 清除筛选条件
    clearFilters() {
      this.selectedCategory = '全部'
      this.searchQuery = ''
    },
  },
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
