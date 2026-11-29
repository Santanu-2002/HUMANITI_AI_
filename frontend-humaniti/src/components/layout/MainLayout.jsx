import React from 'react';

import Footer from './Footer.jsx';
import Header from './Header.jsx';

export default function MainLayout({ children }) {
    return (
        <>
            <Header />
            <main>{children}</main>
            <Footer />
        </>
    );
}
