
const Category = () => {
  return (
    <section className=" pt-35 pb-35">
      <div className="container">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#db4444]"></span>
          <span className="text-base font-semibold text-[#db4444]">
            Categories
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-3xl font-semibold tracking-wider md:text-4xl">
            Browse By Category
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-[#f5f5f5]"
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
              className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-[#f5f5f5]"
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

        <div className="mt-16 grid grid-cols-2 gap-7.5 sm:grid-cols-3 lg:grid-cols-6">
          <a
            href="#"
            className="flex h-36.25 flex-col items-center justify-center gap-4 rounded border border-gray-300 hover:border-[#db4444] hover:bg-[#db4444] hover:text-white"
          >
            <svg
              className="h-14 w-14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <rect x="7" y="2" width="10" height="20" rx="2" />
              <path d="M11 19h2" />
            </svg>
            <span className="text-base">Phones</span>
          </a>
          <a
            href="#"
            className="flex h-36.25 flex-col items-center justify-center gap-4 rounded border border-gray-300 hover:border-[#db4444] hover:bg-[#db4444] hover:text-white"
          >
            <svg
              className="h-14 w-14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <rect x="3" y="4" width="18" height="12" rx="1" />
              <path d="M8 20h8M12 16v4" />
            </svg>
            <span className="text-base">Computers</span>
          </a>
          <a
            href="#"
            className="flex h-36.25 flex-col items-center justify-center gap-4 rounded border border-gray-300 hover:border-[#db4444] hover:bg-[#db4444] hover:text-white"
          >
            <svg
              className="h-14 w-14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <rect x="7" y="6" width="10" height="12" rx="3" />
              <path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3M12 10v3h2" />
            </svg>
            <span className="text-base">SmartWatch</span>
          </a>
          {/* <!-- Active --> */}
          <a
            href="#"
            className="flex h-36.25 flex-col items-center justify-center gap-4 rounded border  border-gray-300 hover:border-[#db4444] hover:bg-[#db4444] hover:text-white"
          >
            <svg
              className="h-14 w-14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M8 7l1.500-3h5L16 7" />
              <circle cx="12" cy="13.500" r="3.500" />
            </svg>
            <span className="text-base">Camera</span>
          </a>
          <a
            href="#"
            className="flex h-36.25 flex-col items-center justify-center gap-4 rounded border border-gray-300 hover:border-[#db4444] hover:bg-[#db4444] hover:text-white"
          >
            <svg
              className="h-14 w-14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <path d="M4 16v-4a8 8 0 0 1 16 0v4" />
              <rect x="3" y="14" width="4" height="7" rx="1.500" />
              <rect x="17" y="14" width="4" height="7" rx="1.500" />
            </svg>
            <span className="text-base">HeadPhones</span>
          </a>
          <a
            href="#"
            className="flex h-36.25 flex-col items-center justify-center gap-4 rounded border border-gray-300 hover:border-[#db4444] hover:bg-[#db4444] hover:text-white"
          >
            <svg
              className="h-14 w-14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="1"
            >
              <rect x="2" y="7" width="20" height="10" rx="3" />
              <path d="M6 12h4M8 10v4M15 11h.01M17.500 13h.01" />
            </svg>
            <span className="text-base">Gaming</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Category;
