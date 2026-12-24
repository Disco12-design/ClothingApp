import { dummyCart } from "@/assets/assets";
import { Product } from "@/constants/types";
import {createContext, ReactNode, useContext, useState} from "react";


export type CartItem = {
  id: string; // unique cart item id

  productId: string; // product database id

  product: Pick<Product, "_id" | "name" | "price" | "images" | "stock">;

  quantity: number; // number of products added

  size: string; // selected product size

  price: number; // product price
};


type CartContextType = {
  
  // all cart products
  cartItems: CartItem[];

  // add product to cart
  addToCart: (
    product: Product,
    size: string
  ) => Promise<void>;

  // remove product from cart
  removeFromCart: (
    productId: string,
    size: string
  ) => Promise<void>;

  // update product quantity
  updateQuantity: (
    productId: string,
    quantity: number,
    size: string
  ) => Promise<void>;

  changeQuantity: (
    productId: string,
    delta: number,
    size: string
  ) => Promise<void>;

  // remove all products from cart
  clearCart: () => Promise<void>;

  // total cart price
  cartTotal: number;

  // total number of items
  itemCount: number;

  // loading state
  isLoading: boolean;
};


const CartContext = createContext<CartContextType | undefined>(
  undefined
);



export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    dummyCart.items.map((item) => ({
      id: item.product._id,
      productId: item.product._id,
      product: item.product,
      quantity: item.quantity,
      size: item.size,
      price: item.price,
    }))
  );


  const addToCart = async (
    product: Product,
    size: string
  ) => {
    setCartItems((items) => {
      const exists = items.some(
        (item) => item.productId === product._id && item.size === size
      );
      if (exists) {
        return items.map((item) =>
          item.productId === product._id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, {
        id: product._id,
        productId: product._id,
        product,
        quantity: 1,
        size,
        price: product.price,
      }];
    });
  };

  const removeFromCart = async (
    productId: string,
    size: string
  ) => {
    setCartItems((items) =>
      items.filter((item) => item.productId !== productId || item.size !== size)
    );
  };


  const updateQuantity = async (
    productId: string,
    quantity: number,
    size: string = "M"
  ) => {
    setCartItems((items) =>
      quantity <= 0
        ? items.filter((item) => item.productId !== productId || item.size !== size)
        : items.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity }
              : item
          )
    );
  };

  const changeQuantity = async (
    productId: string,
    delta: number,
    size: string
  ) => {
    setCartItems((items) =>
      items.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

 
  const clearCart = async () => {
    setCartItems([]);
  };

  const itemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );



  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        changeQuantity,
        clearCart,
        cartTotal,
        itemCount,
        isLoading: false,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


export function useCart() {

  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error(
      "useCart must be used within a CartProvider"
    );
  }

  return context;
}
