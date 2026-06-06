'use client'

import { createContext, useContext, useState } from "react";

type CartContextType = {
    count: number;
    addToCart: (qty: number) => void;
};

const CartContext = createContext<CartContextType>({ count: 0, addToCart: () => {} });

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [count, setCount] = useState(0);
    const addToCart = (qty: number) => setCount((c) => c + qty);
    return <CartContext.Provider value={{ count, addToCart }}>{children}</CartContext.Provider>;
};
