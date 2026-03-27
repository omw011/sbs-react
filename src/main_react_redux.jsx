import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { legacy_createStore as createStore } from 'redux';
import reducers from './ex070/counter_react_redux/reducers';
import { Provider } from 'react-redux'

const store = createStore(reducers);
const root = ReactDom.createRoot(document.getElementById('root'));

const listner = () => {
    root.render(
        <Provider store={store}>
            <App />
        </Provider>
    );
};

store.subscribe(listner);
listner();
