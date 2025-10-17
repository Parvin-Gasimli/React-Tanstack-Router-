import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
export const Route = createFileRoute("/about")({
  component: RouteComponent,
});

gsap.registerPlugin(useGSAP);

function RouteComponent() {
  const imageRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      imageRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);
  return (
    <div>
      Hello "/about"!
      <div ref={imageRef}>
        <div>
          <img src="https://plus.unsplash.com/premium_photo-1712039658659-7019cfe912e1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2532" />
        </div>
      </div>
    </div>
  );
}
