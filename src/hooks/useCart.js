import { useState, useEffect, useMemo } from "react";

import { db } from "../data/db";

const useCart = () => {
  const initialCart = () => {
    const localStorageGet = localStorage.getItem("Cart");
    return localStorageGet ? JSON.parse(localStorageGet) : [];
  };

  const [data, setData] = useState(db);
  const [cart, setCart] = useState(initialCart);

  const addToCart = (item) => {
    const findGuitar = cart.findIndex((guitar) => guitar.id === item.id);

    if (findGuitar >= 0) {
      const updateCart = [...cart];
      updateCart[findGuitar].quantity++;
      setCart(updateCart);
    } else {
      item.quantity = 1;
      setCart([...cart, item]);
    }
  };

  useEffect(() => {
    localStorage.setItem("Cart", JSON.stringify(cart));
  }, [cart]);

  const remove = (id) => {
    setCart((prevCart) => prevCart.filter((guitar) => guitar.id !== id));
  };

  const increaseCount = (id) => {
    const updateQuantity = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      return item;
    });
    setCart(updateQuantity);
  };

  const decreaseCount = (id) => {
    const decreaseQuantity = cart.map((item) => {
      if (item.id === id) {
        if (item.quantity > 1) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }
      }
      return item;
    });
    setCart(decreaseQuantity);
  };

  const clearCart = (e) => {
    e.preventDefault();
    setCart([]);
  };

  const isEmpty = useMemo(() => cart.length === 0, [cart]);
  const totalToPay = () =>
    cart.reduce((total, item) => total + item.quantity * item.price, 0);

  return {
    addToCart,
    initialCart,
    data,
    cart,
    remove,
    decreaseCount,
    increaseCount,
    clearCart,
    isEmpty,
    totalToPay
  };
};

export default useCart;
