
# LinkShort - URL Shortener API

LinkShort is a URL Shortener API built using **Node.js and Express.js**. It converts long URLs into short, shareable links and provides REST APIs to manage them.

## Features

- Create short URLs with automatically generated codes.
- Create custom aliases for short URLs.
- Retrieve all shortened URLs.
- Retrieve a specific short URL using its code.
- Update the original URL.
- Delete shortened URLs.
- Redirect short URLs to their original destinations.
- Set optional expiration dates for shortened URLs.
- Return `410 Gone` when an expired short URL is accessed.
- Validate URLs and custom aliases.
- Handle errors with appropriate HTTP status codes.
- Log HTTP methods, request paths, status codes, and response times.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Postman

## Project Structure

```text
url_shortner1/
├── src/
│   ├── controllers/
│   │   └── linkController.js
│   ├── data/
│   │   └── linkStore.js
│   ├── middleware/
│   │   └── logger.js
│   ├── routes/
│   │   ├── linkRoutes.js
│   │   └── redirectRoutes.js
│   ├── utils/
│   │   └── makeCode.js
│   └── app.js
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project directory

```bash
cd url_shortner1
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

### 1. Create a Short URL

- **Method:** `POST`
- **Endpoint:** `/api/links`

Request body:

```json
{
  "url": "https://www.google.com"
}
```

Create a short URL with a custom alias:

```json
{
  "url": "https://www.google.com",
  "alias": "google"
}
```

Create a short URL with an expiration date:

```json
{
  "url": "https://www.google.com",
  "alias": "google",
  "expiresAt": "2027-01-01T00:00:00.000Z"
}
```

**Success Response:** `201 Created`

### 2. Get All Short URLs

- **Method:** `GET`
- **Endpoint:** `/api/links`

Returns all shortened URLs.

**Success Response:** `200 OK`

### 3. Get a Specific Short URL

- **Method:** `GET`
- **Endpoint:** `/api/links/:code`

Example:

```text
GET /api/links/google
```

Returns the details of the specified short URL.

**Success Response:** `200 OK`

### 4. Update a Short URL

- **Method:** `PUT`
- **Endpoint:** `/api/links/:code`

Request body:

```json
{
  "url": "https://www.youtube.com"
}
```

Updates the original destination of the specified short URL.

**Success Response:** `200 OK`

### 5. Delete a Short URL

- **Method:** `DELETE`
- **Endpoint:** `/api/links/:code`

Example:

```text
DELETE /api/links/google
```

Deletes the specified shortened URL.

**Success Response:** `200 OK`

### 6. Redirect to Original URL

- **Method:** `GET`
- **Endpoint:** `/:code`

Example:

```text
GET /google
```

Redirects the user to the original URL associated with the short code.

**Success Response:** `302 Found`

If the short URL has expired, the API returns:

**Response:** `410 Gone`

## Validation and Error Handling

The API uses appropriate HTTP status codes to handle errors.

| Status Code | Description |
|---|---|
| `400 Bad Request` | Invalid URL, alias, or expiration date |
| `404 Not Found` | Short URL does not exist |
| `409 Conflict` | Custom alias is already taken |
| `410 Gone` | Short URL has expired |

### Custom Alias Rules

- Must contain 3–20 characters.
- Only letters, numbers, and hyphens are allowed.
- Duplicate aliases are rejected.
- Reserved aliases such as `api` and `details` cannot be used.

## Logger Middleware

A custom Express middleware logs information about every request:

- HTTP request method
- Requested URL path
- HTTP response status code
- Response time in milliseconds

Example terminal output:

```text
POST /api/links 201 - 5ms
GET /api/links 200 - 3ms
GET /google 302 - 2ms
```

## Testing

All API endpoints and error scenarios are tested using **Postman**.

Test cases include:

- Creating short URLs.
- Creating URLs with custom aliases.
- Handling duplicate aliases.
- Validating invalid URLs and aliases.
- Retrieving existing and non-existing links.
- Updating original URLs.
- Deleting shortened URLs.
- Redirecting to original destinations.
- Handling expired short URLs.
- Checking logger output.

## Data Storage

This project currently uses an in-memory JavaScript array to store shortened URLs.

**Note:** Data is temporary and will be lost whenever the server restarts.


---

**Developed as part of the SkillMe Node.js Backend Development Internship.**
