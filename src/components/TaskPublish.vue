<template>
  <div class="task-publish">
    <h2 class="page-title">发布新任务</h2>
    
    <!-- 任务类型选择 -->
    <div class="task-type-selector">
      <button 
        v-for="type in taskTypes" 
        :key="type.value"
        :class="{ active: activeType === type.value }"
        @click="activeType = type.value"
      >
        {{ type.label }}
      </button>
    </div>

    <!-- 任务表单 -->
    <form class="task-form">
      <div class="form-group">
        <label>任务描述</label>
        <textarea v-model="task.description" placeholder="详细描述您的需求..."></textarea>
      </div>

      <div class="form-group">
        <label>开始地点</label>
        <input type="text" v-model="task.from" placeholder="请输入取件/起始地点">
      </div>

      <div class="form-group">
        <label>送达地点</label>
        <input type="text" v-model="task.to" placeholder="请输入送达地点">
      </div>

      <div class="form-group">
        <label>悬赏报酬（元）</label>
        <input type="number" v-model.number="task.reward" min="1">
      </div>

      <div class="form-group">
        <label>期望开始时间</label>
        <input type="datetime-local" v-model="task.startTime">
      </div>

      <div class="notice">
        <p>⚠️ 请确保发布的信息真实有效，平台会对违规信息进行处理</p>
      </div>

      <div class="price-preview">
        <span>预计支付总额:</span>
        <span class="price">￥{{ totalPrice }}</span>
      </div>

      <button type="button" class="publish-btn" @click="publishTask">立即发布</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'TaskPublish',
  data() {
    return {
      activeType: 'fetch',
      taskTypes: [
        { label: '帮我取', value: 'fetch' },
        { label: '帮我送', value: 'deliver' },
        { label: '帮我买', value: 'buy' },
        { label: '其他', value: 'other' }
      ],
      task: {
        description: '',
        from: '',
        to: '',
        reward: 10,
        startTime: ''
      }
    }
  },
  computed: {
    totalPrice() {
      // 简单计算：报酬+平台服务费
      return (this.task.reward + 2).toFixed(2)
    }
  },
  methods: {
    publishTask() {
      console.log('发布任务', {
        type: this.activeType,
        ...this.task
      })
    }
  }
}
</script>

<style scoped>
.task-publish {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.page-title {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 20px;
}

.task-type-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.task-type-selector button {
  flex: 1;
  padding: 10px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.task-type-selector button.active {
  background-color: #27ae60;
  color: white;
  border-color: #27ae60;
}

.task-form {
  background: white;
  padding: 20px;
  border-radius: 8px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #2c3e50;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.form-group textarea {
  height: 80px;
}

.notice {
  margin: 20px 0;
  padding: 10px;
  background-color: #fff9e6;
  border-radius: 4px;
  color: #e67e22;
  font-size: 14px;
}

.price-preview {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0;
  font-size: 18px;
}

.price {
  color: #27ae60;
  font-weight: bold;
}

.publish-btn {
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

.publish-btn:hover {
  background-color: #2ecc71;
}
</style>
