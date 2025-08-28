import Image from "next/image";
import schoolImage from "@/public/assets/school.jpg"; // Replace with real image

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-100 to-green-200 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-4 gap-8">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-green-800">
            গোপালনগর জুনিয়র হাই স্কুল
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            গুণগত শিক্ষার প্রতিশ্রুতিতে উজ্জ্বল ভবিষ্যৎ গড়ি। ভর্তি চলছে – এখনই
            আবেদন করুন।
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            {/* <button className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700">
              ভর্তি ফর্ম
            </button> */}
            <button className="border border-green-600 text-green-600 px-5 py-2 rounded-md hover:bg-green-700 hover:text-white transition-all cursor-pointer">
              আরও জানুন
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <Image
            src={schoolImage}
            alt="গোপালনগর জুনিয়র হাই স্কুল"
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
