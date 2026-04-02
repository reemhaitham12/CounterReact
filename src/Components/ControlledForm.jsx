import { useState } from "react";

export default function ControlledForm() {
  const [formData, setFormData] = useState({
    text: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "message" ? value.slice(0, 140) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8 space-y-6"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">Contact Us</h1>
          <p className="text-sm text-gray-500 mt-2">
            Fill the form and we’ll get back to you 
          </p>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-700">Name</label>
          <input
            name="text"
            type="text"
            value={formData.text}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-700">Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-semibold text-gray-700">Message</label>
          <textarea
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full rounded-xl border border-gray-200 px-4 py-3 resize-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
          />
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Max 140 characters</span>
            <span className="font-medium text-indigo-600">
              {formData.message.length}/140
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white py-3 font-semibold shadow-md hover:scale-105 transition"
        >
          Send Message 
        </button>
      </form>
    </div>
  );
}
