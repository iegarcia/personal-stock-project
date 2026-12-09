import { HashRouter, Route, Routes } from "react-router-dom";
import { Container } from "react-bootstrap";

import Home from "./views/Home";
import AddProduct from "./views/AddProduct";
import Search from "./views/Search";
import ProductDetails from "./views/ProductDetails";

function App() {
  return (
    <>
      <HashRouter>
        {/* <AppNavbar /> */}
        <Container>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route
              path="/product/:barcode"
              element={<ProductDetails />}
            ></Route>
            <Route path="/add" element={<AddProduct />}></Route>
            <Route path="/search" element={<Search />}></Route>
          </Routes>
        </Container>
      </HashRouter>
    </>
  );
}

export default App;
