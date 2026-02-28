<?php
// Database configuration for Cental Car Rental Website
// Using MySQL

class Database {
    private $host = 'localhost';
    private $dbname = 'cental_db';
    private $username = 'root';
    private $password = '';
    private $db;

    public function __construct() {
        $this->connect();
    }

    private function connect() {
        try {
            $dsn = "mysql:host=" . $this->host . ";dbname=" . $this->dbname . ";charset=utf8mb4";
            $this->db = new PDO($dsn, $this->username, $this->password);
            $this->db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            error_log("Database connection failed: " . $e->getMessage());
            throw new Exception("Database connection failed");
        }
    }

    public function insertContact($name, $email, $subject, $message) {
        try {
            $stmt = $this->db->prepare("INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)");
            return $stmt->execute([$name, $email, $subject, $message]);
        } catch (PDOException $e) {
            error_log("Insert contact error: " . $e->getMessage());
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
                $data['car_type'] ?? '',
                $data['pickup_location'] ?? '',
                $data['dropoff_location'] ?? '',
                $data['pickup_date'] ?? '',
                $data['pickup_time'] ?? '',
                $data['dropoff_date'] ?? '',
                $data['dropoff_time'] ?? '',
                $data['name'] ?? '',
                $data['email'] ?? '',
                $data['phone'] ?? ''
            ]);
        } catch (PDOException $e) {
            error_log("Insert booking error: " . $e->getMessage());
            return false;
        }
    }

    public function getContacts() {
        try {
            $stmt = $this->db->query("SELECT * FROM contacts ORDER BY created_at DESC");
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("Get contacts error: " . $e->getMessage());
            return [];
        }
    }

    public function getBookings() {
        try {
            $stmt = $this->db->query("SELECT * FROM bookings ORDER BY created_at DESC");
            return $stmt->fetchAll();
        } catch (PDOException $e) {
            error_log("Get bookings error: " . $e->getMessage());
            return [];
        }
    }
}
?>
