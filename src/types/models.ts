export interface User {
  id: number;
  username: string;
  password_hash: string;
  email: string;
  profile_picture?: string;
  created_at: Date;
}

export interface Listing {
  id: number;
  user_id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images: string[];
  created_at: Date;
}

// Define other models similarly