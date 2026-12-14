import React from 'react'

const Checkoutpage = () => {
  return (
   <main class="mx-auto w-full max-w-[1170px] bg-white px-4 py-6 font-sans text-black">

  {/* <!-- Breadcrumb --> */}
  <nav class="flex items-center gap-3 text-sm">
    <a href="#" class="text-gray-500">Home</a>
    <span class="text-gray-500">/</span>
    <span>Cart</span>
  </nav>

  {/* <!-- ===================== CART TABLE ===================== --> */}
  <section class="mt-20">

    {/* <!-- Header row --> */}
    <div class="grid grid-cols-4 items-center rounded bg-white px-10 py-6 text-base shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
      <span>Product</span>
      <span>Price</span>
      <span class="text-center">Quantity</span>
      <span class="text-right">Subtotal</span>
    </div>

    {/* <!-- Row 1 --> */}
    <div class="mt-10 grid grid-cols-4 items-center rounded bg-white px-10 py-6 text-base shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
      <div class="flex items-center gap-5">
        <div class="relative h-[54px] w-[54px] shrink-0">
          <button type="button" aria-label="Remove"
                  class="absolute -left-2 -top-2 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#db4444] text-white">
            <svg class="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="4"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
          <img src="images/monitor.png" alt="LCD Monitor" class="h-full w-full object-contain" />
        </div>
        <span>LCD Monitor</span>
      </div>
      <span>$650</span>
      <div class="flex justify-center">
        <div class="flex h-[44px] w-[74px] items-center justify-between rounded border border-gray-400 px-3">
          <span>01</span>
          <div class="flex flex-col gap-0.5">
            <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>
            <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
      </div>
      <span class="text-right">$650</span>
    </div>

    {/* <!-- Row 2 --> */}
    <div class="mt-10 grid grid-cols-4 items-center rounded bg-white px-10 py-6 text-base shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
      <div class="flex items-center gap-5">
        <div class="relative h-[54px] w-[54px] shrink-0">
          <img src="images/gamepad.png" alt="H1 Gamepad" class="h-full w-full object-contain" />
        </div>
        <span>H1 Gamepad</span>
      </div>
      <span>$550</span>
      <div class="flex justify-center">
        <div class="flex h-[44px] w-[74px] items-center justify-between rounded border border-gray-400 px-3">
          <span>02</span>
          <div class="flex flex-col gap-0.5">
            <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>
            <svg class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
      </div>
      <span class="text-right">$1100</span>
    </div>

    {/* <!-- Action buttons --> */}
    <div class="mt-6 flex items-center justify-between">
      <a href="#" class="flex h-14 w-[218px] items-center justify-center rounded border border-gray-400 text-base font-medium">Return To Shop</a>
      <button type="button" class="h-14 w-[184px] rounded border border-gray-400 text-base font-medium">Update Cart</button>
    </div>
  </section>

  {/* <!-- ===================== COUPON + TOTAL ===================== --> */}
  <section class="mb-20 mt-20 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">

    {/* <!-- Coupon --> */}
    <div class="flex flex-wrap items-start gap-4">
      <input type="text" placeholder="Coupon Code"
             class="h-14 w-[300px] max-w-full rounded border border-black px-6 text-base placeholder-gray-500 outline-none" />
      <button type="button" class="h-14 w-[211px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">Apply Coupon</button>
    </div>

    {/* <!-- Cart total --> */}
    <div class="w-full rounded border-[1.5px] border-black p-6 lg:w-[470px]">
      <h3 class="text-xl font-medium">Cart Total</h3>

      <div class="mt-6 flex items-center justify-between border-b border-gray-400 pb-4 text-base">
        <span>Subtotal:</span><span>$1750</span>
      </div>
      <div class="mt-4 flex items-center justify-between border-b border-gray-400 pb-4 text-base">
        <span>Shipping:</span><span>Free</span>
      </div>
      <div class="mt-4 flex items-center justify-between text-base">
        <span>Total:</span><span>$1750</span>
      </div>

      <div class="mt-4 flex justify-center">
        <button type="button" class="h-14 w-[260px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">Procees to checkout</button>
      </div>
    </div>
  </section>

</main>
  )
}

export default Checkoutpage
