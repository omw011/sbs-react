import React, { useState, useEffect } from 'react';
import axios from 'axios';

const R061_AxiosGet = () => {
    const [title, setTitle] = useState('');

    const getFetch = () => {
        axios.get('https://jsonplaceholder.typicode.com/todos/1')
            .then(response => {
                setTitle(response.data.title);
            });
    };

    useEffect(() => {
        getFetch();
    }, []);

    return (
        <div>
            <h3>{title}</h3>
        </div>
    );
};

export default R061_AxiosGet;