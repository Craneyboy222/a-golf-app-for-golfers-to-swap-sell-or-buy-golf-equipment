/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  profilePicture?: string;
  createdAt: Date;
}

/**
 * Represents a user profile.
 */
export interface UserProfile extends User {
  listings: Listing[];
  reviews: Review[];
  wishlist: WishlistItem[];
}

/**
 * Represents a user review.
 */
export interface Review {
  id: number;
  reviewerId: number;
  revieweeId: number;
  rating: number; // 1 to 5
  comment: string;
  createdAt: Date;
}

/**
 * Represents an item in a user's wishlist.
 */
export interface WishlistItem {
  id: number;
  listingId: number;
  addedAt: Date;
}