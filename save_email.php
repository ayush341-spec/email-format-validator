<?php
declare(strict_types=1);

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo "Only POST requests are allowed.";
    exit;
}

$email = trim((string) ($_POST["email"] ?? ""));

if ($email === "") {
    echo "Email is required.";
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo "Invalid email format.";
    exit;
}

$status = "valid";
$stmt = mysqli_prepare($conn, "INSERT INTO emails (email, status) VALUES (?, ?)");

if (!$stmt) {
    echo "Unable to prepare the database query.";
    mysqli_close($conn);
    exit;
}

mysqli_stmt_bind_param($stmt, "ss", $email, $status);

if (mysqli_stmt_execute($stmt)) {
    echo "Email saved successfully.";
} else {
    echo "Unable to save email.";
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>
