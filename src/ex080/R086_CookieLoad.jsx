import React, { Component } from 'react';
import cookie from 'react-cookies';

class R086_CookieLoad extends Component {

    componentDidMount() {
        const expires = new Date();
        expires.setMinutes(expires.getMinutes() + 60);
        cookie.save('userid', 'react200'
            , {
            path: '/',
            expires,
            }
        );
        setTimeout(() => {
            alert(cookie.load('userid'))
        }, 1000);
    }

    render() {
        return (
            <h3>쿠키 불러오기</h3>
        );
    }
}

export default R086_CookieLoad;