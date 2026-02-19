import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Detail } from './pages/Detail';
import { Favorites } from './pages/Favorites';
import { ScrollToTop } from './components/ScrollToTop';
import { ThemeToggle } from './components/ThemeToggle';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <ThemeToggle />
        {/* Navegación flotante */}
        <nav className="fixed bottom-4 right-4 z-50">
          <Link
            to="/favorites"
            className="block bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors font-medium"
          >
            ❤️ Favoritos
          </Link>
        </nav>

        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:mediaType/:id" element={<Detail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;