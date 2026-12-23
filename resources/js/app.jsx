import './bootstrap';
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';

const container = document.getElementById('react-root');
if (container) {
    createRoot(container).render(<App />);
}
