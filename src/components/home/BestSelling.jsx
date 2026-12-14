import { bestSelling, products } from "@/data/products";
import Image from "next/image";
import React from "react";

const BestSelling = () => {
  return (
    <section className="  pb-35">
      <div className="container">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#db4444]"></span>
          <span className="text-base font-semibold text-[#db4444]">
            This Month
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-3xl font-semibold tracking-wider md:text-4xl">
            Best Selling Products
          </h2>
          <a
            href="#"
            className="rounded bg-[#db4444] px-12 py-4 text-base font-medium text-white"
          >
            View All
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-4">
          {/* <!-- 1 --> */}
         {bestSelling.map((product) => (
           <div key={product.id}>
            <div className="relative flex h-62.5 items-center justify-center bg-[#f5f5f5]">
              <div className="absolute right-3 top-3 flex flex-col gap-2">
                <button
                  type="button"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.8"
                  >
                    <path
                      stroke-linejoin="round"
                      d="M12 20s-8-4.800-8-10.600A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 8 2.400C20 15.200 12 20 12 20z"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-white"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.8"
                  >
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
              <Image
                src={product.image}
                alt="The north coat"
                className="h-40 object-contain"
              />
            </div>
            <h3 className="mt-4 text-base font-medium">{product.name}</h3>
            <p className="mt-2 text-base font-medium text-[#db4444]">
              ${product.price} <span className="ml-2 text-gray-500 line-through">${product.oldPrice}</span>
            </p>
            <p className="mt-2 text-sm">
              <span className="text-yellow-400">★★★★★</span>{" "}
              <span className="ml-1 font-semibold text-gray-500">({product.reviews})</span>
            </p>
          </div>
         ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
