import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Guitar from "./components/Guitar";
import { db } from "./data/db";
import Header from "./components/Header";
import useCart from "./hooks/useCart";


function App() {

  const {
    addToCart,
    data,
    cart,
    remove,
    decreaseCount, 
    increaseCount,
    clearCart,
    totalToPay,
    isEmpty,
  } = useCart()


  return (
    <>
      <Header 
      cart={cart}
      remove={remove}
      increaseCount = {increaseCount}
      decreaseCount = {decreaseCount}
      clearCart = {clearCart}
      isEmpty = {isEmpty}
     totalToPay = {totalToPay}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
            {data.map( guitar => (
                <Guitar 
                  key={guitar.id}
                  guitar = {guitar}
                  addToCart = {addToCart}
                />
            ) )}
            
          
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5"  >
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
