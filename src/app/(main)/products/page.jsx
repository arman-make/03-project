import { view } from "@/data/products";
import Image from "next/image";

const Productspage = () => {
  return (
    <main class="mx-auto w-full max-w-[1170px] bg-white px-4 py-6 font-sans text-black">
      {/* <!-- Breadcrumb --> */}
      <nav class="flex items-center gap-3 text-sm">
        <a href="#" class="text-gray-500">
          home
        </a>
        <span class="text-gray-500">/</span>
        <span class="text-gray-500">shop</span>
      </nav>

      <div class="mt-14 flex flex-col gap-10 lg:flex-row lg:gap-[30px]">
        {/* <!-- ===================== SIDEBAR ===================== --> */}
        <aside class="w-full shrink-0 lg:w-[250px]">
          <h2 class="text-xl font-bold tracking-wide">Shop by Category</h2>
          <ul class="mt-6 space-y-6 text-base">
            <li>
              <a href="#">Woman’s Fashion</a>
            </li>
            <li>
              <a href="#">Men’s Fashion</a>
            </li>
            <li>
              <a href="#">Electronics</a>
            </li>
            <li>
              <a href="#">Home &amp; Lifestyle</a>
            </li>
            <li>
              <a href="#">Medicine</a>
            </li>
            <li>
              <a href="#">Sports &amp; Outdoor</a>
            </li>
            <li>
              <a href="#">Baby’s &amp; Toys</a>
            </li>
            <li>
              <a href="#">Groceries &amp; Pets</a>
            </li>
            <li>
              <a href="#">Health &amp; Beauty</a>
            </li>
          </ul>

          <h2 class="mt-12 text-xl font-bold tracking-wide">Shop by Color</h2>
          <ul class="mt-16 space-y-6 text-base text-gray-500">
            <li class="flex items-center gap-3">
              <span class="h-2.5 w-2.5 rounded-full bg-[#ff0000]"></span>Color 2
            </li>
            <li class="flex items-center gap-3">
              <span class="h-2.5 w-2.5 rounded-full bg-[#00ff2a]"></span>Color 3
            </li>
          </ul>
        </aside>

        {/* <!-- ===================== PRODUCTS ===================== --> */}
        <section class="flex-1">
          {/* <!-- Show --> */}
          <div class="flex items-center justify-end gap-4 text-base">
            <span>Show :</span>
            <div class="flex h-7 w-[97px] items-center justify-center rounded border border-gray-300 text-base">
              6
            </div>
          </div>

          {/* <!-- Grid --> */}
          <div class="mt-9 grid grid-cols-1 gap-x-[30px] gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            {/* <!-- Card 1 --> */}
            {view.map((product) => (
              <div key={product.id}>
                <div class="group relative h-[250px] overflow-hidden rounded bg-[#f5f5f5]">
                  <span class="absolute left-3 top-3 rounded bg-[#db4444] px-3 py-1 text-xs text-white">
                    -{product.discount}%
                  </span>
                  <div class="absolute right-3 top-3 flex flex-col gap-2">
                    <button
                      type="button"
                      class="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                    >
                      <svg
                        class="h-5 w-5"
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
                        class="h-5 w-5"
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
                    alt="AK-900 Wired Keyboard"
                    class="absolute left-1/2 top-[45%] w-[190px] -translate-x-1/2 -translate-y-1/2 object-contain"
                  />
                  <button
                    type="button"
                    class="absolute bottom-0 left-0 h-[41px] w-full bg-black text-base text-white translate-full transition-transform duration-300 ease-in-out group-hover:translate-0"
                  >
                    Add To Cart
                  </button>
                </div>
                <h3 class="mt-4 text-base font-medium">{product.name}</h3>
                <p class="mt-2 text-base font-medium text-[#db4444]">
                  ${product.price}
                  <span class="ml-2 text-gray-500 line-through">
                    ${product.oldPrice}
                  </span>
                </p>
                <p class="mt-2 text-base">
                  <span class="text-yellow-400">★★★★</span>
                  <span class="text-gray-300">★</span>{" "}
                  <span class="ml-1 font-semibold text-gray-500">
                    ({product.reviews})
                  </span>
                </p>
              </div>
            ))}
          </div>

          {/* <!-- Pagination --> */}
          <div class="mt-10 flex items-center gap-[10px]">
            <button
              type="button"
              class="h-7 w-14 bg-black text-base text-white"
            >
              1
            </button>
            <button
              type="button"
              class="h-7 w-14 bg-black text-base text-white"
            >
              1
            </button>
            <button
              type="button"
              class="h-7 w-14 bg-black text-base text-white"
            >
              1
            </button>
            <button
              type="button"
              class="h-7 w-14 bg-black text-base text-white"
            >
              1
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Productspage;
