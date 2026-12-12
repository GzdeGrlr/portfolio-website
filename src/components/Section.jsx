export default function Section({ id, title, controls, children }) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className="wrap section">
      <div className="heading">
        <h2 id={id + "-title"}>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M1 29 12 3H19L8 29ZM13 29 24 3H31L20 29Z" fill="currentColor" />
          </svg>
          {title}
        </h2>
        {controls}
      </div>
      {children}
    </section>
  );
}
