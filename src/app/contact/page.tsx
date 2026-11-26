
"use client";

import { useState } from "react";

export default function Contact() {
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  
    setIsSubmitting(true);
    setStatusMessage("");
  
    try {
      const response = await fetch("http://127.0.0.1:8000/api/inquiries/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error("Failed to submit inquiry.");
      }
  
      setStatusMessage(data.message);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatusMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <main>
      {/* Page Header */}
      <section className="bg-slate-900 px-10 py-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">
          Get In Touch
        </p>

        <h1 className="mb-6 text-4xl font-semibold text-white">
          Contact Us
        </h1>

        <p className="mx-auto max-w-2xl leading-7 text-gray-300">
          Have a question or planning an event? We'd love to hear from you.
          Get in touch with our team and let's start a conversation.
        </p>
      </section>

      {/* Contact Content */}
      <section className="px-10 py-20 md:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 md:grid-cols-2">

          {/* Contact Information */}
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
              Let's Connect
            </p>

            <h2 className="mb-6 text-3xl font-semibold text-slate-900">
              We'd Love to Hear From You
            </h2>

            <p className="mb-8 leading-7 text-gray-600">
              Whether you're interested in our venues, hospitality services,
              or catering options, our team is here to help bring your vision
              to life.
            </p>

            <div className="space-y-6">
            <div>
                <h3 className="mb-2 font-semibold text-slate-900">Phone</h3>
                <a
                href="tel:18778850705"
                className="text-gray-600 transition hover:text-amber-700"
                >
                1.877.885.0705
                </a>
            </div>

            <div>
                <h3 className="mb-2 font-semibold text-slate-900">Email</h3>
                <a
                href="mailto:info@fidihospitality.com"
                className="text-gray-600 transition hover:text-amber-700"
                >
                info@fidihospitality.com
                </a>
            </div>

            <div>
                <h3 className="mb-2 font-semibold text-slate-900">Address</h3>
                <a
                href="https://www.google.com/maps/search/?api=1&query=28+Eagle+Circle+Bohemia+New+York+11716"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 transition hover:text-amber-700"
                >
                28 Eagle Circle<br />
                Bohemia, New York 11716
                </a>
            </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-gray-200 p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-semibold text-slate-900">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                  placeholder="Your email address"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                  placeholder="What is this regarding?"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full resize-none border border-gray-300 px-4 py-3 outline-none focus:border-amber-600"
                  placeholder="How can we help?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              {statusMessage && (
                <p className="text-sm text-gray-700">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}
