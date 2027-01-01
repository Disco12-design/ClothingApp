import { WishlistContextType, Product } from "@/constants/types";
import { createContext,ReactNode,useContext, useState} from "react";


const wishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);


export function WishlistProvider({ children }: { children: ReactNode }) {
  


  const [wishlist, setWishlist] = useState<Product[]>([]);

  const [loading] = useState(false);

 

  const toggleWishlist = (product: Product) => {

    // checking if product already exists
    const exists = wishlist.find((p) => p._id === product._id);

    setWishlist((prev) => {

      // remove product if already exists
      if (exists) {
        return prev.filter((p) => p._id !== product._id);
      }

      // otherwise add new product
      return [...prev, product];
    });
  };


  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p._id === productId);
  };

 
  return (
    <wishlistContext.Provider
      value={{
        wishlist,
        loading,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </wishlistContext.Provider>
  );
}


export function useWishlist() {

  // getting data from context
  const context = useContext(wishlistContext);

  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }

  return context;
}
