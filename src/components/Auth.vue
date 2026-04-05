<template>
  <div class="auth-container">
    <div class="auth-header">
      <h1>校园跑腿平台后台管理系统</h1>
      <p>请使用管理员账户登录</p>
    </div>

    <div class="auth-form">
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>用户名</label>
          <input type="text" v-model="username" placeholder="请输入用户名" required>
        </div>
        <div class="form-group">
          <label>密码</label>
          <input type="password" v-model="password" placeholder="请输入密码" required>
        </div>
        <button type="submit">登录</button>
      </form>
      <div v-if="message" class="message" :class="{ error: isError }">
        {{ message }}
      </div>
    </div>
    
    <!-- 主题切换按钮 - 右下角 -->
    <button class="theme-toggle" @click="toggleTheme">
      {{ currentTheme === 'light' ? '🌙' : '☀️' }}
    </button>
  </div>
</template>

<script>
export default {
  inject: ['theme', 'toggleTheme'],
  data() {
    return {
      username: '',
      password: '',
      message: '',
      isError: false
    }
  },
  computed: {
    currentTheme() {
      return this.theme ? this.theme() : 'light'
    }
  },
  methods: {
    handleLogin() {
      // 模拟身份校验
      if (this.username === 'admin' && this.password === 'admin123') {
        // 管理员，跳转到后台管理页面
        this.$router.push('/admin')
      } else {
        // 普通用户，提示转到微信小程序
        this.message = '请转到微信小程序登录'
        this.isError = true
      }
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
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  position: relative;
  transition: background-color 0.3s, border-color 0.3s;
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
  color: var(--text-primary);
}

.auth-header h1 {
  color: var(--primary-color);
  margin-bottom: 10px;
}

.auth-header p {
  color: var(--text-secondary);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: var(--text-primary);
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--input-border);
  border-radius: 4px;
  font-size: 16px;
  background-color: var(--input-bg);
  color: var(--input-text);
  transition: border-color 0.3s, background-color 0.3s, color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: var(--primary-color);
}

button[type="submit"] {
  width: 100%;
  padding: 12px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button[type="submit"]:hover {
  background-color: var(--primary-hover);
}

.message {
  margin-top: 20px;
  padding: 12px;
  border-radius: 4px;
  text-align: center;
  font-weight: 500;
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  transition: background-color 0.3s, color 0.3s, border-color 0.3s;
}

.message.error {
  background-color: var(--error-bg);
  color: var(--error-text);
  border: 1px solid var(--error-border);
}

/* 主题切换按钮样式 */
.theme-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: var(--primary-color);
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s, transform 0.2s;
  z-index: 1000;
}

.theme-toggle:hover {
  background-color: var(--primary-hover);
  transform: scale(1.1);
}
</style>
