<?php
// Waitlist signup: stores the email outside public_html and sends a notification.
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const NOTIFY = 'pedromramon03@gmail.com';
const SENDER = 'no-reply@bakewithdot.com';

function reply(int $code, array $data): never
{
    http_response_code($code);
    echo json_encode($data);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'Method not allowed.']);
}
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    reply(200, ['ok' => true]); // honeypot
}

$email = mb_strtolower(trim((string) ($_POST['email'] ?? '')));
$name = trim(preg_replace('/[\x00-\x1F\x7F]/u', '', (string) ($_POST['name'] ?? '')) ?? '');
$name = mb_substr($name, 0, 60);
if ($email === '' || mb_strlen($email) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(422, ['ok' => false, 'error' => "That email doesn't look right."]);
}

$dir = dirname(__DIR__) . '/private';
if (!is_dir($dir)) {
    @mkdir($dir, 0700, true);
}

// Rate limit: 5 per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'none';
$limitFile = $dir . '/limit_' . hash('sha256', $ip) . '.txt';
$now = time();
$hits = is_file($limitFile) ? array_filter(array_map('intval', file($limitFile) ?: []), static fn ($t) => $t > $now - 3600) : [];
if (count($hits) >= 5) {
    reply(429, ['ok' => false, 'error' => 'Too many tries. Please wait a bit.']);
}
$hits[] = $now;
@file_put_contents($limitFile, implode("\n", $hits));

$csv = $dir . '/waitlist.csv';
$existing = is_file($csv) ? (string) file_get_contents($csv) : '';
if (str_contains($existing, ',' . $email . ',') || str_contains($existing, '"' . $email . '"')) {
    reply(200, ['ok' => true]); // already on the list
}
$fh = @fopen($csv, 'ab');
if (!$fh) {
    reply(500, ['ok' => false, 'error' => 'Something went wrong. Please try again.']);
}
if ($existing === '') {
    fputcsv($fh, ['date_utc', 'email', 'name']);
}
$safe = static fn (string $v): string => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v;
fputcsv($fh, [gmdate('Y-m-d H:i'), $email, $safe($name)]);
fclose($fh);

@mail(
    NOTIFY,
    'New Bake with Dot signup',
    "New waitlist signup on bakewithdot.com\n\nEmail: {$email}\nName: " . ($name !== '' ? $name : '-') . "\n",
    implode("\r\n", ['From: Bake with Dot <' . SENDER . '>', 'Content-Type: text/plain; charset=UTF-8']),
    '-f' . SENDER
);

reply(200, ['ok' => true]);
