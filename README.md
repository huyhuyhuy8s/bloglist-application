# Blog List Application

A full-stack blog management application built with React and Node.js, featuring user authentication, blog creation, and real-time commenting system.

## 🚀 Features

### Frontend Features

- **Modern React Architecture**: Built with React 19, custom hooks, and Context API
- **Advanced State Management**: React Query for server state + Context API for client state
- **Responsive UI**: Radix UI components with dark theme support
- **Routing**: React Router DOM with protected routes
- **Real-time Updates**: Optimistic updates and background synchronization
- **Form Validation**: Client-side validation with user-friendly error handling
- **Testing**: Comprehensive test suite with Vitest and React Testing Library

### Backend Features

- **RESTful API**: Express.js with proper HTTP status codes and error handling
- **Authentication**: JWT-based authentication with secure password hashing
- **Database**: MongoDB with Mongoose ODM
- **Authorization**: Role-based access control for blog operations
- **Commenting System**: Nested comments with user attribution
- **Testing**: Unit tests with Node.js test runner and Supertest
- **Security**: CORS configuration, input validation, and sanitization

## 🛠 Tech Stack

### Frontend Technologies

- **React 19** - UI library with modern hooks
- **React Query (TanStack Query)** - Server state management
- **React Router DOM** - Client-side routing
- **Radix UI** - Accessible component library
- **Axios** - HTTP client
- **Vite** - Build tool and development server
- **Vitest** - Testing framework

### Backend Technologies

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Lodash** - Utility library

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Supertest** - API testing
- **Cross-env** - Environment variables

## 📁 Project Structure

```text
bloglist-application/
├── bloglist-frontend/          # React frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── auth/          # Authentication components
│   │   │   ├── blogs/         # Blog-related components
│   │   │   ├── comments/      # Comment components
│   │   │   ├── users/         # User management components
│   │   │   └── utils/         # Utility components
│   │   ├── context/           # React Context providers
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API service modules
│   │   └── styles/            # CSS styles
│   └── tests/                 # Frontend tests
├── bloglist-backend/           # Node.js backend
│   ├── controllers/           # Route controllers
│   ├── models/                # Mongoose models
│   ├── tests/                 # Backend tests
│   └── utils/                 # Utility functions
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/bloglist-application.git
   cd bloglist-application
   ```

2. **Backend Setup**

   ```bash
   cd bloglist-backend
   npm install
   
   # Create .env file
   echo "MONGODB_URI=your_mongodb_connection_string" > .env
   echo "SECRET=your_jwt_secret" >> .env
   echo "PORT=3001" >> .env
   ```

3. **Frontend Setup**

   ```bash
   cd bloglist-frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**

   ```bash
   cd bloglist-backend
   npm run dev
   ```

2. **Start the frontend development server**

   ```bash
   cd bloglist-frontend
   npm run dev
   ```

3. **Access the application**

   - Frontend: <http://localhost:5173>
   - Backend API: <http://localhost:3001/api>

## 🧪 Testing

### Frontend Tests

```bash
cd bloglist-frontend
npm test                    # Run tests
npm run test:coverage      # Run with coverage
npm run test:ui           # Run with UI
```

### Backend Tests

```bash
cd bloglist-backend
npm test                   # Run all tests
```

## 📋 API Endpoints

### Authentication

- `POST /api/login` - User login
- `POST /api/users` - User registration

### Blogs

- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create new blog (authenticated)
- `PUT /api/blogs/:id` - Update blog
- `DELETE /api/blogs/:id` - Delete blog (owner only)

### Comments

- `POST /api/blogs/:id/comments` - Add comment (authenticated)

### Users

- `GET /api/users` - Get all users with blog counts

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Input Validation**: Server-side validation for all inputs
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Error Handling**: Secure error messages without sensitive data exposure

## 🎯 Key Features Demonstrated

### Modern React Patterns

- Custom hooks for reusable logic
- Context API for global state management
- React Query for server state optimization
- Compound component patterns
- Error boundaries and loading states

### Professional Backend Architecture

- Clean separation of concerns
- Middleware for authentication and error handling
- Proper HTTP status codes and RESTful design
- Database relationships and population
- Comprehensive error handling

### Testing Strategy

- Unit tests for utility functions
- Component testing with React Testing Library
- API integration tests with Supertest
- Mocking and test data management

## 🚀 Deployment

The application is configured for production deployment with:

- Environment-based configuration
- Build optimization with Vite
- Static file serving from Express
- MongoDB Atlas compatibility

## 📈 Performance Optimizations

- **React Query Caching**: Intelligent data caching and background updates
- **Optimistic Updates**: Immediate UI updates for better UX
- **Code Splitting**: Ready for lazy loading implementation
- **Efficient Re-renders**: Proper dependency arrays and memoization

## 🎬 Demo & Screenshots

### Application Features

- User authentication and registration
- Blog creation and management
- Real-time commenting system
- Responsive design across devices
- Dark/light theme support

> Add screenshots here to showcase your application's UI and features

## 🏗️ Architecture Decisions

### Why React Query over Redux?

- Better suited for server state management
- Automatic caching and background refetching
- Reduced boilerplate code
- Built-in loading and error states
- More aligned with modern React patterns

### State Management Strategy

- **React Query**: Server state (blogs, users, comments)
- **Context API**: Client state (authentication, notifications)
- **Local State**: Component-specific state

## 📚 Learning Outcomes

This project demonstrates proficiency in:

- Modern React development patterns
- RESTful API design and implementation
- Database design and relationships
- Authentication and authorization
- Testing strategies for full-stack applications
- Performance optimization techniques
- Security best practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- University of Helsinki's Full Stack Open course
- React and Node.js communities
- Contributors and maintainers of open-source libraries used

## 📞 Contact

### Lê Minh Huy

- Email: <leminhhuy0404.work@gmail.com>
- Location: Ho Chi Minh City, Vietnam
- Role: Full-stack Developer

---

*This project demonstrates modern full-stack development practices with React, Node.js, and MongoDB, showcasing enterprise-level architecture and development workflows suitable for production applications.*
