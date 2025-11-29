# 表情包生成器 (Meme Generator)

一个基于 React + Vite 的表情包生成器，支持图片上传、文字编辑、拖拽定位和下载功能。

## 功能特点

- 📷 **图片上传** - 支持点击或拖拽上传图片（JPG, PNG, GIF, WEBP）
- ✏️ **文字编辑** - 添加多个文字，支持多行输入
- 🎨 **文字样式** - 白色填充 + 黑色描边，经典表情包风格
- 📏 **大小调整** - 使用滑块调整文字大小（16px - 120px）
- 🖱️ **拖拽定位** - 在画布上拖拽文字到任意位置
- 📥 **一键下载** - 导出为 PNG 图片

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 技术栈

- React 18
- Vite 5
- HTML5 Canvas API
- 纯 CSS 样式

## 使用说明

1. 点击上传区域或拖拽图片到上传区
2. 在右侧文字编辑区输入想要添加的文字
3. 使用滑块调整文字大小
4. 在画布上拖拽文字到合适位置
5. 点击「下载表情包」按钮保存图片

## 项目结构

```
src/
├── App.jsx                 # 主应用组件
├── main.jsx               # 入口文件
├── components/
│   ├── ImageUpload.jsx    # 图片上传组件
│   ├── TextEditor.jsx     # 文字编辑组件
│   └── MemeCanvas.jsx     # 画布渲染组件
└── styles/
    └── App.css            # 全局样式
```

## License

MIT

