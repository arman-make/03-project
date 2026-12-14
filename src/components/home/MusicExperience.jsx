import Image from "next/image";
import Music from "@/assets/music.png"

const MusicExperience = () => {
  return (
    <section className=" pb-17.5 overflow-hidden ">
      <div className="container">
        <div className="flex flex-col items-center gap-8 px-8 py-12 md:flex-row md:justify-between md:px-14 md:py-0 bg-black">
          <div className="md:py-16">
            <p className="text-base font-semibold text-[#00ff66]">Categories</p>
            <h2 className="mt-8 text-4xl font-semibold leading-[1.2] tracking-wider text-white md:text-5xl">
              Enhance Your
              <br />
              Music Experience
            </h2>

            <div className="mt-8 flex gap-6">
              <div className="flex h-15.5 w-15.5 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-base font-semibold leading-none">23</span>
                <span className="mt-0.5 text-[11px]">Hours</span>
              </div>
              <div className="flex h-15.5 w-15.5 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-base font-semibold leading-none">05</span>
                <span className="mt-0.5 text-[11px]">Days</span>
              </div>
              <div className="flex h-15.5 w-15.5 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-base font-semibold leading-none">59</span>
                <span className="mt-0.5 text-[11px]">Minutes</span>
              </div>
              <div className="flex h-15.5 w-15.5 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-base font-semibold leading-none">35</span>
                <span className="mt-0.5 text-[11px]">Seconds</span>
              </div>
            </div>

            <a
              href="#"
              className="mt-10 inline-block rounded bg-[#00ff66] px-12 py-4 text-base font-medium text-white"
            >
              Buy Now!
            </a>
          </div>

          <Image
            src={ Music }
            alt="JBL Speaker"
            className="w-full max-w-142 object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default MusicExperience;
