import React, { Component } from 'react';
import cookie from 'react-cookies';

class R087_CookieRemove extends Component {
    componentDidMount() {
        const expires = new Date()
        expires.setMinutes(expires.getMinutes() + 60)
        cookie.save('userid', 'react200'
            , {
                path: '/',
                expires,
            }
        );
        setTimeout(() => {
            cookie.remove('userid', { path:'/' });
        }, 1000);
        setTimeout(() => {
            alert(cookie.load('userid'))
        }, 2000);
    }

    render() {
        return (
            <h3>쿠키 삭제</h3>
        );
    }
}

export default R087_CookieRemove;