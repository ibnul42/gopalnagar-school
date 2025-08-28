export default function ClassesSection() {
  const classes = ["ষষ্ঠ শ্রেণি", "সপ্তম শ্রেণি", "অষ্টম শ্রেণি"];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold text-green-700 mb-8">শ্রেণিসমূহ</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {classes.map((cls, index) => (
            <div
              key={index}
              className="bg-green-100 p-6 rounded-md shadow hover:bg-green-200 cursor-pointer"
            >
              <h4 className="text-lg font-semibold">{cls}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
