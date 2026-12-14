import { products } from "@/data/products";
import Image from "next/image";
import Link from "next/link";

const FlashSales = () => {
  return (
    <section className=" pt-33.25">
      <div className="container">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#db4444]"></span>
          <span className="text-base font-semibold text-[#db4444]">
            Today's
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-wrap items-end gap-10 lg:gap-20">
            <h2 className="text-3xl font-semibold tracking-wider md:text-4xl">
              Flash Sales
            </h2>

            {/* <!-- Countdown --> */}
            <div className="flex items-end gap-4">
              <div>
                <p className="text-xs font-medium">Days</p>
                <p className="text-3xl font-bold tracking-wider">03</p>
              </div>
              <span className="pb-1 text-2xl font-bold text-[#db4444]">:</span>
              <div>
                <p className="text-xs font-medium">Hours</p>
                <p className="text-3xl font-bold tracking-wider">23</p>
              </div>
              <span className="pb-1 text-2xl font-bold text-[#db4444]">:</span>
              <div>
                <p className="text-xs font-medium">Minutes</p>
                <p className="text-3xl font-bold tracking-wider">19</p>
              </div>
              <span className="pb-1 text-2xl font-bold text-[#db4444]">:</span>
              <div>
                <p className="text-xs font-medium">Seconds</p>
                <p className="text-3xl font-bold tracking-wider">56</p>
              </div>
            </div>
          </div>

          {/* <!-- Arrows --> */}
          <div className="flex gap-2">
            <button
              type="button"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#f5f5f5]"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M19 12H5m6-6l-6 6 6 6"
                />
              </svg>
            </button>
            <button
              type="button"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#f5f5f5]"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M5 12h14m-6-6l6 6-6 6"
                />
              </svg>
            </button>
          </div>
        </div>
        <div class="mt-10 grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className=" ">
              <div className="relative group flex h-[250px] items-center justify-center bg-[#f5f5f5] overflow-hidden">
                <span className="absolute left-3 top-3 rounded bg-[#db4444] px-3 py-1 text-xs text-white">
                  -{product.discount}%
                </span>
                <div class="absolute right-3 top-3 flex flex-col gap-2">
                  <button
                    type="button"
                   className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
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
                    class="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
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
                  alt="Gamepad"
                 className="h-[130px] object-contain absolute"
                />
                 <button
                    type="button"
                    class="absolute bottom-10 left-0 h-[41px] w-full bg-black text-base text-white translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0"
                  >
                    Add To Cart
                  </button>
              </div>
              
              <h3 className="mt-4 text-base font-medium">{product.name}</h3>
              <p class="mt-2 text-base font-medium text-[#db4444]">
                ${product.price} <span className="ml-2 text-gray-500 line-through">${product.oldPrice}</span>
              </p>
              <p className="mt-2 text-sm">
                <span className="text-yellow-400">★★★★★</span>{}
                <span className="ml-1 font-semibold text-gray-500">({product.reviews})</span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link
           href="/products"
            className="inline-block rounded bg-[#db4444] px-12 py-4 text-base font-medium text-white"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlashSales;
