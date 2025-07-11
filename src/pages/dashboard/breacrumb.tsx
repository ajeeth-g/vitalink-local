import { Link } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  to?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <div className="flex  items-center w-[928px] h-[36px] ">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-[8px] w-[188px] h-[24px]">
            {item.to ? (
              <Link to={item.to} className="">
                <div className=" flex w-[71px] h-[24px] gap-[8px] items-center">
                  <div className=" w-[24px] h-[24px]">
                    <img src="/home.svg" alt="Home" />
                  </div >
                  <div className="w-[39px] h-[21px] text-[14px] font-[400] text-[#14235C]">
                    {item.name}
                  </div>
                </div>
              </Link>
            ) : (
              <div className="w-[85px] h-[21px] gap-[8px]">
                {item.name}
              </div>
            )}
            <div className="w-[16px] h-[16px]">
              {index < items.length - 1 && (
                <div className="text-[#667085]">
                <img src="/chevron-right.svg" alt="Arrow" className="" />
                </div>
              )}
            </div>

          </div>
        ))}

      </div>
      <div className="border-1 border-gray-200 mb-5 mt-5"></div>
    </>
  );
}
