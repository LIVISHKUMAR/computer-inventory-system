-- Insert sample data for demonstration

INSERT INTO categories (name, description) VALUES
('Laptop', 'Portable computers for employees'),
('Desktop', 'Desktop computers and workstations'),
('Monitor', 'Computer monitors and displays'),
('Printer', 'Printing devices and scanners'),
('Mobile', 'Mobile phones and tablets'),
('Server', 'Server equipment and infrastructure'),
('Network', 'Network equipment (routers, switches, etc.)'),
('Other', 'Miscellaneous computer equipment');

INSERT INTO suppliers (name, contact_person, email, phone, address) VALUES
('Dell Technologies', 'John Smith', 'john@dell.com', '555-0101', '123 Dell Way, Austin, TX'),
('HP Inc', 'Sarah Johnson', 'sarah@hp.com', '555-0102', '456 HP Road, Palo Alto, CA'),
('Apple Inc', 'Mike Wilson', 'mike@apple.com', '555-0103', '789 Apple Park, Cupertino, CA'),
('Lenovo', 'Lisa Chen', 'lisa@lenovo.com', '555-0104', '321 Lenovo Blvd, Morrisville, NC'),
('Microsoft', 'David Brown', 'david@microsoft.com', '555-0105', '654 Microsoft Way, Redmond, WA');

INSERT INTO users (name, email, department, position, phone) VALUES
('Alice Johnson', 'alice@company.com', 'IT', 'IT Manager', '555-1001'),
('Bob Smith', 'bob@company.com', 'Sales', 'Sales Representative', '555-1002'),
('Carol Williams', 'carol@company.com', 'Marketing', 'Marketing Manager', '555-1003'),
('David Brown', 'david@company.com', 'Finance', 'Accountant', '555-1004'),
('Emma Davis', 'emma@company.com', 'HR', 'HR Specialist', '555-1005'),
('Frank Miller', 'frank@company.com', 'IT', 'System Administrator', '555-1006'),
('Grace Wilson', 'grace@company.com', 'Operations', 'Operations Manager', '555-1007'),
('Henry Taylor', 'henry@company.com', 'Sales', 'Sales Director', '555-1008');

INSERT INTO devices (
    asset_id, name, serial_number, category_id, supplier_id, status, location, 
    purchase_date, warranty_expiry, purchase_cost, notes
) VALUES
('AST-001', 'Dell Latitude 5420', 'DL5420-001', 1, 1, 'ASSIGNED', 'Office A-101', 
 '2023-01-15', '2025-01-15', 1200.00, 'Assigned to Alice Johnson'),
('AST-002', 'HP EliteBook 840', 'HP840-002', 1, 2, 'ASSIGNED', 'Office A-102', 
 '2023-02-20', '2025-02-20', 1100.00, 'Assigned to Bob Smith'),
('AST-003', 'Apple MacBook Pro', 'MBP-003', 1, 3, 'IN_STOCK', 'Storage Room', 
 '2023-03-10', '2025-03-10', 1800.00, 'Available for assignment'),
('AST-004', 'Lenovo ThinkPad X1', 'LTX1-004', 1, 4, 'FAULTY', 'Repair Shop', 
 '2023-01-25', '2025-01-25', 1400.00, 'Screen replacement needed'),
('AST-005', 'Dell OptiPlex 7090', 'DO7090-005', 2, 1, 'ASSIGNED', 'Office B-201', 
 '2023-04-05', '2025-04-05', 800.00, 'Assigned to Carol Williams'),
('AST-006', 'HP EliteDisplay 27', 'HED27-006', 3, 2, 'IN_STOCK', 'Storage Room', 
 '2023-05-12', '2025-05-12', 300.00, '27-inch monitor'),
('AST-007', 'HP LaserJet Pro', 'HLP-007', 4, 2, 'ASSIGNED', 'Office Common Area', 
 '2023-06-18', '2025-06-18', 250.00, 'Shared printer'),
('AST-008', 'iPhone 14 Pro', 'IP14P-008', 5, 3, 'ASSIGNED', 'Office A-103', 
 '2023-07-22', '2025-07-22', 999.00, 'Assigned to David Brown'),
('AST-009', 'iPad Air', 'IPA-009', 5, 3, 'IN_STOCK', 'Storage Room', 
 '2023-08-15', '2025-08-15', 599.00, 'Tablet for presentations'),
('AST-010', 'Dell PowerEdge R740', 'DPER740-010', 6, 1, 'ASSIGNED', 'Server Room', 
 '2023-09-10', '2025-09-10', 3000.00, 'Production server'),
('AST-011', 'Cisco Catalyst 2960', 'CC2960-011', 7, 5, 'ASSIGNED', 'Network Closet', 
 '2023-10-05', '2025-10-05', 500.00, 'Main network switch'),
('AST-012', 'Microsoft Surface Pro', 'MSP-012', 1, 5, 'DISPOSED', 'Disposal', 
 '2022-12-01', '2024-12-01', 900.00, 'End of life, disposed');

-- Update device assignments
UPDATE devices SET assigned_to_id = 1 WHERE asset_id = 'AST-001';
UPDATE devices SET assigned_to_id = 2 WHERE asset_id = 'AST-002';
UPDATE devices SET assigned_to_id = 3 WHERE asset_id = 'AST-005';
UPDATE devices SET assigned_to_id = 4 WHERE asset_id = 'AST-007';
UPDATE devices SET assigned_to_id = 4 WHERE asset_id = 'AST-008';

-- Insert device history
INSERT INTO device_history (device_id, action, description, performed_by) VALUES
(1, 'CREATED', 'Device added to inventory', 'System'),
(1, 'ASSIGNED', 'Assigned to Alice Johnson', 'System'),
(2, 'CREATED', 'Device added to inventory', 'System'),
(2, 'ASSIGNED', 'Assigned to Bob Smith', 'System'),
(3, 'CREATED', 'Device added to inventory', 'System'),
(4, 'CREATED', 'Device added to inventory', 'System'),
(4, 'MARKED_FAULTY', 'Screen replacement needed', 'System'),
(5, 'CREATED', 'Device added to inventory', 'System'),
(5, 'ASSIGNED', 'Assigned to Carol Williams', 'System'),
(6, 'CREATED', 'Device added to inventory', 'System'),
(7, 'CREATED', 'Device added to inventory', 'System'),
(7, 'ASSIGNED', 'Assigned to Common Area', 'System'),
(8, 'CREATED', 'Device added to inventory', 'System'),
(8, 'ASSIGNED', 'Assigned to David Brown', 'System'),
(9, 'CREATED', 'Device added to inventory', 'System'),
(10, 'CREATED', 'Device added to inventory', 'System'),
(10, 'ASSIGNED', 'Deployed to Server Room', 'System'),
(11, 'CREATED', 'Device added to inventory', 'System'),
(11, 'ASSIGNED', 'Installed in Network Closet', 'System'),
(12, 'CREATED', 'Device added to inventory', 'System'),
(12, 'DISPOSED', 'End of life disposal', 'System');
