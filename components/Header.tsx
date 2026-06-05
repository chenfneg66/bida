"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-gray-900">
          <img src="/logo.svg" alt="笔达" className="h-8" />
        </Link>

        {/* 桌面导航 */}
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">首页</Link>
          <a href="/#pricing" className="text-gray-600 hover:text-blue-600 transition-colors">价格</a>
          <Link href="/order" className="text-gray-600 hover:text-blue-600 transition-colors">下单</Link>
          <a href="/#faq" className="text-gray-600 hover:text-blue-600 transition-colors">常见问题</a>
          <Link href="/admin" className="text-gray-400 hover:text-gray-600 transition-colors text-xs">后台</Link>
        </nav>

        {/* 移动端菜单按钮 */}
        <button
          className="sm:hidden text-gray-600 p-1"
          onClick={() => setOpen(!open)}
          aria-label="菜单"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* 移动端下拉 */}
      {open && (
        <div className="sm:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
          <Link href="/" className="block text-sm text-gray-700 py-1" onClick={() => setOpen(false)}>首页</Link>
          <a href="/#pricing" className="block text-sm text-gray-700 py-1" onClick={() => setOpen(false)}>价格</a>
          <Link href="/order" className="block text-sm text-gray-700 py-1" onClick={() => setOpen(false)}>下单</Link>
          <a href="/#faq" className="block text-sm text-gray-700 py-1" onClick={() => setOpen(false)}>常见问题</a>
          <Link href="/admin" className="block text-sm text-gray-400 py-1" onClick={() => setOpen(false)}>后台管理</Link>
        </div>
      )}
    </header>
  );
}
