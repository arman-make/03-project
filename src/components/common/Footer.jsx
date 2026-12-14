const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20">
      {/* Main Footer */}
      <div className="container">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.7fr_0.7fr_1fr] lg:gap-8">
          {/* Subscribe */}
          <div>
            <h2 className="mb-5 text-[25px] font-bold">Exclusive</h2>

            <h3 className="mb-6 text-xl font-medium">Subscribe</h3>

            <p className="mb-4 text-[15px]">Get 10% off your first order</p>

            <form className="flex h-12 w-full max-w-[216px] items-center justify-between rounded border border-white px-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />

              <button type="submit" aria-label="Subscribe">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-6 text-xl font-medium">Support</h3>

            <ul className="space-y-4 text-[15px] text-white">
              <li>
                111 Bijoy sarani, Dhaka,
                <br />
                DH 1515, Bangladesh.
              </li>

              <li>
                <a href="mailto:exclusive@gmail.com">exclusive@gmail.com</a>
              </li>

              <li>
                <a href="tel:+8801588889999">+88015-88888-9999</a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-6 text-xl font-medium">Account</h3>

            <ul className="space-y-4 text-[15px]">
              {[
                "My Account",
                "Login / Register",
                "Cart",
                "Wishlist",
                "Shop",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors hover:text-gray-400">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Link */}
          <div>
            <h3 className="mb-6 text-xl font-medium">Quick Link</h3>

            <ul className="space-y-4 text-[15px]">
              {["Privacy Policy", "Terms Of Use", "FAQ", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="transition-colors hover:text-gray-400"
                    >
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="mb-6 text-xl font-medium">Download App</h3>

            <p className="mb-3 whitespace-nowrap text-xs text-gray-400">
              Save $3 with App New User Only
            </p>

            <div className="flex items-center gap-3">
              {/* QR Code Placeholder */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-white p-1">
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="100" height="100" fill="white" />

                  {Array.from({ length: 17 }).map((_, row) =>
                    Array.from({ length: 17 }).map((_, col) => {
                      const finder =
                        (row < 5 && col < 5) ||
                        (row < 5 && col > 11) ||
                        (row > 11 && col < 5);

                      const border =
                        finder &&
                        (row === 0 ||
                          row === 4 ||
                          col === 0 ||
                          col === 4 ||
                          (row < 5 && col < 5 && (row === 0 || col === 0)) ||
                          (row < 5 && col > 11 && (row === 0 || col === 16)) ||
                          (row > 11 && col < 5 && (row === 16 || col === 0)));

                      const center =
                        (row === 2 && col === 2) ||
                        (row === 2 && col === 14) ||
                        (row === 14 && col === 2);

                      const active = finder
                        ? border || center
                        : (row * 7 + col * 11 + row * col) % 3 !== 0;

                      return active ? (
                        <rect
                          key={`${row}-${col}`}
                          x={col * 5.5 + 3}
                          y={row * 5.5 + 3}
                          width="4.5"
                          height="4.5"
                          fill="black"
                        />
                      ) : null;
                    }),
                  )}
                </svg>
              </div>

              {/* App Store Buttons */}
              <div className="flex flex-col gap-2">
                <a
                  href="#"
                  className="flex h-8.5 w-26.5 items-center justify-center gap-1 rounded border border-white px-1"
                >
                  <span className="text-xl">▶</span>
                  <span className="text-[9px] leading-tight">
                    GET IT ON
                    <br />
                    <strong className="text-xs">Google Play</strong>
                  </span>
                </a>

                <a
                  href="#"
                  className="flex h-8.5 w-26.5 items-center justify-center gap-1 rounded border border-white px-1"
                >
                  <span className="text-xl">●</span>
                  <span className="text-[9px] leading-tight">
                    Download on the
                    <br />
                    <strong className="text-xs">App Store</strong>
                  </span>
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-7">
              <a
                href="#"
                aria-label="Facebook"
                className="text-xl font-bold hover:text-gray-400"
              >
                f
              </a>

              <a href="#" aria-label="Twitter" className="hover:text-gray-400">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M22 5.9a8.4 8.4 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8A11.9 11.9 0 0 1 2.9 4.8a4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2.5 19a11.9 11.9 0 0 0 18.3-10c0-.2 0-.4-.1-.5A8.5 8.5 0 0 0 22 5.9Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-gray-400"
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="text-xl hover:text-gray-400"
              >
                in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#222222] pt-15 text-center">
        <p className="text-[15px] text-[#555555]">
          © Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
