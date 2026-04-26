type Props = {
  title: string;
  location: string;
  price: number;
  yieldRate: number;
  strategy: string;
  tags: string[];
};

export default function PropertyCard({ title, location, price, yieldRate, strategy, tags }: Props) {
  return (
    <div className="card">
      <div className="property-img" />
      <div className="muted">{location}</div>
      <h3 style={{ marginBottom: 6 }}>{title}</h3>
      <div className="price">£{price.toLocaleString()}</div>
      <div className="muted">Projected yield: <strong>{yieldRate}%</strong> • Strategy: <strong>{strategy}</strong></div>
      <div style={{ marginTop: 12 }}>
        {tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
      </div>
    </div>
  );
}
