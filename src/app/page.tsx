"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-yellow-100 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md rounded-b-2xl">
        <h1 className="text-2xl font-bold">DreamEvents</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="text-center py-16">
        <h2 className="text-4xl font-bold mb-4 text-purple-700">Welcome to DreamEvents</h2>
        <p className="max-w-xl mx-auto text-lg">
          We plan unforgettable events — weddings, birthdays, and corporate functions — with creativity and elegance.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 px-8">
          {["ev1.jpg", "ev2.jpg", "ev3.jpg", "ev4.jpg"].map((pic, i) => (
            <Image
              key={i}
              src={`/images/${pic}`}
              alt={`Event ${i + 1}`}
              width={300}
              height={200}
              className="rounded-2xl shadow-md hover:scale-105 transition-transform"
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gradient-to-r from-yellow-50 via-white to-pink-50 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">About Us</h2>
        <p className="max-w-2xl mx-auto text-lg">
          DreamEvents is a full-service event management agency. From concept to completion, 
          we make every occasion memorable. Our expert team handles everything — decoration, catering, 
          lighting, and entertainment — so you can enjoy the moment.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">Contact Us</h2>
        <p className="text-lg mb-4">Let’s create your dream event together!</p>
        <div className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-2xl">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full border p-3 rounded-lg"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-t-2xl">
        © 2025 DreamEvents — Making Memories Shine
      </footer>
    </main>
  );
}
