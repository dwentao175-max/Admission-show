'use client';

import Link from 'next/link';
import { Heart, Bookmark, MessageCircle } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { ExperiencePost } from '@/types';

const GRADIENTS = [
  'from-[#EAECE9] to-[#FAFBF9]',
  'from-[#DDE4DA] to-white',
  'from-[#F1F3F1] to-[#EAECE9]',
  'from-white to-[#DDE4DA]',
];

function getGradient(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % GRADIENTS.length;
  }
  return GRADIENTS[Math.abs(hash)];
}

function getAspectRatio(id: string): string {
  // Vary card heights for natural waterfall look
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 3;
  }
  const ratios = ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-[1/1]'];
  return ratios[Math.abs(hash)];
}

interface ShareWaterfallProps {
  posts: ExperiencePost[];
}

export default function ShareWaterfall({ posts }: ShareWaterfallProps) {
  if (posts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#DDE4DA] bg-[#FAFBF9] py-16 text-center text-[#738273]">
        <MessageCircle className="mx-auto mb-4 h-12 w-12 text-[#A6B1A1]" />
        <p className="text-lg text-black">还没有经验帖</p>
        <p className="mt-1 mb-4 text-sm">快来分享你的第一篇经验帖吧</p>
        <Link
          href="/community/write"
          className="inline-flex items-center justify-center rounded-full bg-[#1C2E1E] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
        >
          写经验帖
        </Link>
      </div>
    );
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
      {posts.map((post) => {
        const gradient = getGradient(post.id);
        const aspectRatio = getAspectRatio(post.id);
        const authorName = post.author?.display_name || '用户';
        const authorInitial = authorName.charAt(0);

        return (
          <Link key={post.id} href={`/community/post/${post.id}`}>
            <div className="break-inside-avoid mb-4 overflow-hidden rounded-2xl border border-[#EEF1ED] bg-white shadow-sm transition-all duration-200 group cursor-pointer hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(28,46,30,0.08)]">
              {/* Cover Image Area */}
              <div
                className={`relative ${aspectRatio} bg-gradient-to-br ${gradient} overflow-hidden`}
              >
                {post.cover_image ? (
                  // User-generated cover URLs may be remote or local previews, so keep a plain img.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  /* Decorative gradient with emoji */
                  <div className="absolute inset-0 flex items-center justify-center text-6xl text-[#1C2E1E]/25">
                    📝
                  </div>
                )}

                {/* Title overlay at bottom */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent p-4 pt-10">
                  <h3 className="text-sm font-medium leading-snug text-white line-clamp-2 drop-shadow-sm">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-white/80 text-xs mt-1 line-clamp-1 drop-shadow-sm">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                {/* Tags on top-left */}
                {post.tags.length > 0 && (
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom info bar */}
              <div className="px-3 py-2.5 flex items-center justify-between">
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar className="size-6 shrink-0 ring-1 ring-[#E8ECE6]">
                    <AvatarFallback className="bg-[#F1F3F1] text-[10px] font-medium text-[#1C2E1E]">
                      {authorInitial}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-gray-500 truncate">{authorName}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400 shrink-0">
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {post.like_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bookmark className="h-3 w-3" />
                    {post.collect_count}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
