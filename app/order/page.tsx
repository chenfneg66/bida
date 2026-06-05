"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  type ServiceType,
  type Urgency,
  type StyleOption,
  SERVICE_OPTIONS,
  URGENCY_LABELS,
  calcUrgencyFee,
  generateOrderId,
  saveOrder,
} from "@/lib/orders";

export default function OrderPage() {
  const router = useRouter();

  const [serviceType, setServiceType] = useState<ServiceType>("申请书/说明书代写");
  const [optionIndex, setOptionIndex] = useState(0);
  const [urgency, setUrgency] = useState<Urgency>("normal");
  const [scene, setScene] = useState("");
  const [requirements, setRequirements] = useState("");
  const [styles, setStyles] = useState<StyleOption[]>([]);
  const [deadline, setDeadline] = useState("");
  const [wechat, setWechat] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [confirmedAmount, setConfirmedAmount] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // 服务类型变化时重置档位
  useEffect(() => { setOptionIndex(0); }, [serviceType]);

  const toggleStyle = (s: StyleOption) => {
    setStyles((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const options = SERVICE_OPTIONS[serviceType];
  const selected = options[optionIndex] || options[0];
  const basePrice = selected.price;
  const urgencyFee = calcUrgencyFee(basePrice, urgency);
  const totalPrice = basePrice + urgencyFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scene.trim() || !requirements.trim() || !wechat.trim()) {
      alert("请填写使用场景、具体要求和微信号");
      return;
    }
    if (!confirmedAmount) {
      alert(`请确认你已扫码付款 ¥${totalPrice.toFixed(1)}，并勾选付款确认`);
      return;
    }

    const order = {
      id: generateOrderId(),
      serviceType,
      serviceOptionLabel: `${serviceType} - ${selected.label}`,
      wordCount: selected.wordCount,
      urgency,
      scene: scene.trim(),
      requirements: requirements.trim(),
      styles,
      deadline,
      materials: [] as string[],
      wechat: wechat.trim(),
      phone: phone.trim(),
      email: email.trim(),
      paymentScreenshot: "",
      basePrice,
      urgencyFee,
      totalPrice,
      status: "待付款" as const,
      createdAt: new Date().toISOString(),
    };

    saveOrder(order);
    setSubmitted(true);
    router.push(`/success?id=${order.id}`);
  };

  if (submitted) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">正在提交订单...</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-4 py-10 w-full">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">提交订单</h1>
        <p className="text-sm text-gray-500 mb-8">填写以下信息，AI 将自动处理你的需求</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 1. 服务类型 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              服务类型 <span className="text-red-500">*</span>
            </label>
            <select value={serviceType} onChange={(e) => setServiceType(e.target.value as ServiceType)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
              {Object.keys(SERVICE_OPTIONS).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* 2. 服务档位（根据服务类型动态变化） */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">服务档位</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {options.map((opt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setOptionIndex(i)}
                  className={`text-left px-4 py-3 rounded-lg border transition-colors ${
                    i === optionIndex
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:border-blue-400"
                  }`}
                >
                  <div className="text-sm font-medium">{opt.label}</div>
                  <div className={`text-xs mt-0.5 ${i === optionIndex ? "text-blue-100" : "text-gray-400"}`}>
                    {opt.wordCount}
                  </div>
                  <div className={`text-sm font-bold mt-1 ${i === optionIndex ? "text-white" : "text-blue-600"}`}>
                    ¥{opt.price}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. 加急选项 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">交付速度</label>
            <select value={urgency} onChange={(e) => setUrgency(e.target.value as Urgency)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
              {(Object.entries(URGENCY_LABELS) as [Urgency, string][]).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          {/* 4. 使用场景 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              使用场景 <span className="text-red-500">*</span>
            </label>
            <input type="text" value={scene} onChange={(e) => setScene(e.target.value)}
              placeholder="例如：公司汇报、学校申请、租房退押金、面试、朋友圈、小红书等"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>

          {/* 5. 具体要求 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              具体要求 <span className="text-red-500">*</span>
            </label>
            <textarea value={requirements} onChange={(e) => setRequirements(e.target.value)} rows={4}
              placeholder="请尽量详细描述你的需求，包括背景信息、希望达到的效果、关键要点等。需求越详细，AI 生成越精准。"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y" />
          </div>

          {/* 6. 风格要求 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">风格要求（可多选）</label>
            <div className="flex flex-wrap gap-2">
              {(["正式", "简洁", "温和", "有说服力", "高级一点", "接地气", "真诚", "强硬一点"] as StyleOption[]).map((s) => (
                <button key={s} type="button" onClick={() => toggleStyle(s)}
                  className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                    styles.includes(s) ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"
                  }`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* 7. 期望交付时间 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">期望交付时间</label>
            <input type="datetime-local" value={deadline} onChange={(e) => setDeadline(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>

          {/* 8. 上传已有材料 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">上传已有材料</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <p className="text-sm text-gray-500 mb-2">拖拽文件到此处或点击上传</p>
              <p className="text-xs text-gray-400">支持 doc、docx、ppt、pptx、pdf、txt、jpg、png</p>
              <input type="file" multiple accept=".doc,.docx,.ppt,.pptx,.pdf,.txt,.jpg,.jpeg,.png"
                className="mt-3 text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100" />
            </div>
          </div>

          {/* 9. 联系方式 */}
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">联系方式</h3>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                微信号 <span className="text-red-500">*</span>
              </label>
              <input type="text" value={wechat} onChange={(e) => setWechat(e.target.value)}
                placeholder="我们会通过微信联系你"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">手机号（选填）</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                placeholder="选填，方便紧急联系"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">邮箱（选填）</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="选填，用于交付文件"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
          </div>

          {/* 10. 付款方式 */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">付款方式</h3>

            {/* 应付金额——大号醒目 */}
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-5 mb-4 text-center">
              <p className="text-sm text-red-600 font-medium mb-1">⚠️ 请务必按此金额付款，多付不退，少付不处理</p>
              <p className="text-3xl font-bold text-red-600">¥{totalPrice.toFixed(1)}</p>
              <p className="text-xs text-red-400 mt-1">扫描下方任意二维码付款</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border-2 border-gray-200 rounded-lg p-4 text-center">
                <p className="text-sm font-medium text-gray-700 mb-2">微信支付</p>
                <img src="/wechat-pay.jpg" alt="微信收款码" className="w-32 h-32 mx-auto rounded-lg object-contain" />
              </div>
              <div className="border-2 border-gray-200 rounded-lg p-4 text-center">
                <p className="text-sm font-medium text-gray-700 mb-2">支付宝</p>
                <img src="/alipay-pay.jpg" alt="支付宝收款码" className="w-32 h-32 mx-auto rounded-lg object-contain" />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">使用微信或支付宝扫码付款</p>
          </div>

          {/* 11. 付款确认 */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">付款截图上传（选填）</label>
            <input type="file" accept="image/*"
              className="text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-green-50 file:text-green-600 hover:file:bg-green-100" />
            <p className="text-xs text-gray-400 mt-1">付款后可上传截图，方便我们核对</p>

            {/* 金额确认勾选 */}
            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmedAmount}
                  onChange={(e) => setConfirmedAmount(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 shrink-0"
                />
                <span className="text-sm text-gray-700">
                  我已确认付款金额为 <strong className="text-red-600">¥{totalPrice.toFixed(1)}</strong>，
                  并已通过微信或支付宝完成付款。如未付款提交订单，客服将无法处理。
                </span>
              </label>
            </div>
          </div>

          {/* 12. 价格汇总确认 */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <h3 className="font-bold text-gray-900 mb-3">价格明细</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">{serviceType} · {selected.label}</span>
                <span className="text-gray-900">¥{basePrice.toFixed(1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">交付速度</span>
                <span className="text-gray-900">{urgency === "priority" ? `+¥${urgencyFee.toFixed(1)}` : "免费"}</span>
              </div>
              <div className="border-t border-blue-200 pt-2 flex justify-between">
                <span className="font-bold text-gray-900">应付金额</span>
                <span className="font-bold text-blue-600 text-lg">¥{totalPrice.toFixed(1)}</span>
              </div>
            </div>
          </div>

          {/* 13. 提交 */}
          <button type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors">
            提交订单
          </button>
        </form>
      </main>
      <Footer />
    </>
  );
}
