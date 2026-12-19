import { IoIosSpeedometer, IoIosStar } from "react-icons/io";
import { IoLocationSharp } from "react-icons/io5";
import { GiGears } from "react-icons/gi";
import { BsFuelPumpFill } from "react-icons/bs";
import { PiSeatFill } from "react-icons/pi";
import Image from "next/image";

interface CardProps {
  ImageUrl: string;
  name: string;
  price: number;
  location: string;
  milage: string;
  seats: number;
  gear_type: string;
  gas_type: string;
  //  review?: object
}

export default function Card({
  ImageUrl,
  name,
  price,
  location,
  milage,
  seats,
  gear_type,
  gas_type,
}: CardProps) {
  return (
    <div className="w-full min-w-0 border border-[#dde1de] dark:border-none rounded-[20px] p-0 relative hover:shadow-xl transform transition-transform duration-300 hover:-translate-y-1.5">
      <div className="w-full h-[220px] sm:h-[250px] rounded-t-[20px] relative">
        <Image
          src="/highlander.jpg"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          alt="highlander"
          className="object-cover rounded-t-[20px]"
        />
        {/* Rating badge: pinned to the image corner so it stays put at every width */}
        <p className="absolute bottom-6 right-3 z-40 bg-white dark:bg-black dark:text-white text-black text-[13px] sm:text-[14px] gap-1.5 rounded-[30px] px-2 py-0.5 border border-[#dde1de] dark:border-none flex items-center whitespace-nowrap">
          <IoIosStar className="text-[#70f46d]" />
          4.96
          <span className="text-[11px] sm:text-[12px] text-[#6f7073] font-semibold">
            (674 reviews)
          </span>
        </p>
      </div>
      <div className="w-full dark:bg-[#313131] bg-white px-4 py-4 sm:px-5 sm:pl-[30px] rounded-b-[20px] rounded-t-[10px] overflow-hidden relative bottom-4">
        <p className="dark:text-white text-black text-xl sm:text-[24px] font-bold mt-3 sm:mt-5 hover:text-green-800 cursor-pointer truncate">
          {name}
        </p>
        <p className="text-[#6f7073] text-[14px] mt-2 sm:mt-3 flex items-center gap-2">
          <IoLocationSharp className="text-black dark:text-gray-300 text-[18px] shrink-0" />
          <span className="truncate">{location}</span>
        </p>
        <hr className="border border-[#dde1de] dark:border-none border-[0.5px] mt-4" />

        {/* 2-column spec grid replaces the fixed ml-10 / ml-24 spacing */}
        <div className="dark:text-white text-black mt-4 sm:mt-5 grid grid-cols-2 gap-x-3 gap-y-3 text-[14px] sm:text-[15px]">
          <p className="flex items-center gap-2 min-w-0">
            <IoIosSpeedometer className="shrink-0" />
            <span className="truncate">{milage} miles</span>
          </p>
          <p className="flex items-center gap-2 min-w-0">
            <GiGears className="shrink-0" />
            <span className="truncate">{gear_type}</span>
          </p>
          <p className="flex items-center gap-2 min-w-0">
            <BsFuelPumpFill className="shrink-0" />
            <span className="truncate">{gas_type}</span>
          </p>
          <p className="flex items-center gap-2 min-w-0">
            <PiSeatFill className="shrink-0" />
            <span className="truncate">{seats} seats</span>
          </p>
        </div>

        <div className="mt-6 sm:mt-8 mb-2 sm:mb-5 flex items-center justify-between gap-3">
          <p className="dark:text-white text-black font-semibold">
            <span className="text-[#6f7073] text-[13px]">from</span> ${price}
          </p>
          <button className="dark:bg-[#222222] bg-white dark:text-white text-black py-2.5 px-4 rounded-xl hover:bg-[#70f46d] cursor-pointer hover:text-black shadow-lg border border-[#dde1de] dark:border-none text-xs shrink-0">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
