# Deployment Guide

This guide covers deploying the Computer Inventory Management System to production servers.

## 🚀 Overview

The system consists of:
- **Backend**: Spring Boot application (Java 10)
- **Frontend**: React application (Node.js)
- **Database**: PostgreSQL

## 📋 Prerequisites

### Server Requirements
- **OS**: Ubuntu 20.04+ / CentOS 8+ / Windows Server 2019+
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: Minimum 20GB, Recommended 50GB+
- **CPU**: Minimum 2 cores, Recommended 4 cores+

### Software Requirements
- **Java 10** (OpenJDK or Oracle JDK)
- **Maven 3.6+**
- **Node.js 18+**
- **PostgreSQL 12+**
- **Nginx** (recommended for reverse proxy)
- **SSL Certificate** (for HTTPS)

## 🗄️ Database Setup

### 1. Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# CentOS/RHEL
sudo yum install postgresql-server postgresql-contrib
sudo postgresql-setup initdb
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Create Database and User
```bash
sudo -u postgres psql
```

```sql
CREATE DATABASE computer_inventory;
CREATE USER inventory_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE computer_inventory TO inventory_user;
ALTER USER inventory_user CREATEDB;
\q
```

### 3. Configure PostgreSQL
```bash
sudo nano /etc/postgresql/13/main/postgresql.conf
```

Update these settings:
```ini
listen_addresses = 'localhost'
port = 5432
max_connections = 100
shared_buffers = 256MB
```

### 4. Restart PostgreSQL
```bash
sudo systemctl restart postgresql
```

## 🔧 Backend Deployment

### 1. Clone Repository
```bash
cd /opt
sudo git clone https://github.com/your-repo/computer-inventory-system.git
sudo chown $USER:$USER computer-inventory-system
cd computer-inventory-system/backend
```

### 2. Configure Application Properties
```bash
cp src/main/resources/application.properties src/main/resources/application-prod.properties
nano src/main/resources/application-prod.properties
```

```properties
# Production Configuration
server.port=9080
server.servlet.context-path=/api

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/computer_inventory
spring.datasource.username=inventory_user
spring.datasource.password=your_secure_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Flyway Configuration
spring.flyway.enabled=true
spring.flyway.baseline-on-migrate=true

# Credentials encryption (required for Device Credentials feature)
app.crypto.secret=change-me-to-a-long-random-secret

# Logging
logging.level.com.inventory=INFO
logging.level.org.springframework.web=WARN
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n
logging.file.path=/var/log/inventory-app.log
logging.file.name=/var/log/inventory-app.log

# Production Profile
spring.profiles.active=prod
```

### 3. Build Application
```bash
mvn clean package -DskipTests -Dspring.profiles.active=prod
```

### 4. Create Systemd Service
```bash
sudo nano /etc/systemd/system/inventory-backend.service
```

```ini
[Unit]
Description=Computer Inventory Backend
After=syslog.target network.target

[Service]
User=inventory
Group=inventory
Type=simple
WorkingDirectory=/opt/computer-inventory-system/backend
ExecStart=/usr/bin/java -jar target/computer-inventory-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
Restart=always
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=inventory-backend

[Install]
WantedBy=multi-user.target
```

### 5. Create Service User
```bash
sudo useradd -r -s /bin/false inventory
sudo chown -R inventory:inventory /opt/computer-inventory-system
```

### 6. Start Backend Service
```bash
sudo systemctl daemon-reload
sudo systemctl enable inventory-backend
sudo systemctl start inventory-backend
sudo systemctl status inventory-backend
```

## 🎨 Frontend Deployment

### 1. Build Frontend
```bash
cd /opt/computer-inventory-system/frontend
npm install
npm run build
```

### 2. Configure Nginx
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/inventory-app
```

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;
    
    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    
    # Frontend static files
    root /opt/computer-inventory-system/frontend/dist;
    index index.html;
    
    # Handle React Router
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API proxy to backend
    location /api {
        proxy_pass http://localhost:9080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript;
}
```

