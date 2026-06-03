'use client';

import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
      },
    });

    if (error) {
      toast.error(error.message);
    } else if (data.user) {
      // profile 由数据库 trigger 自动创建，这里不需要手动 insert
      if (data.session) {
        toast.success('注册成功！');
        router.push('/');
      } else {
        toast.success('注册成功！请查看邮箱确认链接。');
        router.push('/');
      }
    }
    setLoading(false);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-white px-5 pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 page-grid-bg opacity-60" />
      <Card className="w-full max-w-md rounded-2xl border-[#EEF1ED] bg-white/90 shadow-[0_18px_60px_rgba(28,46,30,0.08)]">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-normal tracking-tight text-black">创建账号</CardTitle>
          <CardDescription className="text-[#5A635A]">开始你的留学申请工作台</CardDescription>
        </CardHeader>
        <form onSubmit={handleRegister}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="displayName">昵称</Label>
              <Input
                id="displayName"
                placeholder="你的昵称"
                className="h-11 border-[#EEF1ED] bg-[#FAFBF9]"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">邮箱</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                className="h-11 border-[#EEF1ED] bg-[#FAFBF9]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">密码</Label>
              <Input
                id="password"
                type="password"
                placeholder="至少6位密码"
                className="h-11 border-[#EEF1ED] bg-[#FAFBF9]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="h-11 w-full rounded-full bg-[#1C2E1E] text-white hover:bg-[#273F2A]" disabled={loading}>
              {loading ? '注册中...' : '免费注册'}
            </Button>
            <p className="text-sm text-gray-500">
              已有账号？{' '}
              <Link href="/auth/login" className="text-[#4D6D47] hover:underline">
                登录
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[80vh] items-center justify-center">加载中...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
