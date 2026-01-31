<template>
  <div class="home-container">
    <!-- Header栏 -->
    <header class="header-area">
      <div class="logo">
        <h1>校园跑腿平台</h1>
      </div>

      <div class="header-right">
        <!-- 校区选择组件 -->
        <div class="campus-selector">
          <button class="campus-toggle">主校区 ▼</button>
          <ul class="campus-dropdown">
            <li>主校区</li>
            <li>西区</li>
            <li>北区</li>
          </ul>
        </div>

        <!-- 登录状态显示 -->
        <div class="user-area" v-if="isLoggedIn">
          <div class="user-info">
            <img src="../assets/logo.png" alt="用户头像" class="avatar">
            <span class="username">张三</span>
            <span class="notification">🔔</span>
          </div>
          <ul class="user-dropdown">
            <li>个人中心</li>
            <li>资金管理</li>
            <li>订单管理</li>
            <li>退出登录</li>
          </ul>
        </div>
        <div class="login-prompt" v-else>
          欢迎您，<router-link to="/auth">请登录或注册</router-link>
        </div>
      </div>
    </header>

    <!-- 任务发布区 -->
    <section class="task-publish">
      <h2>发布新任务</h2>
      <div class="task-types">
        <div class="task-card" style="background-color: #27ae60;">
          <h3>帮我取</h3>
        </div>
        <div class="task-card" style="background-color: #3498db;">
          <h3>帮我送</h3>
        </div>
        <div class="task-card" style="background-color: #9b59b6;">
          <h3>帮我买</h3>
        </div>
        <div class="task-card" style="background-color: #f39c12;">
          <h3>更多</h3>
        </div>
      </div>
    </section>

    <!-- 现有任务区 -->
    <section class="task-list">
      <h2>现有任务</h2>
      <div class="tasks-container">
        <div class="task-item">
          <span class="task-tag" style="background-color: #27ae60;">取</span>
          <h3 class="task-title">取快递</h3>
          <p class="task-description">帮取快递包裹，地址在东区3栋快递站</p>
          <div class="task-meta">
            <span>￥15</span>
            <span>1小时前发布</span>
            <span>距离500m</span>
          </div>
          <button class="task-detail">查看详情</button>
        </div>

        <div class="task-item">
          <span class="task-tag" style="background-color: #3498db;">送</span>
          <h3 class="task-title">送文件</h3>
          <p class="task-description">帮送文件到行政楼508办公室</p>
          <div class="task-meta">
            <span>￥20</span>
            <span>2小时前发布</span>
            <span>距离800m</span>
          </div>
          <button class="task-detail">查看详情</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  name: 'Home',
  data() {
    return {
      isLoggedIn: false // 模拟登录状态
    }
  },
  components: {
    RouterLink
  }
}
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* Header样式 */
.header-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
  margin-bottom: 30px;
}

.logo h1 {
  color: #27ae60;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* 校区选择组件样式 */
.campus-selector {
  position: relative;
}

.campus-toggle {
  background: none;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 15px;
  cursor: pointer;
  color: #2c3e50;
}

.campus-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 0;
  margin-top: 5px;
  width: 100%;
  display: none;
}

.campus-selector:hover .campus-dropdown {
  display: block;
}

.campus-dropdown li {
  padding: 8px 15px;
  list-style: none;
  cursor: pointer;
}

.campus-dropdown li:hover {
  background-color: #f8f9fa;
}

/* 用户区域样式 */
.user-area {
  position: relative;
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.username {
  font-weight: 600;
}

.notification {
  font-size: 18px;
}

.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 0;
  margin-top: 5px;
  min-width: 120px;
  display: none;
}

.user-area:hover .user-dropdown {
  display: block;
}

.user-dropdown li {
  padding: 8px 15px;
  list-style: none;
}

.user-dropdown li:hover {
  background-color: #f8f9fa;
  color: #27ae60;
}

.login-prompt a {
  color: #27ae60;
  text-decoration: none;
  font-weight: 600;
}

.login-prompt a:hover {
  text-decoration: underline;
}

/* 任务发布区样式 */
.task-publish {
  margin-bottom: 30px;
}

.task-publish h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.task-types {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.task-card {
  padding: 20px;
  border-radius: 8px;
  color: white;
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s;
}

.task-card:hover {
  transform: translateY(-5px);
}

/* 现有任务区样式 */
.task-list h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.tasks-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.task-item {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background-color: white;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.task-tag {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 4px;
  color: white;
  font-size: 12px;
  margin-right: 10px;
}

.task-title {
  display: inline;
  margin: 0;
  color: #2c3e50;
}

.task-description {
  margin: 10px 0;
  color: #666;
}

.task-meta {
  display: flex;
  justify-content: space-between;
  color: #888;
  margin-bottom: 15px;
}

.task-detail {
  width: 100%;
  padding: 10px;
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.task-detail:hover {
  background-color: #2ecc71;
}
</style>
