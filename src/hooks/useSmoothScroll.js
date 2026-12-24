import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export const smoothScrollTo = (y) => {
  gsap.to(window, {
    duration: 1,
    scrollTo: y,
    ease: "power3.out",
  });
};
