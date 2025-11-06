import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  // 使用HTML5历史模式
  history: createWebHistory(import.meta.env.BASE_URL),

  // 路由配置
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        title: '首页 - WEB3资讯',
      },
    },
    {
      path: '/blockchain',
      name: 'blockchain',
      component: () => import('../views/Blockchain.vue'),
      meta: {
        title: '区块链技术 - WEB3资讯',
      },
    },
    {
      path: '/defi',
      name: 'defi',
      component: () => import('../views/Defi.vue'),
      meta: {
        title: 'DeFi - WEB3资讯',
      },
    },
    {
      path: '/nft',
      name: 'nft',
      component: () => import('../views/Nft.vue'),
      meta: {
        title: 'NFT - WEB3资讯',
      },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/About.vue'),
      meta: {
        title: '关于我们 - WEB3资讯',
      },
    },
    {
      path: '/article/:id',
      name: 'article',
      component: () => import('../views/ArticleDetail.vue'),
      meta: {
        title: '文章详情 - WEB3资讯',
      },
      props: true, // 将路由参数作为props传递给组件
    },
    // 404页面 - 放在最后
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue'),
      meta: {
        title: '页面未找到 - WEB3资讯',
      },
    },
  ],

  // 滚动行为控制
  scrollBehavior(to, from, savedPosition) {
    // 如果路由有hash，滚动到对应元素
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    // 如果浏览器有保存的位置，则回到该位置
    else if (savedPosition) {
      return savedPosition
    }
    // 否则滚动到顶部
    else {
      return { top: 0, behavior: 'smooth' }
    }
  },
})

// 路由导航守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title || 'WEB3资讯 - 区块链技术前沿资讯'
  next()
})

export default router
