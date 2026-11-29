import React from 'react';

import MainLayout from './components/layout/MainLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
    return (
        <MainLayout>
            <Dashboard />
        </MainLayout>
    );
}
