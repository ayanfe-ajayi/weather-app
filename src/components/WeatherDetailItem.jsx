function weatherDetailItem({ label, value }) {
  return (
    <div className="weather-detail-item">
      <p className="detail-label">{label}</p>
      <p className="detail-value">{value}</p>
    </div>
  );
}

export default weatherDetailItem;
