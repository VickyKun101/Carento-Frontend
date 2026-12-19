'use client'

import { IoIosCheckmarkCircle } from "react-icons/io";
import HeroSearch from "@/components/search";
import Card from "@/components/card";
import { carBrands } from "@/utils/brands";
import CardBrandCard from "@/components/car-ui/brands-car";
import Marquee from "react-fast-marquee";
import SectionHead from "@/components/car-ui/sectionHead";
import { CarentoSections } from "@/components/CarentoSection";

export default function Section() {
  return (
    // overflow-x-hidden stops any stray element from causing sideways scroll on phones
    <div className="w-full overflow-x-hidden">
      {/* Hero: normal flow instead of absolute + magic margin, so it fits any screen height/width */}
      <section className="relative w-full bg-[url('/bground-car.png')] bg-cover bg-center bg-no-repeat">
        <div className="bg-black/50 w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[720px] flex items-center">
          {/* top padding clears the fixed navbar, bottom padding leaves room for the overlapping search card */}
          <div className="w-full max-w-[760px] px-5 sm:px-10 lg:pl-[100px] lg:pr-0 pt-36 pb-32 sm:pt-40 sm:pb-40 flex flex-col justify-center">
            <p className="text-[#70f46d] font-medium text-sm sm:text-[16px] dark:text-emerald-400 dark:font-semibold">
              Find Your Perfect Car
            </p>
            <h1 className="mt-2 text-white font-bold text-3xl leading-tight sm:text-5xl lg:text-[50px] drop-shadow-md">
              Looking for a vehicle? <br className="hidden sm:block" />
              You’re in the perfect spot.
            </h1>
            <div className="mt-6 sm:mt-[30px] flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-2 text-white font-medium text-[13px]">
              <p className="flex items-center gap-1">
                <IoIosCheckmarkCircle className="size-5 sm:size-6 shrink-0 text-[#70f46d]" />
                High quality at a low cost
              </p>
              <p className="flex items-center gap-1">
                <IoIosCheckmarkCircle className="size-5 sm:size-6 shrink-0 text-[#70f46d]" />
                Premium services.
              </p>
              <p className="flex items-center gap-1">
                <IoIosCheckmarkCircle className="size-5 sm:size-6 shrink-0 text-[#70f46d]" />
                24/7 roadside support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="dark:bg-ourgray">
        <div className="px-4 sm:px-5 lg:px-22 py-8">
          {/* Search card overlaps the bottom of the hero */}
          <div className="relative z-10 flex w-full items-center justify-center">
            <div className="w-full lg:w-[85%] xl:w-[60%] -mt-24 sm:-mt-28 lg:-mt-32">
              <HeroSearch />
            </div>
          </div>

          <SectionHead
            title="Premium Brands"
            subtitle="Unveil the finest selection of high end vehicle"
            actionText="See All"
            url="/"
          />

          <Marquee pauseOnHover={true} className="flex gap-x-5 mt-8">
            {carBrands.map((items, index) => (
              <CardBrandCard key={index} logo={items.icon} name={items.name} />
            ))}
          </Marquee>
        </div>
      </div>

      <div className="px-4 sm:px-5 lg:px-22 mt-5 py-8">
        <SectionHead
          title="Most Searched Vehicles"
          subtitle="The world's leading car brands"
        />

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6">
          <Card
            ImageUrl="/images/audi.png"
            gas_type="Feul"
            gear_type="Automatic"
            location="Abuja"
            milage="34899"
            seats={8}
            name="Mercedez Benz"
            price={300000}
          />

          <Card
            ImageUrl="/images/merc.png"
            gas_type="Feul"
            gear_type="Automatic"
            location="Abuja"
            milage="34899"
            seats={8}
            name="Toyota HighLander"
            price={175000}
          />

          <Card
            ImageUrl="/images/volks.png"
            gas_type="Feul"
            gear_type="Automatic"
            location="Abuja"
            milage="34899"
            seats={8}
            name="Ford 3320"
            price={125000}
          />

          <Card
            ImageUrl="/highlander.jpg"
            gas_type="Feul"
            gear_type="Automatic"
            location="Abuja"
            milage="34899"
            seats={8}
            name="Bugatti Vernon"
            price={166000}
          />
        </div>
        <CarentoSections />
      </div>
    </div>
  );
}
