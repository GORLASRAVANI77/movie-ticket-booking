import { Link } from "react-router-dom";

export default function Shows() {
  return (
    <section className="panel-page">
      <div className="data-card">
        <h2>Shows</h2>
        <p>This page is optional in your flow. You can continue booking from the Movies page.</p>
        <Link to="/movies" className="primary-btn">Go to Movies</Link>
      </div>
    </section>
  );
}
