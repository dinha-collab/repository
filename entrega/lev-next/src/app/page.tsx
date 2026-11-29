import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Band from "@/components/Band";
import Manifesto from "@/components/Manifesto";
import Oportunidades from "@/components/Oportunidades";
import Fabrica from "@/components/Fabrica";
import Suporte from "@/components/Suporte";
import Marca from "@/components/Marca";
import Perfil from "@/components/Perfil";
import Mapa from "@/components/Mapa";
import Depoimentos from "@/components/Depoimentos";
import Cadastro from "@/components/Cadastro";
import Faq from "@/components/Faq";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Band />
        <Manifesto />
        <Oportunidades />
        <Fabrica />
        <Suporte />
        <Marca />
        <Perfil />
        <Mapa />
        <Depoimentos />
        <Cadastro />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
