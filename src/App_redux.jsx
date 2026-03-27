import React from 'react';
import './App.css';
// import ChildComponent from './ex070/R078_080/StrAddButton';
// import ChildComponent from './ex070/R081_083/StrAddButton';
import Counter from './ex070/counter_react_redux/MyCounter';
import 'bootstrap/dist/css/bootstrap.css';
// import { connect } from 'react-redux';

function App(props) {
  return (
    <div>
      {/* <h1>React Study</h1> */}
      {/* <span>{props.store.getState().data.strInStore}</span><br /> */}
      {/* <span>{props.strInApp}</span><br />
      <ChildComponent appProp=", world" /> */}
      {/* <Counter store={props.store} /> */}
      <Counter />
    </div>
  );
}

// const mapStateToProps = (state, props) => {
//   console.log('Props from main: ' + props.mainProp);
//   console.log('state.data.strInStore: ' + state.data.strInStore);
//   return {
//     strInApp: state.data.strInStore,
//   }
// };
// App = connect(mapStateToProps, null)(App);

export default App;