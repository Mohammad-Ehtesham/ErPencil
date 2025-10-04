import React from "react";

const Form = ({ isLoading, handleSubmit }) => {
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-background to-bg-accent backdrop-blur-md rounded-2xl shadow-2xl p-8 space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 text-primary">Full name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-2 text-primary">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary"
            required
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 text-primary">Phone</label>
          <input
            type="text"
            placeholder="Optional"
            className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary"
          />
          <p className="text-xs text-text-secondary mt-1">
            Include country code if outside India.
          </p>
        </div>
        <div>
          <label className="block text-sm mb-2 text-primary">Relation</label>
          <select className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary">
            <option>Parent</option>
            <option>Guardian</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm mb-2 text-primary">Child name</label>
          <input
            type="text"
            placeholder="Optional"
            className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary"
          />
        </div>
        <div>
          <label className="block text-sm mb-2 text-primary">Student ID</label>
          <input
            type="text"
            placeholder="Optional"
            className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm mb-2 text-primary">Subject</label>
        <select className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none text-primary">
          <option>General Inquiry</option>
          <option>Pricing</option>
          <option>Support</option>
          <option>Demo Request</option>
        </select>
      </div>
      <div>
        <label className="block text-sm mb-2 text-primary">Message</label>
        <textarea
          rows="4"
          placeholder="Share details so we can assist quickly"
          className="w-full p-3 rounded-lg bg-bg-accent border border-border-light focus:ring-2 focus:ring-accent outline-none resize-none text-primary"
          required
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 rounded-lg bg-cta text-white font-semibold hover:bg-cta/90 transition shadow-lg disabled:opacity-50"
      >
        {isLoading ? "Processing..." : "Send Message"}
      </button>
    </form>
  );
};

export default Form;
