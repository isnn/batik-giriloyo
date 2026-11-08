import { useLocation } from "react-router-dom";
import Collection from "../components/Collection";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import { activeForHash } from "../components/navItems";
import Order from "../components/Order";
import Seo from "../components/Seo";
import Stories from "../components/Stories";
import Testimonials from "../components/Testimonials";
import Tour from "../components/Tour";
import VenueRental from "../components/VenueRental";
import Visit from "../components/Visit";
import { useContent } from "../lib/i18n";

export default function HomePage() {
  const t = useContent();
  const active = activeForHash(useLocation().hash);
  return (
    <>
      <Seo title={t.meta.homeTitle} description={t.meta.homeDesc} path="/" />
      <Header active={active} />
      <main>
          <Hero />
          <Intro />
          <Collection />
          <Tour />
          <Order />
          <Testimonials />
          <Stories />
          <Gallery />
          <VenueRental />
          <Visit />
      </main>
      <Footer active={active} />
    </>
  );
}
