export default function ResourceCard({ title, description, link }) {
  return (
    <a className="resource-card" href={link} target="_blank" rel="noopener noreferrer">
      <strong>{title}</strong>
      <span>{description}</span>
    </a>
  );
}

