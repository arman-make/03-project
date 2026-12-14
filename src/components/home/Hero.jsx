import Image from "next/image";
import HeroImg from "@/assets/hero.png"

const Hero = () => {
  return (
    <section className="mx-auto flex w-full max-w-[1170px] flex-col bg-white font-sans text-black lg:h-[344px] lg:flex-row">

  {/* <!-- LEFT: Category menu --> */}
  <aside className="w-full shrink-0 border-gray-300 pr-4 pt-2 lg:w-[217px] lg:border-r">
    <ul className="space-y-[22px] text-base">
      <li className="flex items-center justify-between pr-12">
        <a href="#">Woman’s Fashion</a>
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
      </li>
      <li className="flex items-center justify-between pr-12">
        <a href="#">Men’s Fashion</a>
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
      </li>
      <li><a href="#">Electronics</a></li>
      <li><a href="#">Home &amp; Lifestyle</a></li>
      <li><a href="#">Medicine</a></li>
      <li><a href="#">Sports &amp; Outdoor</a></li>
      <li><a href="#">Baby’s &amp; Toys</a></li>
      <li><a href="#">Groceries &amp;</a></li>
      <li><a href="#">Health &amp; Beauty</a></li>
    </ul>
  </aside>

  {/* <!-- RIGHT: Banner --> */}
  <div className="relative flex flex-1 flex-col items-center justify-between gap-8 overflow-hidden bg-black w-[892px] h-[344px] md:flex-row md:px-16 md:py-0">

    {/* <!-- Text --> */}
    <div className="z-10 md:py-10">
      <div className="flex items-center gap-6">
        {/* <!-- Apple logo --> */}
        <svg className="h-10 w-10 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.37 12.64c-.03-2.67 2.18-3.95 2.28-4.01-1.24-1.82-3.17-2.07-3.86-2.1-1.64-.17-3.2.97-4.03.97-.83 0-2.12-.95-3.49-.92-1.8.03-3.45 1.04-4.37 2.65-1.86 3.23-.48 8.01 1.34 10.63.89 1.28 1.95 2.72 3.340 2.670 1.340-.05 1.850-.87 3.470-.87 1.620 0 2.080.87 3.500.84 1.440-.02 2.350-1.300 3.230-2.590 1.020-1.490 1.440-2.930 1.460-3.010-.03-.01-2.800-1.070-2.830-4.250zM13.720 4.790c.74-.9 1.240-2.150 1.100-3.390-1.060.04-2.350.71-3.110 1.600-.68.790-1.280 2.060-1.120 3.280 1.190.09 2.400-.60 3.130-1.490z"/>
        </svg>
        <span className="text-base text-white">iPhone 14 Series</span>
      </div>

      <h2 className="mt-5 text-4xl font-semibold leading-[1.25] tracking-wide text-white md:text-5xl">
        Up to 10%<br />off Voucher
      </h2>

      <a href="#" className="mt-6 inline-flex items-center gap-2 text-base font-medium text-white">
        <span className="border-b border-white pb-1">Shop Now</span>
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>
      </a>
    </div>

    {/* <!-- Image --> */}
    <Image src={HeroImg} alt="heroimg" width={496} height={352}/>
         className="w-full max-w-[380px] object-contain md:absolute md:right-6 md:top-0 md:h-full md:w-auto md:max-w-none" 

    {/* <!-- Pagination dots --> */}
    <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex">
      <span className="h-3 w-3 rounded-full bg-white/50"></span>
      <span className="h-3 w-3 rounded-full bg-white/50"></span>
      <span className="h-3 w-3 rounded-full border-2 border-white bg-[#db4444]"></span>
      <span className="h-3 w-3 rounded-full bg-white/50"></span>
      <span className="h-3 w-3 rounded-full bg-white/50"></span>
    </div>
  </div>
</section>
  );
};

export default Hero;
