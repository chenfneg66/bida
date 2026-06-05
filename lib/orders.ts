// 订单数据类型定义

export type ServiceType =
  | "申请书/说明书代写"
  | "工作总结/年终总结"
  | "简历润色"
  | "发言稿/演讲稿"
  | "投诉/申诉/维权文案"
  | "小红书/朋友圈文案"
  | "沟通话术"
  | "PPT 基础制作"
  | "其他";

export type Urgency = "normal" | "priority";

export type OrderStatus =
  | "待付款"
  | "已付款"
  | "制作中"
  | "已交付"
  | "已取消";

export type StyleOption =
  | "正式"
  | "简洁"
  | "温和"
  | "有说服力"
  | "高级一点"
  | "接地气"
  | "真诚"
  | "强硬一点";

// 每个服务下的具体档位
export interface ServiceOption {
  label: string;   // 档位名称，如 "500字以内申请书"
  wordCount: string;
  price: number;
}

export const SERVICE_OPTIONS: Record<ServiceType, ServiceOption[]> = {
  "申请书/说明书代写": [
    { label: "500字以内", wordCount: "500字以内", price: 9.9 },
    { label: "800字以内", wordCount: "800字以内", price: 19.9 },
    { label: "1500字以内", wordCount: "1500字以内", price: 49.9 },
  ],
  "工作总结/年终总结": [
    { label: "800字以内工作总结", wordCount: "800字以内", price: 19.9 },
    { label: "1500字以内年终总结", wordCount: "1500字以内", price: 49.9 },
    { label: "2000字以内正式总结", wordCount: "2000字以内", price: 69.9 },
  ],
  "简历润色": [
    { label: "简历润色基础版", wordCount: "800字以内", price: 19.9 },
    { label: "简历完整优化", wordCount: "2000字以内", price: 69.9 },
  ],
  "发言稿/演讲稿": [
    { label: "500字以内发言稿", wordCount: "500字以内", price: 9.9 },
    { label: "800字以内发言稿", wordCount: "800字以内", price: 19.9 },
    { label: "1500字以内演讲稿", wordCount: "1500字以内", price: 49.9 },
  ],
  "投诉/申诉/维权文案": [
    { label: "简单投诉话术", wordCount: "300字以内", price: 3.8 },
    { label: "500字以内投诉文案", wordCount: "500字以内", price: 9.9 },
    { label: "复杂投诉/维权文案", wordCount: "1500字以内", price: 49.9 },
  ],
  "小红书/朋友圈文案": [
    { label: "短文案（100-300字）", wordCount: "300字以内", price: 3.8 },
    { label: "小红书笔记润色", wordCount: "500字以内", price: 9.9 },
    { label: "公众号文章润色", wordCount: "800字以内", price: 19.9 },
  ],
  "沟通话术": [
    { label: "简短沟通话术", wordCount: "300字以内", price: 3.8 },
    { label: "500字以内沟通稿", wordCount: "500字以内", price: 9.9 },
  ],
  "PPT 基础制作": [
    { label: "10页以内PPT", wordCount: "10页以内PPT", price: 88 },
    { label: "10页以上PPT", wordCount: "10页以上PPT", price: 149 },
  ],
  "其他": [
    { label: "简单需求（300字以内）", wordCount: "300字以内", price: 3.8 },
    { label: "一般需求（800字以内）", wordCount: "800字以内", price: 19.9 },
    { label: "复杂需求（1500字以内）", wordCount: "1500字以内", price: 49.9 },
    { label: "大型需求（2000字以内）", wordCount: "2000字以内", price: 69.9 },
  ],
};

export interface Order {
  id: string;
  serviceType: ServiceType;
  serviceOptionLabel: string;  // 选中的档位
  wordCount: string;
  urgency: Urgency;
  scene: string;
  requirements: string;
  styles: StyleOption[];
  deadline: string;
  materials: string[];
  wechat: string;
  phone: string;
  email: string;
  paymentScreenshot: string;
  basePrice: number;
  urgencyFee: number;
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
}

// 加急费
export const URGENCY_LABELS: Record<Urgency, string> = {
  normal: "正常（2小时内完成）",
  priority: "30分钟优先处理 +50%",
};

export function calcUrgencyFee(basePrice: number, urgency: Urgency): number {
  if (urgency === "priority") return Math.round(basePrice * 0.5 * 10) / 10;
  return 0;
}

// 生成订单编号
export function generateOrderId(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `WZ-${date}-${random}`;
}

// localStorage 操作
const ORDERS_KEY = "wz_orders";

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function updateOrderStatus(orderId: string, status: OrderStatus): void {
  const orders = getOrders();
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = status;
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
}

export function getOrderById(id: string): Order | undefined {
  return getOrders().find((o) => o.id === id);
}
