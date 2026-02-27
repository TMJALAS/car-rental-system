-- Database schema for Cental car rental system

CREATE DATABASE IF NOT EXISTS cental_db;
USE cental_db;

-- Contacts table
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    car_type VARCHAR(255) NOT NULL,
    pickup_location VARCHAR(255) NOT NULL,
    dropoff_location VARCHAR(255),
    pickup_date DATE NOT NULL,
    pickup_time TIME NOT NULL,
    dropoff_date DATE,
    dropoff_time TIME,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cars table (for future use)
CREATE TABLE IF NOT EXISTS cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100),
    price_per_day DECIMAL(10,2),
    image VARCHAR(255),
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample cars
INSERT INTO cars (name, type, price_per_day, image) VALUES
('Mercedes Benz R3', 'Luxury', 99.00, 'img/car-1.png'),
('Toyota Corolla Cross', 'SUV', 128.00, 'img/car-2.png'),
('Tesla Model S Plaid', 'Electric', 170.00, 'img/car-3.png'),
('Hyundai Kona Electric', 'Electric', 187.00, 'img/car-4.png');
