import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
function Home() {
const [products,setProducts]=useState([]);
const [loading ,setLoading]=useState(true);
const [error,setError]=useState(null)
useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then((data)=>{
    setProducts(data);
    setLoading(false);
    })
    .catch(()=>{
    setError("Failed to load");
    setLoading(false);
    })
},[])
console.log(products);

return (
    <div>
      {/* <h1>Ecommerce Products</h1> */}
    {loading ? (
        <p>Loading....</p>
    ): error ?(
        <p>{error}</p>
    ):(
        <div className="products">
        {products.map((product)=>(
        <ProductCard key={product.id} product={product}/>
        ))}

        </div>
    )}

    </div>

    );
    }
    




export default Home ;