import { Link } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  to?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <div className="flex  w-[928px] h-[36px] border-b-[1px] pb-[12px] gap-[10px] top-[16px] border-[#DDE3E9] lg:w-full">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-[8px]">
            {item.to ? (
              <Link to={item.to} className="flex items-center gap-[8px]">
                <div className="w-[24px] h-[24px]">
                  <img src="/home.svg" alt="Home" />
                </div>
                <div className="text-[14px] font-[400] text-[#14235C] flex items-center">
                  {item.name}
                </div>
              </Link>
            ) : (
              <div className="flex items-center h-[24px] text-[14px] font-[400] text-[#14235C]">
              {item.name}
            </div>
            )}

            {index < items.length - 1 && (
              <div className=" text-[#667085]">
                <img src="/chevron-right.svg" alt="Arrow" className="" />
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
