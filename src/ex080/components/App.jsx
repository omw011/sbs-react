import React from 'react';
import '../../App.css';
import ReactRouter from './R089_ReactRouter'
import ReactRouter2 from './R089_ReactRouter2'
import { Route, Routes } from 'react-router-dom';

function App(props) {
  return (
    <div>
      <Routes>
        <Route exact path='/' element={<ReactRouter />} />
        <Route exact path='/route2' element={<ReactRouter2 />} />
      </Routes>
    </div>
  );
}

export default App;