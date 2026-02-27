<?php
// Database setup script
echo "<h1>Kanyan Car Rental - Database Setup</h1>";

echo "<h2>Step 1: Database Connection Test</h2>";

// Connect without specifying database first
$host = 'localhost';
$user = 'root';
$password = '';

$conn = new mysqli($host, $user, $password);

if ($conn->connect_error) {
    echo "<div style='color: red; padding: 10px; border: 1px solid red; margin: 10px 0;'>";
    echo "<h3>❌ Database Connection Failed</h3>";
    echo "<p>Error: " . $conn->connect_error . "</p>";
    echo "<h4>Troubleshooting Steps:</h4>";
    echo "<ol>";
    echo "<li>Make sure XAMPP is running (Apache and MySQL)</li>";
    echo "<li>Open phpMyAdmin (http://localhost/phpmyadmin)</li>";
    echo "<li>Check if root user exists and password is correct</li>";
    echo "<li>If password is set, update this script with the correct password</li>";
    echo "</ol>";
    echo "<p><strong>Default XAMPP MySQL credentials:</strong></p>";
    echo "<ul>";
    echo "<li>Host: localhost</li>";
    echo "<li>Username: root</li>";
    echo "<li>Password: (empty)</li>";
    echo "</ul>";
    echo "</div>";
    exit;
}

echo "<div style='color: green; padding: 10px; border: 1px solid green; margin: 10px 0;'>";
echo "<h3>✅ MySQL Connection Successful</h3>";
echo "</div>";

// Create database if it doesn't exist
$dbname = 'cental_db';
if ($conn->query("CREATE DATABASE IF NOT EXISTS $dbname") === TRUE) {
    echo "<div style='color: green; padding: 10px; border: 1px solid green; margin: 10px 0;'>";
    echo "<h3>✅ Database '$dbname' created or already exists</h3>";
    echo "</div>";
} else {
    echo "<div style='color: red; padding: 10px; border: 1px solid red; margin: 10px 0;'>";
    echo "<h3>❌ Failed to create database: " . $conn->error . "</h3>";
    echo "</div>";
    exit;
}

// Select the database
$conn->select_db($dbname);

// Set charset
$conn->set_charset("utf8");

echo "<h2>Step 2: Creating Database and Tables</h2>";

// Read the SQL file
$sql = file_get_contents('database_schema.sql');

if (!$sql) {
    echo "<div style='color: red; padding: 10px; border: 1px solid red; margin: 10px 0;'>";
    echo "<h3>❌ Could not read database_schema.sql</h3>";
    echo "</div>";
    exit;
}

// Split into individual statements
$statements = array_filter(array_map('trim', explode(';', $sql)));

$errors = [];
$success = [];

foreach ($statements as $statement) {
    if (!empty($statement)) {
        if ($conn->query($statement) === TRUE) {
            $success[] = "Executed: " . substr($statement, 0, 50) . "...";
        } else {
            $errors[] = "Error executing: " . $conn->error;
        }
    }
}

$conn->close();

echo "<h3>Successful Statements:</h3><ul>";
foreach ($success as $msg) {
    echo "<li style='color: green;'>$msg</li>";
}
echo "</ul>";

if (!empty($errors)) {
    echo "<h3>Errors:</h3><ul>";
    foreach ($errors as $error) {
        echo "<li style='color: red;'>$error</li>";
    }
    echo "</ul>";
} else {
    echo "<div style='color: green; padding: 10px; border: 1px solid green; margin: 10px 0;'>";
    echo "<h3>✅ All database setup completed successfully!</h3>";
    echo "<p>You can now test the application:</p>";
    echo "<ul>";
    echo "<li><a href='test_db.html'>Test Database Connection</a></li>";
    echo "<li><a href='index.html'>Main Website</a></li>";
    echo "<li><a href='admin_dashboard.html'>Admin Dashboard</a></li>";
    echo "</ul>";
    echo "</div>";
}
?>
