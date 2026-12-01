function StatBar({ label, value }) {
  const percent = Math.min((value / 150) * 100, 100);

  return (
    <div className="mb-2">
      <div className="d-flex justify-content-between small">
        <span className="text-capitalize">{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="progress">
        <div
          className="progress-bar bg-success"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}

export default StatBar;