# 校园跑腿平台 - 后端服务

![校园跑腿平台截图](https://example.com/screenshot.png)

## 项目介绍

校园跑腿平台是一款为大学生设计的便捷服务平台，用户可以在平台上发布和接受各类跑腿任务，包括但不限于取快递、送文件、代购物品等。平台旨在帮助学生们更高效地完成日常事务，同时提供一个灵活的兼职机会。

## 主要功能

- **用户认证**：注册登录、个人信息管理
- **任务管理**：创建、浏览、接受和完成跑腿任务
- **订单系统**：实时跟踪订单状态（待付款、进行中、已完成等）
- **通知中心**：重要操作和状态变更通知
- **校区管理**：多校区任务分发和显示
- **资金管理**：收入统计和提现功能

## 技术栈

- **前端**：Vue 3 + Vue Router + Pinia
- **后端**：Node.js + Express
- **数据库**：MongoDB
- **UI框架**：Element Plus
- **构建工具**：Vite

## 开发环境需求

- Node.js 16+
- MongoDB 6+
- npm 8+

## 安装与运行

1. 克隆仓库：
```bash
git clone https://github.com/your-repo/campus-runner.git
```bash
2. 进入项目目录：
```bash
cd campus-runner
```
3. 安装依赖：
```bash
npm install
```

```bash
4. 启动开发服务器：
```bash
npm run dev
```

5. 访问：
[http://localhost:8080](http://localhost:8080)

## 项目结构

```
vue-project/
├── src/
│   ├── assets/          # 静态资源
│   ├── components/      # 公共组件
│   ├── router/          # 路由配置
│   ├── stores/          # 状态管理
│   ├── utils/           # 工具函数
│   ├── views/           # 页面视图
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
├── public/              # 公共资源
└── package.json         # 项目配置
```

## 构建与部署

生产环境构建：
```bash
npm run build
```

构建产物会生成在 `dist` 目录，可直接部署到任何静态文件服务器。

## 贡献指南

欢迎提交Pull Request。对于重大变更，请先开Issue讨论。

## 许可证

[MIT](https://opensource.org/licenses/MIT)
