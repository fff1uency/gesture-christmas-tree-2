import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
// 不用 StrictMode：开发环境会双跑 effect，MediaPipe 的 wasm 模块不支持重复初始化
// （会报 Module.arguments has been replaced 并中止），生产构建行为不受影响。
root.render(<App />);