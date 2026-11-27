
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = " EGP";
  const delivry_free = 50;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // =========================
  // Search
  // =========================
  
  const [searsh, setSearsh] = useState("");
  const [showSearsh, setShowSearsh] = useState(false);

  // =========================
  // Products & Cart
  // =========================
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);

  // =========================
  // Authentication
  // =========================
  const [token, setToken] = useState("");

  // =========================
  // Login Modal / Portal
  // =========================
  const [showLoginModal, setShowLoginModal] = useState(false);

  const navigate = useNavigate();

  // =========================
  // Open Login Modal
  // =========================
  const openLoginModal = () => {
    setShowLoginModal(true);
  };

  // =========================
  // Close Login Modal
  // =========================
  const closeLoginModal = () => {
    setShowLoginModal(false);
  };

  // =========================
  // Add To Cart
  // =========================
  const addToCart = async (itemId, size) => {
    // لازم المستخدم يختار المقاس أولاً
    if (!size) {
      toast.error("من فضلك اختر المقاس");
      return;
    }

    // لو المستخدم مش عامل Login
    // افتح Login Portal بدل ما نضيف المنتج
    if (!token) {
      openLoginModal();
      return;
    }

    let cartData = structuredClone(cartItems);

    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }

    cartData[itemId][size] =
      (cartData[itemId][size] || 0) + 1;

    setCartItems(cartData);

    localStorage.setItem(
      "cart",
      JSON.stringify(cartData)
    );

    // إضافة المنتج للسلة في الـ Backend
    try {
      await axios.post(
        backendUrl + "/api/cart/add",
        {
          itemId,
          size,
        },
        {
          headers: {
            token,
          },
        }
      );
    } catch (error) {
      console.error("Add to cart error:", error);

      toast.error(
        error.response?.data?.message ||
          "حدث خطأ أثناء إضافة المنتج للعربة"
      );
    }
  };

  // =========================
  // Get Cart Count
  // =========================
  const getCartCount = () => {
    let total = 0;

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const qty = cartItems[productId][size];

        if (typeof qty === "number" && qty > 0) {
          total += qty;
        }
      }
    }

    return total;
  };

  // =========================
  // Update Quantity
  // =========================
  const updateQuantity = async (
    itemId,
    size,
    quantity
  ) => {
    let cartData = structuredClone(cartItems);

    if (quantity === 0) {
      if (cartData[itemId]) {
        delete cartData[itemId][size];

        if (
          Object.keys(cartData[itemId]).length === 0
        ) {
          delete cartData[itemId];
        }
      }
    } else {
      if (!cartData[itemId]) {
        cartData[itemId] = {};
      }

      cartData[itemId][size] = quantity;
    }

    setCartItems(cartData);

    localStorage.setItem(
      "cart",
      JSON.stringify(cartData)
    );

    // تحديث الـ Backend
    if (token) {
      try {
        await axios.post(
          backendUrl + "/api/cart/update",
          {
            itemId,
            size,
            quantity,
          },
          {
            headers: {
              token,
            },
          }
        );
      } catch (error) {
        console.error(
          "Update quantity error:",
          error
        );

        toast.error(
          error.response?.data?.message ||
            "حدث خطأ أثناء تحديث العربة"
        );
      }
    }
  };

  // =========================
  // Get Cart Amount
  // =========================
  const getCartAmount = () => {
    let totalAmount = 0;

    for (const productId in cartItems) {
      const product = products.find(
        (p) => p._id === productId
      );

      if (!product) continue;

      for (const size in cartItems[productId]) {
        const qty = cartItems[productId][size];

        if (qty > 0) {
          const productPrice =
            getProductFinalPrice(product);

          totalAmount += productPrice * qty;
        }
      }
    }

    return totalAmount;
  };

  // =========================
  // Get Product Final Price
  // =========================
  const getProductFinalPrice = (product) => {
    if (!product) return 0;

    if (product.discountPercentage > 0) {
      const calculatedPrice =
        product.price -
        (product.price *
          product.discountPercentage) /
          100;

      if (
        product.finalPrice &&
        product.finalPrice < calculatedPrice
      ) {
        return product.finalPrice;
      }

      return calculatedPrice;
    }

    return product.price;
  };

  // =========================
  // Get Products
  // =========================
  const getProductsData = async () => {
    try {
      const res = await axios.get(
        backendUrl + "/api/product/list"
      );

      if (res.data.success) {
        const productsWithDiscount =
          res.data.products.map((product) => {
            let finalPrice = product.price;

            if (product.discountPercentage > 0) {
              finalPrice =
                product.price -
                (product.price *
                  product.discountPercentage) /
                  100;
            }

            if (
              product.finalPrice &&
              product.finalPrice < finalPrice
            ) {
              finalPrice = product.finalPrice;
            }

            return {
              ...product,
              discountPercentage:
                product.discountPercentage || 0,
              finalPrice,
            };
          });

        setProducts(productsWithDiscount);

        localStorage.setItem(
          "products",
          JSON.stringify(productsWithDiscount)
        );
      }
    } catch (error) {
      console.error(
        "Get products error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "حدث خطأ أثناء تحميل المنتجات"
      );
    }
  };

  // =========================
  // Get User Cart
  // =========================
  const getUserCart = async (userToken) => {
    try {
      const res = await axios.post(
        backendUrl + "/api/cart/get",
        {},
        {
          headers: {
            token: userToken,
          },
        }
      );

      if (res.data.success) {
        const userCart =
          res.data.cartData || {};

        setCartItems(userCart);

        localStorage.setItem(
          "cart",
          JSON.stringify(userCart)
        );
      }
    } catch (error) {
      console.error(
        "Get user cart error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "حدث خطأ أثناء تحميل العربة"
      );
    }
  };

  // =========================
  // Clear Cart
  // =========================
  const clearCart = async () => {
    try {
      setCartItems({});

      localStorage.removeItem("cart");

      if (token) {
        try {
          await axios.post(
            backendUrl + "/api/cart/clear",
            {},
            {
              headers: {
                token,
              },
            }
          );

          toast.success(
            "تم مسح كل المنتجات من العربة 🛒"
          );
        } catch (error) {
          console.error(
            "API clear error:",
            error
          );

          toast.success(
            "تم مسح العربة محلياً"
          );
        }
      } else {
        toast.success(
          "تم مسح كل المنتجات من العربة 🛒"
        );
      }
    } catch (error) {
      console.error(
        "Clear cart error:",
        error
      );

      toast.error(
        "حدث خطأ أثناء مسح العربة"
      );
    }
  };

  // =========================
  // Update Product Discount
  // =========================
  const updateProductDiscount = (
    productId,
    newDiscount,
    newFinalPrice
  ) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product._id === productId
          ? {
              ...product,
              discountPercentage:
                newDiscount,
              finalPrice:
                newFinalPrice,
            }
          : product
      )
    );
  };

  // =========================
  // Initialize Data
  // =========================
  useEffect(() => {
    const initializeData = async () => {
      // =========================
      // Load Products From LocalStorage
      // =========================
      const savedProducts =
        localStorage.getItem("products");

      if (savedProducts) {
        try {
          const parsedProducts =
            JSON.parse(savedProducts);

          const productsWithDiscount =
            parsedProducts.map((product) => {
              let finalPrice =
                product.price;

              if (
                product.discountPercentage >
                0
              ) {
                finalPrice =
                  product.price -
                  (product.price *
                    product.discountPercentage) /
                    100;
              }

              if (
                product.finalPrice &&
                product.finalPrice <
                  finalPrice
              ) {
                finalPrice =
                  product.finalPrice;
              }

              return {
                ...product,
                discountPercentage:
                  product.discountPercentage ||
                  0,
                finalPrice,
              };
            });

          setProducts(
            productsWithDiscount
          );
        } catch (error) {
          console.error(
            "Error parsing saved products:",
            error
          );
        }
      }

      // =========================
      // Load Cart From LocalStorage
      // =========================
      const savedCart =
        localStorage.getItem("cart");

      if (savedCart) {
        try {
          setCartItems(
            JSON.parse(savedCart)
          );
        } catch (error) {
          console.error(
            "Error parsing saved cart:",
            error
          );
        }
      }

      // =========================
      // Load Token
      // =========================
      const savedToken =
        localStorage.getItem("token");

      if (savedToken) {
        setToken(savedToken);

        await getUserCart(savedToken);
      }

      // =========================
      // Get Latest Products
      // =========================
      await getProductsData();
    };

    initializeData();
  }, []);

  // =========================
  // Context Value
  // =========================
  const value = {
    // Products
    products,

    // Currency
    currency,
    delivry_free,

    // Search
    searsh,
    setSearsh,
    showSearsh,
    setShowSearsh,

    // Cart
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    clearCart,

    // Product Price
    getProductFinalPrice,
    updateProductDiscount,

    // Authentication
    token,
    setToken,

    // Navigation
    navigate,

    // Backend
    backendUrl,

    // Login Portal
    showLoginModal,
    openLoginModal,
    closeLoginModal,
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;