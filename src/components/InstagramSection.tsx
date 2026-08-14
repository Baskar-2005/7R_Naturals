import React from "react";
import { useStore } from "../context/StoreContext";
import { instagramPosts } from "../data/initialData";
import { Instagram, Heart, ExternalLink } from "lucide-react";

export const InstagramSection: React.FC = () => {
  const { siteConfig } = useStore();

  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#F3EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-[#F3EFEA] pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-[#C5A059] mb-2">
              <Instagram className="w-3.5 h-3.5" />
              <span>BEHIND THE SCENES</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B3B2B] font-semibold">
              Follow Our Journey
            </h2>
          </div>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 bg-[#1B3B2B] text-[#FAF8F5] px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase hover:bg-[#12281D] transition-colors cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-[#C5A059]" />
            <span>Follow {siteConfig.instagramHandle}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>

        {/* 6 Grid Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#F3EFEA] block shadow-sm"
            >
              <img
                src={post.image}
                alt="7R Naturals Instagram Post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#12281D]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-[#FAF8F5]">
                <div className="flex items-center gap-1 text-xs font-semibold text-[#C5A059]">
                  <Heart className="w-3.5 h-3.5 fill-[#C5A059]" />
                  <span>{post.likes}</span>
                </div>
                <p className="text-[10px] line-clamp-3 leading-snug font-normal">
                  {post.caption}
                </p>
                <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-[#C5A059]">
                  <span>View Post</span>
                  <span>→</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
