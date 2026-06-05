"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { type Order, getOrderById } from "@/lib/orders";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (orderId) {
      setOrder(getOrderById(orderId) || null);
    }
  }, [orderId]);

  if (!order) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 mb-4">未找到订单信息</p>
            <Link href="/order" className="text-blue-600 hover:underline text-sm">返回下单</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const urgencyMap: Record<string, string> = {
    normal: "正常（2小时内）", priority: "30分钟优先处理",
  };

  return (
    <>
      <Header />
      <main className="flex-1 max-w-xl mx-auto px-4 py-12 w-full">
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">订单已提交</h1>
          <p className="text-gray-500 text-sm mb-6">请确认已完成付款</p>

          <div className="bg-gray-50 rounded-lg p-5 text-left space-y-3 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-gray-500">订单编号</span>
              <span className="font-mono font-bold text-gray-900">{order.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">服务类型</span>
              <span className="text-gray-900">{order.serviceType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">应付金额</span>
              <span className="font-bold text-blue-600">¥{order.totalPrice.toFixed(1)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">加急情况</span>
              <span className="text-gray-900">{urgencyMap[order.urgency] || "不加急"}</span>
            </div>
            {order.deadline && (
              <div className="flex justify-between">
                <span className="text-gray-500">期望交付</span>
                <span className="text-gray-900">{order.deadline}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-500">联系方式</span>
              <span className="text-gray-900 text-xs">{order.wechat}{order.phone ? ` / ${order.phone}` : ""}</span>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800 mb-6">
            <p className="font-medium mb-1">⚠️ 重要提示</p>
            <p>我们会通过你填写的微信/邮箱联系你，请保持联系方式畅通。请保留订单编号以便查询。</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="bg-white text-gray-700 border border-gray-300 px-6 py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors">返回首页</Link>
            <Link href="/order" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm hover:bg-blue-700 transition-colors">继续下单</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">加载中...</p>
        </main>
        <Footer />
      </>
    }>
      <SuccessContent />
    </Suspense>
  );
}
