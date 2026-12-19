import { FaAngleDown } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";

const fieldLabel =
  "text-[#737373] dark:text-gray-100 text-[12px] sm:text-[13px] font-medium mb-1 sm:mb-2";
const fieldValue =
  "text-black dark:text-gray-100 font-bold text-[14px]";

export default function Search() {
  return (
    <div className="bg-white dark:bg-slate-900 shadow-lg p-4 sm:p-5 rounded-lg relative w-full">
      {/* Tabs + help link */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 sm:gap-3 overflow-x-auto">
          <button className="bg-[#5edd5b] px-3 py-2 rounded-[10px] cursor-pointer hover:bg-[#70f46d] text-[13px] font-medium whitespace-nowrap dark:text-gray-100">
            All cars
          </button>
          <button className="text-black dark:text-gray-100 px-3 py-2 rounded-[10px] cursor-pointer hover:bg-[#70f46d] hover:text-black text-[13px] font-medium whitespace-nowrap">
            New cars
          </button>
          <button className="text-black px-3 py-2 rounded-[10px] cursor-pointer hover:bg-[#70f46d] hover:text-black text-[13px] font-medium whitespace-nowrap dark:text-gray-100">
            Used cars
          </button>
        </div>
        <p className="text-[#737373] dark:text-gray-100 hover:text-[#11ab59] cursor-pointer text-[13px] font-medium whitespace-nowrap">
          Need help?
        </p>
      </div>

      {/* Fields: stacked on phones, 2 columns on tablets, one row on desktop */}
      <div className="mt-4 sm:mt-5 border border-[#808080] rounded-[20px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-evenly lg:items-center gap-4 lg:gap-5">
        <div className="min-w-0 pb-4 border-b border-[#808080]/40 sm:border-b-0 sm:pb-0">
          <p className={fieldLabel}>Pick Up Location</p>
          <p className={`${fieldValue} flex items-center gap-1`}>
            New York, USA
            <FaAngleDown />
          </p>
        </div>
        <hr className="hidden lg:block bg-[#808080] w-[0.5px] h-[50px]" />

        <div className="min-w-0 pb-4 border-b border-[#808080]/40 sm:border-b-0 sm:pb-0">
          <p className={fieldLabel}>Drop Off Location</p>
          <p className={fieldValue}>Dalas Texas, USA</p>
        </div>
        <hr className="hidden lg:block bg-[#808080] w-[0.5px] h-[50px]" />

        <div className="min-w-0 pb-4 border-b border-[#808080]/40 sm:border-b-0 sm:pb-0">
          <p className={fieldLabel}>Pick Up Date &amp; Time</p>
          <p className={`${fieldValue} border border-[#808080] px-2 py-1 sm:px-1 sm:py-0 inline-block`}>
            Thu, Oct 01 2024
          </p>
        </div>
        <hr className="hidden lg:block bg-[#808080] w-[0.5px] h-[50px]" />

        <div className="min-w-0">
          <p className={fieldLabel}>Return Date &amp; Time</p>
          <p className={`${fieldValue} border border-[#808080] px-2 py-1 sm:px-1 sm:py-0 inline-block`}>
            Mon, Oct 07 2024
          </p>
        </div>

        <div className="sm:col-span-2 lg:col-span-1 flex items-center">
          <button className="w-full lg:w-auto justify-center px-4 py-3 lg:py-2 gap-1 cursor-pointer bg-[#5edd5b] hover:bg-[#70f46d] rounded-[10px] font-medium text-[14px] flex items-center whitespace-nowrap">
            <IoIosSearch className="size-6 lg:size-7" />
            Find a Vehicle
          </button>
        </div>
      </div>
    </div>
  );
}
