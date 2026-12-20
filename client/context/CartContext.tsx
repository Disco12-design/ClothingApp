import { dummyCart } from "@/assets/assets";
import { Product } from "@/constants/types";

// React hooks and utilities
import {createContext, ReactNode, useContext, useState} from "react";

/*
|--------------------------------------------------------------------------
| CartItem Type
|--------------------------------------------------------------------------
| This defines the structure of a single cart item.
|
| Every product added to cart will follow this format.
*/

export type CartItem = {
  id: string; // unique cart item id

  productId: string; // product database id

  product: Pick<Product, "_id" | "name" | "price" | "images" | "stock">;

  quantity: number; // number of products added

  size: string; // selected product size

  price: number; // product price
};

/*
|--------------------------------------------------------------------------
| CartContextType
|--------------------------------------------------------------------------
| Defines everything that will be available globally
| inside the Cart Context.
*/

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

/*
|--------------------------------------------------------------------------
| Creating Cart Context
|--------------------------------------------------------------------------
| This creates a global cart context.
|
| "undefined" helps us later check if provider exists.
*/

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

/*
|--------------------------------------------------------------------------
| Cart Provider Component
|--------------------------------------------------------------------------
| Wraps the app and gives all child components
| access to cart data and cart functions.
*/

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {

  /*
  --------------------------------------------------------------------------
  | cartItems State
  --------------------------------------------------------------------------
  | Stores all products inside cart.
  */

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

  /*
  --------------------------------------------------------------------------
  | addToCart()
  --------------------------------------------------------------------------
  | Adds a new product into cart.
  |
  | Parameters:
  | - product -> product object
  | - size    -> selected size
  */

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

  /*
  --------------------------------------------------------------------------
  | removeFromCart()
  --------------------------------------------------------------------------
  | Removes a product from cart using:
  | - product id
  | - size
  */

  const removeFromCart = async (
    productId: string,
    size: string
  ) => {
    setCartItems((items) =>
      items.filter((item) => item.productId !== productId || item.size !== size)
    );
  };

  /*
  --------------------------------------------------------------------------
  | updateQuantity()
  --------------------------------------------------------------------------
  | Updates the quantity of a product already in cart.
  */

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

  /*
  --------------------------------------------------------------------------
  | clearCart()
  --------------------------------------------------------------------------
  | Removes all products from cart.
  */

  const clearCart = async () => {
    setCartItems([]);
  };

  /*
  --------------------------------------------------------------------------
  | itemCount
  --------------------------------------------------------------------------
  | Calculates total number of items inside cart.
  |
  | Example:
  | Product A = 2
  | Product B = 1
  |
  | Total = 3
  */

  const itemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /*
  --------------------------------------------------------------------------
  | Provider Return
  --------------------------------------------------------------------------
  | Makes cart data/functions available globally.
  */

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

/*
|--------------------------------------------------------------------------
| useCart() Custom Hook
|--------------------------------------------------------------------------
| Makes accessing cart context easier.
|
| Example:
| const { cartItems } = useCart()
*/

export function useCart() {

  // getting context data
  const context = useContext(CartContext);

  /*
  --------------------------------------------------------------------------
  | Safety Check
  --------------------------------------------------------------------------
  | Prevents using useCart outside CartProvider.
  */

  if (context === undefined) {
    throw new Error(
      "useCart must be used within a CartProvider"
    );
  }

  // return cart data/functions
  return context;
}

// we also have the code in the _layout.tsx in the(tabs folder)