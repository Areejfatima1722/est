"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const img = {
    home: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    about: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    services: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    contact: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
  };

  const Section = ({ title, text, image }: any) => (
    <div className="p-6 text-center">
      <img src={image} className="w-72 h-48 mx-auto rounded-lg shadow mb-4" />
      <h2 className="text-2xl font-bold">{title}</h2>
      <p>{text}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="flex justify-between px-6 py-4 bg-black text-white">
        <h1>Agency</h1>
        <div className="flex gap-6">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("services")}>Services</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {page === "home" && (
        <div
          className="h-[60vh] flex items-center justify-center text-white bg-cover"
          style={{ backgroundImage: `url(${img.home})` }}
        >
          <h1 className="text-4xl">Digital Agency</h1>
        </div>
      )}

      {page === "services" && (
        <Section title="Services" text="We build apps" image={img.services} />
      )}
      {page === "about" && (
        <Section title="About" text="Creative team" image={img.about} />
      )}
      {page === "contact" && (
        <Section title="Contact" text="agency@gmail.com" image={img.contact} />
      )}

      <footer className="text-center p-4 bg-black text-white">© 2026</footer>
    </div>
  );
}