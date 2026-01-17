import { Link } from "react-router-dom";
import "../styles/order-success.css";

export default function OrderSuccess() {
  return (
    <div className="order-success-page">
      <h2> Order Placed Successfully</h2>
      <p>Your order will be delivered soon.</p>

      <Link to="/orders">
        <button className="view-orders-btn">View Orders</button>
      </Link>
    </div>
  );
}
