import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/payment.css";

export default function Payment() {
  const { cart, clearCart } = useContext(CartContext);
  const { placeOrder } = useContext(OrderContext);
  const { user, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [paymentMode, setPaymentMode] = useState("COD");
  const [processing, setProcessing] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const simulatePayment = () =>
    new Promise((resolve) => setTimeout(() => resolve(true), 2000));

  const handlePlaceOrder = async () => {
    if (Object.values(address).some(v => !v)) {
      alert("Please fill all address fields");
      return;
    }

    if (!isLoggedIn || !user || !user.id) {
      alert("User session not ready. Please login again.");
      return;
    }

    let paymentStatus = "SUCCESS";

    if (paymentMode !== "COD") {
      setProcessing(true);
      const success = await simulatePayment();
      setProcessing(false);

      if (!success) {
        alert("Payment failed");
        return;
      }
    }

    const orderPayload = {
      totalAmount: total,
      paymentMode: paymentMode,
      paymentStatus: paymentStatus,
      address: address,
      items: cart.map(item => ({
        productId: item.id,
        productTitle: item.title,
        price: item.price,
        quantity: item.quantity
      }))
    };

    const success = await placeOrder(user.id, orderPayload);
    if (!success) return;

    clearCart();
    navigate("/success");
  };

  return (
    <div className="payment-page">
      <h2>Delivery Address</h2>

      <div className="address-form">
        {Object.keys(address).map(key => (
          <input
            key={key}
            name={key}
            placeholder={key}
            onChange={handleChange}
          />
        ))}
      </div>

      <h2>Payment Method</h2>

      <div className="payment-method">
        {["COD", "CARD", "UPI"].map(mode => (
          <label key={mode}>
            <input
              type="radio"
              checked={paymentMode === mode}
              onChange={() => setPaymentMode(mode)}
            />
            {mode}
          </label>
        ))}
      </div>

      <div className="payment-summary">
        <h3>Total Payable: ₹ {total.toFixed(2)}</h3>
        <button onClick={handlePlaceOrder} disabled={processing}>
          {processing ? "Processing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}
