import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './bootstrap';

import UserCreate from './pages/UserCreate';
import UserList from "./pages/UserList";

createRoot(document.getElementById('react-root')).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/create" element={<UserCreate />} />
        </Routes>
    </BrowserRouter>
);