<template>
  <div class="admin-page">
    <h2>标签管理</h2>
    <p>此页面用于管理平台标签，如任务标签、用户标签等。</p>
    <div class="card">
      <h3>功能列表</h3>
      <ul>
        <li><strong>标签列表</strong>：查看和编辑所有标签。</li>
        <li><strong>标签添加</strong>：添加新的标签。</li>
        <li><strong>标签分类</strong>：管理标签分类和层级。</li>
      </ul>
      <p class="note">后端接口部分留空，待后续与后端开发者对接后再编写。</p>
    </div>
    <div class="placeholder">
      <p>此处将显示标签管理界面。</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TagManagement'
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
