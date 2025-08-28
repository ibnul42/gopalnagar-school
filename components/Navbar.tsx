"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-green-600">
          গোপালনগর জুনিয়র হাই স্কুল
        </h1>
        <nav className="space-x-6 hidden md:flex">
          <Link href="/">হোম</Link>
          <Link href="/about">আমাদের সম্পর্কে</Link>
          {/* <Link href="/academics">শ্রেণিসমূহ</Link>
          <Link href="/notices">নোটিস বোর্ড</Link>
          <Link href="/gallery">গ্যালারি</Link> */}
          <Link href="/teachers">শিক্ষক মণ্ডলী</Link>
          <Link href="/contact">যোগাযোগ</Link>
        </nav>
        {/* <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
          ভর্তি ফর্ম
        </button> */}
      </div>
    </header>
  );
}
