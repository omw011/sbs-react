import React from 'react';
import { connect } from 'react-redux';
import { increase, decrease } from './actions'

const MyCounter = (props) => {
    let count = props.count;
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={props.addNumber}>+1</button>
            <button onClick={props.subNumber}>-1</button>
        </div>
    );
};


let mapStateToProps = (state, props) => {
    return {
        count: state.data.count,
    };
};

let mapDispatchToProps = (dispatch, props) => {
    return {
        addNumber: () => dispatch(increase()),
        subNumber: () => dispatch(decrease()),
    };
};

let Counter = connect(mapStateToProps, mapDispatchToProps)(MyCounter);

export default Counter;