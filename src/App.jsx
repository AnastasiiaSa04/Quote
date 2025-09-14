import { Provider } from 'react-redux';
import { store } from './store';
import Quote from './components/quote';
import './App.css'; 

function App() {
  return (
    <Provider store={store}>
      <div className="app_container">
        <h1>Random Quote</h1>
        <Quote />
      </div>
    </Provider>
  );
}

export default App;