### 3. Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/inventory-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 4. Setup SSL Certificate
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## 🔒 Security Configuration

### 1. Firewall Setup
```bash
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw status
```

### 2. Database Security
```bash
# Restrict PostgreSQL access
sudo nano /etc/postgresql/13/main/pg_hba.conf
```

Add these lines:
```
# TYPE  DATABASE        USER            ADDRESS                 METHOD
local   all             postgres                                peer
local   all             inventory_user                          md5
host    all             inventory_user   127.0.0.1/32            md5
host    all             inventory_user   ::1/128                 md5
```

### 3. Application Security
- Use environment variables for sensitive data
- Implement rate limiting
- Set up monitoring and alerting
- Regular security updates

## 📊 Monitoring and Maintenance

### 1. Log Management
```bash
# Create log directory
sudo mkdir -p /var/log/inventory
sudo chown inventory:inventory /var/log/inventory

# Setup log rotation
sudo nano /etc/logrotate.d/inventory-app
```

```
/var/log/inventory/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 inventory inventory
    postrotate
        systemctl reload inventory-backend
    endscript
}
```

### 2. Health Checks
```bash
# Backend health check
curl -f http://localhost:9080/api/actuator/health || exit 1

# Frontend health check
curl -f https://your-domain.com || exit 1
```

### 3. Backup Strategy
```bash
# Database backup script
#!/bin/bash
BACKUP_DIR="/var/backups/inventory"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="computer_inventory"

mkdir -p $BACKUP_DIR
pg_dump -h localhost -U inventory_user $DB_NAME > $BACKUP_DIR/inventory_$DATE.sql
gzip $BACKUP_DIR/inventory_$DATE.sql

# Keep last 30 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete
```

## 🔄 Update Process

### 1. Backend Update
```bash
cd /opt/computer-inventory-system/backend
git pull origin main
mvn clean package -DskipTests -Dspring.profiles.active=prod
sudo systemctl restart inventory-backend
```

### 2. Frontend Update
```bash
cd /opt/computer-inventory-system/frontend
git pull origin main
npm install
npm run build
sudo systemctl reload nginx
```

## 🐛 Troubleshooting

### Common Issues

#### Backend Won't Start
```bash
# Check logs
sudo journalctl -u inventory-backend -f

# Check port usage
sudo netstat -tlnp | grep :9080

# Check Java version
java -version
```

#### Database Connection Issues
```bash
# Test connection
psql -h localhost -U inventory_user -d computer_inventory

# Check PostgreSQL status
sudo systemctl status postgresql
```

#### Nginx Issues
```bash
# Test configuration
sudo nginx -t

# Check logs
sudo tail -f /var/log/nginx/error.log

# Restart Nginx
sudo systemctl restart nginx
```

### Performance Optimization

#### Database Optimization
```sql
-- Create indexes
CREATE INDEX idx_devices_category_id ON devices(category_id);
CREATE INDEX idx_devices_supplier_id ON devices(supplier_id);
CREATE INDEX idx_devices_assigned_to ON devices(assigned_to);
CREATE INDEX idx_device_history_device_id ON device_history(device_id);

-- Analyze tables
ANALYZE devices;
ANALYZE categories;
ANALYZE suppliers;
ANALYZE users;
ANALYZE device_history;
```

#### Application Optimization
- Enable connection pooling
- Configure JVM heap size
- Use CDN for static assets
- Implement caching

## 📞 Support

### Monitoring Tools
- **Prometheus** for metrics collection
- **Grafana** for visualization
- **ELK Stack** for log analysis
- **Uptime Robot** for uptime monitoring

### Emergency Contacts
- Database Administrator
- System Administrator
- Application Developer

---

**Note**: This deployment guide assumes a single-server setup. For high-availability production environments, consider load balancing, database clustering, and container orchestration with Docker/Kubernetes.
