import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importando seus componentes (Verifique se os nomes das pastas estão iguais)
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';

// Importando suas páginas
import Home from './pages/Home';
import Historia from './pages/Historia';
import Habilidades from './pages/Habilidades';
import Skins from './pages/Skins';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar aparece em todas as telas */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/historia" element={<Historia />} />
        <Route path="/habilidades" element={<Habilidades />} />
        <Route path="/skins" element={<Skins />} />
      </Routes>

      {/* Footer aparece em todas as telas */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;