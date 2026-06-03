import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, FileText, LibraryBig, ListChecks, MessageSquareText } from 'lucide-react';
import { InteractiveHero } from '@/components/home/InteractiveHero';

const balancedTextStyle = {
  textWrap: 'balance',
} satisfies CSSProperties;

const pathways = [
  {
    icon: FileText,
    title: '材料评估',
    desc: '梳理教育背景、成绩、科研与实习信息，定位简历中需要补充或调整的部分。',
    href: '/assessment',
  },
  {
    icon: LibraryBig,
    title: '院校筛选',
    desc: '集中查看院校基础信息、申请要求和评价维度，辅助形成更清晰的目标清单。',
    href: '/schools',
  },
  {
    icon: ListChecks,
    title: '进度管理',
    desc: '记录目标项目、截止时间和申请状态，减少申请季中的遗漏与重复确认。',
    href: '/tracker',
  },
  {
    icon: MessageSquareText,
    title: '经验与讨论',
    desc: '通过录取汇报、经验帖和问答积累可参考的信息，帮助申请者做判断。',
    href: '/community',
  },
];

const signals = [
  ['51', '院校资料'],
  ['3', '录取汇报样本'],
  ['5维', '评价维度'],
  ['CV', '材料评估入口'],
];

export default function HomePage() {
  return (
    <>
      <InteractiveHero />

      <section className="relative bg-white px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 border-t border-[#E8ECE6] pt-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[#738273]">APPLICATION MANAGEMENT</p>
            <h2
              className="mt-4 text-4xl font-normal leading-[1.08] tracking-normal text-black md:text-6xl"
              style={balancedTextStyle}
            >
              把材料、院校与进度放在同一处管理。
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {pathways.map(({ icon: Icon, title, desc, href }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border border-[#EEF1ED] bg-[#FAFBF9] p-5 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_60px_rgba(28,46,30,0.08)]"
              >
                <div className="mb-8 flex size-11 items-center justify-center rounded-full bg-white text-[#1C2E1E] ring-1 ring-[#E8ECE6]">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-black">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A635A]" style={balancedTextStyle}>
                  {desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#4D6D47]">
                  查看
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFBF9] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-4">
            {signals.map(([value, label]) => (
              <div key={label} className="border-t border-[#DDE4DA] pt-5">
                <p className="text-5xl font-normal tracking-tight text-black">{value}</p>
                <p className="mt-2 text-sm text-[#5A635A]">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 max-w-3xl">
            <h2
              className="text-3xl font-normal leading-[1.12] tracking-normal text-black md:text-5xl"
              style={balancedTextStyle}
            >
              当前版本先把基础链路做清楚：信息可靠、流程可追踪、记录可复用。
            </h2>
            <Link
              href="/community"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#4D6D47] hover:opacity-70"
            >
              进入社区
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
