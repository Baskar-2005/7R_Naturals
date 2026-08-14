import React from "react";
import { initialReviews } from "../data/initialData";
import { Star, Quote, CheckCircle2 } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FAF6F0] border-b border-[#F3EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059] block mb-2">
            REAL COMMUNITY REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
            Loved by Our Customers
          </h2>
          <p className="text-sm text-[#1F2421]/70 mt-3">
            Read how our handmade skincare and custom hampers bring joy across India.
          </p>
        </div>

        {/* 3 Columns Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#F3EFEA] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow space-y-6 relative"
            >
              <Quote className="w-8 h-8 text-[#E8EFEA] absolute top-6 right-6" />

              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                <h3 className="font-serif text-lg font-semibold text-[#1B3B2B]">
                  "{rev.title}"
                </h3>

                <p className="text-xs sm:text-sm text-[#1F2421]/80 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-[#F3EFEA] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#1B3B2B] block">{rev.author}</span>
                  <span className="text-[11px] text-[#6B8E7B]">{rev.location}</span>
                </div>
                {rev.verifiedPurchase && (
                  <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-800 font-semibold px-2.5 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified Order
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
