<?php
// Database configuration for Cental Car Rental Website
// Using SQLite for simplicity - no additional server setup required

class Database {
    private $db;

    public function __construct() {
        $this->connect();
        $this->createTables();
    }

    private function connect() {
        try {
            $this->db = new PDO('sqlite:cental.db');
            $this->db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            die("Database connection failed: " . $e->getMessage());
        }
    }

    private function createTables() {
        // Create contacts table
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ");

        // Create bookings table
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS bookings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                car_type TEXT NOT NULL,
                pickup_location TEXT NOT NULL,
                dropoff_location TEXT,
                pickup_date DATE NOT NULL,
                pickup_time TIME NOT NULL,
                dropoff_date DATE,
                dropoff_time TIME,
                name TEXT,
                email TEXT,
                phone TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ");
    }

    public function insertContact($name, $email, $subject, $message) {
        try {
            $stmt = $this->db->prepare("INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)");
            return $stmt->execute([$name, $email, $subject, $message]);
        } catch (PDOException $e) {
            return false;
        }
    }

    public function insertBooking($data) {
        try {
            $stmt = $this->db->prepare("
                INSERT INTO bookings (car_type, pickup_location, dropoff_location, pickup_date, pickup_time, dropoff_date, dropoff_time, name, email, phone)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            return $stmt->execute([
                $data['car_type'],
                $data['pickup_location'],
                $data['dropoff_location'],
                $data['pickup_date'],
                $data['pickup_time'],
                $data['dropoff_date'],
                $data['dropoff_time'],
                $data['name'],
                $data['email'],
                $data['phone']
            ]);
        } catch (PDOException $e) {
            return false;
        }
    }

    public function getContacts() {
        try {
            $stmt = $this->db->query("SELECT * FROM contacts ORDER BY created_at DESC");
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            return [];
        }
    }

    public function getBookings() {
        try {
            $stmt = $this->db->query("SELECT * FROM bookings ORDER BY created_at DESC");
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            return [];
        }
    }
}

// Initialize database
$db = new Database();
?>
