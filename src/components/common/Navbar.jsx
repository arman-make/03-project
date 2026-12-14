import Link from "next/link";

const Navbar = () => {
  return (
   <header className="w-full bg-white font-sans text-black">
  <div className="mx-auto flex h-19.5 max-w-292.5 items-center justify-between px-4">

    {/* <!-- Logo --> */}
    <a href="#" className="text-2xl font-bold tracking-wide">Exclusive</a>

    {/* <!-- Nav links --> */}
    <nav className="hidden items-center gap-12 text-base md:flex">
      <Link href="/" className="border-b border-black/50 pb-1">Home</Link>
      <Link href="/contact" className="pb-1 hover:opacity-70">Contact</Link>
      <Link href="/about" className="pb-1 hover:opacity-70">About</Link>
      <Link href="/signup">SignUp </Link>
    </nav>

    {/* <!-- Right: search + icons --> */}
    <div className="flex items-center gap-6">

      {/* <!-- Search --> */}
      <div className="hidden h-9.5 w-60.75 items-center justify-between rounded bg-[#f5f5f5] pl-5 pr-3 lg:flex">
        <input type="text" placeholder="What are you looking for?"
               className="w-full bg-transparent text-xs text-black placeholder-black/50 outline-none" />
        <svg className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <circle cx="11" cy="11" r="7" />
          <path stroke-linecap="round" d="M20 20l-4-4" />
        </svg>
      </div>

      {/* <!-- Wishlist --> */}
      <a href="#" aria-label="Wishlist">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
          <path stroke-linejoin="round" d="M12 20.5s-8-4.8-8-10.6A4.4 4.4 0 0 1 8.4 5.5c1.5 0 2.9.8 3.6 2 .7-1.2 2.100-2 3.600-2A4.400 4.400 0 0 1 20 9.900c0 5.800-8 10.600-8 10.600z" />
        </svg>
      </a>

      {/* <!-- Cart --> */}
      <a href="#" aria-label="Cart">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2 3h3l2.600 12.500h11L21 7H6" />
          <circle cx="9" cy="20" r="1.400" />
          <circle cx="18" cy="20" r="1.400" />
        </svg>
      </a>
    </div>
  </div>
</header>
  );
};

export default Navbar;
