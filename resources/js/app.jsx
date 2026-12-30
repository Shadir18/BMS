import { createRoot } from "react-dom/client";

import './bootstrap';

import UserCreate from './pages/UserCreate';

createRoot(document.getElementById('react-root')).render(
    <UserCreate />
);