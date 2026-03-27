import React from 'react';
import { Link } from 'react-router-dom';

const R089_ReactRouter = () => {
    return (
        <>
            <h1>path='/'</h1>
            <h3>R089_reactRouter</h3>
            <Link to={'/route2'}>ReactRouter2</Link>
        </>
    );
};

export default R089_ReactRouter;