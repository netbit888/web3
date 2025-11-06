<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 使用相同的导航栏 -->
    <nav class="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
            <span
              class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              WEB3资讯
            </span>
          </div>
          <div class="hidden md:flex space-x-8">
            <router-link
              to="/"
              class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >首页</router-link
            >
            <router-link to="/blockchain" class="text-blue-600 font-medium">区块链技术</router-link>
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
        </div>
      </div>
    </nav>

    <!-- 区块链技术页面内容 -->
    <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">区块链技术</h1>
        <p class="text-xl text-gray-600">深入探索区块链核心技术与发展趋势</p>
      </div>

      <div class="bg-white rounded-2xl shadow-lg p-8">
        <h2 class="text-2xl font-semibold mb-6">技术专题</h2>
        <div class="grid gap-6">
          <div
            class="p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
          >
            <h3 class="text-lg font-semibold mb-2">共识机制</h3>
            <p class="text-gray-600">PoW、PoS、DPoS等共识算法的原理与比较</p>
          </div>
          <div
            class="p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
          >
            <h3 class="text-lg font-semibold mb-2">智能合约</h3>
            <p class="text-gray-600">Solidity编程、安全审计、最佳实践</p>
          </div>
          <div
            class="p-6 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
          >
            <h3 class="text-lg font-semibold mb-2">Layer2扩容</h3>
            <p class="text-gray-600">Rollups、状态通道、侧链技术解析</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'BlockchainView',
}
</script>
