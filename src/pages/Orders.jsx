import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import "../styles/orders.css";

export default function Orders() {
  const { orders } = useContext(OrderContext);

  return (
    <div className="orders-page">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p>No orders placed yet</p>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div className="order-card" key={order.id}>
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>Date:</strong> {order.date}</p>
              <p><strong>Items:</strong> {order.items.length}</p>
              <p><strong>Payment Method:</strong> {order.items[0]?.paymentMethod || "N/A"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
