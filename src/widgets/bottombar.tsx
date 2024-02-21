import { FaBars, FaUser, FaHome } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";

export default function BottomBar() {
  var tabs = [
    { icon: <FaHouse size={24} />, label: "Categories" },
    { icon: <FaBars size={24} />, label: "Things" },
    { icon: <FaUser size={24} />, label: "Library" },
  ];
  return (
    <>
      <div className="pb-[40px] px-2 pt-2 bg-gray-50 border">
        <div className="flex flex-row items-center justify-center">
          {tabs.map((item) => (
            <button
              key={item.label}
              className="flex flex-col flex-1 items-center justify-center h-12 min-w-0 cursor-pointer"
            >
              <div className="flex flex-col items-center justify-center">
                <div className="inline-flex items-center justify-center">
                  {item.icon}
                </div>
                <p className="text-xs mt-[2px]">{item.label}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
