# Coy Discover

A standalone dating-style Discover application inspired by Coy, built as part of the Coy SDE Intern assignment.

The application allows users to discover profiles, like or pass on them, and get matched when both users like each other.

## Features

- **Discover Feed:** Browse 30 seeded mock profiles.
- **Like & Pass:** Like or pass profiles using buttons or drag gestures.
- **Swipe Persistence:** Previously swiped profiles do not appear again, even after refreshing the page.
- **Mutual Matching:** A match is created only when both users have liked each other.
- **Match Popup:** Displays a match notification when a mutual like occurs.
- **Matches Page:** View all mutual matches.
- **Privacy:** Incoming likes are not exposed in the public feed response.
- **Responsive UI:** Dark-themed interface designed for desktop and mobile screens.

## Tech Stack

### Frontend
- React.js
- Vite
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- SQLite
- better-sqlite3
- CORS

## Project Structure

```text
coy-discover/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProfileCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Discover.jsx
│   │   │   └── Matches.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── data/
│   │   ├── db.js
│   │   └── seed.js
│   ├── routes/
│   │   ├── feed.js
│   │   ├── swipe.js
│   │   └── matches.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/VC-17/coy-discover.git
cd coy-discover
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Setup the Backend

```bash
cd server
npm install
```

Seed the database with mock profiles:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 3. Setup the Frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/feed` | Fetch profiles that haven't been swiped on |
| POST | `/swipe` | Record a like or pass |
| GET | `/matches` | Fetch mutual matches |

### POST /swipe

Request body:

```json
{
  "profileId": 1,
  "action": "like"
}
```

Supported actions:

- `like`
- `pass`

The API records the swipe and checks whether the profile has already liked the logged-in user.

If both users have liked each other, the response includes match information.

## Database Design

The application uses SQLite with two tables:

### Profiles

Stores mock user profile information:

- id
- name
- age
- photo
- bio
- city
- interests
- liked_user (internal field used for demo mutual matching)

### Swipes

Stores user swipe actions:

- id
- profile_id
- action
- created_at

A unique constraint on `profile_id` prevents duplicate swipes in this single-user demo.

## Assignment Scope

This is a standalone Discover implementation with a simplified single-user setup.

- No external authentication is implemented.
- Mock profiles and incoming likes are seeded locally.
- SQLite is used for persistent swipe and match data.

## Author

**Vardaan Chitranshi**

- GitHub: [VC-17](https://github.com/VC-17)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/vardaan-chitranshi-622a28265/)

---

Built with React, Node.js, Express and SQLite.