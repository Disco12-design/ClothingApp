import { dummyWishlist } from "@/assets/assets";
import { WishlistContextType, Product } from "@/constants/types";

// React hooks and utilities
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

/*
|--------------------------------------------------------------------------
| Creating the Context
|--------------------------------------------------------------------------
| This creates a global wishlist context.
| We use "undefined" first so we can later check if the provider exists.
*/

const wishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

/*
|--------------------------------------------------------------------------
| Wishlist Provider
|--------------------------------------------------------------------------
| This component wraps the app and gives all child components
| access to wishlist data and functions.
*/

export function WishlistProvider({ children }: { children: ReactNode }) {
  
  /*
  --------------------------------------------------------------------------
  | wishlist
  --------------------------------------------------------------------------
  | Stores all wishlist products inside an array.
  */

  const [wishlist, setWishlist] = useState<Product[]>([]);

  /*
  --------------------------------------------------------------------------
  | loading
  --------------------------------------------------------------------------
  | Used to show loading states while fetching wishlist data.
  */

  const [loading, setLoading] = useState(false);

  /*
  --------------------------------------------------------------------------
  | fetchWishlist()
  --------------------------------------------------------------------------
  | Simulates fetching wishlist data from backend/API.
  | Right now we are using dummy data.
  */

  const fetchWishlist = async () => {
    setLoading(true); // start loading

    setWishlist(dummyWishlist); // save dummy products into wishlist

    setLoading(false); // stop loading
  };

  /*
  --------------------------------------------------------------------------
  | toggleWishlist()
  --------------------------------------------------------------------------
  | Adds or removes a product from wishlist.
  |
  | If product already exists:
  | -> remove it
  |
  | If product does not exist:
  | -> add it
  */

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

  /*
  --------------------------------------------------------------------------
  | isInWishlist()
  --------------------------------------------------------------------------
  | Checks if a product exists in wishlist.
  |
  | Returns:
  | true  -> if product exists
  | false -> if product does not exist
  */

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p._id === productId);
  };

  /*
  --------------------------------------------------------------------------
  | useEffect()
  --------------------------------------------------------------------------
  | Runs once when the app/component loads.
  | Automatically fetches wishlist data.
  */

  useEffect(() => {
    fetchWishlist();
  }, []);

  /*
  --------------------------------------------------------------------------
  | Provider Return
  --------------------------------------------------------------------------
  | Makes wishlist data/functions available to all child components.
  */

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

/*
|--------------------------------------------------------------------------
| Custom Hook - useWishlist()
|--------------------------------------------------------------------------
| This makes it easier to access wishlist context anywhere.
|
| Example:
| const { wishlist } = useWishlist()
*/

export function useWishlist() {

  // getting data from context
  const context = useContext(wishlistContext);

  /*
  --------------------------------------------------------------------------
  | Safety Check
  --------------------------------------------------------------------------
  | Prevents using the hook outside WishlistProvider.
  */

  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }

  // return all wishlist data/functions
  return context;
}