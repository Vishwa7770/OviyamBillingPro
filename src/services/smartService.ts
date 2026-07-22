import type { 
  AIChatMessage, 
  CustomerFeedback, 
  OCRScanResult, 
  AppointmentRecord, 
  LoyaltyAccount 
} from '../types';

const STORAGE_KEYS = {
  AI_CHAT: 'oviyam_smart_ai_chat',
  FEEDBACK: 'oviyam_smart_feedback',
  APPOINTMENTS: 'oviyam_smart_appointments',
  LOYALTY: 'oviyam_smart_loyalty',
};

const DEFAULT_CHAT: AIChatMessage[] = [
  {
    id: 'msg_1',
    sender: 'ai',
    text: 'Hello! I am your Oviyam AI Copilot. Ask me about today\'s sales, low stock alerts, top customers, or purchase recommendations.',
    timestamp: 'Just now',
  },
];

const DEFAULT_FEEDBACK: CustomerFeedback[] = [
  { id: 'fb_1', customerName: 'Rajesh Kumar', customerPhone: '9876543210', billNo: 'INV-2026-0892', rating: 5, reviewText: 'Excellent optical frame collection and instant billing!', date: '2026-07-21' },
  { id: 'fb_2', customerName: 'Anita Sharma', customerPhone: '9876543211', billNo: 'INV-2026-0891', rating: 4, reviewText: 'Fast service and clear optical prescription explanation.', date: '2026-07-20' },
];

const DEFAULT_APPOINTMENTS: AppointmentRecord[] = [
  { id: 'app_1', customerName: 'Rajesh Kumar', phone: '9876543210', appointmentType: 'Eye Test', appointmentDate: '2026-07-22', appointmentTime: '10:30 AM', status: 'Upcoming', doctorOrOptician: 'Dr. Ramesh Optometrist' },
  { id: 'app_2', customerName: 'Meera N', phone: '9876543212', appointmentType: 'Lens Delivery Check', appointmentDate: '2026-07-21', appointmentTime: '04:00 PM', status: 'Completed', doctorOrOptician: 'Karthik Staff' },
];

const DEFAULT_LOYALTY: LoyaltyAccount[] = [
  { id: 'loy_1', customerId: 'cust_1', customerName: 'Rajesh Kumar', pointsBalance: 1250, tier: 'Gold', totalRedeemed: 300 },
  { id: 'loy_2', customerId: 'cust_2', customerName: 'Anita Sharma', pointsBalance: 2400, tier: 'Platinum', totalRedeemed: 800 },
];

class SmartService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.AI_CHAT)) {
      localStorage.setItem(STORAGE_KEYS.AI_CHAT, JSON.stringify(DEFAULT_CHAT));
    }
    if (!localStorage.getItem(STORAGE_KEYS.FEEDBACK)) {
      localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(DEFAULT_FEEDBACK));
    }
    if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LOYALTY)) {
      localStorage.setItem(STORAGE_KEYS.LOYALTY, JSON.stringify(DEFAULT_LOYALTY));
    }
  }

  getAIChatMessages(): AIChatMessage[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.AI_CHAT) || '[]');
  }

  sendAIMessage(prompt: string): AIChatMessage {
    const messages = this.getAIChatMessages();
    const userMsg: AIChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    let aiResponseText = 'Analyzing your query across sales, inventory, and financial ledgers...';
    let summary: AIChatMessage['dataSummary'] = undefined;

    const lower = prompt.toLowerCase();
    if (lower.includes('sale') || lower.includes('revenue')) {
      aiResponseText = 'Today\'s sales total is ₹45,280 across 14 POS counter invoices. Average invoice bill value is ₹3,234.';
      summary = { type: 'sales', metrics: { TodaySales: '₹45,280', InvoiceCount: 14, AvgBill: '₹3,234' } };
    } else if (lower.includes('stock') || lower.includes('inventory') || lower.includes('restock')) {
      aiResponseText = 'You have 4 SKUs below the low stock threshold (SKU-RB-001 Ray-Ban Wayfarer, SKU-LNS-005 Blue Cut Lens). Restock suggested!';
      summary = { type: 'inventory', metrics: { LowStockSKUs: 4, RecommendedPOs: 2 } };
    } else if (lower.includes('customer') || lower.includes('top')) {
      aiResponseText = 'Top customer this month is Rajesh Kumar (₹1.45 Lakhs total purchases, Gold Tier Loyalty Member).';
      summary = { type: 'customers', metrics: { TopCustomer: 'Rajesh Kumar', TotalPurchases: '₹1,45,000' } };
    } else if (lower.includes('payment') || lower.includes('supplier') || lower.includes('pay')) {
      aiResponseText = 'Outstanding supplier payables total ₹9,80,000 across 3 pending inward invoices. Next due date is July 25th.';
      summary = { type: 'payments', metrics: { OutstandingPayables: '₹9,80,000', PendingInvoices: 3 } };
    }

    const aiMsg: AIChatMessage = {
      id: `ai_${Date.now() + 1}`,
      sender: 'ai',
      text: aiResponseText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      dataSummary: summary,
    };

    const updated = [...messages, userMsg, aiMsg];
    localStorage.setItem(STORAGE_KEYS.AI_CHAT, JSON.stringify(updated));
    return aiMsg;
  }

  generateWhatsAppLink(phone: string, message: string): string {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const fullPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    return `https://wa.me/${fullPhone}?text=${encodeURIComponent(message)}`;
  }

  getFeedback(): CustomerFeedback[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.FEEDBACK) || '[]');
  }

  submitFeedback(data: Omit<CustomerFeedback, 'id' | 'date'>): CustomerFeedback {
    const feedback = this.getFeedback();
    const newFb: CustomerFeedback = {
      ...data,
      id: `fb_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify([newFb, ...feedback]));
    return newFb;
  }

  getAppointments(): AppointmentRecord[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
  }

  createAppointment(data: Omit<AppointmentRecord, 'id' | 'status'>): AppointmentRecord {
    const apps = this.getAppointments();
    const newApp: AppointmentRecord = {
      ...data,
      id: `app_${Date.now()}`,
      status: 'Upcoming',
    };
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify([newApp, ...apps]));
    return newApp;
  }

  getLoyaltyAccounts(): LoyaltyAccount[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LOYALTY) || '[]');
  }

  extractOCR(_file: File): Promise<OCRScanResult> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          documentType: 'Purchase Invoice',
          supplierOrDoctorName: 'Apex Optical Wholesalers Pvt Ltd',
          date: new Date().toISOString().split('T')[0],
          totalAmount: 18500,
          extractedItems: [
            { name: 'Ray-Ban Aviator Gold Frame', qty: 10, price: 1250 },
            { name: 'Essilor Anti-Glare Lens Pack', qty: 20, price: 300 },
          ],
          rawText: `INVOICE #APX-2026-9812\nDate: 2026-07-21\nSupplier: Apex Optical Wholesalers\nItem 1: Ray-Ban Aviator Gold (Qty: 10, Price: 1250)\nItem 2: Essilor Anti-Glare (Qty: 20, Price: 300)\nTotal: Rs. 18,500\nGSTIN: 29AAACO1234A1Z5`,
        });
      }, 800);
    });
  }
}

export const smartService = new SmartService();
