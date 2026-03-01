-- ============================================
-- BALIUS Database Schema
-- Run this in MySQL before starting the server
-- ============================================

CREATE DATABASE IF NOT EXISTS balius CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE balius;

-- RDV appointments table
CREATE TABLE IF NOT EXISTS rdvs (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    first_name     VARCHAR(50)  NOT NULL,
    last_name      VARCHAR(50)  NOT NULL,
    phone          VARCHAR(20)  NOT NULL,
    matricule      VARCHAR(50)  NOT NULL,
    model          VARCHAR(30)  NOT NULL,
    motor_type     ENUM('Diesel','Essence') NOT NULL,
    type           TINYINT(1)   DEFAULT 0,   -- 0=pending, 1=confirmed
    description    TEXT,
    date_rdv       DATETIME     NOT NULL,
    poste          ENUM('Fast service','Diagnostics','Engine Replacement','Reclamation') NOT NULL,
    images         JSON,
    disabled_dates JSON,
    created_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Settings (business hours etc.)
CREATE TABLE IF NOT EXISTS settings (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    `key`      VARCHAR(100) UNIQUE NOT NULL,
    value      TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO settings (`key`, value) VALUES
  ('business_hours_start', '09:00'),
  ('business_hours_end',   '17:00');

-- Admins table
CREATE TABLE IF NOT EXISTS admins (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(100) UNIQUE NOT NULL,
    password   VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default admin (email: admin@balius.tn, password: admin123)
INSERT IGNORE INTO admins (email, password)
VALUES ('admin@balius.tn', '$2y$10$IM.vTXihJ8SgeIyKfYpVXu/9MXn5xfL671F7wQ5HeULan.GnMwJSO');
