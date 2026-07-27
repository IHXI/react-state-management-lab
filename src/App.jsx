// src/App.jsx
import './App.css'
import { useState } from "react";

function App() {
  const initialState = [
  {
    id: 1,
    name: "Black T shirt",
    price: 5
  },
  {
    id: 2,
    name: "Hanger Set",
    price: 8
  },
  {
    id: 3,
    name: "Thoub",
    price: 12
  },
  {
    id: 4,
    name: "Computer Bag",
    price: 20
  },
  {
    id: 5,
    name: "Couch",
    price: 50
  },
  {
    id: 6,
    name: "Gaming Chair",
    price: 70
  }
]

const[products, setProducts] = useState(initialState)
const[shoppingCart, setShoppingCart] = useState([])
const[availableBalance, setAvailableBalance] = useState(100)
const [warningMessage, setWarningMessage] = useState("")

const handleAddToCart = (clicked) => {
 
  const remainingProducts = products.filter((product) => {
    return product !== clicked 
  }) 

  if (availableBalance > clicked.price){
    setProducts(remainingProducts)
    setShoppingCart([...shoppingCart, clicked])
    setAvailableBalance(availableBalance - clicked.price)
  }else{
    {setWarningMessage('Insufficient funds. Your balance is too low to purchase this item')}
  }
}

const handleRemoveFromShoppingCart = (clicked) => {
  const updatedShoppingCart = shoppingCart.filter(
    (item) => item !== clicked
  );
  
  setShoppingCart(updatedShoppingCart);
  setProducts([...products, clicked]);
  setAvailableBalance(availableBalance + clicked.price);
  setWarningMessage("");
};

  return (
    <div>
    <h1>Zaids Closet</h1>
    <h2>Your Balance: {availableBalance}</h2>
    <hr />
    {products.map((product)=>(
      <div>
      <h2>{product.name}</h2>
      <h2>Price: {product.price}</h2>
      <button onClick ={()=>{handleAddToCart(product)}}>Add {product.name} to shopping cart</button>
      <hr />
      </div>
    ))}
    <h1>Shopping cart</h1>
    <h1>available Balance: {availableBalance} </h1>

    {shoppingCart.map((item) =>(
      <div>
      <p>{warningMessage}</p>
      <h2>{item.name}</h2>
      <h2>{item.price}</h2>
      <button onClick={()=>{handleRemoveFromShoppingCart(item)}}>Remove item</button>

      </div>
    ))}
    
    </div>
  );
}

export default App
