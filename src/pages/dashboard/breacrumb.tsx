import { Link } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  to?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
    <div className="flex  items-center space-x-2 ">
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          {item.to ? (
            <Link to={item.to} className=" flex items-center space-x-1">
              {index === 0 && (
                <img src="/icons8-home.svg" alt="Home" className="w-5 h-5" />
              )}
              <span>{item.name}</span>
            </Link>
          ) : (
            <span className="text-gray-400 flex items-center space-x-1">
              {index === 0 && (
                <img src="/icons8-home.svg" alt="Home" className="w-5 h-5" />
              )}
              <span>{item.name}</span>
            </span>
          )}
          {index < items.length - 1 && (
            <img src="/chevron-right.svg" alt="Arrow" className="w-2 h-2 text-gray-400" />
          )}
        </div>
      ))}
     
    </div>
     <div className="border-1 border-gray-200 mb-5 mt-5"></div>
     </>
  );
}
