"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SERVICES = [
  { icon: "📝", title: "帮我写一份", desc: "申请书、发言稿、总结、说明、检讨、自我介绍" },
  { icon: "✨", title: "帮我改一改", desc: "简历润色、文章润色、工作汇报优化、投诉文案增强" },
  { icon: "📊", title: "帮我做 PPT", desc: "汇报 PPT、课程 PPT、年终总结 PPT、商业介绍 PPT" },
  { icon: "💬", title: "帮我想话术", desc: "离职沟通、请假理由、租房退押金、客服投诉、情侣沟通、家长老师沟通" },
];

const PRICE_TABLE = [
  { price: "3.8", items: ["100-300 字短文案", "请假理由", "简短道歉信", "微信沟通话术", "朋友圈/小红书短文案", "简单投诉话术"] },
  { price: "9.9", items: ["申请书", "说明书", "检讨书", "离职沟通稿", "租房退押金文案", "客服投诉/申诉文案", "500 字以内发言稿"] },
  { price: "19.9", items: ["简历润色基础版", "800 字以内工作总结", "自我介绍", "面试回答整理", "小红书笔记润色", "公众号文章润色"] },
  { price: "49.9", items: ["1500 字以内代写/润色", "年终总结初稿", "项目汇报文字稿", "个人陈述/申请材料", "复杂投诉/维权文案"] },
  { price: "69.9", items: ["简历完整优化", "2000 字以内正式材料", "汇报稿 + 发言稿组合", "多版本文案 3 份"] },
  { price: "88", items: ["10 页以内 PPT", "简单汇报 PPT", "课程/培训 PPT 基础版", "Word 文档排版美化"] },
  { price: "149", items: ["10 页以上 PPT", "年终总结 PPT", "项目汇报 PPT", "招商/产品介绍 PPT 基础版"] },
];

const FAQS = [
  { q: "多久能交付？", a: "所有订单由 AI 自动处理，正常 2 小时内完成。选择 30 分钟优先处理加 50% 费用即可插队加速。" },
  { q: "可以修改吗？", a: "3.8/9.9 元服务免费修改 1 次，19.9 元以上服务免费修改 2 次，超出后每次 9.9 元。" },
  { q: "付款后怎么交付？", a: "通过你填写的微信、邮箱或其他联系方式交付。" },
  { q: "可以做 PPT 吗？", a: "可以，基础 PPT 从 99 元起，复杂内容需要先沟通。" },
  { q: "是 AI 写的吗？", a: "是的，所有需求由 AI 直接处理生成，效率高、成本低，能把价格压到 3.8 元起。不满意可修改。" },
  { q: "可以写论文、代考、作业吗？", a: "不接代考、作弊、论文造假等违规内容。可以做表达润色、结构建议和排版优化。" },
  { q: "可以开发票吗？", a: "暂不支持开发票。" },
  { q: "不满意怎么办？", a: "可以在修改次数内提出具体修改意见，我们会按要求调整。" },
];

const SERVICE_MENU = [
  { name: "申请书/说明书代写", desc: "各类申请书、说明书、证明材料代写", scene: "办事、申请", price: "9.9", time: "2h内" },
  { name: "工作总结/年终总结", desc: "年终总结、工作汇报文字稿", scene: "职场、述职", price: "19.9", time: "2h内" },
  { name: "简历润色", desc: "简历优化、经历提炼、排版建议", scene: "求职", price: "19.9", time: "2h内" },
  { name: "发言稿/演讲稿", desc: "会议发言、活动致辞、演讲稿", scene: "会议、活动", price: "9.9", time: "2h内" },
  { name: "投诉/申诉/维权文案", desc: "客服投诉、申诉材料、维权文案", scene: "维权、投诉", price: "9.9", time: "2h内" },
  { name: "小红书/朋友圈文案", desc: "社交媒体短文案、笔记润色", scene: "社交、分享", price: "3.8", time: "30min-2h" },
  { name: "沟通话术", desc: "离职、请假、租房、客服沟通话术", scene: "生活、职场", price: "3.8", time: "30min-2h" },
  { name: "PPT 基础制作", desc: "汇报、课程、年终、商业介绍 PPT", scene: "职场、学习", price: "88", time: "2h内" },
];

