
const Topver = () => {
  return (
    <div class="w-full bg-black font-sans text-white">
      <div class="mx-auto flex h-12 max-w-[1440px] items-center justify-center px-4 lg:justify-between">
        {/* <!-- Left spacer (text ke majhe rakhar jonno) --> */}
        <div class="hidden w-[200px] lg:block"></div>

        {/* <!-- Message --> */}
        <p class="text-center text-sm">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          <a href="#" class="ml-2 font-semibold underline underline-offset-2">
            ShopNow
          </a>
        </p>

        {/* <!-- Language --> */}
        <button
          type="button"
          class="hidden w-[200px] items-center justify-end gap-2 pr-24 text-sm lg:flex"
        >
          English
          <svg
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 9l6 6 6-6"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Topver;
