// SummaryCards.jsx
// This component shows three cards: total, completed, and pending tasks.
// The numbers are placeholders for now. We will make them real later.

function SummaryCards() {
  return (
    <section className="summary-cards">
      <div className="card card-total">
        <p className="card-label">Total Tasks</p>
        <p className="card-number">0</p>
      </div>

      <div className="card card-completed">
        <p className="card-label">Completed</p>
        <p className="card-number">0</p>
      </div>

      <div className="card card-pending">
        <p className="card-label">Pending</p>
        <p className="card-number">0</p>
      </div>
    </section>
  );
}

export default SummaryCards;
