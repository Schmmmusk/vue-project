<template>
  <div class="auth-container">
    <div class="auth-header">
      <h1>校园跑腿平台</h1>
      <router-link to="/" class="back-home">← 返回首页</router-link>
    </div>
    
    <div class="auth-tabs">
      <button 
        @click="activeTab = 'login'" 
        :class="{ active: activeTab === 'login' }"
      >
        登录
      </button>
      <button 
        @click="activeTab = 'register'" 
        :class="{ active: activeTab === 'register' }"
      >
        注册
      </button>
    </div>

    <div class="auth-form">
      <!-- 登录表单 -->
      <form v-if="activeTab === 'login'" @submit.prevent="handleLogin">
        <div class="form-group">
          <label>用户名</label>
          <input type="text" placeholder="请输入用户名">
        </div>
        <div class="form-group">
          <label>密码</label>
          <input type="password" placeholder="请输入密码">
        </div>
        <button type="submit">登录</button>
      </form>

      <!-- 注册表单 -->
      <form v-if="activeTab === 'register'" @submit.prevent="handleRegister">
        <div class="form-group">
          <label>用户名</label>
          <input type="text" placeholder="请输入用户名">
        </div>
        <div class="form-group">
          <label>密码</label>
          <input type="password" placeholder="请输入密码">
        </div>
        <div class="form-group">
          <label>确认密码</label>
          <input type="password" placeholder="请再次输入密码">
        </div>
        <div class="form-group">
          <label>手机号</label>
          <input type="tel" placeholder="请输入手机号">
        </div>
        <button type="submit">注册</button>
      </form>
    </div>
  </div>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  data() {
    return {
      activeTab: 'login'
    }
  },
  components: {
    RouterLink
  },
  methods: {
    handleLogin() {
      // 预留登录逻辑接口
      console.log('登录功能预留')
    },
    handleRegister() {
      // 预留注册逻辑接口
      console.log('注册功能预留')
    }
  }
}
</script>

<style scoped>
.auth-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
  background-color: #f8f9fa;
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
  color: #2c3e50;
}

.auth-tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.auth-tabs button {
  flex: 1;
  padding: 10px;
  background: none;
  border: none;
  cursor: pointer;
  outline: none;
  font-size: 16px;
  transition: all 0.3s;
}

.auth-tabs button.active {
  color: #27ae60;
  border-bottom: 2px solid #27ae60;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #2c3e50;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

button[type="submit"] {
  width: 100%;
  padding: 12px;
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button[type="submit"]:hover {
  background-color: #2ecc71;
}

/* 校园风格配色 */
.auth-header h1 {
  color: #27ae60;
  position: relative;
}

.auth-tabs button:hover {
  color: #27ae60;
}

.back-home {
  display: block;
  margin-top: 15px;
  color: #27ae60;
  text-decoration: none;
  font-weight: 600;
}

.back-home:hover {
  text-decoration: underline;
  color: #2ecc71;
}
</style>
