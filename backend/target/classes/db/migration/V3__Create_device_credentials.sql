-- Device Credentials table (encrypted credentials per device)
CREATE TABLE device_credentials (
    id BIGSERIAL PRIMARY KEY,
    device_id BIGINT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    label VARCHAR(100) NOT NULL,
    username VARCHAR(200),
    password_enc TEXT,
    url TEXT,
    notes_enc TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_device_credentials_device_label UNIQUE (device_id, label)
);

CREATE INDEX idx_device_credentials_device_id ON device_credentials(device_id);

CREATE TRIGGER update_device_credentials_updated_at BEFORE UPDATE ON device_credentials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
