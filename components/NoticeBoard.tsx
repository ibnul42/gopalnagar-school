export default function NoticeBoard() {
  const notices = [
    "বার্ষিক ক্রীড়া প্রতিযোগিতা",
    "শিক্ষার্থীদের অভিভাবক সভা",
    "ফাইনাল পরীক্ষা শুরুর তারিখ",
  ];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">
      <h3 className="text-2xl font-bold text-green-700 mb-8 text-center">
        নোটিস বোর্ড
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {notices.map((notice, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-md shadow hover:bg-green-50 border border-green-200"
          >
            <p className="text-gray-800">{notice}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
