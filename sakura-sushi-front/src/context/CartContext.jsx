import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (plato) => {
    setCart((prevCart) => {
      const existe = prevCart.find((item) => item.id === plato.id);
      if (existe) {
        return prevCart.map((item) =>
          item.id === plato.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prevCart, { ...plato, cantidad: 1 }];
    });
  };

  // Nueva función para bajar cantidad (botón -)
  const decreaseQuantity = (id) => {
    setCart((prevCart) => {
      return prevCart.map(item => {
        if (item.id === id) {
          return { ...item, cantidad: item.cantidad - 1 };
        }
        return item;
      }).filter(item => item.cantidad > 0); // Si llega a 0, se borra
    });
  };

  // Nueva función para borrar todo el plato (botón basura)
  const deleteItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    // AGREGA clearCart AL VALUE
    <CartContext.Provider value={{ cart, addToCart, decreaseQuantity, deleteItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}