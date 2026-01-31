<template>
  <div class="user-center">
    <!-- 顶部用户信息 -->
    <div class="user-header">
      <img :src="user.avatar" class="avatar" />
      <div class="user-info">
        <h2>{{ user.name }}</h2>
        <p class="income">累计收入：￥{{ user.income }}</p>
      </div>
    </div>

    <!-- 申请成为跑腿员 -->
    <div class="runner-banner" @click="applyRunner">
      <span>申请成为跑腿员</span>
      <span>></span>
    </div>

    <!-- 功能入口 -->
    <div class="function-grid">
      <div class="function-item" v-for="item in functions" :key="item.name">
        <div class="function-icon">
          {{ item.icon }}
        </div>
        <div class="function-name">{{ item.name }}</div>
      </div>
    </div>

    <!-- 底部导航 -->
    <footer class="footer-nav">
      校园跑腿服务平台 © 2023
    </footer>
  </div>
</template>

<script>
export default {
  name: 'UserCenter',
  data() {
    return {
      user: {
        avatar: 'https://pic.616pic.com/ys_img/00/07/07/J22JB6MFnq.jpg',
        name: '张三',
        income: 1280
      },
      functions: [
        { name: '我的订单', icon: '📝' },
        { name: '我的钱包', icon: '💰' },
        { name: '收货地址', icon: '🏘️' },
        { name: '投诉反馈', icon: '✉️' },
        { name: '关于我们', icon: 'ℹ️' }
      ]
    }
  },
  methods: {
    applyRunner() {
      console.log('申请成为跑腿员')
    }
  }
}
</script>

<style scoped>
.user-center {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
}

.user-header {
  display: flex;
  align-items: center;
  padding: 20px 0;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-right: 20px;
  object-fit: cover;
}

.user-info h2 {
  margin: 0;
  color: #2c3e50;
}

.income {
  color: #27ae60;
  font-weight: bold;
  margin-top: 5px;
}

.runner-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: white;
  border-radius: 8px;
  margin: 20px 0;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  cursor: pointer;
}

.function-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  background-color: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.function-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px 0;
  cursor: pointer;
}

.function-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.function-name {
  font-size: 14px;
  color: #2c3e50;
}

.footer-nav {
  text-align: center;
  margin-top: 30px;
  padding: 15px 0;
  color: #888;
  font-size: 12px;
}
</style>
