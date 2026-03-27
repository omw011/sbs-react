import React, { Component } from 'react';
import { Consumer } from './R077_ContextApi';

class ContextChildren extends Component {
    render() {
        return (
            <Consumer>
                {value =>
                    <button onClick={e => value.setStateFunc("React")}>
                        {value.name}_button
                    </button>
                }
            </Consumer>
        );
    }
}

export default ContextChildren;