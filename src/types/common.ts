/* Common types */

/**
 * Represents a filter for listings.
 */
export interface ListingFilter {
  category?: string;
  condition?: string;
  minPrice?: number;
  maxPrice?: number;
}

/**
 * Represents notification type.
 */
export interface Notification {
  id: number;
  userId: number;
  message: string;
  read: boolean;
  createdAt: Date;
}