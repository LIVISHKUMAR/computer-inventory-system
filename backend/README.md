# Computer Inventory Management System - Backend

Spring Boot backend for the Computer Inventory Management System.

## 🚀 Quick Start

### Prerequisites
- Java 10
- Maven 3.6+
- PostgreSQL 12+

### Database Setup
1. Create PostgreSQL database:
   ```sql
   CREATE DATABASE computer_inventory;
   ```

2. Update database configuration in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/computer_inventory
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### Running the Application
```bash
mvn clean install
mvn spring-boot:run
```

The application will start on `http://localhost:9080/api`

If you run Maven from the repository root, use:
```bash
mvn -f "./backend/pom.xml" spring-boot:run
```

## 📋 Features

### Core Features
- **RESTful APIs** for all CRUD operations
- **JPA/Hibernate** for database operations
- **Flyway** for database migrations
- **Swagger/OpenAPI** documentation at `/api/swagger-ui.html`
- **Global exception handling** with proper error responses
- **DTO pattern** for clean data transfer
- **Validation** with Jakarta Bean Validation
- **Sample data** automatically loaded on startup

### API Endpoints

#### Dashboard
- `GET /api/dashboard/summary` - Get dashboard statistics

#### Devices
- `GET /api/devices` - List devices with filtering and pagination
- `GET /api/devices/{id}` - Get device details
- `POST /api/devices` - Create new device
- `PUT /api/devices/{id}` - Update device
- `DELETE /api/devices/{id}` - Delete device
- `PUT /api/devices/{id}/assign/{userId}` - Assign device to user
- `PUT /api/devices/{id}/unassign` - Unassign device
- `GET /api/devices/{id}/history` - Get device history

#### Device Credentials
- `GET /api/devices/{deviceId}/credentials` - List credentials for a device
- `POST /api/devices/{deviceId}/credentials` - Create credential
- `PUT /api/devices/{deviceId}/credentials/{credentialId}` - Update credential
- `DELETE /api/devices/{deviceId}/credentials/{credentialId}` - Delete credential

#### Categories
- `GET /api/categories` - List categories
- `GET /api/categories/{id}` - Get category details
- `POST /api/categories` - Create category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

#### Suppliers
- `GET /api/suppliers` - List suppliers
- `GET /api/suppliers/{id}` - Get supplier details
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/{id}` - Update supplier
- `DELETE /api/suppliers/{id}` - Delete supplier

#### Users
- `GET /api/users` - List users
- `GET /api/users/{id}` - Get user details
- `GET /api/users/search?searchTerm={term}` - Search users
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

#### Reports
- `GET /api/reports/status-summary` - Get device status summary
- `GET /api/reports/devices/export` - Export devices to CSV

## 🏗️ Architecture

### Package Structure
```
src/main/java/com/inventory/
├── ComputerInventoryApplication.java
├── controller/          # REST API endpoints
├── service/             # Business logic
├── repository/          # Data access layer
├── entity/              # JPA entities
├── dto/                 # Data transfer objects
├── mapper/              # Entity-DTO mapping
├── exception/           # Exception handling
└── config/              # Configuration
```

### Key Components

#### Entities
- `Device` - Main inventory item
- `Category` - Device categories
- `Supplier` - Vendor information
- `User` - User management
- `DeviceHistory` - Audit trail

#### DTOs
- `DeviceDTO` - Device data transfer object
- `CategoryDTO` - Category data transfer object
- `SupplierDTO` - Supplier data transfer object
- `UserDTO` - User data transfer object
- `DashboardSummaryDTO` - Dashboard statistics
- `DeviceHistoryDTO` - Device history data

#### Services
- `DeviceService` - Device business logic
- `CategoryService` - Category management
- `SupplierService` - Supplier management
- `UserService` - User management
- `DashboardService` - Dashboard statistics

## 🔧 Configuration

### Application Properties
```properties
# Server Configuration
server.port=9080
server.servlet.context-path=/api

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/computer_inventory
spring.datasource.username=postgres
spring.datasource.password=password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.defer-datasource-initialization=true

# Flyway Configuration
spring.flyway.enabled=true
spring.flyway.baseline-on-migrate=true
spring.flyway.locations=classpath:db/migration

# OpenAPI Configuration
springdoc.api-docs.path=/api-docs
springdoc.swagger-ui.path=/swagger-ui.html

# Actuator Configuration
management.endpoints.web.exposure.include=health,info
management.endpoint.health.show-details=when_authorized

# Logging Configuration
logging.level.com.inventory=DEBUG
logging.level.org.springframework.web=DEBUG
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n

# Credentials encryption (required for Device Credentials feature)
app.crypto.secret=change-me-to-a-long-random-secret
```

## 🧪 Testing

### Running Tests
```bash
mvn test
```

### Test Coverage
Tests cover:
- Service layer business logic
- Repository data access
- Controller API endpoints
- Exception handling

## 📚 Documentation

### API Documentation
- **Swagger UI**: `http://localhost:9080/api/swagger-ui.html`
- **OpenAPI JSON**: `http://localhost:9080/api/api-docs`

### Database Schema
Database migrations are located in `src/main/resources/db/migration/`:
- `V1__Create_initial_schema.sql` - Initial schema
- `V2__Insert_sample_data.sql` - Sample data
- `V3__Create_device_credentials.sql` - Encrypted device credentials table

## 🚀 Deployment

### Production Build
```bash
mvn clean package -DskipTests
```

### Environment Variables
Create `.env` file for production:
```bash
DATABASE_URL=jdbc:postgresql://your-db-host:5432/computer_inventory
DATABASE_USERNAME=your_username
DATABASE_PASSWORD=your_password
```

### Docker Deployment
```bash
# Build image
docker build -t computer-inventory-backend .

# Run container
docker run -p 8080:8080 -e DATABASE_URL=your_db_url computer-inventory-backend
```

## 🔒 Security

### Authentication
The current version does not include authentication. To add authentication:
1. Add Spring Security dependency
2. Configure JWT or OAuth2
3. Update security configuration

### Data Validation
- Jakarta Bean Validation for request validation
- SQL injection prevention with JPA
- CORS configuration for frontend access

## 📄 License

This project is licensed under the MIT License.
