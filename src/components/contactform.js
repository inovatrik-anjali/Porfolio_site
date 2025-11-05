import React from "react";

export default function ContactForm() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-myblue via-mypurple to-mypink p-6">
       <h2 className="text-3xl text-white  mt-6 mb-4 sm:text-4xl md:text-5xl lg:text-5xl font-semibold">
        Let's Work Together
        </h2>
        <div className="underline"></div>
        <p className="text-white font-medium mb-6 text-center">Ready to bring your vision to life? Let's discuss how we can create something amazing together. <br/>
        I'm always excited to take on new challenges and collaborate on innovative projects.</p>
      

      <div className="w-full max-w-3xl backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-none">
        <form className="space-y-6">
          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white font-semibold mb-2">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-lg bg-formbg text-white placeholder-gray-300 border border-formbg"
              />
            </div>
            <div>
              <label className="block text-white font-semibold mb-2">Email</label>
              <input
                type="email"
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 rounded-lg bg-formbg text-white placeholder-gray-300 border border-formbg"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-white font-semibold mb-2">Subject</label>
            <input
              type="text"
              placeholder="What's this about?"
              className="w-full px-4 py-3 rounded-lg bg-formbg text-white placeholder-gray-300 border border-formbg"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-white font-semibold mb-2">Message</label>
            <textarea
              rows="4"
              placeholder="Tell me about your project..."
              className="w-full px-4 py-3 rounded-lg bg-formbg text-white placeholder-gray-300 border border-formbg"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
             className="px-8 py-3 md:w-96 rounded-full bg-green-500 text-white font-semibold hover:opacity-90 transition-all duration-300 shadow-lg "

            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
