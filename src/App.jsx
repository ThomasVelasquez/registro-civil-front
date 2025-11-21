import { BrowserRouter } from 'react-router-dom';
import { RouterConfig } from './router/routes';

function App() {
  return (
    <BrowserRouter>
      <RouterConfig />
    </BrowserRouter>
  );
}

export default App;