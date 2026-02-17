import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MdArrowBack,
  MdCalendarToday,
  MdPersonOutline,
  MdShare,
} from "react-icons/md";

const NewsDetail = () => {
  const { slug } = useParams();

  // Scroll to top when article opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Mock Data - In production, fetch this from your Node.js/MongoDB backend
  const article = {
    title: "How Zakat Distribution is Changing Lives in Rural Bihar",
    author: "Bihar Anjuman Team",
    date: "February 12, 2026",
    category: "Community Impact",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200",
    content: [
      "The impact of systematic Zakat distribution cannot be overstated. Over the last quarter, Bihar Anjuman has successfully reached out to villages that were previously inaccessible, providing not just financial aid but a roadmap to self-reliance.",
      "Our primary focus has been on three pillars: healthcare, basic nutrition, and educational stability for orphans. By utilizing a transparent database-driven approach, we ensure that every rupee reaches those who fulfill the Quranic criteria of the 'needy and the poor'.",
      "During our recent visit to the Darbhanga district, we met families who have used these funds to start small-scale poultry businesses, effectively moving them from being Zakat recipients to potential Zakat givers in the coming years.",
      "As we move forward, we invite our global community of donors to review our impact reports. Transparency is the bedrock of our mission, and your continued support is the fuel that keeps this engine of change running.",
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. TOP NAVIGATION BAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/news"
            className="flex items-center gap-2 text-gray-600 hover:text-green-700 font-bold transition"
          >
            <MdArrowBack /> <span>All News</span>
          </Link>
          <button className="p-2 hover:bg-gray-100 rounded-full transition text-gray-500">
            <MdShare size={20} />
          </button>
        </div>
      </nav>

      {/* 2. BLOG HEADER SECTION */}
      <header className="max-w-4xl mx-auto px-6 pt-12 pb-8">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
          {article.category}
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mt-6 leading-tight tracking-tighter">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 mt-8 text-gray-500 text-sm border-b border-gray-100 pb-8">
          <div className="flex items-center gap-2">
            <MdPersonOutline className="text-green-600 text-lg" />
            <span className="font-bold text-gray-700">{article.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <MdCalendarToday className="text-green-600" />
            <span>{article.date}</span>
          </div>
        </div>
      </header>

      {/* 3. MAIN FEATURED IMAGE */}
      <div className="max-w-5xl mx-auto px-0 md:px-6">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-[400px] md:h-[600px] object-cover md:rounded-3xl shadow-2xl"
        />
      </div>

      {/* 4. ARTICLE CONTENT */}
      <main className="max-w-3xl mx-auto px-6 py-16">
        <article className="prose prose-lg prose-green max-w-none">
          {article.content.map((paragraph, index) => (
            <p
              key={index}
              className="text-gray-700 text-xl leading-relaxed mb-8 font-serif"
            >
              {paragraph}
            </p>
          ))}

          {/* A styled pull-quote for blog effect */}
          <div className="my-12 p-8 border-l-4 border-green-600 bg-gray-50 rounded-r-2xl">
            <p className="text-2xl font-medium italic text-gray-800 leading-snug">
              "Our mission is to bridge the gap between those who have the will
              to give and those who have the right to receive."
            </p>
          </div>

          <p className="text-gray-700 text-xl leading-relaxed font-serif">
            Join us in our upcoming events as we expand our outreach to more
            districts across the state. Together, we can make poverty a history
            in our community.
          </p>
        </article>

        {/* TAGS SECTION */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex gap-2">
          {["Zakat", "Bihar", "Charity", "Empowerment"].map((tag) => (
            <span
              key={tag}
              className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>
      </main>
    </div>
  );
};

export default NewsDetail;
