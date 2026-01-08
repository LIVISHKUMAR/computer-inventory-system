# Database Documentation

This document provides comprehensive information about the Computer Inventory Management System database schema, relationships, and operations.

## 📊 Database Overview

### Database Name: `computer_inventory`
### Database Type: PostgreSQL 12+
### Character Set: UTF-8
### Collation: en_US.UTF-8

## 🗄️ Table Schema

### 1. Categories Table

**Purpose**: Stores device categories for classification and organization.

```sql
CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns**:
- `id` (BIGSERIAL, Primary Key) - Unique identifier for the category
- `name` (VARCHAR(100), NOT NULL, UNIQUE) - Category name (e.g., "Laptop", "Desktop")
- `description` (TEXT) - Optional description of the category
- `created_at` (TIMESTAMP) - Timestamp when the category was created
- `updated_at` (TIMESTAMP) - Timestamp when the category was last updated

**Indexes**:
- Primary key on `id`
- Unique index on `name`

**Sample Data**:
```
| id | name     | description           | created_at          | updated_at          |
|----|----------|-----------------------|---------------------|---------------------|
| 1  | Laptop   | Portable computers     | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
| 2  | Desktop  | Desktop computers     | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
```

---

### 2. Suppliers Table

**Purpose**: Stores vendor/supplier information for procurement and warranty tracking.

```sql
CREATE TABLE suppliers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    contact_person VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns**:
- `id` (BIGSERIAL, Primary Key) - Unique identifier for the supplier
- `name` (VARCHAR(100), NOT NULL, UNIQUE) - Supplier company name
- `contact_person` (VARCHAR(100)) - Primary contact person name
- `email` (VARCHAR(100)) - Contact email address
- `phone` (VARCHAR(20)) - Contact phone number
- `address` (TEXT) - Physical address
- `created_at` (TIMESTAMP) - Timestamp when the supplier was created
- `updated_at` (TIMESTAMP) - Timestamp when the supplier was last updated

**Indexes**:
- Primary key on `id`
- Unique index on `name`

**Sample Data**:
```
| id | name    | contact_person | email                | phone       | address           | created_at          | updated_at          |
|----|---------|----------------|----------------------|-------------|-------------------|---------------------|---------------------|
| 1  | Dell    | John Smith     | john@dell.com        | 555-0101    | Austin, TX        | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
| 2  | HP      | Jane Doe       | jane@hp.com          | 555-0102    | Palo Alto, CA     | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
```

---

### 3. Users Table

**Purpose**: Stores user information for device assignment and tracking.

