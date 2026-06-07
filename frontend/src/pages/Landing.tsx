import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Landing() {
  const [active, setActive] = useState("features");

  // Sticky active section tracking
  useEffect(() => {
    const sections = ["features", "about"];

    const handleScroll = () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();

          if (rect.top <= 200 && rect.bottom >= 200) {
            setActive(sec);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fade-in animation
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-6 border-b border-slate-800 sticky top-0 bg-slate-950 z-50">
        <h1 className="text-xl font-bold">
          QuantEdge Futures
        </h1>

        <div className="space-x-6 text-slate-300">
          <a
            href="#features"
            className={active === "features" ? "text-green-400" : ""}
          >
            Features
          </a>

          <a
            href="#about"
            className={active === "about" ? "text-green-400" : ""}
          >
            About
          </a>

        </div>
      </div>

      {/* TICKER BAR */}
      <div className="overflow-hidden whitespace-nowrap bg-slate-900 border-b border-slate-800 py-2">
        <div className="animate-marquee text-green-400 font-semibold">
          BTC: $67,420 ↑ | ETH: $3,420 ↑ | SOL: $178 ↑ | BNB: $640 ↑ |
        </div>
      </div>

      {/* HERO */}
      <div className="text-center mt-24 px-6 fade-in">
        <h1 className="text-5xl font-bold">
          AI Trading Platform
          <span className="text-green-400 block mt-2">
            QuantEdge Futures
          </span>
        </h1>

        <p className="text-slate-400 mt-6 max-w-xl mx-auto">
          Advanced AI-powered Binance Futures trading system with analytics,
          automation, and risk management.
        </p>

        <div className="mt-10">
          <Link
            to="/dashboard"
            className="bg-green-500 px-6 py-3 rounded-xl font-semibold"
          >
            Enter Dashboard
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div id="features" className="mt-32 px-10 fade-in">
        <h2 className="text-3xl font-bold text-center mb-10">
          Features
        </h2>

        <div className="grid grid-cols-3 gap-6">

          <div className="glass">
            ⚡ Automated Trading
          </div>

          <div className="glass">
            📊 Real-time Analytics
          </div>

          <div className="glass">
            🔐 Risk Management
          </div>

        </div>
      </div>

      {/* ABOUT */}
      <div id="about" className="mt-32 px-10 text-center fade-in">
        <h2 className="text-3xl font-bold mb-6">
          About
        </h2>

        <p className="text-slate-400 max-w-2xl mx-auto">
          QuantEdge Futures simulates real algorithmic trading systems
          used in modern hedge funds and crypto trading platforms.
        </p>
      </div>

      {/* FOOTER */}
      <div className="mt-32 border-t border-slate-800 p-10 text-center text-slate-400">
        Built by Rishi Shrivastava
      </div>

    </div>
  );
}

export default Landing;