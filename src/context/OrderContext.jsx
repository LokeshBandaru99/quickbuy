import { createContext, useState } from "react";

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  const placeOrder = async (userId, orderPayload) => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/orders/${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(orderPayload)
        }
      );

      if (!res.ok) {
        alert("Order failed");
        return false;
      }

      const savedOrder = await res.json();
      setOrders([...orders, savedOrder]);
      return true;
    } catch (err) {
      console.error(err);
      alert("Backend not reachable");
      return false;
    }
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}
