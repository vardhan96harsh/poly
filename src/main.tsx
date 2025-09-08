import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const ro = new ResizeObserver((entries) => {
  const workspaceRoot = window.parent.document.querySelector(
    '#workspace'
  ) as HTMLElement;

  if (workspaceRoot) {
    if (entries[0] && entries[0].target instanceof HTMLElement) {
      workspaceRoot.style.height = `${entries[0].target.offsetHeight}px`;
    }
  }
});

ro.observe(document.getElementById('root') as HTMLElement);
