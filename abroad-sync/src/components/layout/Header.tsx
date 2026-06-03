'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { User } from '@supabase/supabase-js';
import {
  FileText,
  LibraryBig,
  ListChecks,
  LogIn,
  MessageSquareText,
  UserPlus,
} from 'lucide-react';

const navItems = [
  { href: '/assessment', label: '评估', icon: FileText },
  { href: '/schools', label: '院校', icon: LibraryBig },
  { href: '/tracker', label: '追踪', icon: ListChecks },
  { href: '/community', label: '社区', icon: MessageSquareText },
];

export function Header() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMobileMenu = () => setMobileOpen((open) => !open);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex flex-row items-center justify-between bg-transparent px-5 py-4 sm:px-8 sm:py-5">
      <Link href="/" className="flex items-center gap-3">
        <span className="text-[21px] font-medium tracking-tight text-black select-none sm:text-[26px]">
          AbroadSync&reg;
        </span>
        <span className="mb-1 text-[25px] font-medium leading-none tracking-[-0.02em] text-black select-none sm:text-[30px]">
          &#10033;
        </span>
      </Link>

      <nav className="hidden items-center gap-2 md:flex">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E8ECE6] bg-white/75 px-4 text-sm font-medium text-[#1C2E1E] shadow-[0_8px_24px_rgba(28,46,30,0.05)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#F3F6F2] hover:shadow-[0_14px_32px_rgba(28,46,30,0.08)]"
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden items-center md:flex">
        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="relative rounded-full border-0 bg-transparent cursor-pointer">
              <Avatar className="size-10 border border-[#EAECE9] bg-white">
                <AvatarFallback className="bg-[#F1F3F1] text-sm font-medium text-[#1C2E1E]">
                  {user.email?.charAt(0).toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 rounded-2xl border-[#E8ECE6]">
              <div className="truncate px-2 py-1.5 text-sm text-[#5A635A]">{user.email}</div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/profile')}>
                个人中心
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/profile/assessments')}>
                评估历史
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                退出登录
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/auth/login"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DDE4DA] bg-white/80 px-4 text-sm font-medium text-[#1C2E1E] shadow-[0_8px_24px_rgba(28,46,30,0.05)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#F3F6F2]"
            >
              <LogIn className="size-4" />
              登录
            </Link>
            <Link
              href="/auth/register"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1C2E1E] px-4 text-sm font-medium text-white shadow-[0_12px_32px_rgba(28,46,30,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#263B28]"
            >
              <UserPlus className="size-4" />
              免费注册
            </Link>
          </div>
        )}
      </div>

      <button
        type="button"
        className="relative z-[60] flex size-8 flex-col items-center justify-center gap-[5px] md:hidden"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
        aria-expanded={mobileOpen}
      >
        <span
          className={cn(
            'h-[2px] w-6 bg-black transition-all duration-300',
            mobileOpen && 'translate-y-[7px] rotate-45'
          )}
        />
        <span
          className={cn(
            'h-[2px] w-6 bg-black transition-all duration-300',
            mobileOpen && 'opacity-0'
          )}
        />
        <span
          className={cn(
            'h-[2px] w-6 bg-black transition-all duration-300',
            mobileOpen && '-translate-y-[7px] -rotate-45'
          )}
        />
      </button>

      <div
        className={cn(
          'fixed inset-0 z-[55] bg-white/95 backdrop-blur-sm transition-all duration-300 md:hidden',
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav className="flex flex-col gap-3 text-3xl font-normal tracking-tight text-black">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-3 rounded-2xl border border-[#E8ECE6] bg-white px-5 py-4 transition-opacity hover:opacity-70"
              >
                <item.icon className="size-6 text-[#4D6D47]" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 text-lg text-[#5A635A]">
            {user ? (
              <>
                <Link href="/profile" onClick={() => setMobileOpen(false)}>
                  个人中心
                </Link>
                <button
                  className="text-left text-red-600"
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                >
                  退出登录
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DDE4DA] bg-white px-5 py-3 font-medium text-[#1C2E1E]"
                >
                  <LogIn className="size-4" />
                  登录
                </Link>
                <Link
                  href="/auth/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C2E1E] px-5 py-3 font-medium text-white"
                >
                  <UserPlus className="size-4" />
                  免费注册
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
