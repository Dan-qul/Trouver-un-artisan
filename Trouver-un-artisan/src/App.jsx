import {Routes, Route} from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Artisans from ". /pages/Artisans.jsx";
import ArtisanPage from "./pages/ArtisanPage.jsx";


function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artisans" element={<Artisans />} />
        <Route path="/artisan/:id" element={<ArtisanPage />} />
        <Route path="*" element={<h2>Page non trouvée</h2>} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;