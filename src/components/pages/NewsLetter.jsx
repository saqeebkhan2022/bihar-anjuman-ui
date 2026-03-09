import React, { useState } from "react";
import NewsletterService from "../../services/NewsletterService";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" }); // type: "success" | "error"

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await NewsletterService.subscribe({ email });

      setStatus({
        type: "success",
        message:
          response.message ||
          "Subscribed successfully! Welcome to the community.",
      });
      setEmail(""); // Clear input on success
    } catch (error) {
      setStatus({
        type: "error",
        message: error || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);

      // Auto-hide message after 5 seconds
      setTimeout(() => setStatus({ type: "", message: "" }), 5000);
    }
  };

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Side: Content */}
        <div className="md:w-1/2 text-left">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-3">
            Stay <span className="text-[#006837]">Ba-Khabar</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
            Join 5,000+ members. Get the monthly Bihar Anjuman newsletter, ITI
            training updates, and community success stories.
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-1/2 w-full">
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              disabled={loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow px-5 py-4 rounded-md border border-gray-300 focus:ring-2 focus:ring-[#006837] focus:border-transparent outline-none transition-all disabled:bg-gray-100"
            />
            <button
              type="submit"
              disabled={loading}
              className={`font-bold py-4 px-8 rounded-md shadow-md transition-all active:scale-95 whitespace-nowrap flex items-center justify-center min-w-[160px] ${
                loading
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-[#FBBF24] hover:bg-[#eab308] text-black"
              }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                "Subscribe Now"
              )}
            </button>
          </form>

          {/* Feedback Message Popup/Text */}
          {status.message && (
            <div
              className={`mt-4 p-3 rounded-md text-sm font-medium animate-fade-in ${
                status.type === "success"
                  ? "bg-green-100 text-green-700 border border-green-200"
                  : "bg-red-100 text-red-700 border border-red-200"
              }`}
            >
              {status.message}
            </div>
          )}

          <p className="mt-3 text-sm text-gray-500">
            We value your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
