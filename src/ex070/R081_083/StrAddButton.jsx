import React, { Component } from 'react';
import { add } from './actions';
import { connect } from 'react-redux';

class StrAddButton extends Component {

    // addString = () => {
    //     this.props.store.dispatch(add());
    // };

    render() {
        return (
            <input value='Add200' type="button" onClick={this.props.addString} />
        );
    }
}

let mapDispatchToProps = (dispatch, props) => {
    console.log('Props from App.js in mapDispatchToProps: ' + props.appProp)
    return {
        addString: () => dispatch(add())
    };
};

StrAddButton = connect(null, mapDispatchToProps)(StrAddButton);

export default StrAddButton;