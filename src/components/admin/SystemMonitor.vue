<template>
  <div class="admin-page">
    <h2>系统监控</h2>
    <p>此页面用于监控系统运行状态和性能指标。</p>
    <div class="card">
      <h3>监控指标</h3>
      <ul>
        <li><strong>服务器状态</strong>：CPU、内存、磁盘使用率。</li>
        <li><strong>网络流量</strong>：实时网络请求和响应时间。</li>
        <li><strong>用户活跃度</strong>：在线用户数和操作日志。</li>
        <li><strong>错误日志</strong>：系统错误和异常监控。</li>
      </ul>
      <p class="note">后端接口部分留空，待后续与后端开发者对接后再编写。</p>
    </div>
    <div class="placeholder">
      <p>此处将显示系统监控图表和实时数据。</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SystemMonitor'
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
