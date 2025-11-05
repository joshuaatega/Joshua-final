import "boostrap/dist/css/boostrap.min.css";
import "./App.css";
import Manu from "./components/menu";
import {BrowserRouter, Routes, Route, } from "react-router";
import Category from "./pages/order";
import Customer from "./pages/order";
import Order from "./pages/orderItem";
import Orderitem from "./pages/payment";
import Shoe from "./pages/product";
import Menu from "./pages/Home";

function App() {
  
  return (

      <div className="App-content">
        <BrowserRouter>
        <Menu/>
        <Routes>
          <Route path="Category" element = {<Category/>}/>
            <Route path="Customer" element = {<Customer/>}/>
          <Route path="Order" element ={<Order/>}/>
            <Route path="Orderitem" element = {<Orderitem/>}/>
              <Route path="Shoe" element = {<Shoe/>}/>

        </Routes>
        </BrowserRouter>

      </div>
                
  )
}


export default App
