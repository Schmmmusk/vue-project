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
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      message: '',
      isError: false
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
  background-color: #f8f9fa;
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
  color: #2c3e50;
}

.auth-header h1 {
  color: #27ae60;
  margin-bottom: 10px;
}

.auth-header p {
  color: #6c757d;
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

.message {
  margin-top: 20px;
  padding: 12px;
  border-radius: 4px;
  text-align: center;
  font-weight: 500;
}

.message.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}
</style>
