# API Endpoints Documentation

## Listings

- `GET /api/listings`
  - Retrieves a list of all equipment listings.
  - Query Parameters:
    - `category` (string) - Optional category filter.
    - `condition` (string) - Optional condition filter.

- `POST /api/listings`
  - Creates a new listing.
  - Request Body:
    - `title` (string) - Title of the listing.
    - `description` (string) - Description of the item.
    - `price` (number) - Price of the item.
    - `category` (string) - Category of the item.
    - `condition` (string) - Condition of the item.
    - `images` (array of strings) - URLs of the images.

- `GET /api/listings/:id`
  - Retrieves details of a specific listing by ID.

- `PUT /api/listings/:id`
  - Updates a specific listing by ID.
  - Request Body: Same as `POST /api/listings`

- `DELETE /api/listings/:id`
  - Deletes a specific listing by ID.

## Users

- `POST /api/users/register`
  - Registers a new user account.
  - Request Body:
    - `username` (string) - The username of the user.
    - `password` (string) - The password of the user.
    - `email` (string) - The email of the user.

- `POST /api/users/login`
  - Authenticates a user and returns a token.
  - Request Body:
    - `username` (string) - The username of the user.
    - `password` (string) - The password of the user.

- `GET /api/users/:id`
  - Retrieves a user's profile information.

## Messages

- `POST /api/messages`
  - Sends a message from one user to another.
  - Request Body:
    - `sender_id` (integer) - ID of the sender.
    - `receiver_id` (integer) - ID of the receiver.
    - `content` (string) - Content of the message.

- `GET /api/messages/:userId`
  - Retrieves all messages for a specific user.

## Reviews

- `POST /api/reviews`
  - Submits a review for a user.
  - Request Body:
    - `reviewer_id` (integer) - ID of the reviewer.
    - `reviewee_id` (integer) - ID of the reviewee.
    - `rating` (integer) - Rating given.
    - `comment` (string) - Comment for the review.

- `GET /api/reviews/:userId`
  - Retrieves all reviews for a specific user.

## Wishlist

- `POST /api/wishlist`
  - Adds a listing to a user's wishlist.
  - Request Body:
    - `user_id` (integer) - ID of the user.
    - `listing_id` (integer) - ID of the listing.

- `GET /api/wishlist/:userId`
  - Retrieves a user's wishlist.
