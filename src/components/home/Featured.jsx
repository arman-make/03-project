import Image from "next/image";
import imagess1 from "@/assets/frame1.png"
import imagess2 from "@/assets/frame2.png"
import imagess3 from "@/assets/frame3.png"
import imagess4 from "@/assets/frame4.png"
const Featured = () => {
  return (
    <section className=" pt-37 pb-35">
      <div className="container">
        <div className="flex items-center gap-4">
          <span className="h-10 w-5 rounded bg-[#db4444]"></span>
          <span className="text-base font-semibold text-[#db4444]">Featured</span>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-7.5 md:grid-cols-2">
          {/* <!-- Big left --> */}
          <div className="h-100 overflow-hidden bg-black md:h-150">
            <Image
              src={imagess1}
              alt="PlayStation 5"
              className="h-full w-full object-cover"
            />
          </div>

          {/* <!-- Right grid --> */}
          <div className="grid grid-cols-2 gap-7.5">
            <div className="col-span-2 h-71 overflow-hidden bg-black">
              <Image
                src={imagess2}
                alt="Women's Collections"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-71 overflow-hidden bg-black">
              <Image
                src={imagess3}
                alt="Speakers"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-71 overflow-hidden bg-black">
              <Image
                src={imagess4}
                alt="Perfume"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
