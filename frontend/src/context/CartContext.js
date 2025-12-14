import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartQty, setCartQty] = useState({});

  return (
    <CartContext.Provider
      value={{ cartItems, setCartItems, cartQty, setCartQty }}
    >
      {children}
    </CartContext.Provider>
  );
}
