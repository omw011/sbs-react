import React, { useState, useEffect } from 'react';

const R059_FuncFetch = () => {
    const [title, setTitle] = useState('');

    // useEffect(() => {
    //     const getFetch = async () => {
    //         const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    //         const body = await response.json();
    //         setTitle(body.title);
    //     }
    //     getFetch();
    // }, []);

    // useEffect(() => {
    //     const getFetch = () => {
    //         const response = fetch('https://jsonplaceholder.typicode.com/todos/1')
    //         .then(response => {
    //             return response.json();
    //         }).then(json => {
    //             setTitle(json.title);
    //         })
    //     }
    //     getFetch();
    // }, []);

    useEffect(() => {
        const response = fetch('https://jsonplaceholder.typicode.com/todos/1')
            .then(response => {
                return response.json();
            }).then(json => {
                setTitle(json.title);
            })
    }, []);

    return (
        <div>
            {title};
        </div>
    );
};

export default R059_FuncFetch;