export default function Explorer({ items, activeId, onOpen }) {
  return (
    <aside className="explorer" aria-label="Explorer">
      <h2 className="explorer__title">Explorer</h2>
      <ul className="explorer__list">
        {items.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <a
                className={`explorer__item explorer__item--link${activeId === item.id ? ' explorer__item--active' : ''}`}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
              >
                {item.label}
              </a>
            ) : (
              <button
                type="button"
                className={`explorer__item${activeId === item.id ? ' explorer__item--active' : ''}`}
                onClick={() => onOpen?.(item.id)}
                disabled={item.disabled}
                title={item.tooltip}
                aria-current={activeId === item.id ? 'true' : undefined}
              >
                {item.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
