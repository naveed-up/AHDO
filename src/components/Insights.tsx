import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { INSIGHTS } from "../data";
import { BookOpen, Calendar, ArrowUpRight, Check, X } from "lucide-react";

export default function Insights() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <section className="bg-white py-20 lg:py-28" id="insights-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">Knowledge Center</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Insights & Global News
            </h2>
            <p className="max-w-xl text-xs text-slate-500 leading-relaxed">
              Explore regulatory deep-dives, food safety culture breakdowns, and environmental standard updates written by AHDO auditors.
            </p>
          </div>
          
          <button 
            onClick={() => showToast("AHDO digital library integration is initializing. Accessing central publications archive...")}
            className="rounded-md border border-gray-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Access Full Library
          </button>
        </div>

        {/* Grid cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {INSIGHTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => showToast(`Opening article: "${post.title}"`)}
              className="group cursor-pointer rounded-2xl border border-gray-150 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual image container */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute left-4 top-4 rounded bg-slate-950/80 px-2.5 py-1 text-[9px] font-bold uppercase text-white tracking-wider backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-[10px] text-gray-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-950 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-slate-950 group-hover:text-emerald-600 transition-colors">
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Full Publication
                </span>
                <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </div>

            </motion.article>
          ))}
        </div>

        {/* Toast Notification Container */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 px-4 py-3.5 text-xs text-white shadow-xl"
            >
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <Check className="h-3.5 w-3.5" />
              </div>
              <p className="font-medium">{toastMessage}</p>
              <button 
                onClick={() => setToastMessage(null)}
                className="ml-2 text-gray-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
