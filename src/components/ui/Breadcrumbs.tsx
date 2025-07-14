import type { ReactNode } from "react";

type BreadcrumbProps = {
  items: ReactNode[]
};

export default function Breadcrumbs({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center text-gray-600">
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center">
          {idx > 0 && <span className="mx-2">{'>'}</span>}
          {item}
        </span>
      ))}
    </nav>
  );
}
