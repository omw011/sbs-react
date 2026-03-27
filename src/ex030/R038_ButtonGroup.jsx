import React, { Component } from 'react';
import { Button, ButtonGroup } from 'reactstrap'

class R038_ButtonGroup extends Component {
    constructor(props) {
        super(props);
        this.state = { number: 10 }
    }

    move = (type, e) => {
        switch (type) {
            case 'Minus':
                this.setState({number: --this.state.number});
                break;
            case 'Reset':
                this.setState({number: 0});
                break;
            case 'Plus':
                this.setState({number: ++this.state.number});
                break;
        }
    }
    
    render() {
        return (
            <div style={{ padding: "0px" }}>
                <ButtonGroup style={{ padding: "0px" }}>
                    <Button onClick={e => this.move('Minus')}>-</Button>
                    <Button onClick={e => this.move('Reset')}>Reset</Button>
                    <Button onClick={e => this.move('Plus')}>+</Button>
                </ButtonGroup>
                <br />{this.state.number}
            </div>
        );
    }
}

export default R038_ButtonGroup;