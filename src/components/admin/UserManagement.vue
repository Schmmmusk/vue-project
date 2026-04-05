<template>
  <div class="admin-page">
    <h2>用户管理</h2>
    <p>此页面用于管理用户账户，包括小程序账户、管理员账户和跑腿申请。</p>
    <div class="card">
      <h3>功能列表</h3>
      <ul>
        <li><strong>小程序账户</strong>：查看和管理小程序用户账户。</li>
        <li><strong>管理员账户</strong>：管理后台管理员账户。</li>
        <li><strong>跑腿申请</strong>：处理用户提交的跑腿申请。</li>
      </ul>
      <p class="note">后端接口部分留空，待后续与后端开发者对接后再编写。</p>
    </div>
    <div class="placeholder">
      <p>此处将显示用户管理表格和数据。</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserManagement'
}
</script>

<style scoped>
.admin-page {
  padding: 20px;
}

.card {
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  transition: background-color 0.3s, border-color 0.3s;
}

.card h3 {
  margin-top: 0;
  color: var(--text-primary);
}

.card ul {
  padding-left: 20px;
}

.card li {
  margin-bottom: 8px;
  color: var(--text-secondary);
}

.note {
  margin-top: 15px;
  padding: 10px;
  background-color: var(--warning-bg);
  border: 1px solid var(--warning-border);
  border-radius: 4px;
  color: var(--warning-text);
}

.placeholder {
  padding: 40px;
  text-align: center;
  background-color: var(--bg-tertiary);
  border-radius: 8px;
  color: var(--text-secondary);
  transition: background-color 0.3s, color 0.3s;
}
</style>
