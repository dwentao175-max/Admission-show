'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin } from 'lucide-react';
import type { School } from '@/types';

const COUNTRY_BADGE_COLORS: Record<string, string> = {
  '美国': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '英国': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '加拿大': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '澳大利亚': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '新加坡': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '香港': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '欧洲大陆': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
  '日本': 'bg-[#F1F3F1] text-[#1C2E1E] border-[#E8ECE6]',
};

function getCountryBadge(country: string) {
  return COUNTRY_BADGE_COLORS[country] ?? 'bg-gray-100 text-gray-700 border-gray-200';
}

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const sizeClass = size === 'md' ? 'size-4' : 'size-3.5';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${sizeClass} ${
            i <= Math.round(rating)
              ? 'fill-amber-400 text-amber-400'
              : 'fill-gray-200 text-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

export function SchoolCard({ school }: { school: School }) {
  const avgRating =
    school.avg_academic_reputation != null &&
    school.avg_employment_prospect != null &&
    school.avg_campus_environment != null &&
    school.avg_living_cost != null &&
    school.avg_safety != null
      ? (school.avg_academic_reputation +
          school.avg_employment_prospect +
          school.avg_campus_environment +
          school.avg_living_cost +
          school.avg_safety) /
        5
      : null;

  return (
    <Link href={`/schools/${school.id}`} className="group block">
      <Card className="h-full rounded-2xl border-[#EEF1ED] bg-white/90 transition-all hover:-translate-y-1 hover:shadow-[0_18px_60px_rgba(28,46,30,0.08)]">
        <CardContent className="flex flex-col gap-4 p-5">
          {/* Top row: country badge + ranking */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className={getCountryBadge(school.country)}>
              <MapPin className="mr-1 size-3" />
              {school.country}
            </Badge>
            {school.ranking != null && (
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#738273]">
                QS #{school.ranking}
              </span>
            )}
          </div>

          {/* School name */}
          <div className="flex-1">
            <h3 className="text-xl font-medium tracking-tight text-black transition-colors group-hover:text-[#1C2E1E]">
              {school.name}
            </h3>
            <p className="mt-1 truncate text-sm text-[#738273]">
              {school.name_en}
            </p>
          </div>

          {/* Rating */}
          {avgRating != null && (
            <div className="flex items-center gap-1.5">
              <StarRating rating={avgRating} />
              <span className="text-xs font-medium text-amber-600">
                {avgRating.toFixed(1)}
              </span>
              {school.rating_count != null && school.rating_count > 0 && (
                <span className="text-xs text-muted-foreground">
                  ({school.rating_count})
                </span>
              )}
            </div>
          )}

          {/* Requirements summary */}
          {school.requirements && (
            <div className="flex flex-wrap gap-1.5 text-xs text-[#5A635A]">
              {school.requirements.gpa_min && (
                <span className="inline-flex items-center rounded-full border border-[#E8ECE6] bg-[#FAFBF9] px-2 py-1">
                  GPA {school.requirements.gpa_min}
                </span>
              )}
              {school.requirements.toefl_min != null && (
                <span className="inline-flex items-center rounded-full border border-[#E8ECE6] bg-[#FAFBF9] px-2 py-1">
                  TOEFL {school.requirements.toefl_min}+
                </span>
              )}
              {school.requirements.ielts_min != null && (
                <span className="inline-flex items-center rounded-full border border-[#E8ECE6] bg-[#FAFBF9] px-2 py-1">
                  IELTS {school.requirements.ielts_min}+
                </span>
              )}
            </div>
          )}

          {/* Tuition */}
          {school.tuition && (
            <p className="truncate border-t border-[#EEF1ED] pt-3 text-xs text-[#738273]">
              {school.tuition}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
