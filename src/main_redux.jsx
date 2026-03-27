import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { legacy_createStore as createStore } from 'redux';
import reducers from './ex070/counter_redux/reducers';

const store = createStore(reducers);
const root = ReactDom.createRoot(document.getElementById('root'));

const listner = () => {
    root.render(
        <App store={store} />
    );
};

store.subscribe(listner);   // store 상태가 바뀌면 다시 렌더링
listner();
