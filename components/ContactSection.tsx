export default function ContactSection() {
  return (
    <section className="py-12 max-w-7xl mx-auto px-4">
      <h3 className="text-2xl font-bold text-green-700 mb-6 text-center">
        যোগাযোগ
      </h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="mb-4">ঠিকানা: গোপালনগর, মোহাম্মদপুর, ঢাকা</p>
          <p className="mb-4">
            ফোন:{" "}
            <a href="tel:+88017549175" className="hover:underline hover:text-green-700">
              +88017549175
            </a>
          </p>
          <p className="mb-4">
            ইমেইল:{" "}
            <a href="mailto:gps118037@gmail.com" className="hover:underline hover:text-green-700">
              gps118037@gmail.com
            </a>
          </p>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d626.7708476631519!2d89.59655269390608!3d23.418075253507308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2svi!4v1755498292837!5m2!1sen!2svi"
          width="100%"
          height="250"
          // style="border:0;"
          // allowfullscreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}
