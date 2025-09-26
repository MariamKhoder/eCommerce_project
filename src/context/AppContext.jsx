import React, { createContext, useState, useContext } from 'react';
const AppContext = createContext();
export const AppContextProvider = ({ children }) => {

    const [cartCount, setCartCount] = useState(0); 
    const [favCount, setFavCount] = useState(0); 
    const [favorites, setFavorites] = useState([]); 
    const addToCart = () => {
        setCartCount(prevCount => prevCount + 1);
    };
    const toggleFavorite = (productId) => {
        setFavorites(prevFavorites => {
            if (prevFavorites.includes(productId)) {
                setFavCount(prevCount => prevCount - 1);
                return prevFavorites.filter(id => id !== productId);
            } else {
                setFavCount(prevCount => prevCount + 1);
                return [...prevFavorites, productId];
            }
        });
    };
    const isFavorite = (productId) => favorites.includes(productId);
    

    //cart context
  const [cart, setCart] = useState([]);
  const addToCartbtn = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };
 const deleteHandler = (id) =>{
    setCart(prevCart => prevCart.filter(product => product.id !== id));
 }
 const totalPrice = ()=>{
    let total = 0;
    cart.forEach(function(product) {
        total+=product.price*product.quantity;
    });
    let res = Math.round(total * 100) / 100; 
    return res;
 }

 const tax = ()=>{
    let coast = totalPrice();
    let taxCoast = (coast*2)/100;
    let finalTax = Math.floor(taxCoast);
    return finalTax;
 }

let increase = (id) => {
  setCart(prevProducts =>
    prevProducts.map(product =>
      product.id === id
        ? { ...product, quantity: product.quantity + 1 }
        : product
    )
  );
};
 
let decrease = (id) => {
setCart(prevProducts => {
    const updated = prevProducts.map(product =>
      product.id === id
        ? { ...product, quantity: product.quantity - 1 }
        : product
    );
    const target = updated.find(p => p.id === id);
    if (target && target.quantity <= 0) {
      deleteHandler(id); 
      return prevProducts.filter(p => p.id !== id); 
    }
    return updated;
  });
  
};

let totalQuantity=()=>{
    let total=0;
    cart.forEach(function(product) {
        total+=product.quantity;
    });
    return total;
}

    return (
        <AppContext.Provider 
            value={{ 
                cartCount, 
                favCount, 
                addToCart, 
                toggleFavorite,
                isFavorite,
                increase,
                decrease,
                deleteHandler,
                addToCartbtn,
                tax,
                totalPrice,
                cart,
                totalQuantity
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};