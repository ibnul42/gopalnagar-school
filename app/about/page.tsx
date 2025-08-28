"use client";

import { Users, BookOpen, GraduationCap, Building2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-100 to-green-100 py-16 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          আমাদের সম্পর্কে জানুন
        </h1>
        <p className="text-lg text-gray-600">
          গোপালনগর জুনিয়র হাই স্কুল – জ্ঞান ও উন্নতির আলো
        </p>
      </section>

      {/* Basic Info */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-8">প্রতিষ্ঠানের পরিচিতি</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold">EIIN</h3>
            <p className="text-gray-700">118037</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold">প্রতিষ্ঠাকাল</h3>
            <p className="text-gray-700">০১ জানুয়ারি, ১৯৯৫</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold">বোর্ড</h3>
            <p className="text-gray-700">যশোর</p>
          </div>
        </div>
      </section>

      {/* Important Facts */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">গুরুত্বপূর্ণ তথ্য</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">১০৫</p>
              <p className="text-gray-600">ডেসিমেল জমি</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">৪০</p>
              <p className="text-gray-600">খেলার মাঠ</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">৭</p>
              <p className="text-gray-600">কক্ষ সংখ্যা</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">৩,৫০০</p>
              <p className="text-gray-600">বর্গফুট ফ্লোর</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">আমাদের লক্ষ্য ও মূল্যবোধ</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="bg-white rounded-lg shadow p-6">
            <BookOpen className="mx-auto mb-3 text-blue-500" size={40} />
            <h3 className="font-semibold">শিক্ষা</h3>
            <p className="text-gray-600 text-sm">জ্ঞান ও দক্ষতার উন্নয়ন</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <Users className="mx-auto mb-3 text-green-500" size={40} />
            <h3 className="font-semibold">সহযোগিতা</h3>
            <p className="text-gray-600 text-sm">শিক্ষক-শিক্ষার্থী সম্পর্ক</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <Building2 className="mx-auto mb-3 text-yellow-500" size={40} />
            <h3 className="font-semibold">সততা</h3>
            <p className="text-gray-600 text-sm">নৈতিকতার ভিত্তি</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <GraduationCap className="mx-auto mb-3 text-red-500" size={40} />
            <h3 className="font-semibold">উন্নয়ন</h3>
            <p className="text-gray-600 text-sm">আধুনিক শিক্ষা ও উদ্ভাবন</p>
          </div>
        </div>
      </section>

      {/* Teachers & Students */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">মানবসম্পদ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white shadow rounded-lg p-6">
              <p className="text-4xl font-bold text-blue-600">৯</p>
              <p className="text-gray-700">শিক্ষক</p>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <p className="text-4xl font-bold text-green-600">১১১</p>
              <p className="text-gray-700">শিক্ষার্থী</p>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <p className="text-4xl font-bold text-yellow-600">২</p>
              <p className="text-gray-700">কর্মচারী</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">ভর্তি বা তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন</h2>
        <a
          href="/contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
        >
          যোগাযোগ করুন
        </a>
      </section>
    </div>
  );
}
