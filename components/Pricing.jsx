export default function Pricing() {
  return (
    <div className="pricing" id="pricing">
      <div className="card">
        <h3>Solo</h3>
        <div className="price">
          $0 <small>/ month</small>
        </div>
        <ul className="checks">
          <li>3 notebooks</li>
          <li>Local export</li>
          <li>Community support</li>
        </ul>
      </div>
      <div className="card">
        <h3>Team</h3>
        <div className="price">
          $6 <small>/ seat / month</small>
        </div>
        <ul className="checks">
          <li>Unlimited notebooks</li>
          <li>Shared pages and comments</li>
          <li>Email support</li>
        </ul>
      </div>
    </div>
  );
}
