# Computer Inventory Management System

A comprehensive web-based computer inventory management system built with Spring Boot backend and React frontend.

## 🚀 Quick Start

### Prerequisites
- Java 10
- Node.js 18+
- PostgreSQL 12+
- Maven 3.6+

### Database Setup
1. Create PostgreSQL database:
   ```sql
   CREATE DATABASE computer_inventory;
   ```

2. Update database configuration in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/computer_inventory
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:9080/api`

If you run Maven from the repository root, use:
```bash
mvn -f "./backend/pom.xml" spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:1431` (Vite dev server)

## 📋 Features

### Backend (Spring Boot)
- **RESTful APIs** for all CRUD operations
- **JPA/Hibernate** for database operations
- **Flyway** for database migrations
- **Swagger/OpenAPI** documentation at `/api/swagger-ui.html`
- **Global exception handling** with proper error responses
- **DTO pattern** for clean data transfer
- **Validation** with Jakarta Bean Validation
- **Sample data** automatically loaded on startup

### Frontend (React + TypeScript)
- **Modern UI** with Tailwind CSS
- **Responsive design** (desktop-first)
- **Dashboard** with real-time statistics and charts
- **Inventory Management** with search, filter, and pagination
- **Device Assignment** to users
- **Categories & Suppliers** management
- **Reports** with CSV export functionality
- **Settings** page for system configuration

## 🏗️ Architecture

### Backend Structure
```
backend/
├── src/main/java/com/inventory/
│   ├── ComputerInventoryApplication.java
│   ├── controller/          # REST API endpoints
│   ├── service/             # Business logic
│   ├── repository/          # Data access layer
│   ├── entity/              # JPA entities
│   ├── dto/                 # Data transfer objects
│   ├── mapper/              # Entity-DTO mapping
│   ├── exception/           # Exception handling
│   └── config/              # Configuration
└── src/main/resources/
    ├── application.properties
    └── db/migration/         # Database migrations
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Page components
│   ├── services/           # API service layer
│   ├── store/              # State management (Zustand)
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🗄️ Database Schema

### Tables
- **devices** - Main inventory items
- **categories** - Device categories
- **suppliers** - Vendor information
- **users** - User management (for assignment)
- **device_history** - Audit trail

### Key Relationships
- Devices belong to categories and suppliers
- Devices can be assigned to users
- All device changes are tracked in history

## 🔌 API Endpoints

### Dashboard
- `GET /api/dashboard/summary` - Get dashboard statistics

### Devices
- `GET /api/devices` - List devices with filtering and pagination
- `GET /api/devices/{id}` - Get device details
- `POST /api/devices` - Create new device
- `PUT /api/devices/{id}` - Update device
- `DELETE /api/devices/{id}` - Delete device
- `PUT /api/devices/{id}/assign/{userId}` - Assign device to user
- `PUT /api/devices/{id}/unassign` - Unassign device
- `GET /api/devices/{id}/history` - Get device history

### Device Credentials
- `GET /api/devices/{deviceId}/credentials` - List credentials for a device
- `POST /api/devices/{deviceId}/credentials` - Create credential
- `PUT /api/devices/{deviceId}/credentials/{credentialId}` - Update credential
- `DELETE /api/devices/{deviceId}/credentials/{credentialId}` - Delete credential

### Categories
- `GET /api/categories` - List categories
- `GET /api/categories/{id}` - Get category details
- `POST /api/categories` - Create category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

### Suppliers
- `GET /api/suppliers` - List suppliers
- `GET /api/suppliers/{id}` - Get supplier details
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/{id}` - Update supplier
- `DELETE /api/suppliers/{id}` - Delete supplier

### Users
- `GET /api/users` - List users
- `GET /api/users/{id}` - Get user details
- `GET /api/users/search?searchTerm={term}` - Search users
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Reports
- `GET /api/reports/status-summary` - Get device status summary
- `GET /api/reports/devices/export` - Export devices to CSV

## 🎨 UI Components

### Dashboard
- **Statistics Cards** - Total devices, assigned, in stock, faulty
- **Charts** - Device distribution by category and status
- **Recent Activity** - Latest device changes

### Inventory Management
- **Data Table** - Sortable, filterable device list
- **Search Bar** - Real-time search functionality
- **Status Badges** - Visual status indicators
- **Action Menu** - View, Edit, Delete operations

### Forms
- **Device Form** - Add/Edit device with validation
- **Category Form** - Category management
- **Supplier Form** - Supplier management
- **User Form** - User management

## 🔧 Configuration

### Backend Configuration
Key settings in `application.properties`:
```properties
# Server
server.port=9080
server.servlet.context-path=/api

# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/computer_inventory
spring.datasource.username=postgres
spring.datasource.password=password

# JPA
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Flyway
spring.flyway.enabled=true
spring.flyway.baseline-on-migrate=true

# OpenAPI
springdoc.api-docs.path=/api-docs
springdoc.swagger-ui.path=/swagger-ui.html

# Credentials encryption (required for Device Credentials feature)
app.crypto.secret=change-me-to-a-long-random-secret
```

### Frontend Configuration
Key settings in `package.json`:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📚 Documentation

### API Documentation
- **Swagger UI**: `http://localhost:9080/api/swagger-ui.html`
- **OpenAPI Docs**: `http://localhost:9080/api/api-docs`

### Sample Data
The system includes sample data for:
- 8 device categories (Laptop, Desktop, Monitor, etc.)
- 5 suppliers (Dell, HP, Apple, etc.)
- 8 users across different departments
- 12 sample devices with various statuses

## 🚀 Deployment

### Production Build
```bash
# Backend
cd backend
mvn clean package -DskipTests

# Frontend
cd frontend
npm run build
```

### Environment Variables
Create `.env` files for production:
```bash
# Backend .env
DATABASE_URL=jdbc:postgresql://your-db-host:5432/computer_inventory
DATABASE_USERNAME=your_username
DATABASE_PASSWORD=your_password
APP_CRYPTO_SECRET=change-me-to-a-long-random-secret

# Frontend .env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -am 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the API documentation at `/api/swagger-ui.html`
- Review the sample data and configuration examples

---

**Built with ❤️ using Spring Boot, React, TypeScript, and Tailwind CSS**
