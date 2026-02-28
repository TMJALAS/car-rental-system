<?php
// Set CORS headers first - before any output
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS, GET');
header('Access-Control-Allow-Headers: Content-Type, Accept, X-Requested-With');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only allow POST and GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed. Only POST is allowed.']);
    exit;
}

try {
    require_once 'database.php';

    // Create database instance
    $db = new Database();

    // Get POST data - handle both $_POST and php://input for robust parsing
    $postData = [];
    
    // Try to get data from $_POST first
    if (!empty($_POST)) {
        $postData = $_POST;
    } else {
        // Parse from php://input for cases where $_POST is empty
        $rawInput = file_get_contents('php://input');
        if ($rawInput) {
            parse_str($rawInput, $postData);
        }
    }

    $name = trim($postData['name'] ?? '');
    $email = trim($postData['email'] ?? '');
    $subject = trim($postData['subject'] ?? '');
    $message = trim($postData['message'] ?? '');

    // Validation
    $errors = [];

    if (empty($name)) {
        $errors[] = 'Name is required';
    }

    if (empty($email)) {
        $errors[] = 'Email is required';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Invalid email format';
    }

    if (empty($subject)) {
        $errors[] = 'Subject is required';
    }

    if (empty($message)) {
        $errors[] = 'Message is required';
    }

    if (!empty($errors)) {
        echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
        exit;
    }

    // Insert into database
    if ($db->insertContact($name, $email, $subject, $message)) {
        echo json_encode(['success' => true, 'message' => 'Thank you for your message! We will get back to you soon.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Sorry, there was an error saving your message. Please try again.']);
    }
} catch (Exception $e) {
    error_log("Contact form error: " . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Server error. Please try again later.']);
}
?>
