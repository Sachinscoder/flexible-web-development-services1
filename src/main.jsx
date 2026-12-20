import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import './styles.css';

const mode = import.meta.env.MODE;
const Router = mode === 'preview' ? MemoryRouter : mode === 'static' ? HashRouter : BrowserRouter;
createRoot(document.getElementById('root')).render(<Router><App /></Router>);
