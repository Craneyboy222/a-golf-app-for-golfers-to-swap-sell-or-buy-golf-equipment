# API Reference

## Overview

This document provides a detailed reference for the API endpoints available in the Golf Equipment Marketplace. All endpoints require authentication unless specified otherwise.

## Authentication

- **Bearer Token**
  - Use the `Authorization` header with the format `Bearer <token>` for secure access.

## Error Handling

- **Common HTTP Status Codes**
  - `200 OK` - Request succeeded.
  - `201 Created` - Resource successfully created.
  - `400 Bad Request` - Invalid request parameters.
  - `401 Unauthorized` - Authentication failed.
  - `403 Forbidden` - Access denied.
  - `404 Not Found` - Resource not found.
  - `500 Internal Server Error` - Server encountered an error.

- **Error Response Format**
  - All error responses contain a JSON object with:
    - `error` (string) - Description of the error.
    - `details` (object) - Additional information if applicable.

## Security Practices

- **Data Encryption**
  - All user data is encrypted at rest and in transit.

- **Input Sanitization**
  - All inputs are validated and sanitized to prevent injection attacks.

- **Rate Limiting**
  - API requests are rate-limited to prevent abuse.

- **Logging**
  - All API interactions are logged for audit and monitoring purposes.

## Endpoints

### Listings

- **GET /api/listings**
  - Retrieves all listings.

- **POST /api/listings**
  - Creates a new listing.

...

### Users

- **POST /api/users/register**
  - Registers a new user.

- **POST /api/users/login**
  - Authenticates a user.

...

### Messages

- **POST /api/messages**
  - Sends a message.

...

### Reviews

- **POST /api/reviews**
  - Submits a review.

...

### Wishlist

- **POST /api/wishlist**
  - Adds to wishlist.

...

For more details, refer to the full API specification.