```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    department VARCHAR(50),
    position VARCHAR(50),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns**:
- `id` (BIGSERIAL, Primary Key) - Unique identifier for the user
- `name` (VARCHAR(100), NOT NULL) - Full name of the user
- `email` (VARCHAR(100), NOT NULL, UNIQUE) - Email address (unique identifier)
- `department` (VARCHAR(50)) - Department or team
- `position` (VARCHAR(50)) - Job position or role
- `phone` (VARCHAR(20)) - Contact phone number
- `created_at` (TIMESTAMP) - Timestamp when the user was created
- `updated_at` (TIMESTAMP) - Timestamp when the user was last updated

**Indexes**:
- Primary key on `id`
- Unique index on `email`

**Sample Data**:
```
| id | name        | email                | department | position     | phone       | created_at          | updated_at          |
|----|-------------|----------------------|------------|--------------|-------------|---------------------|---------------------|
| 1  | Alice Brown | alice@company.com     | IT         | Developer    | 555-1001    | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
| 2  | Bob Wilson  | bob@company.com       | Marketing  | Manager      | 555-1002    | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
```

---

### 4. Devices Table

**Purpose**: Central table storing all inventory items and their current status.

```sql
CREATE TABLE devices (
    id BIGSERIAL PRIMARY KEY,
    asset_id VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    serial_number VARCHAR(100) UNIQUE,
    category_id BIGINT REFERENCES categories(id),
    supplier_id BIGINT REFERENCES suppliers(id),
    assigned_to BIGINT REFERENCES users(id),
    status VARCHAR(20) NOT NULL DEFAULT 'IN_STOCK',
    location VARCHAR(100),
    purchase_date DATE,
    warranty_expiry DATE,
    purchase_cost DECIMAL(10,2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns**:
- `id` (BIGSERIAL, Primary Key) - Unique identifier for the device
- `asset_id` (VARCHAR(50), NOT NULL, UNIQUE) - Asset tag/ID for physical tracking
- `name` (VARCHAR(100), NOT NULL) - Device name/description
- `serial_number` (VARCHAR(100), UNIQUE) - Manufacturer serial number
- `category_id` (BIGINT, Foreign Key) - Reference to categories table
- `supplier_id` (BIGINT, Foreign Key) - Reference to suppliers table
- `assigned_to` (BIGINT, Foreign Key) - Reference to users table (nullable)
- `status` (VARCHAR(20), NOT NULL) - Device status (IN_STOCK, ASSIGNED, IN_REPAIR, RETIRED)
- `location` (VARCHAR(100)) - Physical location of the device
- `purchase_date` (DATE) - Date when device was purchased
- `warranty_expiry` (DATE) - Warranty expiration date
- `purchase_cost` (DECIMAL(10,2)) - Purchase cost
- `notes` (TEXT) - Additional notes about the device
- `created_at` (TIMESTAMP) - Timestamp when the device was created
- `updated_at` (TIMESTAMP) - Timestamp when the device was last updated

**Status Values**:
- `IN_STOCK` - Device available for assignment
- `ASSIGNED` - Device currently assigned to a user
- `IN_REPAIR` - Device under repair/maintenance
- `RETIRED` - Device no longer in service

**Indexes**:
- Primary key on `id`
- Unique index on `asset_id`
- Unique index on `serial_number`
- Foreign key index on `category_id`
- Foreign key index on `supplier_id`
- Foreign key index on `assigned_to`
- Index on `status` for filtering

**Sample Data**:
```
| id | asset_id | name         | serial_number | category_id | supplier_id | assigned_to | status     | location    | purchase_date | warranty_expiry | purchase_cost | notes | created_at          | updated_at          |
|----|----------|--------------|---------------|-------------|-------------|-------------|------------|-------------|---------------|-----------------|---------------|-------|---------------------|---------------------|
| 1  | LAP001   | Dell XPS 13  | DX13-12345    | 1           | 1           | 1           | ASSIGNED   | IT Office   | 2024-01-15    | 2026-01-15      | 1299.99       | Good  | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
| 2  | DES001   | HP EliteDesk | ED-67890      | 2           | 2           | NULL        | IN_STOCK   | Storage     | 2024-01-20    | 2026-01-20      | 899.99        | New   | 2024-01-01 10:00:00 | 2024-01-01 10:00:00 |
```

---

### 5. Device History Table

**Purpose**: Audit trail for all device changes and movements.

```sql
CREATE TABLE device_history (
    id BIGSERIAL PRIMARY KEY,
    device_id BIGINT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    action VARCHAR(20) NOT NULL,
    description TEXT,
    performed_by BIGINT REFERENCES users(id),
    performed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Columns**:
- `id` (BIGSERIAL, Primary Key) - Unique identifier for the history entry
- `device_id` (BIGINT, Foreign Key) - Reference to devices table
- `action` (VARCHAR(20), NOT NULL) - Type of action performed
- `description` (TEXT) - Description of the action
- `performed_by` (BIGINT, Foreign Key) - User who performed the action
- `performed_at` (TIMESTAMP) - Timestamp when the action was performed

**Action Values**:
- `CREATED` - Device was added to inventory
- `UPDATED` - Device information was modified
- `ASSIGNED` - Device was assigned to a user
- `UNASSIGNED` - Device was unassigned from a user
- `RETIRED` - Device was retired from service
- `REPAIRED` - Device was repaired

**Indexes**:
- Primary key on `id`
- Foreign key index on `device_id`
- Foreign key index on `performed_by`
- Index on `performed_at` for chronological queries

**Sample Data**:
```
| id | device_id | action    | description                    | performed_by | performed_at          |
|----|-----------|-----------|--------------------------------|--------------|-----------------------|
| 1  | 1         | CREATED   | Device added to inventory       | 1            | 2024-01-01 10:00:00   |
| 2  | 1         | ASSIGNED  | Assigned to Alice Brown        | 1            | 2024-01-02 09:00:00   |
| 3  | 2         | CREATED   | Device added to inventory       | 1            | 2024-01-03 10:00:00   |
```

---

### 6. Device Credentials Table

**Purpose**: Stores credentials for a device (systems/accounts) with sensitive fields stored encrypted.

```sql
CREATE TABLE device_credentials (
    id BIGSERIAL PRIMARY KEY,
    device_id BIGINT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    label VARCHAR(100) NOT NULL,
    username VARCHAR(255),
    password_encrypted TEXT,
    url TEXT,
    notes_encrypted TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_device_credentials_device_label UNIQUE (device_id, label)
);
```

**Notes**:
- `password_encrypted` and `notes_encrypted` are encrypted by the backend (AES-GCM).
- The app requires `app.crypto.secret` to be configured in `application.properties`.
- Credentials are deleted automatically when a device is deleted (`ON DELETE CASCADE`).

## 🔗 Relationships

### Entity Relationship Diagram

```
Categories (1) ←→ (N) Devices (N) ←→ (1) Suppliers
                ↑
                (N)
                ↓
              Users (1) ←→ (N) Device History
```

### Foreign Key Constraints

1. **Devices → Categories**: `devices.category_id` references `categories.id`
2. **Devices → Suppliers**: `devices.supplier_id` references `suppliers.id`
3. **Devices → Users**: `devices.assigned_to` references `users.id`
4. **Device History → Devices**: `device_history.device_id` references `devices.id`
5. **Device History → Users**: `device_history.performed_by` references `users.id`

### Cascade Rules

- **Device History**: `ON DELETE CASCADE` - When a device is deleted, all its history is also deleted
- **Other relationships**: `NO ACTION` - Prevent deletion of referenced records

## 📈 Database Statistics

### Table Sizes (Estimated)
- `categories`: ~1KB per record
- `suppliers`: ~500B per record
- `users`: ~300B per record
- `devices`: ~1KB per record
- `device_history`: ~200B per record

### Performance Considerations

#### Indexes for Performance
```sql
-- Additional performance indexes
CREATE INDEX idx_devices_status_category ON devices(status, category_id);
CREATE INDEX idx_devices_assigned_date ON devices(assigned_to, purchase_date);
CREATE INDEX idx_device_history_device_action ON device_history(device_id, action);
CREATE INDEX idx_device_history_date ON device_history(performed_at DESC);
```

#### Query Optimization
- Use `EXPLAIN ANALYZE` to analyze query performance
- Consider partitioning for large `device_history` tables
- Implement proper connection pooling
- Use prepared statements for repeated queries

## 🔧 Database Operations

### Common Queries

#### 1. Get Device Summary
```sql
SELECT 
    c.name as category_name,
    COUNT(d.id) as device_count,
    COUNT(CASE WHEN d.status = 'ASSIGNED' THEN 1 END) as assigned_count,
    COUNT(CASE WHEN d.status = 'IN_STOCK' THEN 1 END) as in_stock_count,
    COUNT(CASE WHEN d.status = 'IN_REPAIR' THEN 1 END) as in_repair_count
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
GROUP BY c.id, c.name
ORDER BY c.name;
```

#### 2. Get User Device Assignments
```sql
SELECT 
    u.name as user_name,
    u.email,
    u.department,
    COUNT(d.id) as device_count,
    STRING_AGG(d.name, ', ') as devices
FROM users u
LEFT JOIN devices d ON u.id = d.assigned_to AND d.status = 'ASSIGNED'
GROUP BY u.id, u.name, u.email, u.department
HAVING COUNT(d.id) > 0
ORDER BY u.name;
```

#### 3. Get Warranty Expiry Report
```sql
SELECT 
    d.asset_id,
    d.name,
    d.serial_number,
    d.warranty_expiry,
    u.name as assigned_to,
    s.name as supplier,
    CASE 
        WHEN d.warranty_expiry < CURRENT_DATE THEN 'EXPIRED'
        WHEN d.warranty_expiry BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days' THEN 'EXPIRING_SOON'
        ELSE 'ACTIVE'
    END as warranty_status
FROM devices d
LEFT JOIN users u ON d.assigned_to = u.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
WHERE d.warranty_expiry IS NOT NULL
ORDER BY d.warranty_expiry;
```

#### 4. Get Device History
```sql
SELECT 
    d.asset_id,
    d.name,
    dh.action,
    dh.description,
    u.name as performed_by,
    dh.performed_at
FROM device_history dh
JOIN devices d ON dh.device_id = d.id
LEFT JOIN users u ON dh.performed_by = u.id
WHERE dh.device_id = ?
ORDER BY dh.performed_at DESC;
```

### Data Integrity

#### Constraints
```sql
-- Check constraints for data validation
ALTER TABLE devices ADD CONSTRAINT chk_device_status 
    CHECK (status IN ('IN_STOCK', 'ASSIGNED', 'IN_REPAIR', 'RETIRED'));

ALTER TABLE devices ADD CONSTRAINT chk_purchase_cost 
    CHECK (purchase_cost >= 0);

ALTER TABLE device_history ADD CONSTRAINT chk_history_action 
    CHECK (action IN ('CREATED', 'UPDATED', 'ASSIGNED', 'UNASSIGNED', 'RETIRED', 'REPAIRED'));
```

#### Triggers
```sql
-- Update timestamp trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to tables
CREATE TRIGGER update_categories_updated_at 
    BEFORE UPDATE ON categories 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_suppliers_updated_at 
    BEFORE UPDATE ON suppliers 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_devices_updated_at 
    BEFORE UPDATE ON devices 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

## 🔄 Migration Strategy

### Version Control
- Use Flyway for database migrations
- Version all schema changes
- Test migrations in development first
- Backup before production migrations

### Backup Strategy
```bash
# Full backup
pg_dump -h localhost -U inventory_user computer_inventory > backup_$(date +%Y%m%d).sql

# Compressed backup
pg_dump -h localhost -U inventory_user computer_inventory | gzip > backup_$(date +%Y%m%d).sql.gz

# Schema only
pg_dump -h localhost -U inventory_user computer_inventory --schema-only > schema_$(date +%Y%m%d).sql
```

### Restore Process
```bash
# Restore from backup
psql -h localhost -U inventory_user computer_inventory < backup_20240101.sql

# Restore from compressed backup
gunzip -c backup_20240101.sql.gz | psql -h localhost -U inventory_user computer_inventory
```

## 🚨 Troubleshooting

### Common Issues

#### 1. Connection Problems
```sql
-- Check connection
SELECT version();
SELECT current_database();
SELECT current_user;
```

#### 2. Performance Issues
```sql
-- Check slow queries
SELECT query, mean_time, calls 
FROM pg_stat_statements 
ORDER BY mean_time DESC 
LIMIT 10;

-- Check table sizes
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

#### 3. Data Consistency
```sql
-- Check orphaned records
SELECT COUNT(*) FROM devices d 
LEFT JOIN categories c ON d.category_id = c.id 
WHERE c.id IS NULL;

SELECT COUNT(*) FROM devices d 
LEFT JOIN suppliers s ON d.supplier_id = s.id 
WHERE s.id IS NULL;

SELECT COUNT(*) FROM devices d 
LEFT JOIN users u ON d.assigned_to = u.id 
WHERE d.assigned_to IS NOT NULL AND u.id IS NULL;
```

## 📊 Monitoring

### Key Metrics
- Database size growth
- Query performance
- Connection pool usage
- Index efficiency
- Backup success rates

### Monitoring Queries
```sql
-- Database size
SELECT pg_size_pretty(pg_database_size('computer_inventory'));

-- Active connections
SELECT count(*) FROM pg_stat_activity WHERE state = 'active';

-- Table row counts
SELECT 
    schemaname,
    tablename,
    n_tup_ins as inserts,
    n_tup_upd as updates,
    n_tup_del as deletes
FROM pg_stat_user_tables;
```

---

This database documentation provides a comprehensive reference for the Computer Inventory Management System's data structure, relationships, and operations.
