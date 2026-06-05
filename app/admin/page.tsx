"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  type Order,
  type OrderStatus,
  getOrders,
  updateOrderStatus,
} from "@/lib/orders";

const ADMIN_PASSWORD = "123456";
const STATUS_OPTIONS: OrderStatus[] = ["待付款", "已付款", "制作中", "已交付", "已取消"];

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authed) {
      setOrders(getOrders());
    }
  }, [authed]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("密码错误");
    }
  };

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
    setOrders(getOrders());
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  // 未登录
  if (!authed) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <form onSubmit={handleLogin} className="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-sm mx-4">
            <h1 className="text-lg font-bold text-gray-900 mb-4 text-center">后台管理</h1>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="请输入管理密码"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
              autoFocus
            />
            {error && <p className="text-red-500 text-xs mb-3">{error}</p>}
            <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm hover:bg-blue-700 transition-colors">
              进入后台
            </button>
            <Link href="/" className="block text-center text-xs text-gray-400 mt-4 hover:text-gray-600">返回首页</Link>
          </form>
        </main>
        <Footer />
      </>
    );
  }

  // 已登录
  const statusColor: Record<OrderStatus, string> = {
    待付款: "bg-yellow-100 text-yellow-800",
    已付款: "bg-blue-100 text-blue-800",
    制作中: "bg-purple-100 text-purple-800",
    已交付: "bg-green-100 text-green-800",
    已取消: "bg-gray-100 text-gray-600",
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 简易顶栏 */}
      <header className="bg-white border-b border-gray-200 px-4 h-14 flex items-center justify-between sticky top-0 z-50">
        <span className="font-bold text-gray-900 text-sm">📋 订单管理后台</span>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400">共 {orders.length} 单</span>
          <button onClick={() => { setAuthed(false); setPassword(""); }} className="text-xs text-gray-400 hover:text-red-500 transition-colors">
            退出
          </button>
        </div>
      </header>

      <main className="flex-1 flex">
        {/* 订单列表 */}
        <div className="w-full lg:w-96 border-r border-gray-200 bg-white overflow-auto">
          {orders.length === 0 ? (
            <div className="p-8 text-center text-gray-400 text-sm">暂无订单</div>
          ) : (
            <div className="divide-y divide-gray-100">
              {orders.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setSelectedOrder(o)}
                  className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                    selectedOrder?.id === o.id ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-gray-900">{o.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[o.status]}`}>{o.status}</span>
                  </div>
                  <div className="text-sm text-gray-700 mt-0.5 truncate">{o.serviceType}</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    ¥{o.totalPrice.toFixed(1)} · {new Date(o.createdAt).toLocaleString("zh-CN")}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 订单详情 */}
        <div className="flex-1 p-6 overflow-auto hidden lg:block">
          {selectedOrder ? (
            <div className="max-w-xl">
              <h2 className="text-lg font-bold text-gray-900 mb-4">订单详情</h2>

              {/* 状态切换 */}
              <div className="mb-6">
                <label className="block text-xs text-gray-500 mb-2">订单状态</label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(selectedOrder.id, s)}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                        selectedOrder.status === s
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-5 space-y-3 text-sm">
                <DetailRow label="订单编号" value={selectedOrder.id} mono />
                <DetailRow label="服务类型" value={selectedOrder.serviceType} />
                <DetailRow label="服务档位" value={selectedOrder.serviceOptionLabel} />
                <DetailRow label="加急费用" value={`¥${selectedOrder.urgencyFee.toFixed(1)}`} />
                <DetailRow label="应付金额" value={`¥${selectedOrder.totalPrice.toFixed(1)}`} highlight />
                <DetailRow label="字数/页数" value={selectedOrder.wordCount} />
                <DetailRow label="使用场景" value={selectedOrder.scene} />
                <DetailRow label="具体要求" value={selectedOrder.requirements} long />
                <DetailRow label="风格要求" value={selectedOrder.styles.length > 0 ? selectedOrder.styles.join("、") : "未选择"} />
                <DetailRow label="截止时间" value={selectedOrder.deadline || "未指定"} />
                <DetailRow label="微信号" value={selectedOrder.wechat} />
                <DetailRow label="手机号" value={selectedOrder.phone || "未填写"} />
                <DetailRow label="邮箱" value={selectedOrder.email || "未填写"} />
                <DetailRow label="提交时间" value={new Date(selectedOrder.createdAt).toLocaleString("zh-CN")} />
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 text-sm mt-20">
              {orders.length > 0 ? "选择左侧订单查看详情" : "暂无订单"}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function DetailRow({ label, value, mono, highlight, long }: { label: string; value: string; mono?: boolean; highlight?: boolean; long?: boolean }) {
  return (
    <div className={long ? "" : "flex justify-between"}>
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className={`${long ? "block mt-1 text-gray-700" : ""} ${
        highlight ? "font-bold text-blue-600" : "text-gray-900"
      } ${mono ? "font-mono text-xs" : "text-sm"}`}>
        {value}
      </span>
    </div>
  );
}
