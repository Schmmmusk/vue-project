<template>
  <div class="admin-page">
    <h2>校区管理</h2>
    <p>此页面用于管理校园跑腿平台的校区信息。</p>
    <div class="card">
      <h3>功能列表</h3>
      <ul>
        <li><strong>校区列表</strong>：查看和编辑所有校区信息。</li>
        <li><strong>校区添加</strong>：添加新的校区。</li>
        <li><strong>校区配置</strong>：配置校区的跑腿规则和费用。</li>
      </ul>
      <p class="note">后端接口部分留空，待后续与后端开发者对接后再编写。</p>
    </div>
    <div class="placeholder">
      <p>此处将显示校区管理表格和表单。</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CampusManagement'
}
</script>

<style scoped>
.admin-page {
  padding: 20px;
}

.card {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.card h3 {
  margin-top: 0;
  color: #2c3e50;
}

.card ul {
  padding-left: 20px;
}

.card li {
  margin-bottom: 8px;
}

.note {
  margin-top: 15px;
  padding: 10px;
  background-color: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 4px;
  color: #856404;
}

.placeholder {
  padding: 40px;
  text-align: center;
  background-color: #e9ecef;
  border-radius: 8px;
  color: #6c757d;
}
</style>
