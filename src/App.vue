<template>
  <div id="app" :class="theme">
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      theme: 'light' // 默认浅色主题
    }
  },
  created() {
    // 从localStorage读取保存的主题设置
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      this.theme = savedTheme
    } else {
      // 检查系统主题偏好
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      this.theme = prefersDark ? 'dark' : 'light'
    }
    this.applyTheme()
  },
  methods: {
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', this.theme)
      this.applyTheme()
    },
    applyTheme() {
      // 更新CSS变量
      const root = document.documentElement
      const theme = this.theme
      
      if (theme === 'dark') {
        root.style.setProperty('--bg-primary', '#121212')
        root.style.setProperty('--bg-secondary', '#1e1e1e')
        root.style.setProperty('--bg-tertiary', '#2d2d2d')
        root.style.setProperty('--text-primary', '#ffffff')
        root.style.setProperty('--text-secondary', '#cccccc')
        root.style.setProperty('--text-tertiary', '#aaaaaa')
        root.style.setProperty('--border-color', '#555555')
        root.style.setProperty('--primary-color', '#27ae60')
        root.style.setProperty('--primary-hover', '#2ecc71')
        root.style.setProperty('--error-bg', '#4a1f1f')
        root.style.setProperty('--error-text', '#ff6b6b')
        root.style.setProperty('--error-border', '#8b3a3a')
        root.style.setProperty('--error-color', '#e74c3c')
        root.style.setProperty('--error-hover', '#c0392b')
        root.style.setProperty('--warning-bg', '#5c4a00')
        root.style.setProperty('--warning-border', '#7a5f00')
        root.style.setProperty('--warning-text', '#ffd54f')
        root.style.setProperty('--sidebar-bg', '#1a252f')
        root.style.setProperty('--sidebar-text', '#ecf0f1')
        root.style.setProperty('--sidebar-hover', '#34495e')
        root.style.setProperty('--sidebar-active', '#27ae60')
        root.style.setProperty('--header-bg', '#1e1e1e')
        root.style.setProperty('--header-text', '#ffffff')
        root.style.setProperty('--content-bg', '#121212')
        root.style.setProperty('--content-text', '#ffffff')
        root.style.setProperty('--card-bg', '#1e1e1e')
        root.style.setProperty('--card-border', '#555555')
        root.style.setProperty('--input-bg', '#1e1e1e')
        root.style.setProperty('--input-border', '#555555')
        root.style.setProperty('--input-text', '#ffffff')
      } else {
        root.style.setProperty('--bg-primary', '#ffffff')
        root.style.setProperty('--bg-secondary', '#f8f9fa')
        root.style.setProperty('--bg-tertiary', '#e9ecef')
        root.style.setProperty('--text-primary', '#2c3e50')
        root.style.setProperty('--text-secondary', '#6c757d')
        root.style.setProperty('--text-tertiary', '#868e96')
        root.style.setProperty('--border-color', '#dee2e6')
        root.style.setProperty('--primary-color', '#27ae60')
        root.style.setProperty('--primary-hover', '#2ecc71')
        root.style.setProperty('--error-bg', '#f8d7da')
        root.style.setProperty('--error-text', '#721c24')
        root.style.setProperty('--error-border', '#f5c6cb')
        root.style.setProperty('--error-color', '#e74c3c')
        root.style.setProperty('--error-hover', '#c0392b')
        root.style.setProperty('--warning-bg', '#fff3cd')
        root.style.setProperty('--warning-border', '#ffeaa7')
        root.style.setProperty('--warning-text', '#856404')
        root.style.setProperty('--sidebar-bg', '#2c3e50')
        root.style.setProperty('--sidebar-text', '#ecf0f1')
        root.style.setProperty('--sidebar-hover', '#34495e')
        root.style.setProperty('--sidebar-active', '#27ae60')
        root.style.setProperty('--header-bg', '#f8f9fa')
        root.style.setProperty('--header-text', '#2c3e50')
        root.style.setProperty('--content-bg', '#ffffff')
        root.style.setProperty('--content-text', '#2c3e50')
        root.style.setProperty('--card-bg', '#ffffff')
        root.style.setProperty('--card-border', '#dee2e6')
        root.style.setProperty('--input-bg', '#ffffff')
        root.style.setProperty('--input-border', '#ddd')
        root.style.setProperty('--input-text', '#2c3e50')
      }
    }
  },
  provide() {
    return {
      theme: () => this.theme, // 使用函数确保每次获取最新值
      toggleTheme: this.toggleTheme
    }
  },
  watch: {
    theme() {
      // 当主题变化时，确保所有使用主题的组件都能更新
      this.$forceUpdate()
    }
  }
}
</script>

<style>
:root {
  /* 默认浅色主题变量 */
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --bg-tertiary: #e9ecef;
  --text-primary: #2c3e50;
  --text-secondary: #6c757d;
  --text-tertiary: #868e96;
  --border-color: #dee2e6;
  --primary-color: #27ae60;
  --primary-hover: #2ecc71;
  --error-bg: #f8d7da;
  --error-text: #721c24;
  --error-border: #f5c6cb;
  --error-color: #e74c3c;
  --error-hover: #c0392b;
  --warning-bg: #fff3cd;
  --warning-border: #ffeaa7;
  --warning-text: #856404;
  --sidebar-bg: #2c3e50;
  --sidebar-text: #ecf0f1;
  --sidebar-hover: #34495e;
  --sidebar-active: #27ae60;
  --header-bg: #f8f9fa;
  --header-text: #2c3e50;
  --content-bg: #ffffff;
  --content-text: #2c3e50;
  --card-bg: #ffffff;
  --card-border: #dee2e6;
  --input-bg: #ffffff;
  --input-border: #ddd;
  --input-text: #2c3e50;
}

html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s, color 0.3s;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  height: 100%;
}

#app.light {
  /* 浅色主题已通过:root变量定义 */
}

#app.dark {
  /* 深色主题已通过:root变量定义 */
}
</style>
