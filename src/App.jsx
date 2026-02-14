import { BrowserRouter } from "react-router-dom";
import { useEffect, useState } from "react";
import AppRoutes from "./routes/AppRoutes";


function App() {
    const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
     <BrowserRouter>
      {/* مسؤول عن Routes فقط */}
      <AppRoutes products={products} />
    </BrowserRouter>
  );
}

export default App;