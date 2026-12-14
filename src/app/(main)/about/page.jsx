import About1 from "@/assets/about1.png";
import About2 from "@/assets/about2.png";
import About3 from "@/assets/about3.png";
import About4 from "@/assets/about4.png";
import Image from "next/image";

const Aboutpage = () => {
  return (
    <main className="mx-auto w-full max-w-292.5 bg-white px-4 py-6 font-sans text-black">
      {/* <!-- Breadcrumb -->/ */}
      <nav className="flex items-center gap-3 text-sm">
        <a href="#" className="text-gray-500">
          Home
        </a>
        <span className="text-gray-500">/</span>
        <span>About</span>
      </nav>

      {/* <!-- ===================== OUR STORY ===================== -->/ */}
      <section className="mt-16 flex flex-col items-center gap-10 lg:flex-row lg:gap-0">
        <div className="w-full lg:w-131.5 lg:shrink-0">
          <h1 className="text-5xl font-semibold tracking-widest">Our Story</h1>
          <p className="mt-10 text-base leading-6.5">
            Launced in 2015, Exclusive is South Asia's premier online shopping
            makterplace with an active presense in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sallers and 300 brands and serves 3 millioons customers
            across the region.
          </p>
          <p className="mt-6 text-base leading-6.5">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging&nbsp; from consumer.
          </p>
        </div>

        <div className="w-full lg:ml-auto lg:w-136.25">
          <Image
            src={About1}
            alt="Our Story"
            className="h-auto w-full rounded-r object-cover lg:h-[609px]"
          />
        </div>
      </section>

      {/* <!-- ===================== STATS ===================== -->/ */}
      <section className="mt-32 grid grid-cols-1 gap-7.5 sm:grid-cols-2 lg:grid-cols-4">
        {/* <!-- 1 --> */}
        <div className="flex h-57.5 flex-col items-center justify-center rounded border border-gray-300 bg-white hover:border-[#db4444] hover:bg-[#db4444] hover:text-white ">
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
                  d="M4 9V4h16v5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V9zM5 13v7h14v-7M10 20v-4h4v4"
                />
              </svg>
            </span>
          </span>
          <p className="mt-6 text-[32px] font-bold tracking-wider">10.5k</p>
          <p className="mt-2 text-base">Sallers active our site</p>
        </div>

        {/* <!-- 2 (active) -->/ */}
        <div className="flex h-57.5 flex-col items-center justify-center rounded border border-gray-300 bg-white over:border-[#db4444] hover:bg-[#db4444] hover:text-white ">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/30">
            <span className="flex h-14.5 w-14.5 items-center justify-center rounded-full bg-white text-black">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <circle cx="12" cy="12" r="9" />
                <path
                  stroke-linecap="round"
                  d="M14.500 9c-.5-1-1.500-1.500-2.500-1.500-1.500 0-2.500.8-2.500 2s1 1.700 2.500 2 2.500.8 2.500 2-1 2-2.500 2c-1 0-2-.5-2.500-1.500M12 5.500v13"
                />
              </svg>
            </span>
          </span>
          <p className="mt-6 text-[32px] font-bold tracking-wider">33k</p>
          <p className="mt-2 text-base">Mopnthly Produduct Sale</p>
        </div>

        {/* <!-- 3 -->/ */}
        <div className="flex h-57.5 flex-col items-center justify-center rounded border border-gray-300 bg-white over:border-[#db4444] hover:bg-[#db4444] hover:text-white ">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-300">
            <span className="flex h-14.5 w-14.5 items-center justify-center rounded-full bg-black text-white">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <rect x="4" y="8" width="16" height="13" rx="2" />
                <path
                  stroke-linecap="round"
                  d="M9 8V6a3 3 0 0 1 6 0v2M12 8v13"
                />
              </svg>
            </span>
          </span>
          <p className="mt-6 text-[32px] font-bold tracking-wider">45.5k</p>
          <p className="mt-2 text-base">Customer active in our site</p>
        </div>

        {/* <!-- 4 --> */}
        <div className="flex h-57.5 flex-col items-center justify-center rounded border border-gray-300 bg-white over:border-[#db4444] hover:bg-[#db4444] hover:text-white  ">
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
                  d="M9 4h6l-1.500 3h-3L9 4zM10.500 7C6 9 4 12.500 4 16c0 3 2 5 8 5s8-2 8-5c0-3.500-2-7-6.500-9"
                />
                <path
                  stroke-linecap="round"
                  d="M12 12v6M13.500 13.500c-.4-.6-1-.8-1.500-.8-.9 0-1.500.5-1.500 1.200s.6 1 1.500 1.200 1.500.5 1.500 1.200-.6 1.200-1.500 1.200c-.6 0-1.100-.3-1.500-.8"
                />
              </svg>
            </span>
          </span>
          <p className="mt-6 text-[32px] font-bold tracking-wider">25k</p>
          <p className="mt-2 text-base">Anual gross sale in our site</p>
        </div>
      </section>

      {/* <!-- ===================== TEAM ===================== --> */}
      <section className="mt-32 grid grid-cols-1 gap-7.5 md:grid-cols-3">
        {/* <!-- Member 1 --> */}
        <div>
          <div className="flex h-107.5 items-end justify-center overflow-hidden bg-[#f5f5f5]">
            <Image
              src={About2}
              alt="Tom Cruise"
              className="h-98.75 object-contain"
            />
          </div>
          <h3 className="mt-8 text-[32px] font-medium tracking-wider">
            Tom Cruise
          </h3>
          <p className="mt-2 text-base">Founder &amp; Chairman</p>
          <div className="mt-4 flex items-center gap-4">
            <a href="#" aria-label="Twitter">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.6"
              >
                <path
                  stroke-linejoin="round"
                  d="M22 5.800c-.7.300-1.500.500-2.300.600.800-.5 1.400-1.300 1.700-2.200-.8.500-1.600.800-2.500 1a3.900 3.900 0 0 0-6.700 3.600C8.900 8.600 6 7 4 4.600c-1 1.800-.5 4 1.200 5.200-.6 0-1.200-.2-1.700-.5 0 1.900 1.300 3.500 3.100 3.900-.6.200-1.100.2-1.700.1.500 1.500 1.900 2.700 3.600 2.700A7.900 7.900 0 0 1 3 17.600 11 11 0 0 0 9 19.400c7.200 0 11.200-6 11-11.400.800-.6 1.500-1.300 2-2.200z"
                />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.6"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.500" cy="6.500" r=".6" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-2xl font-medium leading-none"
            >
              in
            </a>
          </div>
        </div>

        {/* <!-- Member 2 --> */}
        <div>
          <div className="flex h-107.5 items-end justify-center overflow-hidden bg-[#f5f5f5]">
            <Image
              src={About3}
              alt="Emma Watson"
              className="h-98.75 object-contain"
            />
          </div>
          <h3 className="mt-8 text-[32px] font-medium tracking-wider">
            Emma Watson
          </h3>
          <p className="mt-2 text-base">Managing Director</p>
          <div className="mt-4 flex items-center gap-4">
            <a href="#" aria-label="Twitter">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.6"
              >
                <path
                  stroke-linejoin="round"
                  d="M22 5.800c-.7.300-1.500.500-2.300.600.800-.5 1.400-1.300 1.700-2.200-.8.500-1.600.800-2.500 1a3.900 3.900 0 0 0-6.700 3.600C8.900 8.600 6 7 4 4.600c-1 1.800-.5 4 1.200 5.200-.6 0-1.200-.2-1.700-.5 0 1.900 1.300 3.500 3.100 3.900-.6.200-1.100.2-1.700.1.500 1.500 1.900 2.700 3.600 2.700A7.900 7.900 0 0 1 3 17.600 11 11 0 0 0 9 19.400c7.200 0 11.200-6 11-11.400.800-.6 1.500-1.300 2-2.200z"
                />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.6"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.500" cy="6.500" r=".6" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-2xl font-medium leading-none"
            >
              in
            </a>
          </div>
        </div>

        {/* <!-- Member 3 --> */}
        <div>
          <div className="flex h-107.5 items-end justify-center overflow-hidden bg-[#f5f5f5]">
            <Image
              src={About4}
              alt="Will Smith"
              className="h-98.75 object-contain"
            />
          </div>
          <h3 className="mt-8 text-[32px] font-medium tracking-wider">
            Will Smith
          </h3>
          <p className="mt-2 text-base">Product Designer</p>
          <div className="mt-4 flex items-center gap-4">
            <a href="#" aria-label="Twitter">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.6"
              >
                <path
                  stroke-linejoin="round"
                  d="M22 5.800c-.7.300-1.500.500-2.300.600.800-.5 1.400-1.300 1.700-2.200-.8.500-1.600.800-2.500 1a3.900 3.900 0 0 0-6.700 3.600C8.900 8.600 6 7 4 4.600c-1 1.800-.5 4 1.200 5.200-.6 0-1.200-.2-1.700-.5 0 1.900 1.300 3.500 3.100 3.900-.6.200-1.100.2-1.700.1.500 1.500 1.900 2.700 3.600 2.700A7.900 7.900 0 0 1 3 17.600 11 11 0 0 0 9 19.400c7.200 0 11.200-6 11-11.400.800-.6 1.500-1.300 2-2.200z"
                />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.6"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.500" cy="6.500" r=".6" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-2xl font-medium leading-none"
            >
              in
            </a>
          </div>
        </div>
      </section>

      {/* <!-- ===================== SERVICES ===================== --> */}
      <section className="mb-20 mt-40 grid grid-cols-1 gap-16 text-center sm:grid-cols-3">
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
          <p className="mt-2 text-sm">Free delivery for all orders over $140</p>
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
      </section>
    </main>
  );
};

export default Aboutpage;
