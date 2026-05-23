import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './App.css';
import Navbar    from './boilerplate/Navbar';
import Container from './boilerplate/Container';

/* ── Scroll to top on every route change ── */
function ScrollRestoration() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="App">
      <ScrollRestoration />
      <Navbar />
      <main className="main-content">
        <Container />
      </main>
    </div>
  );
}

export default App;