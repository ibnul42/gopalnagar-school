import AboutSection from "@/components/AboutSection";
import ClassesSection from "@/components/ClassesSection";
import ContactSection from "@/components/ContactSection";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import NoticeBoard from "@/components/NoticeBoard";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ClassesSection />
      <NoticeBoard />
      <Gallery />
      <ContactSection />
    </div>
  );
}
