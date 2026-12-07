<?php
// ScaleItUp BD: receives demo requests from the website popup.
// Emails each request to contact@scaleitupbd.com and keeps a copy in api/leads/leads.csv.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok'=>false,'error'=>'Method not allowed']); exit; }

$raw = file_get_contents('php://input');
$in = json_decode($raw, true);
if (!is_array($in)) { $in = $_POST; }

function clean($v, $max) { $v = trim(strip_tags((string)$v)); $v = preg_replace('/[\r\n\t]+/', ' ', $v); return mb_substr($v, 0, $max); }

// Honeypot: bots fill the hidden "website" field.
if (!empty($in['website'])) { echo json_encode(['ok'=>true]); exit; }

$name     = clean($in['name'] ?? '', 80);
$phone    = clean($in['phone'] ?? '', 30);
$business = clean($in['business'] ?? '', 100);
$type     = clean($in['type'] ?? '', 60);
$message  = clean($in['message'] ?? '', 800);
$page     = clean($in['page'] ?? '', 200);

$digits = preg_replace('/\D/', '', $phone);
if ($name === '' || strlen($digits) < 10) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Please add your name and a valid phone number.']); exit; }

// Simple rate limit: 5 requests per IP per hour.
$dir = __DIR__ . '/leads';
if (!is_dir($dir)) { @mkdir($dir, 0750, true); }
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = $dir . '/rl_' . md5($ip) . '.txt';
$now = time(); $hits = [];
if (is_file($rlFile)) { $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($rlFile))), function($t) use ($now) { return $t > $now - 3600; }); }
if (count($hits) >= 5) { http_response_code(429); echo json_encode(['ok'=>false,'error'=>'Too many requests. Please message us on WhatsApp instead.']); exit; }
$hits[] = $now; @file_put_contents($rlFile, implode(',', $hits));

$tz = new DateTimeZone('Asia/Dhaka');
$when = (new DateTime('now', $tz))->format('Y-m-d H:i');

// Save a copy first, so a lead is never lost even if email fails.
$csv = $dir . '/leads.csv';
$isNew = !is_file($csv);
$fh = @fopen($csv, 'a');
if ($fh) {
  if ($isNew) { fputcsv($fh, ['time','name','phone','business','type','message','page']); }
  fputcsv($fh, [$when, $name, $phone, $business, $type, $message, $page]);
  fclose($fh);
}

$to = 'contact@scaleitupbd.com';
$subject = '=?UTF-8?B?' . base64_encode('New demo request: ' . ($business !== '' ? $business : $name)) . '?=';
$wa = 'https://wa.me/88' . ltrim(substr($digits, -11), '+');
$body = "New demo request from scaleitupbd.com\n\n"
      . "Name: $name\nPhone/WhatsApp: $phone\nBusiness: $business\nType: $type\n\nMessage:\n$message\n\n"
      . "Reply on WhatsApp: $wa\nPage: $page\nTime (Dhaka): $when\n";
$headers = "From: ScaleItUp Website <contact@scaleitupbd.com>\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";
$sent = @mail($to, $subject, $body, $headers, '-fcontact@scaleitupbd.com');

echo json_encode(['ok'=>true,'mailed'=>(bool)$sent]);
