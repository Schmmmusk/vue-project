<template>
  <div class="order-list">
    <h2 class="page-title">我的订单</h2>
    
    <!-- 订单分类 -->
    <div class="order-tabs">
      <button 
        v-for="tab in tabs"
        :key="tab.value"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 订单列表 -->
    <div class="orders-container">
      <div class="empty" v-if="filteredOrders.length === 0">
        <p>暂无{{ activeTabLabel }}订单</p>
      </div>

      <div class="order-card" v-for="order in filteredOrders" :key="order.id">
        <div class="order-header">
          <span>订单编号：{{ order.id }}</span>
          <span class="order-status" :class="order.status">{{ statusLabels[order.status] }}</span>
        </div>

        <div class="order-content">
          <p class="order-title">{{ order.title }}</p>
          <p>{{ order.description }}</p>
        </div>

        <div class="order-footer">
          <div class="order-price">
            <span>金额：</span>
            <span class="price">￥{{ order.price }}</span>
          </div>
          <div class="order-actions">
            <button v-if="order.status === 'pending'" class="pay-btn">立即支付</button>
            <button v-if="order.status === 'delivering'" class="confirm-btn">确认收货</button>
            <button v-if="order.status !== 'completed'" class="cancel-btn">取消订单</button>
            <router-link to="/order/detail">
              <button class="detail-btn">查看详情</button>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderList',
  data() {
    return {
      activeTab: 'all',
      tabs: [
        { label: '全部', value: 'all' },
        { label: '待付款', value: 'pending' },
        { label: '待收货', value: 'delivering' },
        { label: '已完成', value: 'completed' },
        { label: '待处理', value: 'processing' }
      ],
      statusLabels: {
        pending: '待付款',
        delivering: '待收货',
        completed: '已完成',
        processing: '待处理',
        canceled: '已取消'
      },
      orders: [
        {
          id: '20230615001',
          title: '帮我取快递',
          description: '东区3栋快递站取包裹',
          price: 15,
          status: 'pending',
          createTime: '2023-06-15 10:30'
        },
        {
          id: '20230614003',
          title: '帮送文件',
          description: '行政楼508办公室',
          price: 20,
          status: 'delivering',
          createTime: '2023-06-14 14:15'
        },
        {
          id: '20230612005',
          title: '代买午餐',
          description: '西区食堂打包套餐',
          price: 25,
          status: 'completed',
          createTime: '2023-06-12 11:45'
        },
        {
          id: '20230610002',
          title: '其他代办',
          description: '图书馆还书',
          price: 10,
          status: 'processing',
          createTime: '2023-06-10 09:20'
        }
      ]
    }
  },
  computed: {
    activeTabLabel() {
      return this.tabs.find(t => t.value === this.activeTab)?.label || ''
    },
    filteredOrders() {
      if (this.activeTab === 'all') {
        return this.orders
      }
      return this.orders.filter(order => order.status === this.activeTab)
    }
  },
  methods: {
    cancelOrder(orderId) {
      console.log('取消订单:', orderId)
    },
    payOrder(orderId) {
      console.log('支付订单:', orderId)
    },
    confirmOrder(orderId) {
      console.log('确认收货:', orderId)
    }
  }
}
</script>

<style scoped>
.order-list {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.page-title {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 20px;
}

.order-tabs {
  display: flex;
  gap: 5px;
  margin-bottom: 20px;
  overflow-x: auto;
}

.order-tabs button {
  flex: 1;
  min-width: 80px;
  padding: 8px 5px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
}

.order-tabs button.active {
  background-color: #27ae60;
  color: white;
  border-color: #27ae60;
}

.empty {
  padding: 40px 0;
  text-align: center;
  color: #888;
}

.orders-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.order-card {
  background: white;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
}

.order-status {
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.order-status.pending {
  background-color: #f39c12;
  color: white;
}

.order-status.delivering {
  background-color: #3498db;
  color: white;
}

.order-status.completed {
  background-color: #2ecc71;
  color: white;
}

.order-status.processing {
  background-color: #9b59b6;
  color: white;
}

.order-content {
  margin-bottom: 15px;
}

.order-title {
  font-weight: bold;
  margin-bottom: 5px;
  color: #2c3e50;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-price {
  font-weight: bold;
}

.price {
  color: #e74c3c;
}

.order-actions {
  display: flex;
  gap: 8px;
}

.order-actions button {
  padding: 6px 12px;
  border-radius: 4px;
  border: none;
  font-size: 14px;
  cursor: pointer;
}

.pay-btn {
  background-color: #27ae60;
  color: white;
}

.confirm-btn {
  background-color: #3498db;
  color: white;
}

.cancel-btn {
  background-color: #fff;
  border: 1px solid #ddd !important;
  color: #333;
}

.detail-btn {
  background-color: #f39c12;
  color: white;
}
</style>
