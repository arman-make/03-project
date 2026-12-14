import React from 'react'

const Contactpage = () => {
  return (
   <section class="mx-auto w-full max-w-[1170px] bg-white px-4 py-6 font-sans text-black">

  {/* <!-- Breadcrumb --> */}
  <nav class="flex items-center gap-3 text-sm">
    <a href="#" class="text-gray-500">Home</a>
    <span class="text-gray-500">/</span>
    <span>Cantact</span>
  </nav>

  <div class="mt-20 flex flex-col gap-8 lg:flex-row">

    {/* <!-- LEFT: empty space for contact info card --> */}
    <div class="hidden w-[340px] shrink-0 lg:block"></div>

    {/* <!-- RIGHT: Form card --> */}
    <form class="w-full rounded bg-white p-8 shadow-[0_1px_13px_rgba(0,0,0,0.05)] lg:flex-1">

      {/* <!-- Name / Email / Phone --> */}
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="relative">
          <input type="text" placeholder="Your Name"
                 class="h-[50px] w-full rounded bg-[#f5f5f5] px-4 pr-8 text-base text-black placeholder-gray-500 outline-none" />
          <span class="pointer-events-none absolute left-[93px] top-1/2 -translate-y-1/2 text-[#db4444]">*</span>
        </div>
        <div class="relative">
          <input type="email" placeholder="Your Email"
                 class="h-[50px] w-full rounded bg-[#f5f5f5] px-4 pr-8 text-base text-black placeholder-gray-500 outline-none" />
          <span class="pointer-events-none absolute left-[96px] top-1/2 -translate-y-1/2 text-[#db4444]">*</span>
        </div>
        <div class="relative">
          <input type="tel" placeholder="Your Phone"
                 class="h-[50px] w-full rounded bg-[#f5f5f5] px-4 pr-8 text-base text-black placeholder-gray-500 outline-none" />
          <span class="pointer-events-none absolute left-[98px] top-1/2 -translate-y-1/2 text-[#db4444]">*</span>
        </div>
      </div>

      {/* <!-- Message --> */}
      <textarea placeholder="Your Massage" rows="7"
                class="mt-8 h-[207px] w-full resize-none rounded bg-[#f5f5f5] p-4 text-base text-black placeholder-gray-500 outline-none"></textarea>

      {/* <!-- Button --> */}
      <div class="mt-8 flex justify-end">
        <button type="submit"
                class="h-14 w-[215px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">
          Send Massage
        </button>
      </div>
    </form>
  </div>
</section>
  )
}

export default Contactpage
