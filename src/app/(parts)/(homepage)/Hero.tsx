import Image from "next/image";
import HeroImage from "../../../assets/hero.png";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="bg-gradient-to-tl from-sky-100 to-[#2F67F3] mt-14 min-h-screen lg:mt-20">
    <div className="px-6 py-12 grid grid-cols-1 gap-12 sm:px-12 lg:mx-10 lg:grid-cols-2 lg:gap-0 xl:mx-20 xl:p-24">
      <div className="flex flex-col space-y-8 lg:space-y-10">
        <div>
          <Image
            src="/logo-naked.svg"
            alt="People using Elephantalk"
            width={80}
            height={80}
            className=""
          />
        </div>
        <div className="text-5xl sm:text-6xl xl:text-7xl text-white font-semibold">
          <div>Welcome,</div>
          <div>We are</div>
          <div>elephantalk</div>
        </div>
        <div className="text-white tracking-tighter">
        An app designed to make online meetings more accessible by actively translating sign language. 
        It seamlessly integrates with platforms like Zoom and Teams, converting sign language into text for other participants, ensuring smooth communication for all attendees.
        </div>
        <div className=""><Link href={"/"} className="bg-white p-3 rounded-lg">Sign up</Link></div>
      </div>
      <div className="mx-auto max-w-md flex items-center justify-center lg:mx-0 lg:max-w-none">
        <Image
          src={HeroImage}
          alt="People using Elephantalk"
          width={600}
          height={600}
        />
      </div>
    </div>
    </div>
  )
}

export default Hero