import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RoomsPage from "./pages/RoomsPage";
import Contact from "./pages/Contact";
import ApartmentDetails from "./pages/ApartmentDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appartements/:id" element={<ApartmentDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
