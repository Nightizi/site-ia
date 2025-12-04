export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  attachments?: FileAttachment[];
  timestamp: number;
}

export interface FileAttachment {
  name: string;
  type: string;
  data: string; // Base64
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface SiteState {
  html: string;
  version: number;
  loading: boolean;
}