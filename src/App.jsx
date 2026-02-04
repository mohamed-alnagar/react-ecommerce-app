import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      {/* Wrapper for main content */}
      <div className="main-content">
        <AppRoutes />
      </div>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;
