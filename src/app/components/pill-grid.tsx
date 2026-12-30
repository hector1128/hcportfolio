export default function PillGrid({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section>
      <h3 className="mb-3 text-lg font-semibold text-brand-strong">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full bg-surface-raised px-3 py-1 text-sm text-brand"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
