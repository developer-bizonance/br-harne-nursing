"use client";

import { FormEvent, useState } from "react";

export default function AdmissionPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Form submission will be handled here later
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-white py-10">
      <div className="max-w-3xl mx-auto px-5 md:px-8">

        {/* FORM CARD */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 md:p-8">

          {/* TITLE */}
          <h1 className="text-center text-2xl md:text-3xl font-bold text-[#151b54] leading-tight mb-8">
            B. R. Harne School of Nursing
            <br />
            Admission Open for AY 2026-27
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* NAME */}
            <div>
              <label
                htmlFor="name"
                className="block text-[16px] font-semibold text-[#263238] mb-2"
              >
                Name
              </label>

              <input
                id="name"
                name="Name"
                type="text"
                required
                placeholder="Your Name"
                className="w-full h-14 px-4 rounded-lg border border-gray-300
                text-[16px] text-gray-700 outline-none
                focus:border-[#151b54] focus:ring-2 focus:ring-[#151b54]/10
                transition"
              />
            </div>

            {/* MOBILE */}
            <div>
              <label
                htmlFor="mobile"
                className="block text-[16px] font-semibold text-[#263238] mb-2"
              >
                Mobile No.
              </label>

              <input
                id="mobile"
                name="Mobile"
                type="tel"
                required
                placeholder="Mobile No."
                className="w-full h-14 px-4 rounded-lg border border-gray-300
                text-[16px] text-gray-700 outline-none
                focus:border-[#151b54] focus:ring-2 focus:ring-[#151b54]/10
                transition"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="block text-[16px] font-semibold text-[#263238] mb-2"
              >
                Email
              </label>

              <input
                id="email"
                name="Email"
                type="email"
                required
                placeholder="Email"
                className="w-full h-14 px-4 rounded-lg border border-gray-300
                text-[16px] text-gray-700 outline-none
                focus:border-[#151b54] focus:ring-2 focus:ring-[#151b54]/10
                transition"
              />
            </div>

            {/* HOW DID YOU FIND US */}
            <div>
              <label
                htmlFor="how"
                className="block text-[16px] font-semibold text-[#263238] mb-2"
              >
                How did you find us?
              </label>

              <select
                id="how"
                name="how"
                required
                defaultValue=""
                className="w-full h-14 px-4 rounded-lg border border-gray-300
                bg-white text-[16px] text-gray-700 outline-none
                focus:border-[#151b54] focus:ring-2 focus:ring-[#151b54]/10
                transition"
              >
                <option value="" disabled>
                  Select an option
                </option>

                <option value="Facebook">Facebook</option>
                <option value="Google">Google</option>
                <option value="Friends">Friends</option>
                <option value="Event">Event</option>
                <option value="Relatives">Relatives</option>
                <option value="Banner">Banner</option>
                <option value="Website">Website</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="message"
                className="block text-[16px] font-semibold text-[#263238] mb-2"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="Message"
                rows={4}
                placeholder="Your Message"
                className="w-full px-4 py-4 rounded-lg border border-gray-300
                text-[16px] text-gray-700 outline-none resize-none
                focus:border-[#151b54] focus:ring-2 focus:ring-[#151b54]/10
                transition"
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full h-14 rounded-lg bg-[#151b54]
              text-white text-[17px] font-semibold
              hover:bg-[#12705f] transition duration-300"
            >
              Submit
            </button>

            {/* SUCCESS */}
            {submitted && (
              <div className="p-4 rounded-lg bg-[#f0f8ff] border border-[#d8e9f5] text-center">
                <p className="text-[#12705f] font-semibold">
                  Your admission enquiry has been submitted successfully.
                </p>
              </div>
            )}

          </form>
        </div>
      </div>
    </main>
  );
}