# CreativeBlogs

A full-stack MERN blogging platform featuring role-based authentication, rich blog publishing, comment moderation, cloud image uploads, and AI-assisted content generation.

## Features

- **Role-Based Authentication & Authorization**: Secure user registration, login, and protected routes using JSON Web Tokens (JWT).
- **Blog Publishing Workflow**: Create, read, update, and delete blog posts with support for cover images.
- **Comment Moderation System**: Users can submit comments on posts with an approval workflow before they are publicly displayed.
- **Cloud Media Uploads**: Seamless image handling powered by Multer and Cloudinary.
- **AI-Assisted Content Generation**: Integrated with the `@google/genai` SDK to help generate or refine blog content.
- **Responsive UI**: Modern, clean interface built with React.js and Tailwind CSS.

## Tech Stack

**Frontend**
- React.js
- Redux Toolkit (state management)
- Tailwind CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens)
- Multer & Cloudinary (image storage)
- `@google/genai` SDK (AI content generation)

## Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)
- A [Cloudinary](https://cloudinary.com/) account for image uploads
- A Google Gemini API key for `@google/genai`

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/aditya7695/CreativeBlogs.git](https://github.com/aditya7695/CreativeBlogs.git)
   cd CreativeBlogs
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Environment Variables

Create a `.env` file in your `server` directory and add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

GEMINI_API_KEY=your_gemini_api_key
```

*(If your frontend uses environment variables, add a `.env` file in `client/` with `VITE_API_URL=http://localhost:5000/api` or `REACT_APP_API_URL` depending on your bundler.)*

### Running the App

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```

## Folder Structure

```text
CreativeBlogs/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.jsx
│   └── package.json
├── server/          # Node.js / Express backend
│   ├── config/      # DB & Cloudinary configuration
│   ├── controllers/ # Route handlers
│   ├── middleware/  # Auth & Multer middleware
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API endpoints
│   └── server.js
└── README.md
```

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/aditya7695/CreativeBlogs/issues).

## Author

**Aditya Ubale**
- GitHub: [@aditya7695](https://github.com/aditya7695)

## License

This project is licensed under the MIT License.
