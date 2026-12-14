import Link from "next/link";
import SignImg from "@/assets/sign.jpg";
import Image from "next/image";
const SignupForm = () => {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] bg-white font-sans text-black pt-15 pb-35">
      {/* <!-- LEFT: Image --> */}
      <div className="hidden w-[56%] lg:block">
        <Image
          src={SignImg}
          alt="Shopping cart and phone"
          className="h-full w-full rounded-br-md object-cover"
        />
      </div>

      {/* <!-- RIGHT: Form --> */}
      <div className="flex w-full items-center justify-center px-6 py-16 lg:w-[44%] lg:justify-start lg:pl-[129px] lg:pr-10">
        <div className="w-full max-w-[370px]">
          {/* <!-- Heading --> */}
          <h1 className="text-4xl font-medium tracking-wider md:text-[36px]">
            Create an account
          </h1>
          <p className="mt-6 text-base">Enter your details below</p>

          {/* <!-- Form --> */}
          <form className="mt-10">
            <input
              type="text"
              placeholder="Name"
              className="h-[42px] w-full border-0 border-b border-gray-400 bg-transparent text-base text-black placeholder-gray-400 outline-none"
            />

            <input
              type="text"
              placeholder="Email or Phone Number"
              className="mt-8 h-[42px] w-full border-0 border-b border-gray-400 bg-transparent text-base text-black placeholder-gray-500 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="mt-8 h-[42px] w-full border-0 border-b border-gray-400 bg-transparent text-base text-black placeholder-gray-500 outline-none"
            />

            {/* <!-- Buttons --> */}
            <button
              type="submit"
              className="mt-10 h-14 w-full rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]"
            >
              Create Account
            </button>

            <button
              type="button"
              className="mt-4 flex h-14 w-full items-center justify-center gap-4 rounded border border-gray-400 bg-white text-base font-medium"
            >
              <svg className="h-6 w-6" viewBox="0 0 48 48">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.1z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
                />
              </svg>
              Sign up with Google
            </button>

            {/* <!-- Login link --> */}
            <p className="mt-8 flex items-center justify-center gap-4 text-base text-gray-600">
              Already have account?
              <Link
                href="login/"
                className="border-b border-gray-500 pb-1 text-gray-800"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SignupForm;
