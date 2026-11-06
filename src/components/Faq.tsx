export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((i) => (
        <details className="faq" key={i.q}>
          <summary>{i.q}</summary>
          <p>{i.a}</p>
        </details>
      ))}
    </div>
  );
}
