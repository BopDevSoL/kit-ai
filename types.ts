export type Platform = 'facebook_1' | 'facebook_2' | 'subito';

export type Sender = 'me' | 'buyer';

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: Date;
}

export type LeadStatus = 'new' | 'active' | 'snoozed' | 'ignored' | 'archived';

export interface AIAnalysis {
  score: number; // 0 to 100
  category: 'serious_lead' | 'potential' | 'negotiator' | 'time_waster' | 'spam';
  summary: string;
  suggestedAction: 'reply_immediately' | 'wait' | 'ignore' | 'archive';
  keyPoints: string[]; // e.g., "Asked for measurements", "Wants delivery"
  reasoning: string;
}

export interface Conversation {
  id: string;
  platform: Platform;
  buyerName: string;
  productName: string;
  messages: Message[];
  status: LeadStatus;
  lastUpdated: Date;
  unreadCount: number;
  aiAnalysis?: AIAnalysis;
}
