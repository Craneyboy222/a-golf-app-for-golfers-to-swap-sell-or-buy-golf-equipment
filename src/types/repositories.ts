import { QueryResult } from './database';
import { User, Listing } from './models';

export interface UserRepository {
  findById(id: number): Promise<QueryResult<User>>;
  createUser(user: Partial<User>): Promise<QueryResult<User>>;
  // Other user-related repository methods
}

export interface ListingRepository {
  findAll(): Promise<QueryResult<Listing>>;
  findById(id: number): Promise<QueryResult<Listing>>;
  createListing(listing: Partial<Listing>): Promise<QueryResult<Listing>>;
  // Other listing-related repository methods
}