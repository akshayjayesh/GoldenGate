import React from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed z-50 right-6 bottom-6 md:right-8 md:bottom-8 lg:right-12 lg:bottom-12 bg-gradient-to-br from-[rgb(238,197,88)] to-[rgb(192,147,54)] text-white p-3 md:p-3.5 rounded-full shadow-xl hover:scale-105 transform transition-transform duration-200"
      title="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
