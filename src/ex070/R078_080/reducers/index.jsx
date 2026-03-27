import { ACT } from '../actions';
import { combineReducers } from 'redux';

const initState = {
    strInStore: 'React',
};

const data = (state = initState, action) => {
    switch (action.type) {
        case ACT:
            return { strInStore: state.strInStore + '200' };
        default:
            return state;
    };
};

const Reducer = combineReducers({
    data,
});

export default Reducer;