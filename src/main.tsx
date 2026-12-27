import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const app = <React.StrictMode><App /></React.StrictMode>;

// Homepage markup is pre-rendered for SEO only (data-prerender="replace"): render it fresh
// on the client so the live experience stays exactly as before. SEO pages keep hydration.
if (root.hasChildNodes() && root.dataset.prerender !== 'replace') ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
