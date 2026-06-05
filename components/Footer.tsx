export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-8">
      <div className="max-w-4xl mx-auto px-4 text-center text-xs text-gray-400 space-y-1">
        <p>笔达 — AI 文案整理、表达优化、资料排版和创作辅助服务</p>
        <p>本站不构成法律、医疗、投资、学术等专业意见。用户对最终使用结果负责。</p>
        <p className="mt-2">© {new Date().getFullYear()} 笔达 BiDA</p>
      </div>
    </footer>
  );
}
