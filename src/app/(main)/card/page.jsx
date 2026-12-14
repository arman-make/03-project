import React from 'react'

const Cardpage = () => {
  return (
   <main className="mx-auto w-full max-w-[1170px] bg-white px-4 py-6 font-sans text-black">

  {/* <!-- Breadcrumb --> */}
  <nav classNameName="flex items-center gap-3 text-sm">
    <a href="#" className="text-gray-500">Home</a>
    <span className="text-gray-500">/</span>
    <span>Cart</span>
  </nav>

  {/* <!-- ===================== CART TABLE ===================== --> */}
  <section className="mt-20 overflow-x-auto">
    <div className="min-w-[720px]">

      {/* <!-- Header row --> */}
      <div className="grid grid-cols-4 items-center rounded bg-white px-10 py-6 text-base shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
        <span>Product</span>
        <span>Price</span>
        <span className="text-center">Quantity</span>
        <span className="text-right">Subtotal</span>
      </div>

      {/* <!-- Row 1 --> */}
      <div className="mt-10 grid grid-cols-4 items-center rounded bg-white px-10 py-6 text-base shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-5">
          <div className="relative h-[54px] w-[54px] shrink-0">
            <button type="button" aria-label="Remove"
                    className="absolute -left-2 -top-2 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#db4444] text-white">
              <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="4"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <img src="images/monitor.png" alt="LCD Monitor" className="h-full w-full object-contain" />
          </div>
          <span>LCD Monitor</span>
        </div>
        <span>$650</span>
        <div className="flex justify-center">
          <div className="flex h-[44px] w-[74px] items-center justify-between rounded border border-gray-400 px-3">
            <span>01</span>
            <div className="flex flex-col gap-0.5">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>
            </div>
          </div>
        </div>
        <span className="text-right">$650</span>
      </div>

      {/* <!-- Row 2 --> */}
      <div className="mt-10 grid grid-cols-4 items-center rounded bg-white px-10 py-6 text-base shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-5">
          <div className="relative h-[54px] w-[54px] shrink-0">
            <button type="button" aria-label="Remove"
                    className="absolute -left-2 -top-2 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#db4444] text-white">
              <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="4"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
            <img src="images/gamepad.png" alt="H1 Gamepad" className="h-full w-full object-contain" />
          </div>
          <span>H1 Gamepad</span>
        </div>
        <span>$550</span>
        <div className="flex justify-center">
          <div className="flex h-[44px] w-[74px] items-center justify-between rounded border border-gray-400 px-3">
            <span>02</span>
            <div className="flex flex-col gap-0.5">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 15l6-6 6 6"/></svg>
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>
            </div>
          </div>
        </div>
        <span className="text-right">$1100</span>
      </div>
    </div>

    {/* <!-- Action buttons --> */}
    <div className="mt-6 flex min-w-[720px] items-center justify-between">
      <a href="#" className="flex h-14 w-[218px] items-center justify-center rounded border border-gray-400 text-base font-medium">Return To Shop</a>
      <button type="button" className="h-14 w-[184px] rounded border border-gray-400 text-base font-medium">Update Cart</button>
    </div>
  </section>

  {/* <!-- ===================== COUPON + TOTAL ===================== --> */}
  <section className="mb-20 mt-20 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">

    {/* <!-- Coupon --> */}
    <div className="flex flex-wrap items-start gap-4">
      <input type="text" placeholder="Coupon Code"
             className="h-14 w-[300px] max-w-full rounded border border-black px-6 text-base placeholder-gray-500 outline-none" />
      <button type="button" className="h-14 w-[211px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">Apply Coupon</button>
    </div>

    {/* <!-- Cart total --> */}
    <div className="w-full rounded border-[1.5px] border-black p-6 lg:w-[470px]">
      <h3 className="text-xl font-medium">Cart Total</h3>

      <div className="mt-6 flex items-center justify-between border-b border-gray-400 pb-4 text-base">
        <span>Subtotal:</span><span>$1750</span>
      </div>
      <div className="mt-4 flex items-center justify-between border-b border-gray-400 pb-4 text-base">
        <span>Shipping:</span><span>Free</span>
      </div>
      <div className="mt-4 flex items-center justify-between text-base">
        <span>Total:</span><span>$1750</span>
      </div>

      <div className="mt-4 flex justify-center">
        <button type="button" className="h-14 w-[260px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">Procees to checkout</button>
      </div>
    </div>
  </section>

</main>
  )
}

export default Cardpage
