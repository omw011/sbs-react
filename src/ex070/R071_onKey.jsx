import React, { Component } from 'react';

class R071_onKey extends Component {
    onKey(event, e) {
        let val = e.target.value;
        console.log('event: ' + event + ", value: " + val);
    }
    render() {
        return (
            <>
                onKeyDown : <input type="text" onKeyDown={e => this.onKey("onKeyDown", e)} /><br />
                onKeyUp : <input type="text" onKeyUp={e => this.onKey("onKeyUp", e)} />
            </>
        );
    }
}

export default R071_onKey;