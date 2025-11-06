// 文章数据 - 模拟从数据库获取的数据
export const articles = [
  {
    id: 1,
    title: '以太坊2.0合并对生态的影响分析',
    summary:
      '探讨以太坊从PoW转向PoS共识机制的技术变革，分析其对开发者、用户和整个加密货币市场的深远影响...',
    category: '区块链技术',
    date: '2024-01-15',
    author: '区块链研究员',
    readTime: '8分钟阅读',
    tags: ['以太坊', 'PoS', '合并'],
    content: '这里是完整的文章内容...',
    featured: true,
  },
  {
    id: 2,
    title: 'DeFi协议安全审计完全指南',
    summary: '从智能合约漏洞检测到经济模型风险评估，全面解析如何确保去中心化金融协议的安全性...',
    category: 'DeFi',
    date: '2024-01-14',
    author: '安全专家',
    readTime: '12分钟阅读',
    tags: ['DeFi', '安全', '审计'],
    content: '这里是完整的文章内容...',
    featured: true,
  },
  {
    id: 3,
    title: 'NFT市场的未来发展方向预测',
    summary: '分析NFT技术在数字艺术、游戏资产、身份认证等领域的应用前景，探讨下一波创新机会...',
    category: 'NFT',
    date: '2024-01-13',
    author: '市场分析师',
    readTime: '6分钟阅读',
    tags: ['NFT', '市场分析', '趋势'],
    content: '这里是完整的文章内容...',
    featured: true,
  },
  {
    id: 4,
    title: 'Layer2扩容解决方案全面对比',
    summary: '深入分析Optimistic Rollups、ZK-Rollups等Layer2技术的优缺点和适用场景...',
    category: '区块链技术',
    date: '2024-01-12',
    author: '技术研究员',
    readTime: '10分钟阅读',
    tags: ['Layer2', '扩容', 'Rollups'],
    content: '这里是完整的文章内容...',
  },
  {
    id: 5,
    title: 'Uniswap V4新特性解析',
    summary: '探讨Uniswap最新版本在流动性池、手续费优化等方面的创新设计...',
    category: 'DeFi',
    date: '2024-01-11',
    author: 'DeFi分析师',
    readTime: '7分钟阅读',
    tags: ['Uniswap', 'DEX', '流动性'],
    content: '这里是完整的文章内容...',
  },
  {
    id: 6,
    title: '元宇宙中的数字土地投资策略',
    summary: '分析各大元宇宙平台的数字地产价值评估方法和投资机会...',
    category: 'NFT',
    date: '2024-01-10',
    author: '投资顾问',
    readTime: '9分钟阅读',
    tags: ['元宇宙', '数字地产', '投资'],
    content: '这里是完整的文章内容...',
  },
  {
    id: 7,
    title: '零知识证明技术入门指南',
    summary: '从基础概念到实际应用，全面解析zk-SNARKs和zk-STARKs技术原理...',
    category: '密码学',
    date: '2024-01-09',
    author: '密码学专家',
    readTime: '15分钟阅读',
    tags: ['零知识证明', 'zk-SNARKs', '隐私'],
    content: '这里是完整的文章内容...',
  },
  {
    id: 8,
    title: 'DAO治理模式的最佳实践',
    summary: '探讨去中心化自治组织的治理机制、投票系统和社区建设...',
    category: 'DAO',
    date: '2024-01-08',
    author: '治理专家',
    readTime: '11分钟阅读',
    tags: ['DAO', '治理', '社区'],
    content: '这里是完整的文章内容...',
  },
]

// 获取所有分类
export const getCategories = () => {
  const categories = [...new Set(articles.map((article) => article.category))]
  return ['全部', ...categories]
}

// 获取所有文章
export const getAllArticles = () => {
  return articles
}

// 根据ID获取单篇文章
export const getArticleById = (id) => {
  return articles.find((article) => article.id === parseInt(id))
}

// 根据分类获取文章
export const getArticlesByCategory = (category) => {
  if (category === '全部') return articles
  return articles.filter((article) => article.category === category)
}

// 获取推荐文章
export const getFeaturedArticles = () => {
  return articles.filter((article) => article.featured)
}
