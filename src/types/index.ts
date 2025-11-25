export interface User {
  id: string;
  phone: string;
  role: string;
  name?: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface Device {
  id: string;
  imei: string;
  driver_id?: string;
  public_key: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: 'payment_qr' | 'payment_nfc' | 'topup_psp' | 'topup_cash';
  status: 'pending' | 'completed' | 'failed';
  reference?: string;
  created_at: string;
  updated_at: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicle_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Vehicle {
  id: string;
  plate_number: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Card {
  id: string;
  uid_hex: string;
  user_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Topup {
  id: string;
  user_id: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  provider_ref?: string;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  users: number;
  devices: number;
  wallets: number;
  tx_today: number;
  revenue_today_cents: number;
  recent_transactions: Transaction[];
}
