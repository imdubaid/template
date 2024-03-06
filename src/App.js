import React from 'react';
import { Route, Routes } from 'react-router-dom';
// import './utilities/axios';

//pages
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AuthorizeRouter from './router/AuthorizeRouter';

const App = () => {
    return (
        <Header>
            <Routes>
                <Route path='/' element={<AuthorizeRouter />}>
                    <Route index element={<Dashboard />} />
                </Route>
            </Routes>
        </Header>
    );
};

export default App;
