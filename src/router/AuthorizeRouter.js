import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const AuthorizeRouter = () => {
    return (
        // <AuthorizationProvider>
        <Navbar>
            <Outlet />
        </Navbar>
        // </AuthorizationProvider>
    );
};

export default AuthorizeRouter;
