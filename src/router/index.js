import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Auth from '../components/Auth.vue'
import UserCenter from '../components/UserCenter.vue'
import TaskPublish from '../components/TaskPublish.vue'
import OrderList from '../components/OrderList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/auth',
      name: 'Auth',
      component: Auth
    },
    {
      path: '/user-center',
      name: 'UserCenter',
      component: UserCenter
    },
    {
      path: '/task-publish',
      name: 'TaskPublish',
      component: TaskPublish
    },
    {
      path: '/orders',
      name: 'OrderList', 
      component: OrderList
    }
  ]
})

export default router
