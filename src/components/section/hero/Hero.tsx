import "./hero.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import Bridge from "../../../../src/assets/img/bridge.jpg";
import c2077 from "../../../../src/assets/img/c2077.jpg";
import Cat from "../../../../src/assets/img/cats/cat.jpg";
import Overlay from "../../ui/overlay";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function Hero() {
  /*
   * Timeline: chainear un tween tras de otro.
   * El scrollTrigger ya existe dentro de tl, por lo que solo se declaran los tweens.
   */

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        pin: true,
        scrub: 1.5,
        start: "top top",
        end: "+=150%",
        invalidateOnRefresh: true,
      },
    });

    // 1. Parallax de la primera imagen
    tl.fromTo(
      ".hero__top__img img",
      { yPercent: 10, scale: 1.2 },
      { yPercent: -20, ease: "none", duration: 1 },
    );

    // 2. Se va mostrando la segunda capa
    tl.fromTo(
      ".hero__second",
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 },
    );

    // *2.1 La imagen #2 empieza a moverse junto con su reveal ("<") y dura 1.5
    // para seguir moviéndose incluso cuando ya empezó a entrar la #3
    tl.fromTo(
      ".hero__second__img img",
      { yPercent: 15, scale: 1.3 },
      { yPercent: -20, ease: "none", duration: 1.5 },
      "<",
    );

    // 3. La tercera capa empieza 0.5 antes de que termine el parallax de la #2
    tl.fromTo(
      ".hero__third",
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 },
      "-=0.5", // Inicia .5 segundos antes
    );

    // *3.1 Parallax de la imagen #3 mientras se va mostrando ("<")
    tl.fromTo(
      ".hero__third img",
      { yPercent: 20, scale: 1.3 },
      { yPercent: -10, ease: "none", duration: 1 },
      "<",
    );
  }, []);

  return (
    <header className="hero relative h-[100vh] w-full max-w-[2440px] overflow-hidden">
      <div className="hero__top relative h-full w-full z-10">
        <Overlay mix="difference" color="#a8676767" />
        <div className="hero__top__img h-full w-full">
          <img src={Bridge} alt="" className="h-full w-full object-cover" />
        </div>

        <div className="hero__top__text inset-0 absolute top-1/2 left-10 text-[3rem]">
          <p className="hero__text text-white uppercase">Una galería...</p>
        </div>
      </div>

      <div className="hero__second absolute inset-0  h-full w-full z-20">
        <Overlay mix="multiply" color="#928769cb" />
        <div className="hero__second__img h-full w-full">
          <img src={Cat} alt="" className="h-full w-full object-cover" />
        </div>

        <div className="hero__second__text absolute right-50 bottom-50  text-[3rem]">
          <p className="hero__text text-white uppercase">...de imágenes</p>
        </div>
      </div>

      <div className="hero__third absolute inset-0 z-30 h-full w-full">
        <Overlay mix="color-burn" color="#2c363a77" />
        <div className="hero__third__img h-full w-full">
          <img src={c2077} alt="" className="h-full w-full object-cover" />
        </div>

        <div className="hero__third__text inset-0 absolute top-1/2 left-10 text-[3rem]">
          <p className="hero__text text-white uppercase">...sin contexto</p>
        </div>
      </div>
    </header>
  );
}
