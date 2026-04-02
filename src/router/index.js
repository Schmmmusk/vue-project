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
      component: Auth
    },
    {
      path: '/admin',
      name: 'Admin',
      component: Admin,
      redirect: '/admin/user-management',
      children: [
        {
          path: 'user-management',
          name: 'UserManagement',
          component: UserManagement
        },
        {
          path: 'fund-management',
          name: 'FundManagement',
          component: FundManagement
        },
        {
          path: 'order-appeal',
          name: 'OrderAppeal',
          component: OrderAppeal
        },
        {
          path: 'system-monitor',
          name: 'SystemMonitor',
          component: SystemMonitor
        },
        {
          path: 'campus-management',
          name: 'CampusManagement',
          component: CampusManagement
        },
        {
          path: 'tag-management',
          name: 'TagManagement',
          component: TagManagement
        }
      ]
    }
  ]
})

export default router
