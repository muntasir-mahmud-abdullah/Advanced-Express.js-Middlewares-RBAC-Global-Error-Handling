export interface IProfile {
  id: number;
  user_id: number;
  bio: string | null;
  address: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}