import { useContext, createContext, useEffect, useState } from 'react';

const CartContext = createContext({});

export const CartProvider = ({ children }) => {
  const [cartProducts, setCartProducts] = useState([]);

  const putProductItnCart = (product) => {
    //chama a função para adicionar novos produtos
    const cartIndex = cartProducts.findIndex((prd) => prd.id === product.id);
    console.log(cartIndex);
    let newProductInCart = [];
    if (cartIndex >= 0) {
      newProductInCart = cartProducts;

      newProductInCart[cartIndex].quantity =
        newProductInCart[cartIndex].quantity + 1;
      setCartProducts(newProductInCart);
    } else {
      product.quantity = 1;
      newProductInCart = [...cartProducts, product];
      setCartProducts(newProductInCart);
    }
    updateLocalStorage(newProductInCart);
  };

  const clearCart = () => {
    // limpa o carrinho apos a compra

    setCartProducts([]);
    updateLocalStorage([]);
  };

  const deleteProduct = (productId) => {
    //deletar produto do carrinho
    const newCart = cartProducts.filter((prd) => prd.id !== productId);
    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  const increaseProduct = (productId) => {
    // adiciona mais quantidade no carrinho
    const newCart = cartProducts.map((prd) => {
      return prd.id === productId
        ? { ...prd, quantity: prd.quantity + 1 }
        : prd;
    });
    setCartProducts(newCart);
    updateLocalStorage(newCart);
  };

  const decraseProduct = (productId) => {
    // diminui o numero de produto no carrinho
    const cartIndex = cartProducts.findIndex((prd) => prd.id === productId);

    if (cartProducts[cartIndex].quantity > 1) {
      const newCart = cartProducts.map((prd) => {
        return prd.id === productId
          ? { ...prd, quantity: prd.quantity - 1 }
          : prd;
      });

      setCartProducts(newCart);
      updateLocalStorage(newCart);
    } else {
      deleteProduct(productId);
    }
  };

  const updateLocalStorage = (products) => {
    localStorage.setItem('devburguer:cartInfo', JSON.stringify(products));
  };
  useEffect(() => {
    //sempre que reiniciar a aplicação o useEfect gravas as informaçoes do cliente
    const clientCartData = localStorage.getItem('devburguer:cartInfo');
    if (clientCartData) {
      setCartProducts(JSON.parse(clientCartData));
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartProducts,
        putProductItnCart,
        clearCart,
        decraseProduct,
        deleteProduct,
        increaseProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  //caso precise de qualquer função dentro desse context
  const context = useContext(CartContext);

  //verificação caso nao funcione
  if (!context) {
    throw new Error('useCart must be used with a context');
  }
  return context;
};
