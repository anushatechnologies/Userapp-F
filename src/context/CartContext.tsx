import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: any;
};

export type CartItem = Product & { quantity: number };

type CartContextType = {
  cart: CartItem[];
  wishlist: Product[];
  total: number;

  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  increaseQty: (id: string) => void;
  decreaseQty: (id: string) => void;
  clearCart: () => void;

  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
};

const CartContext = createContext<CartContextType>(
  {} as CartContextType
);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  /* ================= LOAD STORAGE ================= */

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const cartData = await AsyncStorage.getItem("CART");
      const wishlistData = await AsyncStorage.getItem("WISHLIST");

      if (cartData) setCart(JSON.parse(cartData));
      if (wishlistData) setWishlist(JSON.parse(wishlistData));
    } catch (error) {
      console.log("Storage Load Error:", error);
    }
  };

  /* ================= SAVE STORAGE ================= */

  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem("CART", JSON.stringify(cart));
      } catch (error) {
        console.log("Cart Save Error:", error);
      }
    };
    saveCart();
  }, [cart]);

  useEffect(() => {
    const saveWishlist = async () => {
      try {
        await AsyncStorage.setItem(
          "WISHLIST",
          JSON.stringify(wishlist)
        );
      } catch (error) {
        console.log("Wishlist Save Error:", error);
      }
    };
    saveWishlist();
  }, [wishlist]);

  /* ================= CART LOGIC ================= */

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev;
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /* ================= WISHLIST ================= */

  const addToWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        total,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);