export default function PointSlide({ say = [], links = [] }) {
  return (
    <div className="workshop-slide point-slide">
      <ul className="point-lines">
        {say.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {links.length > 0 && (
        <div className="point-links">
          {links.map((link) => (
            <a
              key={link.href}
              className="point-link"
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
