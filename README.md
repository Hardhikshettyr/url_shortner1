# URL Shortener

A simple URL Shortener REST API built using **Node.js** and **Express.js**. It generates unique 6-character alphanumeric short codes for long URLs and redirects users to their original destinations.

## Features

- Create short URLs from original URLs.
- Generate random 6-character alphanumeric codes.
- Redirect users using short codes.
- Retrieve all stored shortened URLs.
- Retrieve details of a specific shortened URL.
- Validate submitted URLs.
- Prevent duplicate short codes.
- Handle invalid URLs and unknown short codes.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Thunder Client / Postman

## Project Structure

```text
url_shortner1/
│
├── src/
│   ├── controllers/
│   │   └── linkController.js
│   │
│   ├── data/
│   │   └── linkStore.js
│   │
│   ├── routes/
│   │   ├── linkRoutes.js
│   │   └── redirectRoutes.js
│   │
│   ├── utils/
│   │   └── makeCode.js
│   │
│   └── app.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd url_shortner1
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

For development:

```bash
npm run dev
```

Or use:

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

### 1. Create a Short URL

**Method:** `POST`

**Endpoint:** `/api/links`

Creates a shortened URL using the original URL provided in the request body.

**Request Body:**

```json
{
  "url": "https://www.google.com"
}
```

**Success Response:** `201 Created`

```json
{
  "code": "Jp61Pv",
  "url": "https://www.google.com",
  "createdAt": "2026-12-09T08:00:00.000Z"
}
```

### 2. Get All Shortened URLs

**Method:** `GET`

**Endpoint:** `/api/links`

Returns all shortened URLs stored in the application.

### 3. Redirect to Original URL

**Method:** `GET`

**Endpoint:** `/:code`

Redirects the user to the original URL associated with the provided short code.

**Example:**

```text
http://localhost:3000/Jp61Pv
```

If the code exists, the user is redirected to the original URL.

If the code does not exist, the API returns `404 Not Found`.

### 4. Get Short URL Details

**Method:** `GET`

**Endpoint:** `/details/:code`

Retrieves the details of a specific shortened URL without redirecting.

**Example:**

```text
http://localhost:3000/details/Jp61Pv
```

**Success Response:** `200 OK`

```json
{
  "code": "Jp61Pv",
  "url": "https://www.google.com",
  "createdAt": "2026-12-09T08:00:00.000Z"
}
```

If the code does not exist, the API returns `404 Not Found`.

## Testing

The API can be tested using Thunder Client or Postman.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/links` | Create a shortened URL |
| GET | `/api/links` | Retrieve all shortened URLs |
| GET | `/:code` | Redirect to the original URL |
| GET | `/details/:code` | Retrieve details of a specific shortened URL |

## How It Works

1. The user submits a long URL through the POST endpoint.
2. The backend validates the submitted URL.
3. A unique 6-character alphanumeric code is generated.
4. The short code and original URL are stored together.
5. The user can retrieve all stored links through the GET endpoint.
6. When someone accesses a short URL, the backend searches for the corresponding code.
7. If a matching code is found, Express redirects the user to the original URL.
8. Users can also retrieve individual URL details without triggering a redirect.

## Data Storage

This project currently uses an in-memory JavaScript array to store shortened URLs.

**Note:** Since the data is stored in memory, all saved links are lost when the server restarts.


---

**Author:** Hardhik Shetty