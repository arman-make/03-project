import React from "react";

const Services = () => {
  return (
    <section className=" pb-35 ">
      <div className="container">
        <div className="grid grid-cols-1 gap-16 text-center sm:grid-cols-3">
          <div className="flex flex-col items-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-300">
              <span className="flex h-14.5 w-14.5 items-center justify-center rounded-full bg-black text-white">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linejoin="round"
                    d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"
                  />
                  <circle cx="7" cy="18" r="1.800" />
                  <circle cx="17" cy="18" r="1.800" />
                </svg>
              </span>
            </span>
            <h3 className="mt-6 text-xl font-semibold uppercase">
              Free and Fast Delivery
            </h3>
            <p className="mt-2 text-sm">
              Free delivery for all orders over $140
            </p>
          </div>

          <div className="flex flex-col items-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-300">
              <span className="flex h-14.5 w-14.5 items-center justify-center rounded-full bg-black text-white">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path d="M4 16v-4a8 8 0 0 1 16 0v4" />
                  <rect x="3" y="14" width="4" height="6" rx="1.500" />
                  <rect x="17" y="14" width="4" height="6" rx="1.500" />
                </svg>
              </span>
            </span>
            <h3 className="mt-6 text-xl font-semibold uppercase">
              24/7 Customer Service
            </h3>
            <p className="mt-2 text-sm">Friendly 24/7 customer support</p>
          </div>

          <div className="flex flex-col items-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-300">
              <span className="flex h-14.5 w-14.5 items-center justify-center rounded-full bg-black text-white">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linejoin="round"
                    d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.500 12l2.500 2.500 4.500-5"
                  />
                </svg>
              </span>
            </span>
            <h3 className="mt-6 text-xl font-semibold uppercase">
              Money Back Guarantee
            </h3>
            <p className="mt-2 text-sm">We return money within 30 days</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
