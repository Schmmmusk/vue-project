<template>
  <div class="admin-container">
    <!-- 侧边栏 -->
    <div class="sidebar">
      <div class="sidebar-header">
        <h2>后台管理</h2>
        <p>校园跑腿平台</p>
      </div>
      <nav class="sidebar-nav">
        <ul>
          <li>
            <router-link to="/admin/user-management" active-class="active">
              <span class="icon">👤</span> 用户管理
            </router-link>
            <ul class="submenu">
              <li><router-link to="/admin/user-management?type=mini">小程序账户</router-link></li>
              <li><router-link to="/admin/user-management?type=admin">管理员账户</router-link></li>
              <li><router-link to="/admin/user-management?type=apply">跑腿申请</router-link></li>
            </ul>
          </li>
          <li>
            <router-link to="/admin/fund-management" active-class="active">
              <span class="icon">💰</span> 资金管理
            </router-link>
            <ul class="submenu">
              <li><router-link to="/admin/fund-management?type=wallet">钱包管理</router-link></li>
              <li><router-link to="/admin/fund-management?type=withdraw">提现</router-link></li>
              <li><router-link to="/admin/fund-management?type=detail">资金明细</router-link></li>
            </ul>
          </li>
          <li>
            <router-link to="/admin/order-appeal" active-class="active">
              <span class="icon">📋</span> 订单管理与申诉
            </router-link>
          </li>
          <li>
            <router-link to="/admin/system-monitor" active-class="active">
              <span class="icon">📊</span> 系统监控
            </router-link>
          </li>
          <li>
            <router-link to="/admin/campus-management" active-class="active">
              <span class="icon">🏫</span> 校区管理
            </router-link>
          </li>
          <li>
            <router-link to="/admin/tag-management" active-class="active">
              <span class="icon">🏷️</span> 标签管理
            </router-link>
          </li>
        </ul>
      </nav>
      <div class="sidebar-footer">
        <button @click="logout">退出登录</button>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <div class="content-header">
        <h3>后台管理</h3>
        <div class="header-right">
          <div class="user-info">
            管理员：admin
          </div>
          <!-- 主题切换按钮 -->
          <button class="theme-toggle" @click="toggleTheme" :title="currentTheme === 'light' ? '切换到深色模式' : '切换到浅色模式'">
            {{ currentTheme === 'light' ? '🌙' : '☀️' }}
          </button>
        </div>
      </div>
      <div class="content-body">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Admin',
  inject: ['theme', 'toggleTheme'],
  computed: {
    currentTheme() {
      return this.theme ? this.theme() : 'light'
    }
  },
  methods: {
    logout() {
      // 退出登录，跳转到登录页面
      this.$router.push('/auth')
    }
  }
}
</script>

<style scoped>
.admin-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: 250px;
  background-color: var(--sidebar-bg);
  color: var(--sidebar-text);
  display: flex;
  flex-direction: column;
  transition: background-color 0.3s, color 0.3s;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
  text-align: center;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: var(--primary-color);
}

.sidebar-header p {
  margin: 5px 0 0;
  font-size: 0.9rem;
  color: var(--text-tertiary);
}

.sidebar-nav {
  flex: 1;
  padding: 20px 0;
  overflow-y: auto;
}

.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-nav > ul > li {
  margin-bottom: 5px;
}

.sidebar-nav a {
  display: block;
  padding: 12px 20px;
  color: var(--sidebar-text);
  text-decoration: none;
  transition: background-color 0.3s, color 0.3s;
}

.sidebar-nav a:hover {
  background-color: var(--sidebar-hover);
}

.sidebar-nav a.active {
  background-color: var(--sidebar-active);
  color: white;
}

.sidebar-nav .icon {
  margin-right: 10px;
}

.submenu {
  padding-left: 30px;
  background-color: var(--bg-tertiary);
}

.submenu li {
  margin: 0;
}

.submenu a {
  padding: 8px 20px;
  font-size: 0.9rem;
  color: var(--text-tertiary);
}

.submenu a:hover {
  background-color: var(--sidebar-hover);
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid var(--border-color);
}

.sidebar-footer button {
  width: 100%;
  padding: 10px;
  background-color: var(--error-color, #e74c3c);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.sidebar-footer button:hover {
  background-color: var(--error-hover, #c0392b);
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.content-header {
  padding: 20px;
  background-color: var(--header-bg);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background-color 0.3s, border-color 0.3s;
}

.content-header h3 {
  margin: 0;
  color: var(--header-text);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-info {
  color: var(--text-secondary);
}

/* 主题切换按钮样式 */
.theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--primary-color);
  color: white;
  border: none;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s, transform 0.2s;
}

.theme-toggle:hover {
  background-color: var(--primary-hover);
  transform: scale(1.1);
}

.content-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: var(--content-bg);
  color: var(--content-text);
  transition: background-color 0.3s, color 0.3s;
}
</style>
