import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <Navbar />
      <div className="main-content">
        <Outlet /> {/* Home, ProductDetails, SearchResults */}
      </div>
      <Footer />
    </>
  );
}

export default MainLayout;
