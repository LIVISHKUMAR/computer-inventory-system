# SQL Queries Documentation

This document contains a comprehensive collection of SQL queries for the Computer Inventory Management System, organized by functionality and use case.

## 📋 Table of Contents

1. [Basic CRUD Operations](#basic-crud-operations)
2. [Dashboard & Statistics](#dashboard--statistics)
3. [Inventory Management](#inventory-management)
4. [User & Assignment Queries](#user--assignment-queries)
5. [Supplier & Category Queries](#supplier--category-queries)
6. [Reporting & Analytics](#reporting--analytics)
7. [Maintenance & Cleanup](#maintenance--cleanup)
8. [Performance & Optimization](#performance--optimization)

---

## 🔧 Basic CRUD Operations

### Categories

#### Create Category
```sql
INSERT INTO categories (name, description) 
VALUES ('Laptop', 'Portable computers for mobile work');
```

#### Read Categories
```sql
-- All categories
SELECT * FROM categories ORDER BY name;

-- Single category
SELECT * FROM categories WHERE id = 1;

-- Category with device count
SELECT 
    c.*,
    COUNT(d.id) as device_count
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
GROUP BY c.id, c.name, c.description, c.created_at, c.updated_at
ORDER BY c.name;
```

#### Update Category
```sql
UPDATE categories 
SET name = 'Laptops', description = 'Updated description'
WHERE id = 1;
```

#### Delete Category
```sql
DELETE FROM categories WHERE id = 1;
```

### Suppliers

#### Create Supplier
```sql
INSERT INTO suppliers (name, contact_person, email, phone, address) 
VALUES ('Dell Technologies', 'John Smith', 'john@dell.com', '555-0101', 'Austin, TX');
```

#### Read Suppliers
```sql
-- All suppliers
SELECT * FROM suppliers ORDER BY name;

-- Supplier with device count
SELECT 
    s.*,
    COUNT(d.id) as device_count
FROM suppliers s
LEFT JOIN devices d ON s.id = d.supplier_id
GROUP BY s.id, s.name, s.contact_person, s.email, s.phone, s.address, s.created_at, s.updated_at
ORDER BY s.name;
```

### Users

#### Create User
```sql
INSERT INTO users (name, email, department, position, phone) 
VALUES ('Alice Brown', 'alice@company.com', 'IT', 'Developer', '555-1001');
```

#### Read Users
```sql
-- All users
SELECT * FROM users ORDER BY name;

-- Users with device count
SELECT 
    u.*,
    COUNT(d.id) as device_count
FROM users u
LEFT JOIN devices d ON u.id = d.assigned_to AND d.status = 'ASSIGNED'
GROUP BY u.id, u.name, u.email, u.department, u.position, u.phone, u.created_at, u.updated_at
ORDER BY u.name;
```

### Devices

#### Create Device
```sql
INSERT INTO devices (
    asset_id, name, serial_number, category_id, supplier_id, 
    status, location, purchase_date, warranty_expiry, purchase_cost, notes
) VALUES (
    'LAP001', 'Dell XPS 13', 'DX13-12345', 1, 1, 
    'IN_STOCK', 'Storage Room', '2024-01-15', '2026-01-15', 1299.99, 'New device'
);
```

#### Read Devices
```sql
-- All devices
SELECT d.*, c.name as category_name, s.name as supplier_name, u.name as assigned_user
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
LEFT JOIN users u ON d.assigned_to = u.id
ORDER BY d.created_at DESC;

-- Single device with details
SELECT 
    d.*,
    c.name as category_name,
    s.name as supplier_name,
    u.name as assigned_user,
    u.email as assigned_email,
    u.department as assigned_department
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
LEFT JOIN users u ON d.assigned_to = u.id
WHERE d.id = 1;
```

### Device Credentials

#### Read Credentials for a Device
```sql
SELECT id, device_id, label, username, url, created_at, updated_at
FROM device_credentials
WHERE device_id = 1
ORDER BY updated_at DESC;
```

#### Create Credential
```sql
INSERT INTO device_credentials (device_id, label, username, password_encrypted, url, notes_encrypted)
VALUES (1, 'Windows Login', 'admin', '<encrypted>', 'https://example.local', '<encrypted>');
```

#### Update Credential
```sql
UPDATE device_credentials
SET username = 'new_user', url = 'https://new.example.local', updated_at = CURRENT_TIMESTAMP
WHERE id = 1 AND device_id = 1;
```

#### Delete Credential
```sql
DELETE FROM device_credentials
WHERE id = 1 AND device_id = 1;
```

---

## 📊 Dashboard & Statistics

### Overall Statistics
```sql
-- Total counts
SELECT 
    (SELECT COUNT(*) FROM devices) as total_devices,
    (SELECT COUNT(*) FROM categories) as total_categories,
    (SELECT COUNT(*) FROM suppliers) as total_suppliers,
    (SELECT COUNT(*) FROM users) as total_users;
```

### Device Status Summary
```sql
SELECT 
    status,
    COUNT(*) as count,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM devices), 2) as percentage
FROM devices
GROUP BY status
ORDER BY count DESC;
```

### Category Distribution
```sql
SELECT 
    c.name as category_name,
    COUNT(d.id) as device_count,
    ROUND(COUNT(d.id) * 100.0 / (SELECT COUNT(*) FROM devices), 2) as percentage
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
GROUP BY c.id, c.name
ORDER BY device_count DESC;
```

### Recent Activity
```sql
-- Recent device changes (last 7 days)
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
WHERE dh.performed_at >= CURRENT_DATE - INTERVAL '7 days'
ORDER BY dh.performed_at DESC
LIMIT 10;
```

### Warranty Expiry Alerts
```sql
-- Devices expiring in next 30 days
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
    END as warranty_status,
    EXTRACT(DAYS FROM d.warranty_expiry - CURRENT_DATE) as days_until_expiry
FROM devices d
LEFT JOIN users u ON d.assigned_to = u.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
WHERE d.warranty_expiry IS NOT NULL 
    AND d.warranty_expiry <= CURRENT_DATE + INTERVAL '30 days'
ORDER BY d.warranty_expiry;
```

---

## 📦 Inventory Management

### Search Devices
```sql
-- Search by multiple criteria
SELECT 
    d.*,
    c.name as category_name,
    s.name as supplier_name,
    u.name as assigned_user
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
LEFT JOIN users u ON d.assigned_to = u.id
WHERE 
    (d.asset_id ILIKE '%search_term%' OR 
     d.name ILIKE '%search_term%' OR 
     d.serial_number ILIKE '%search_term%' OR
     d.location ILIKE '%search_term%')
    AND (d.category_id = ? OR ? IS NULL)
    AND (d.status = ? OR ? IS NULL)
    AND (d.supplier_id = ? OR ? IS NULL)
ORDER BY d.created_at DESC;
```

### Filter by Status
```sql
-- Devices by status
SELECT 
    d.*,
    c.name as category_name,
    u.name as assigned_user
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN users u ON d.assigned_to = u.id
WHERE d.status = 'ASSIGNED'
ORDER BY d.updated_at DESC;
```

### Available Devices
```sql
-- Devices available for assignment
SELECT 
    d.*,
    c.name as category_name,
    s.name as supplier_name
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
WHERE d.status = 'IN_STOCK'
ORDER BY d.created_at DESC;
```

### Device Assignment History
```sql
-- Assignment history for a specific device
SELECT 
    dh.action,
    dh.description,
    u.name as performed_by,
    dh.performed_at
FROM device_history dh
LEFT JOIN users u ON dh.performed_by = u.id
WHERE dh.device_id = ? 
    AND dh.action IN ('ASSIGNED', 'UNASSIGNED')
ORDER BY dh.performed_at DESC;
```

---

## 👥 User & Assignment Queries

### User Device Summary
```sql
-- All users with their assigned devices
SELECT 
    u.id,
    u.name,
    u.email,
    u.department,
    u.position,
    COUNT(d.id) as device_count,
    STRING_AGG(
        CONCAT(d.asset_id, ' - ', d.name), 
        ', ' ORDER BY d.name
    ) as assigned_devices
FROM users u
LEFT JOIN devices d ON u.id = d.assigned_to AND d.status = 'ASSIGNED'
GROUP BY u.id, u.name, u.email, u.department, u.position
ORDER BY u.name;
```

### Department Device Distribution
```sql
-- Device count by department
SELECT 
    u.department,
    COUNT(DISTINCT u.id) as user_count,
    COUNT(d.id) as device_count,
    ROUND(AVG(COUNT(d.id)), 2) as avg_devices_per_user
FROM users u
LEFT JOIN devices d ON u.id = d.assigned_to AND d.status = 'ASSIGNED'
GROUP BY u.department
ORDER BY device_count DESC;
```

### Unassigned Devices
```sql
-- Devices not assigned to any user
SELECT 
    d.*,
    c.name as category_name,
    s.name as supplier_name,
    EXTRACT(DAYS FROM CURRENT_DATE - d.created_at) as days_in_inventory
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
WHERE d.status = 'IN_STOCK'
ORDER BY d.created_at;
```

### User Assignment History
```sql
-- Assignment history for a specific user
SELECT 
    d.asset_id,
    d.name,
    c.name as category_name,
    dh.action,
    dh.description,
    dh.performed_at
FROM device_history dh
JOIN devices d ON dh.device_id = d.id
LEFT JOIN categories c ON d.category_id = c.id
WHERE dh.description ILIKE '%assigned to [user_name]%' 
   OR dh.device_id IN (
       SELECT id FROM devices WHERE assigned_to = ?
   )
ORDER BY dh.performed_at DESC;
```

---

## 🏪 Supplier & Category Queries

### Supplier Performance
```sql
-- Supplier device statistics
SELECT 
    s.*,
    COUNT(d.id) as total_devices,
    COUNT(CASE WHEN d.status = 'ASSIGNED' THEN 1 END) as assigned_devices,
    COUNT(CASE WHEN d.status = 'IN_REPAIR' THEN 1 END) as repair_devices,
    COUNT(CASE WHEN d.status = 'RETIRED' THEN 1 END) as retired_devices,
    SUM(d.purchase_cost) as total_value,
    AVG(d.purchase_cost) as avg_device_cost
FROM suppliers s
LEFT JOIN devices d ON s.id = d.supplier_id
GROUP BY s.id, s.name, s.contact_person, s.email, s.phone, s.address, s.created_at, s.updated_at
ORDER BY total_devices DESC;
```

### Category Usage
```sql
-- Category detailed statistics
SELECT 
    c.*,
    COUNT(d.id) as total_devices,
    COUNT(CASE WHEN d.status = 'ASSIGNED' THEN 1 END) as assigned_devices,
    COUNT(CASE WHEN d.status = 'IN_STOCK' THEN 1 END) as available_devices,
    COUNT(CASE WHEN d.status = 'IN_REPAIR' THEN 1 END) as repair_devices,
    COUNT(CASE WHEN d.status = 'RETIRED' THEN 1 END) as retired_devices,
    SUM(d.purchase_cost) as total_value,
    AVG(d.purchase_cost) as avg_device_cost
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
GROUP BY c.id, c.name, c.description, c.created_at, c.updated_at
ORDER BY total_devices DESC;
```

### Supplier Warranty Analysis
```sql
-- Warranty coverage by supplier
SELECT 
    s.name as supplier_name,
    COUNT(d.id) as total_devices,
    COUNT(CASE WHEN d.warranty_expiry > CURRENT_DATE THEN 1 END) as under_warranty,
    COUNT(CASE WHEN d.warranty_expiry <= CURRENT_DATE THEN 1 END) as expired_warranty,
    COUNT(CASE WHEN d.warranty_expiry BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '90 days' THEN 1 END) as expiring_soon,
    ROUND(
        COUNT(CASE WHEN d.warranty_expiry > CURRENT_DATE THEN 1 END) * 100.0 / 
        NULLIF(COUNT(d.id), 0), 2
    ) as warranty_coverage_percentage
FROM suppliers s
LEFT JOIN devices d ON s.id = d.supplier_id
WHERE d.warranty_expiry IS NOT NULL
GROUP BY s.id, s.name
ORDER BY warranty_coverage_percentage DESC;
```

### Category Cost Analysis
```sql
-- Cost analysis by category
SELECT 
    c.name as category_name,
    COUNT(d.id) as device_count,
    SUM(d.purchase_cost) as total_cost,
    AVG(d.purchase_cost) as avg_cost,
    MIN(d.purchase_cost) as min_cost,
    MAX(d.purchase_cost) as max_cost,
    ROUND(
        SUM(d.purchase_cost) * 100.0 / 
        (SELECT SUM(purchase_cost) FROM devices WHERE purchase_cost IS NOT NULL), 2
    ) as cost_percentage
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
WHERE d.purchase_cost IS NOT NULL
GROUP BY c.id, c.name
ORDER BY total_cost DESC;
```

---

## 📈 Reporting & Analytics

### Monthly Device Acquisitions
```sql
-- Devices added per month
SELECT 
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as devices_added,
    SUM(purchase_cost) as total_cost
FROM devices
WHERE created_at >= DATE_TRUNC('year', CURRENT_DATE) - INTERVAL '2 years'
GROUP BY DATE_TRUNC('month', created_at)
ORDER BY month DESC;
```

### Device Lifecycle Analysis
```sql
-- Average time in inventory before assignment
SELECT 
    AVG(EXTRACT(DAYS FROM assigned_date - created_at)) as avg_days_to_assign,
    MIN(EXTRACT(DAYS FROM assigned_date - created_at)) as min_days_to_assign,
    MAX(EXTRACT(DAYS FROM assigned_date - created_at)) as max_days_to_assign,
    COUNT(*) as assigned_devices
FROM (
    SELECT 
        d.created_at,
        MIN(dh.performed_at) as assigned_date
    FROM devices d
    JOIN device_history dh ON d.id = dh.device_id
    WHERE dh.action = 'ASSIGNED'
    GROUP BY d.id, d.created_at
) assignments;
```

### Cost Depreciation Report
```sql
-- Device depreciation (straight-line 5 years)
SELECT 
    d.asset_id,
    d.name,
    d.purchase_cost,
    d.purchase_date,
    EXTRACT(YEARS FROM AGE(CURRENT_DATE, d.purchase_date)) as years_owned,
    ROUND(d.purchase_cost * 0.2 * EXTRACT(YEARS FROM AGE(CURRENT_DATE, d.purchase_date)), 2) as accumulated_depreciation,
    ROUND(d.purchase_cost - (d.purchase_cost * 0.2 * EXTRACT(YEARS FROM AGE(CURRENT_DATE, d.purchase_date))), 2) as current_value,
    CASE 
        WHEN EXTRACT(YEARS FROM AGE(CURRENT_DATE, d.purchase_date)) >= 5 THEN 'FULLY DEPRECIATED'
        WHEN EXTRACT(YEARS FROM AGE(CURRENT_DATE, d.purchase_date)) >= 3 THEN 'NEAR END'
        ELSE 'ACTIVE'
    END as depreciation_status
FROM devices d
WHERE d.purchase_cost IS NOT NULL AND d.purchase_date IS NOT NULL
ORDER BY d.purchase_date DESC;
```

### Utilization Report
```sql
-- Device utilization by category
SELECT 
    c.name as category_name,
    COUNT(d.id) as total_devices,
    COUNT(CASE WHEN d.status = 'ASSIGNED' THEN 1 END) as assigned_devices,
    ROUND(
        COUNT(CASE WHEN d.status = 'ASSIGNED' THEN 1 END) * 100.0 / 
        NULLIF(COUNT(d.id), 0), 2
    ) as utilization_percentage,
    COUNT(CASE WHEN d.status = 'IN_REPAIR' THEN 1 END) as repair_devices,
    COUNT(CASE WHEN d.status = 'RETIRED' THEN 1 END) as retired_devices
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
GROUP BY c.id, c.name
ORDER BY utilization_percentage DESC;
```

### Top Users by Device Count
```sql
-- Users with most devices assigned
SELECT 
    u.name,
    u.email,
    u.department,
    COUNT(d.id) as device_count,
    STRING_AGG(c.name, ', ') as device_categories,
    SUM(d.purchase_cost) as total_value
FROM users u
JOIN devices d ON u.id = d.assigned_to AND d.status = 'ASSIGNED'
JOIN categories c ON d.category_id = c.id
GROUP BY u.id, u.name, u.email, u.department
HAVING COUNT(d.id) > 0
ORDER BY device_count DESC
LIMIT 20;
```

---

## 🧹 Maintenance & Cleanup

### Orphaned Records Check
```sql
-- Check for orphaned records
SELECT 'categories' as table_name, COUNT(*) as orphaned_count
FROM categories c
LEFT JOIN devices d ON c.id = d.category_id
WHERE d.id IS NULL

UNION ALL

SELECT 'suppliers' as table_name, COUNT(*) as orphaned_count
FROM suppliers s
LEFT JOIN devices d ON s.id = d.supplier_id
WHERE d.id IS NULL

UNION ALL

SELECT 'users' as table_name, COUNT(*) as orphaned_count
FROM users u
LEFT JOIN devices d ON u.id = d.assigned_to
WHERE d.id IS NULL;
```

### Duplicate Asset IDs Check
```sql
-- Check for duplicate asset IDs
SELECT 
    asset_id,
    COUNT(*) as duplicate_count,
    STRING_AGG(CAST(id AS TEXT), ', ') as device_ids
FROM devices
GROUP BY asset_id
HAVING COUNT(*) > 1;
```

### Invalid Data Check
```sql
-- Check for data integrity issues
SELECT 
    'Invalid purchase dates' as issue,
    COUNT(*) as count
FROM devices
WHERE purchase_date > CURRENT_DATE

UNION ALL

SELECT 
    'Invalid warranty dates' as issue,
    COUNT(*) as count
FROM devices
WHERE warranty_expiry IS NOT NULL AND warranty_expiry < purchase_date

UNION ALL

SELECT 
    'Negative costs' as issue,
    COUNT(*) as count
FROM devices
WHERE purchase_cost < 0

UNION ALL

SELECT 
    'Future created dates' as issue,
    COUNT(*) as count
FROM devices
WHERE created_at > CURRENT_TIMESTAMP;
```

### Cleanup Old History
```sql
-- Remove history older than 2 years (keep only last 1000 records per device)
DELETE FROM device_history 
WHERE id NOT IN (
    SELECT id
    FROM (
        SELECT 
            id,
            ROW_NUMBER() OVER (PARTITION BY device_id ORDER BY performed_at DESC) as rn
        FROM device_history
        WHERE performed_at >= CURRENT_DATE - INTERVAL '2 years'
    ) ranked
    WHERE rn <= 1000
);
```

### Archive Retired Devices
```sql
-- Move retired devices older than 5 years to archive table
CREATE TABLE devices_archive AS
SELECT * FROM devices 
WHERE status = 'RETIRED' 
    AND updated_at < CURRENT_DATE - INTERVAL '5 years';

-- Remove from main table
DELETE FROM devices 
WHERE status = 'RETIRED' 
    AND updated_at < CURRENT_DATE - INTERVAL '5 years'
    AND id IN (SELECT id FROM devices_archive);
```

---

## ⚡ Performance & Optimization

### Query Performance Analysis
```sql
-- Analyze slow queries
SELECT 
    query,
    calls,
    total_time,
    mean_time,
    rows
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;
```

### Index Usage Analysis
```sql
-- Check index usage
SELECT 
    schemaname,
    tablename,
    indexname,
    idx_scan,
    idx_tup_read,
    idx_tup_fetch
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

### Table Size Analysis
```sql
-- Table sizes and row counts
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size,
    n_tup_ins as inserts,
    n_tup_upd as updates,
    n_tup_del as deletes,
    n_live_tup as live_rows,
    n_dead_tup as dead_rows
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### Database Statistics Update
```sql
-- Update table statistics for better query planning
ANALYZE categories;
ANALYZE suppliers;
ANALYZE users;
ANALYZE devices;
ANALYZE device_history;
```

### Vacuum and Reindex
```sql
-- Vacuum tables to reclaim space
VACUUM ANALYZE categories;
VACUUM ANALYZE suppliers;
VACUUM ANALYZE users;
VACUUM ANALYZE devices;
VACUUM ANALYZE device_history;

-- Reindex if needed
REINDEX INDEX CONCURRENTLY devices_pkey;
REINDEX INDEX CONCURRENTLY devices_asset_id_key;
```

---

## 🔍 Advanced Search Queries

### Full Text Search
```sql
-- Full text search across device information
SELECT 
    d.*,
    c.name as category_name,
    s.name as supplier_name,
    u.name as assigned_user,
    ts_rank(
        to_tsvector('english', 
            COALESCE(d.name, '') || ' ' || 
            COALESCE(d.asset_id, '') || ' ' || 
            COALESCE(d.serial_number, '') || ' ' || 
            COALESCE(d.notes, '')
        ), 
        plainto_tsquery('english', ?)
    ) as relevance_score
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
LEFT JOIN users u ON d.assigned_to = u.id
WHERE 
    to_tsvector('english', 
        COALESCE(d.name, '') || ' ' || 
        COALESCE(d.asset_id, '') || ' ' || 
        COALESCE(d.serial_number, '') || ' ' || 
        COALESCE(d.notes, '')
    ) @@ plainto_tsquery('english', ?)
ORDER BY relevance_score DESC;
```

### Complex Filtering
```sql
-- Advanced device filtering with multiple criteria
SELECT 
    d.*,
    c.name as category_name,
    s.name as supplier_name,
    u.name as assigned_user,
    CASE 
        WHEN d.warranty_expiry < CURRENT_DATE THEN 'EXPIRED'
        WHEN d.warranty_expiry BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days' THEN 'EXPIRING_SOON'
        ELSE 'ACTIVE'
    END as warranty_status
FROM devices d
LEFT JOIN categories c ON d.category_id = c.id
LEFT JOIN suppliers s ON d.supplier_id = s.id
LEFT JOIN users u ON d.assigned_to = u.id
WHERE 
    -- Status filter
    (d.status = ANY(?) OR ? IS NULL)
    
    -- Category filter
    AND (d.category_id = ANY(?) OR ? IS NULL)
    
    -- Supplier filter
    AND (d.supplier_id = ANY(?) OR ? IS NULL)
    
    -- Assigned user filter
    AND (d.assigned_to = ANY(?) OR ? IS NULL)
    
    -- Date range filter
    AND (d.purchase_date BETWEEN ? AND ? OR ? IS NULL)
    
    -- Cost range filter
    AND (d.purchase_cost BETWEEN ? AND ? OR ? IS NULL)
    
    -- Warranty status filter
    AND (
        ? = 'ALL' OR
        (? = 'EXPIRED' AND d.warranty_expiry < CURRENT_DATE) OR
        (? = 'EXPIRING_SOON' AND d.warranty_expiry BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days') OR
        (? = 'ACTIVE' AND (d.warranty_expiry IS NULL OR d.warranty_expiry > CURRENT_DATE + INTERVAL '30 days'))
    )
    
    -- Search term filter
    AND (
        ? IS NULL OR
        d.asset_id ILIKE '%' || ? || '%' OR
        d.name ILIKE '%' || ? || '%' OR
        d.serial_number ILIKE '%' || ? || '%' OR
        d.location ILIKE '%' || ? || '%' OR
        d.notes ILIKE '%' || ? || '%'
    )
ORDER BY 
    CASE 
        WHEN ? = 'asset_id' THEN d.asset_id
        WHEN ? = 'name' THEN d.name
        WHEN ? = 'purchase_date' THEN d.purchase_date::TEXT
        WHEN ? = 'purchase_cost' THEN d.purchase_cost::TEXT
        ELSE d.created_at::TEXT
    END
    ?; -- ASC or DESC
```

---

## 📊 Export Queries

### CSV Export - All Devices
```sql
COPY (
    SELECT 
        'Asset ID' as asset_id,
        'Name' as name,
        'Serial Number' as serial_number,
        'Category' as category,
        'Supplier' as supplier,
        'Status' as status,
        'Assigned To' as assigned_to,
        'Location' as location,
        'Purchase Date' as purchase_date,
        'Warranty Expiry' as warranty_expiry,
        'Purchase Cost' as purchase_cost,
        'Notes' as notes
    UNION ALL
    SELECT 
        d.asset_id,
        d.name,
        d.serial_number,
        c.name,
        s.name,
        d.status,
        u.name,
        d.location,
        d.purchase_date,
        d.warranty_expiry,
        d.purchase_cost,
        d.notes
    FROM devices d
    LEFT JOIN categories c ON d.category_id = c.id
    LEFT JOIN suppliers s ON d.supplier_id = s.id
    LEFT JOIN users u ON d.assigned_to = u.id
    ORDER BY d.asset_id
) TO '/tmp/devices_export.csv' WITH CSV HEADER;
```

### CSV Export - Device History
```sql
COPY (
    SELECT 
        'Device Asset ID' as asset_id,
        'Device Name' as device_name,
        'Action' as action,
        'Description' as description,
        'Performed By' as performed_by,
        'Performed At' as performed_at
    UNION ALL
    SELECT 
        d.asset_id,
        d.name,
        dh.action,
        dh.description,
        u.name,
        dh.performed_at
    FROM device_history dh
    JOIN devices d ON dh.device_id = d.id
    LEFT JOIN users u ON dh.performed_by = u.id
    ORDER BY dh.performed_at DESC
) TO '/tmp/device_history_export.csv' WITH CSV HEADER;
```

---

## 🛠️ Utility Queries

### Generate Sample Data
```sql
-- Generate sample devices
INSERT INTO devices (asset_id, name, category_id, supplier_id, status, purchase_date, purchase_cost)
SELECT 
    'DEV' || LPAD(generate_series::TEXT, 4, '0'),
    'Sample Device ' || generate_series,
    (RANDOM() * (SELECT MAX(id) - 1 FROM categories) + 1)::INTEGER,
    (RANDOM() * (SELECT MAX(id) - 1 FROM suppliers) + 1)::INTEGER,
    CASE RANDOM()::INTEGER % 4
        WHEN 0 THEN 'IN_STOCK'
        WHEN 1 THEN 'ASSIGNED'
        WHEN 2 THEN 'IN_REPAIR'
        ELSE 'RETIRED'
    END,
    CURRENT_DATE - (RANDOM() * 365)::INTEGER * INTERVAL '1 day',
    ROUND((RANDOM() * 2000 + 500)::NUMERIC, 2)
FROM generate_series(1, 100);
```

### Reset Database
```sql
-- Reset all data (development only)
TRUNCATE TABLE device_history RESTART IDENTITY CASCADE;
TRUNCATE TABLE devices RESTART IDENTITY CASCADE;
TRUNCATE TABLE users RESTART IDENTITY CASCADE;
TRUNCATE TABLE suppliers RESTART IDENTITY CASCADE;
TRUNCATE TABLE categories RESTART IDENTITY CASCADE;
```

### Database Health Check
```sql
-- Comprehensive health check
SELECT 
    'Database Size' as metric,
    pg_size_pretty(pg_database_size('computer_inventory')) as value
UNION ALL
SELECT 
    'Active Connections' as metric,
    COUNT(*)::TEXT as value
FROM pg_stat_activity 
WHERE state = 'active'
UNION ALL
SELECT 
    'Total Devices' as metric,
    COUNT(*)::TEXT as value
FROM devices
UNION ALL
SELECT 
    'Assigned Devices' as metric,
    COUNT(*)::TEXT as value
FROM devices WHERE status = 'ASSIGNED'
UNION ALL
SELECT 
    'Devices Under Warranty' as metric,
    COUNT(*)::TEXT as value
FROM devices 
WHERE warranty_expiry > CURRENT_DATE
UNION ALL
SELECT 
    'Expiring Soon (30 days)' as metric,
    COUNT(*)::TEXT as value
FROM devices 
WHERE warranty_expiry BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days';
```

---

This comprehensive query documentation provides ready-to-use SQL statements for all aspects of the Computer Inventory Management System, from basic operations to advanced analytics and maintenance tasks.
