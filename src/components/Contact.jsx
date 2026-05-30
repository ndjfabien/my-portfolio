export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-950 text-white">

      {/* Title */}
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-4">
        Contact Me
      </h2>

      <p className="text-center text-gray-400 mb-12">
        Let’s work together — I’m available for freelance and internships.
      </p>

      {/* Container */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE - Contact Info */}
        <div className="space-y-6">

          <div className="bg-gray-900 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">📍 Location</h3>
            <p className="text-gray-400">Kigali, Rwanda</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">📧 Email</h3>
            <p className="text-gray-400">fabien@example.com</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-2">📞 Phone</h3>
            <p className="text-gray-400">+250 7XX XXX XXX</p>
          </div>

          {/* Social links */}
          <div className="bg-gray-900 p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-3">🌐 Social Links</h3>

            <div className="flex flex-col gap-2 text-gray-300">

              <a href="#" className="hover:text-yellow-400">
                GitHub
              </a>

              <a href="#" className="hover:text-yellow-400">
                LinkedIn
              </a>

              <a href="#" className="hover:text-yellow-400">
                WhatsApp
              </a>

            </div>
          </div>

        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="bg-gray-900 p-6 rounded-2xl">

          <h3 className="text-xl font-bold mb-4">
            Send me a message 🚀
          </h3>

          <form className="flex flex-col gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg bg-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg bg-gray-800 outline-none focus:ring-2 focus:ring-yellow-400"
            />

            <textarea
              placeholder="Your Message"
              className="p-3 rounded-lg bg-gray-800 h-40 outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>

            <button
              type="submit"
              className="bg-yellow-400 text-black py-3 rounded-lg font-bold hover:scale-105 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}