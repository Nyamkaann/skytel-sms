export interface SmsRecord {
  phoneNumber: string;
  message: string;
  status: "pending" | "sent" | "failed";
  response?: string;
}

export interface SmsConfig {
  senderId: string;
  smsgwId: string;
}

export interface SendSmsRequest {
  phoneNumber: string;
  message: string;
  senderId: string;
  smsgwId: string;
}

export interface SendSmsResponse {
  success: boolean;
  message: string;
  response?: string;
}

export interface ParseExcelResponse {
  headers: string[];
  rows: string[][];
  total: number;
  error?: string;
  details?: string;
  errorType?: string;
}
