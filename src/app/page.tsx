import Anatomy from "@/components/anatomy/Anatomy";
import { Banner, CrossedBanners } from "@/components/banners/Banners";
import Definition from "@/components/definition/Definition";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/Hero";
import Hours from "@/components/hours/Hours";
import Loader from "@/components/loader/Loader";
import Menu from "@/components/menu/Menu";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <CrossedBanners />
        <Definition />
        <Anatomy />
        <Menu />
        <Banner />
        <Hours />
      </main>
      <Footer />
    </>
  );
}
