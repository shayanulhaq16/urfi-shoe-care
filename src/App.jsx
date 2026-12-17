import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./home/Home"
import Products from "./pages/Products";
import Layout from "./layout/Layout";
import ProductDetails from "./pages/ProductDetails";
import "./styles/App.css"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/productdetail" element={<ProductDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
