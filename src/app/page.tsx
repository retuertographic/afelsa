import "@/components/sites/afelsa/afelsa.css";
import { Header } from "@/components/sites/afelsa/Header";
import { HeroSlider } from "@/components/sites/afelsa/HeroSlider";
import { InstagramFeed } from "@/components/sites/afelsa/InstagramFeed";
import { Projects } from "@/components/sites/afelsa/Projects";
import {
  Blog,
  Categories,
  DarkStatement,
  Footer,
  Gallery,
  Intro,
  Statement,
} from "@/components/sites/afelsa/Sections";

export default function Home() {
  return (
    <div className="af-page">
      <Header />
      <main>
        <HeroSlider />
        <Intro />
        <Categories />
        <DarkStatement />
        <Gallery />
        <Statement />
        <Projects />
        <Blog />
        <InstagramFeed />
      </main>
      <Footer />
    </div>
  );
}
