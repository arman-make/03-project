import { products } from "@/data/products"
import Image from "next/image"
import { notFound } from "next/navigation";

const ProductDetailpage = async ({ params }) => {

  const { id } = await params;

  const product = products.find (
    (item) => item.id === Number(id)
  ) ;

  if (!product) {
    notFound();
  }
  return (
   <main class="mx-auto w-full max-w-[1170px] bg-white px-4 py-6 font-sans text-black">

  {/* <!-- Breadcrumb --> */}
  <nav class="flex flex-wrap items-center gap-3 text-sm">
    <a href="#" class="text-gray-500">Account</a>
    <span class="text-gray-500">/</span>
    <a href="#" class="text-gray-500">Gaming</a>
    <span class="text-gray-500">/</span>
    <span>{product.name}</span>
  </nav>                                            

  <div class="mt-16 flex flex-col gap-8 lg:flex-row lg:gap-[30px]">

    {/* <!-- ===================== GALLERY ===================== --> */}                                         
    <div class="flex flex-col-reverse gap-4 md:flex-row md:gap-[30px]">

      {/* <!-- Thumbnails --> */}                               
      <div class="flex gap-4 md:w-[170px] md:shrink-0 md:flex-col">
        <button type="button" class="flex h-[138px] w-[170px] items-center justify-center rounded bg-[#f5f5f5]">
          <img src="images/gamepad-1.png" alt="" class="h-[100px] object-contain" />
        </button>
        <button type="button" class="flex h-[138px] w-[170px] items-center justify-center rounded bg-[#f5f5f5]">
          <img src="images/gamepad-2.png" alt="" class="h-[100px] object-contain" />
        </button>
        <button type="button" class="flex h-[138px] w-[170px] items-center justify-center rounded bg-[#f5f5f5]">
          <img src="images/gamepad-3.png" alt="" class="h-[100px] object-contain" />
        </button>
        <button type="button" class="flex h-[138px] w-[170px] items-center justify-center rounded bg-[#f5f5f5]">
          <img src="images/gamepad-4.png" alt="" class="h-[100px] object-contain" />   
        </button>
      </div>

      {/* <!-- Main image --> */}
      <div class="flex h-[400px] w-full items-center justify-center rounded bg-[#f5f5f5] md:h-[600px] md:w-[500px]">
        <Image src={product.slug} alt="Havic HV G-92 Gamepad" class="w-[85%] object-contain" />
      </div>
    </div>

    {/* <!-- ===================== INFO ===================== --> */}
    <div class="w-full lg:w-[400px]">
      <h1 class="text-2xl font-semibold tracking-wider">{product.name}</h1>

      {/* <!-- Rating --> */}
      <div class="mt-4 flex flex-wrap items-center gap-4 text-sm">
        <span class="text-base tracking-wide text-yellow-400">★★★★<span class="text-gray-300">★</span></span>
        <span class="text-gray-500">({product.reviews} Reviews)</span>
        <span class="h-4 w-px bg-gray-400"></span>
        <span class="text-[#00ff66]">In Stock</span>
      </div>

      {/* <!-- Price --> */}
      <p class="mt-4 text-2xl tracking-wider">${product.price}.00</p>

      {/* <!-- Description --> */}
      <p class="mt-6 text-sm leading-[21px]">
        PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install &amp; mess free removal Pressure sensitive.
      </p>

      <hr class="mt-6 border-gray-400" />

      {/* <!-- Colours --> */}
      <div class="mt-6 flex items-center gap-6">
        <span class="text-xl tracking-wide">Colours:</span>
        <div class="flex items-center gap-2">
          <span class="flex h-5 w-5 items-center justify-center rounded-full border-2 border-black"><span class="h-3 w-3 rounded-full bg-[#a0bcc2]"></span></span>
          <span class="h-5 w-5 rounded-full bg-[#e07575]"></span>
        </div>
      </div>

      {/* <!-- Size --> */}
      <div class="mt-6 flex items-center gap-6">
        <span class="text-xl tracking-wide">Size:</span>
        <div class="flex items-center gap-4">
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded border border-gray-400 text-sm font-medium">XS</button>
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded border border-gray-400 text-sm font-medium">S</button>
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded border border-[#db4444] bg-[#db4444] text-sm font-medium text-white">M</button>
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded border border-gray-400 text-sm font-medium">L</button>
          <button type="button" class="flex h-8 w-8 items-center justify-center rounded border border-gray-400 text-sm font-medium">XL</button>
        </div>
      </div>

      {/* <!-- Quantity + Buy --> */}
      <div class="mt-6 flex items-center gap-4">
        <div class="flex h-11 items-stretch">
          <button type="button" class="flex w-10 items-center justify-center rounded-l border border-gray-400">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" d="M5 12h14"/></svg>
          </button>
          <span class="flex w-20 items-center justify-center border-y border-gray-400 text-xl font-medium">2</span>
          <button type="button" class="flex w-10 items-center justify-center rounded-r bg-[#db4444] text-white">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>

        <button type="button" class="h-11 w-[165px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">Buy Now</button>

        <button type="button" aria-label="Wishlist" class="flex h-10 w-10 items-center justify-center rounded border border-gray-400">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6"><path stroke-linejoin="round" d="M12 20.500s-8-4.800-8-10.600A4.400 4.400 0 0 1 8.400 5.500c1.500 0 2.900.8 3.600 2 .7-1.200 2.100-2 3.600-2A4.400 4.400 0 0 1 20 9.900c0 5.800-8 10.600-8 10.600z"/></svg>
        </button>
      </div>

      {/* <!-- Delivery box --> */}
      <div class="mt-10 rounded border border-gray-500">
        <div class="flex items-center gap-4 border-b border-gray-500 p-4">
          <svg class="h-10 w-10 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.3"><path stroke-linejoin="round" d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.800"/><circle cx="17" cy="18" r="1.800"/><path stroke-linecap="round" d="M4 9h5M4 12h4"/></svg>
          <div>
            <p class="text-base font-medium">Free Delivery</p>
            <a href="#" class="mt-2 inline-block text-xs font-medium underline">Enter your postal code for Delivery Availability</a>
          </div>
        </div>
        <div class="flex items-center gap-4 p-4">
          <svg class="h-10 w-10 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.3"><path stroke-linecap="round" stroke-linejoin="round" d="M20 12a8 8 0 0 0-13.500-5.800L4 8.500M4 4v4.500h4.500M4 12a8 8 0 0 0 13.500 5.800L20 15.500M20 20v-4.500h-4.500"/></svg>
          <div>
            <p class="text-base font-medium">Return Delivery</p>
            <p class="mt-2 text-xs font-medium">Free 30 Days Delivery Returns. <a href="#" class="underline">Details</a></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>
  )
}

export default ProductDetailpage
