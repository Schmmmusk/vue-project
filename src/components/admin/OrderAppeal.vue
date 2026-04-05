<template>
  <div class="admin-page">
    <h2>订单管理与申诉</h2>
    <p>此页面用于管理订单和处理用户申诉。</p>
    <div class="card">
      <h3>功能列表</h3>
      <ul>
        <li><strong>订单管理</strong>：查看、搜索和编辑订单。</li>
        <li><strong>申诉处理</strong>：处理用户对订单的申诉。</li>
        <li><strong>订单统计</strong>：查看订单数据统计。</li>
      </ul>
      <p class="note">后端接口部分留空，待后续与后端开发者对接后再编写。</p>
    </div>
    <div class="placeholder">
      <p>此处将显示订单列表和申诉处理界面。</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderAppeal'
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
