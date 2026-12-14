
import SignImg from "@/assets/sign.jpg"
import Image from "next/image"


const LoginForm = () => {
  return (
   <section class="mx-auto flex  w-full max-w-[1440px] bg-white font-sans text-black pt-15 pb-35">

  {/* <!-- LEFT: Image --> */}
  <div class="hidden w-[56%] lg:block">
    <Image src={SignImg} alt="Shopping cart and phone"
         class="h-full w-full rounded-br-md object-cover" />
  </div>

  {/* <!-- RIGHT: Form --> */}
  <div class="flex w-full items-center justify-center px-6 py-16 lg:w-[44%] lg:justify-start lg:pl-[129px] lg:pr-0">
    <div class="w-full max-w-[370px]">

      {/* <!-- Heading --> */}
      <h1 class="text-4xl font-medium tracking-wider md:text-[36px]">Log in to Exclusive</h1>
      <p class="mt-6 text-base">Enter your details below</p>

      {/* <!-- Form --> */}
      <form class="mt-10">
        <input type="text" placeholder="Email or Phone Number"
               class="h-[42px] w-full border-0 border-b border-gray-400 bg-transparent text-base text-black placeholder-gray-500 outline-none" />

        <input type="password" placeholder="Password"
               class="mt-8 h-[42px] w-full border-0 border-b border-gray-400 bg-transparent text-base text-black placeholder-gray-500 outline-none" />

        {/* <!-- Button + Forget password --> */}
        <div class="mt-10 flex items-center justify-between">
          <button type="submit"
                  class="h-14 w-[143px] rounded bg-[#db4444] text-base font-medium text-white hover:bg-[#c53b3b]">
            Log In
          </button>
          <a href="#" class="text-base text-[#db4444] hover:underline">Forget Password?</a>
        </div>
      </form>
    </div>
  </div>
</section>
  )
}

export default LoginForm
