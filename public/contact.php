<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed.',
    ]);
    exit;
}

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody ?: '', true);

if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request payload. Please try submitting the form again.',
    ]);
    exit;
}

// Honeypot check: silently succeed if a bot fills the hidden field
if (!empty($payload['website'])) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for reaching out to Kolekt Systems Limited. Your inquiry has been received.',
    ]);
    exit;
}

$cleanLine = static function ($value): string {
    return trim(preg_replace('/[\r\n]+/', ' ', (string) $value));
};

$fullName    = $cleanLine($payload['fullName'] ?? '');
$email       = $cleanLine($payload['email'] ?? '');
$companyName = $cleanLine($payload['companyName'] ?? '');
$subject     = $cleanLine($payload['subject'] ?? '');
$message     = trim((string) ($payload['message'] ?? ''));

$errors = [];

if (mb_strlen($fullName) < 2) {
    $errors['fullName'] = 'Please enter your full name.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address.';
}
if ($companyName === '') {
    $errors['companyName'] = 'Please enter your company or organisation name.';
}
if (mb_strlen($subject) < 3) {
    $errors['subject'] = 'Please enter a subject.';
}
if (mb_strlen($message) < 15) {
    $errors['message'] = 'Please provide at least 15 characters in your message.';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please correct the highlighted fields and try again.',
        'errors'  => $errors,
    ]);
    exit;
}

$recipient   = 'business@kolekt.ng';
$fromAddress = 'noreply@kolekt.ng';
$mailSubject = '[Kolekt Website] ' . $subject;

$bodyLines = [
    'New inquiry submitted via the Kolekt Systems Limited website:',
    '',
    'Full Name:    ' . $fullName,
    'Email:        ' . $email,
    'Organisation: ' . $companyName,
    'Subject:      ' . $subject,
    'Submitted At: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    '',
    'Message:',
    '----------------------------------------',
    $message,
    '----------------------------------------',
];

$mailBody = implode("\r\n", $bodyLines);

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Kolekt Systems Limited Website <' . $fromAddress . '>',
    'Reply-To: ' . $fullName . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
]);

$sent = @mail($recipient, $mailSubject, $mailBody, $headers, '-f' . $fromAddress);

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'We could not deliver your message right now. Please email business@kolekt.ng directly.',
    ]);
    exit;
}

http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => 'Thank you for reaching out to Kolekt Systems Limited. Your inquiry has been received and our team will respond promptly.',
]);
