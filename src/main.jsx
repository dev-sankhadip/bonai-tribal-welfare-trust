import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/global.css';
import { prerenderedRoutes } from './utils/seo.js';

const rootElement = document.getElementById('root');
const currentPath = window.location.pathname === '/'
  ? '/'
  : window.location.pathname.replace(/\/+$/, '');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (prerenderedRoutes.includes(currentPath)) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
