import { createRouter, createWebHistory } from 'vue-router'
import Auth from '../components/Auth.vue'
import Admin from '../components/Admin.vue'
import UserManagement from '../components/admin/UserManagement.vue'
import FundManagement from '../components/admin/FundManagement.vue'
import OrderAppeal from '../components/admin/OrderAppeal.vue'
import SystemMonitor from '../components/admin/SystemMonitor.vue'
import CampusManagement from '../components/admin/CampusManagement.vue'
import TagManagement from '../components/admin/TagManagement.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/auth'
    },
    {
      path: '/auth',
      name: 'Auth',
      component: Auth,
      meta: {
        title: '登录认证'
      }
    },
    {
      path: '/admin',
      name: 'Admin',
      component: Admin,
      redirect: '/admin/user-management',
      meta: {
        title: '管理后台'
      },
      children: [
        {
          path: 'user-management',
          name: 'UserManagement',
          component: UserManagement,
          meta: {
            title: '用户管理'
          }
        },
        {
          path: 'fund-management',
          name: 'FundManagement',
          component: FundManagement,
          meta: {
            title: '资金管理'
          }
        },
        {
          path: 'order-appeal',
          name: 'OrderAppeal',
          component: OrderAppeal,
          meta: {
            title: '订单申诉'
          }
        },
        {
          path: 'system-monitor',
          name: 'SystemMonitor',
          component: SystemMonitor,
          meta: {
            title: '系统监控'
          }
        },
        {
          path: 'campus-management',
          name: 'CampusManagement',
          component: CampusManagement,
          meta: {
            title: '校区管理'
          }
        },
        {
          path: 'tag-management',
          name: 'TagManagement',
          component: TagManagement,
          meta: {
            title: '标签管理'
          }
        }
      ]
    }
  ]
})

// 全局路由守卫，动态设置页面标题
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  } else {
    document.title = '校园跑腿管理系统' // 默认标题
  }
  next()
})

export default router
