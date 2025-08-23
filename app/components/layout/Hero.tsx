import Image from 'next/image'
import React from 'react'

export default function Hero() {
  return (
    <div className="container px-6 py-16 mx-auto bg-[#111827] text-gray-100 rounded-2xl shadow-xl h-[clac(100vh-150px)] overflow-hidden">
      <div className="items-center lg:flex">
        {/* النصوص */}
        <div className="w-full lg:w-1/2">
          <div className="lg:max-w-lg">
            <h1 className="text-4xl font-bold text-gray-100 lg:text-5xl leading-snug">
              Discover your next <br />
              <span className="text-[#FFD700]">perfect outfit</span>
            </h1>

            <p className="mt-4 text-gray-400 text-lg">
              Shop our latest collection with confidence. Find elegant and stylish clothes for every occasion.
            </p>

            <button className="px-6 py-3 mt-8 text-sm font-medium tracking-wide text-gray-900 uppercase transition-colors duration-300 transform bg-accent hover:bg-yellow-400 cursor-pointer hover:text-white rounded-lg shadow-md focus:outline-none">
              Shop Now
            </button>
          </div>
        </div>

        {/* الصورة */}
        <div className="flex items-center justify-center w-full mt-10 lg:mt-0 lg:w-1/2">
          <Image
            src="https://merakiui.com/images/components/Catalogue-pana.svg"
            alt="Catalogue"
            width={500}
            height={500}
            className="w-full h-full lg:max-w-3xl"
          />
        </div>
      </div>
    </div>
  );
}
