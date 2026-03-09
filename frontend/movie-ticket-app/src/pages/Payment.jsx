import { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { addBookedSeatsForShow, addBooking } from "../utils/storage";
import { createBookingOnBackend } from "../api/services";

const PAYMENT_OPTIONS = ["UPI", "Card", "Wallet"];

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const pending = location.state || JSON.parse(localStorage.getItem("pendingBooking"));
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  const currentUser = useMemo(() => {
    return JSON.parse(localStorage.getItem("currentUser"));
  }, []);

  const customer = currentUser?.name || "Guest User";

  const finalizeBooking = async () => {
    if (!pending?.movie || !pending?.showKey || !pending?.seats?.length) return;

    const booking = {
      id: Date.now(),
      customer,
      movieId: pending.movie.id,
      movieTitle: pending.movie.title,
      city: pending.city || localStorage.getItem("selectedCity") || "Hyderabad",
      theatre: pending.theatre,
      time: pending.time,
      date: pending.date || new Date().toLocaleDateString(),
      seats: pending.seats,
      paymentMethod: `Razorpay (${paymentMethod})`,
      totalAmount: pending.seats.length * (pending.movie.price || 200)
    };

    try {
      await createBookingOnBackend({
        userId: currentUser?.id,
        totalAmount: booking.totalAmount
      });
    } catch (error) {
      // keep local copy even if backend booking fails
    }

    addBooking(booking);
    addBookedSeatsForShow(pending.showKey, pending.seats);
    localStorage.setItem("lastBooking", JSON.stringify(booking));
    localStorage.removeItem("pendingBooking");
    navigate("/success");
  };

  const processDummyRazorpay = async () => {
    if (!paymentMethod) return;
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await finalizeBooking();
  };

  if (!pending?.movie || !pending?.seats?.length) {
    return (
      <section className="panel-page">
        <div className="data-card">
          <h2>No booking to pay</h2>
          <p>Please select seats first.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="payment-box payment-fancy">
      <h2>Checkout</h2>
      <p>Movie: {pending.movie.title}</p>
      <p>Theatre: {pending.theatre}</p>
      <p>City: {pending.city || localStorage.getItem("selectedCity") || "Hyderabad"}</p>
      <p>Date: {pending.date || "-"}</p>
      <p>Time: {pending.time}</p>
      <p>Seats: {pending.seats.join(", ")}</p>
      <p>Total: Rs {pending.seats.length * (pending.movie.price || 200)}</p>

      <button onClick={() => setIsRazorpayOpen(true)} className="primary-btn pay-action">Pay with Razorpay (Demo)</button>

      {isRazorpayOpen ? (
        <div className="razorpay-modal">
          <div className="razorpay-card">
            <h3>Razorpay Checkout (Demo)</h3>
            <p>Select a payment option.</p>

            <div className="dummy-methods">
              {PAYMENT_OPTIONS.map((option) => (
                <button
                  key={option}
                  className={`secondary-btn ${paymentMethod === option ? "active-method" : ""}`}
                  onClick={() => setPaymentMethod(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>

            <button onClick={processDummyRazorpay} className="primary-btn pay-action" disabled={isProcessing}>
              {isProcessing ? "Processing..." : `Confirm ${paymentMethod} Payment`}
            </button>
            <button onClick={() => setIsRazorpayOpen(false)} className="secondary-btn" disabled={isProcessing}>Cancel</button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
