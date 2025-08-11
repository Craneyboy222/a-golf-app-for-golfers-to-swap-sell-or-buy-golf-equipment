/* TypeScript types */

export interface User {
  id: number;
  username: string;
  email: string;
  profilePicture?: string;
  createdAt: Date;
}

export interface Listing {
  id: number;
  userId: number;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images: string[];
  createdAt: Date;
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  sentAt: Date;
}

export interface Review {
  id: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Wishlist {
  id: number;
  userId: number;
  listingId: number;
  addedAt: Date;
}
