
function DashboardCard({ title, value, note, icon: Icon, color = "blue" }) {
  return (
    <div className="dashboard-card">
      <div className={`dashboard-card-icon ${color}`}>
        {Icon && <Icon size={21} />}
      </div>

      <h3>{title}</h3>

      <div className="dashboard-card-value">
        {value}
      </div>

      <p className="dashboard-card-note">
        {note}
      </p>
    </div>
  );
}

export default DashboardCard;
