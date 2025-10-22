# Restaurant Management System

A comprehensive restaurant management system built with AdonisJS framework, providing restaurant management, booking, employee management, and company management features.

## 🌟 Key Features

### 🔐 User Management
- Multi-level authentication and authorization system (Admin, Company, Restaurant, Employee)
- User account and personal information management
- Email and phone number verification
- Password reset and recovery

### 🏢 Company Management
- Company registration and information management
- Employee management within companies
- Cost and billing tracking
- Payment method management

### 🍽️ Restaurant Management
- Restaurant registration and information updates
- Menu and dish management
- Operating hours and holiday management
- Seating and space management

### 📅 Reservation System
- Online table booking
- Reservation schedule management
- Reservation reminder notifications
- Reservation status tracking

### 💰 Payment Management
- Detailed billing
- Payment method management
- Revenue reporting
- VAT tax management

## 🛠️ Technology Stack

- **Framework**: AdonisJS v5
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT Token
- **File Storage**: AWS S3
- **Email Service**: AdonisJS Mail
- **Internationalization**: i18n (Vietnamese, English)
- **Documentation**: Swagger/OpenAPI
- **Validation**: AdonisJS Validator
- **Scheduling**: AdonisJS Scheduler

## 📋 System Requirements

- Node.js >= 16.0.0
- MongoDB >= 4.4
- npm or yarn
- AWS S3 Account (for file storage)

## 🚀 Installation

### 1. Clone repository
```bash
git clone <repository-url>
cd restaurant-management-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file from `.env.example` and configure environment variables:

```env
# Database
DB_CONNECTION=mongodb
DB_HOST=localhost
DB_PORT=27017
DB_DATABASE=restaurant_management

# JWT
JWT_SECRET=your-jwt-secret

# AWS S3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_BUCKET=your-bucket-name
AWS_REGION=your-region

# Mail
MAIL_FROM=admin@restaurant-system.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email
SMTP_PASSWORD=your-password

# App
NODE_ENV=development
PORT=3333
```

### 4. Run migrations and seeders
```bash
node ace migration:run
node ace db:seed
```

### 5. Start the application
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## 📁 Project Structure

```
restaurant-management-system/
├── app/
│   ├── Controllers/          # API Controllers
│   ├── Models/              # Database Models
│   ├── Services/            # Business Logic
│   ├── Repositories/        # Data Access Layer
│   ├── Validators/          # Request Validation
│   ├── Middleware/          # Custom Middleware
│   ├── Exceptions/          # Custom Exceptions
│   └── TypeMap/             # Type Definitions
├── config/                  # Configuration files
├── resources/
│   ├── lang/               # Language files (VN, EN)
│   └── views/              # Email templates
├── public/                 # Static files
├── start/                  # Application bootstrap
└── tests/                  # Test files
```

## 🔧 Useful Commands

```bash
# Development
npm run dev                 # Run server with hot reload
npm run build              # Build for production
npm run start              # Run production server

# Code quality
npm run lint               # Check code style
npm run lint:fix           # Auto-fix code style
npm run format             # Format code with Prettier

# Database
node ace migration:run     # Run migrations
node ace migration:rollback # Rollback migrations
node ace db:seed           # Run seeders

# Testing
npm test                   # Run tests
```

## 📚 API Documentation

After starting the application, access Swagger UI at:
```
http://localhost:3333/docs
```

### Main endpoints:

#### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh token

#### Company Management
- `GET /api/companies` - Get companies list
- `POST /api/companies` - Create new company
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Delete company

#### Restaurant Management
- `GET /api/restaurants` - Get restaurants list
- `POST /api/restaurants` - Create new restaurant
- `PUT /api/restaurants/:id` - Update restaurant
- `DELETE /api/restaurants/:id` - Delete restaurant

#### Reservation Management
- `GET /api/reservations` - Get reservations list
- `POST /api/reservations` - Create new reservation
- `PUT /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Cancel reservation

## 🔐 Security

- JWT Authentication with refresh token
- Password hashing with bcrypt
- Request validation and sanitization
- CORS configuration
- Rate limiting
- Input validation

## 🌐 Internationalization

The system supports multiple languages:
- Vietnamese (VN) - Default
- English (EN)

Language files are stored in `resources/lang/`

## 📊 Monitoring and Logging

- Application logs with Pino
- Error tracking and reporting
- Performance monitoring
- Database query logging

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 🚀 Deployment

### Docker
```bash
# Build Docker image
docker build -t restaurant-management-system .

# Run container
docker run -p 3333:3333 restaurant-management-system
```

### Production Checklist
- [ ] Configure environment variables
- [ ] Setup SSL certificate
- [ ] Configure reverse proxy (Nginx)
- [ ] Setup monitoring
- [ ] Backup database
- [ ] Configure logging

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Contact

- Email: admin@restaurant-system.com
- GitHub: [Your GitHub Profile]

## 🙏 Acknowledgments

- [AdonisJS](https://adonisjs.com/) - The web framework used
- [MongoDB](https://www.mongodb.com/) - Database
- [Mongoose](https://mongoosejs.com/) - MongoDB object modeling

---

**Note**: This is a demo system created for learning and development purposes. For production use, please implement necessary security and optimization measures.
