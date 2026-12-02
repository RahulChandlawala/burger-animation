import Anatomy from "@/components/anatomy/Anatomy";
import { Banner, CrossedBanners } from "@/components/banners/Banners";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/Hero";
import Hours from "@/components/hours/Hours";
import Menu from "@/components/menu/Menu";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CrossedBanners />
        <Anatomy />
        <Menu />
        <Banner />
        <Hours />
      </main>
      <Footer />
    </>
  );
}
