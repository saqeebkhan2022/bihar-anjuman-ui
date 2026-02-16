import "./App.css";
import Home from "./components/pages/Home";
import { Routes, Route, useLocation } from "react-router-dom"; // Added useLocation
import Navbar from "./components/pages/Navbar";
import Footer from "./components/pages/Footer";
import Login from "./components/pages/Login";

function App() {
  // Use the location hook to get the current URL
  const location = useLocation();

  // Define paths where you DON'T want the Navbar and Footer
  const hideHeaderFooter = location.pathname === "/login";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Only show Navbar if not on login page */}
      {!hideHeaderFooter && <Navbar />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      {/* Only show Footer if not on login page */}
      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

export default App;
