import React from 'react';
import ReactDOM from 'react-dom';
import "./index.css"
import App from './App'; // Thay 'App' bằng tên tệp hoặc đường dẫn đến thành phần gốc của ứng dụng

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);