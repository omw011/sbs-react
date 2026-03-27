import React, { Component } from 'react';

class R033_ReturnMap extends Component {
    render() {
        const element_Array = ["react", "200", "Array map"];
        return (
            <ul>
                {element_Array.map((val) => <li key={val}>{val}</li>)}
            </ul>
        );
    }
}

export default R033_ReturnMap;