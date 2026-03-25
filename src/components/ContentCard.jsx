function ContentCard({ item }) {
  return (
    <div className="content-card" id={`content-card-${item.id}`}>
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.title} className="card-image" loading="lazy" />
        <div className="card-badge">{item.difficulty}</div>
      </div>
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-description">{item.description}</p>
        <div className="card-meta">
          <span className="meta-tag">⏱ {item.duration}</span>
          <span className="meta-tag category-tag">{item.category}</span>
        </div>
      </div>
    </div>
  );
}

export default ContentCard;
