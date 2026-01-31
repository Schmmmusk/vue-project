# Campus Runner Platform

![Campus Runner Screenshot](https://example.com/screenshot.png)

## Introduction

Campus Runner is a convenient service platform designed for college students. Users can post and accept various errand tasks on the platform, including but not limited to picking up packages, delivering documents, and shopping for others. The platform aims to help students complete daily tasks more efficiently while providing flexible part-time opportunities.

## Features

- **User Authentication**: Registration, login, and profile management
- **Task Management**: Create, browse, accept, and complete errand tasks
- **Order System**: Real-time tracking of order status (pending, in-progress, completed, etc.)
- **Notification Center**: Important operations and status change notifications
- **Campus Management**: Multi-campus task distribution and display
- **Finance Management**: Income statistics and withdrawal functions

## Tech Stack

- **Frontend**: Vue 3 + Vue Router + Pinia
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **UI Framework**: Element Plus
- **Build Tool**: Vite

## Requirements

- Node.js 16+
- MongoDB 6+
- npm 8+

## Installation & Running

1. Clone repo:
```bash
git clone https://github.com/your-repo/campus-runner.git
```

2. Change directory:
```bash
cd campus-runner
```

3. Install dependencies:
```bash
npm install
```

4. Start dev server:
```bash
npm run dev
```

5. Open:
[http://localhost:8080](http://localhost:8080)

## Project Structure

```
vue-project/
├── src/
│   ├── assets/          # Static assets
│   ├── components/      # Shared components
│   ├── router/          # Routing config
│   ├── stores/          # State management
│   ├── utils/           # Utility functions
│   ├── views/           # Page views
│   ├── App.vue          # Root component
│   └── main.js          # Entry file
├── public/              # Public assets
└── package.json         # Project config
```

## Build & Deployment

Production build:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory, ready to be deployed to any static file server.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://opensource.org/licenses/MIT)