export default function HomePage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-16 md:py-24 text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-snug">
              不会写、不想写、写不好？
              <br />这里帮你快速整理成能直接用的版本
            </h1>
            <p className="mt-4 text-gray-500 text-base md:text-lg">
              申请书、工作总结、简历、PPT、投诉文案、沟通话术，低价快速出稿。
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/order" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors">
                立即下单
              </Link>
              <a href="#pricing" className="inline-block bg-white text-blue-600 border border-blue-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-50 transition-colors">
                查看价格
              </a>
              <a href="#faq" className="inline-block bg-white text-gray-600 border border-gray-300 px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-50 transition-colors">
                先问问能不能做
              </a>
            </div>
          </div>
        </section>

        {/* 服务入口卡片 */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8">能帮你做什么？</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((s) => (
              <Link key={s.title} href="/order" className="block bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-sm transition-all">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-gray-900">{s.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{s.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 信任带 */}
        <section className="bg-blue-50/50 border-y border-blue-100">
          <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
              <div><div className="text-2xl font-bold text-blue-600">3.8 元起</div><div className="text-xs text-gray-500 mt-1">价格低</div></div>
              <div><div className="text-2xl font-bold text-blue-600">最快 30min</div><div className="text-xs text-gray-500 mt-1">AI 极速处理</div></div>
              <div><div className="text-2xl font-bold text-blue-600">1-2 次</div><div className="text-xs text-gray-500 mt-1">免费修改</div></div>
              <div><div className="text-2xl font-bold text-blue-600">满意为止</div><div className="text-xs text-gray-500 mt-1">可沟通调整</div></div>
              <div><div className="text-2xl font-bold text-blue-600">微信/支付宝</div><div className="text-xs text-gray-500 mt-1">方便付款</div></div>
            </div>
          </div>
        </section>

        {/* 价格表 */}
        <section id="pricing" className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-2">价格表</h2>
          <p className="text-center text-gray-500 text-sm mb-8">所有价格透明，下单时自动计算总价</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRICE_TABLE.map((tier) => (
              <div key={tier.price} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors">
                <div className="text-center mb-3"><span className="text-3xl font-bold text-blue-600">¥{tier.price}</span></div>
                <ul className="space-y-1.5">
                  {tier.items.map((item) => (
                    <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5 shrink-0">✓</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* 加急 & 修改 */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-3">交付速度</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex justify-between"><span>正常处理（2 小时内）</span><span className="font-medium text-green-600">免费</span></li>
                <li className="flex justify-between"><span>30 分钟优先处理</span><span className="font-medium text-orange-600">+50%</span></li>
              </ul>
              <p className="text-xs text-gray-400 mt-3">所有订单均由 AI 直接处理，需求提交后自动生成</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-3">修改规则</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>3.8 / 9.9 元服务：免费修改 1 次</li>
                <li>19.9 元以上服务：免费修改 2 次</li>
                <li>超出次数后每次修改 +¥9.9</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 常见问题 */}
        <section id="faq" className="bg-white border-y border-gray-200">
          <div className="max-w-2xl mx-auto px-4 py-16">
            <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8">常见问题</h2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button className="w-full text-left px-5 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                    <span className="font-medium text-gray-900 text-sm md:text-base">{faq.q}</span>
                    <span className={`text-gray-400 transition-transform ${faqOpen === i ? "rotate-180" : ""}`}>▼</span>
                  </button>
                  {faqOpen === i && <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 服务菜单 */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-xl md:text-2xl font-bold text-center text-gray-900 mb-8">全部服务</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_MENU.map((svc) => (
              <div key={svc.name} className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col">
                <h3 className="font-bold text-gray-900 text-sm">{svc.name}</h3>
                <p className="text-xs text-gray-500 mt-1 flex-1">{svc.desc}</p>
                <p className="text-xs text-gray-400 mt-2">适合：{svc.scene}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-blue-600 font-bold">¥{svc.price} 起</span>
                  <span className="text-xs text-gray-400">{svc.time}</span>
                </div>
                <Link href="/order" className="mt-3 text-center bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition-colors">下单</Link>
              </div>
            ))}
          </div>
        </section>

        {/* 不接单范围 + 免责声明 */}
        <section className="bg-white border-t border-gray-200">
          <div className="max-w-2xl mx-auto px-4 py-16">
            <h2 className="text-lg font-bold text-gray-900 mb-4">不接单范围</h2>
            <ul className="space-y-1.5 text-sm text-gray-600 list-disc list-inside mb-8">
              <li>代考、作弊、论文造假</li>
              <li>虚假证明、假材料</li>
              <li>违法投诉、恶意诽谤</li>
              <li>医疗、法律、投资等专业结论</li>
              <li>侵犯他人隐私</li>
              <li>冒充他人身份</li>
              <li>违反平台规则或法律法规的内容</li>
            </ul>
            <h2 className="text-lg font-bold text-gray-900 mb-4">免责声明</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              本站提供的是文案整理、表达优化、资料排版和创作辅助服务，不构成法律、医疗、投资、学术等专业意见。用户应自行判断内容是否适合实际使用，并对最终使用结果负责。
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
