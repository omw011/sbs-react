import React, { Component } from 'react';

class R068_onMouseMove extends Component {
    mouseMove(tag) {
        console.log('TAG: ' + tag);
    }
    render() {
        return (
            <>
                <div onMouseMove={e => this.mouseMove("div")}>
                    <h3>DIV on MouseMove</h3>
                </div>
                <input type ="text" onMouseMove={e => this.mouseMove("input")} />
                <select onMouseMove={e => this.mouseMove("select")}>
                    <option value="react">react</option>
                    <option value="200">200</option>
                </select>
            </>
        );
    }
}

export default R068_onMouseMove;