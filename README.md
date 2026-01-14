# Gigflow

A freelance marketplace connecting clients with skilled freelancers. Built with the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

- `client/`: React frontend (Vite)
- `server/`: Node.js/Express backend

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

## Getting Started

### 1. Clone the Repository

```bash
git clone <https://github.com/Krishnasingh020/Gigflow.git>
cd Gigflow
```

### 2. Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.

### 3. Frontend Setup

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Create a `.env` file in the `client` directory if you need to override the API URL (defaults to localhost:5000):
   ```env
   VITE_API_URL=http://localhost:5000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

## Features

- **User Authentication**: Secure Login and Registration (Client/Freelancer).
- **Client Dashboard**: Post gigs, view bids, and hire freelancers.
- **Freelancer Dashboard**: Browse gigs, place bids on projects.
- **Real-time Updates**: (If implemented, or just "Dynamic State Management").

## Technologies

- **Frontend**: React, Vite, Tailwind CSS, Redux Toolkit
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
