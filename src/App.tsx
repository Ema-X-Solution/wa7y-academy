import { BrowserRouter } from 'react-router-dom';
import AppRouter from './app/router/AppRouter';
import { AppProviders } from './shared/providers/AppProviders';
import '@/i18n';

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AppProviders>
  );
}

export default App;
