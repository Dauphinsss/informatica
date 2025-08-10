import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Materials } from "@/components/materials";
import { Categories } from "@/components/categories";
import { Stats } from "@/components/stats";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Particles from "./particles";
import UserModal from "@/components/user-modal";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <UserModal/>
      <Particles />
      <Hero />
      <About />
      <Materials />
      <Categories />
      <Stats />
      <Contact />
      <Footer />
    </div>
  );
}
