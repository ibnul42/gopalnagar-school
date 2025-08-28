import Image from "next/image";

export default function Gallery() {
  const images = [
    "/assets/gallery1.jpg",
    "/assets/gallery2.jpg",
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-green-700 mb-8 text-center">
          গ্যালারি
        </h3>
        <div className="grid grid-cols-2 gap-4 overflow-x-auto">
          {images.map((img, i) => (
            <Image
              key={i}
              src={img}
              alt="Gallery Image"
              width={250}
              height={150}
              className="w-full h-auto rounded-lg shadow-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
