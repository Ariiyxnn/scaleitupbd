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

// "phone" holds either an email or a phone number (any country).
$isEmail = (bool)filter_var($phone, FILTER_VALIDATE_EMAIL);
$digits = preg_replace('/\D/', '', $phone);
if ($name === '' || (!$isEmail && strlen($digits) < 8)) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Please add your name and an email or phone number.']); exit; }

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
// WhatsApp link: BD local numbers (01XXXXXXXXX) get 880; numbers typed with + or 00 keep their own country code.
$wa = '';
if (!$isEmail) {
  $intl = $digits;
  if (preg_match('/^\s*00/', $phone)) { $intl = substr($digits, 2); }
  elseif (preg_match('/^01\d{9}$/', $digits)) { $intl = '88' . $digits; }
  elseif (preg_match('/^1\d{9}$/', $digits) && strpos(trim($phone), '+') !== 0) { $intl = '880' . $digits; }
  $wa = 'https://wa.me/' . $intl;
}
$body = "New demo request from scaleitupbd.com\n\n"
      . "Name: $name\n" . ($isEmail ? "Email: $phone\n" : "Phone/WhatsApp: $phone\n") . "Business: $business\nType: $type\n\nMessage:\n$message\n\n"
      . ($isEmail ? "Reply by email: $phone\n" : "Reply on WhatsApp: $wa\n") . "Page: $page\nTime (Dhaka): $when\n";
$headers = "From: ScaleItUp Website <contact@scaleitupbd.com>\r\n"
         . ($isEmail ? "Reply-To: $phone\r\n" : '')
         . "Content-Type: text/plain; charset=UTF-8\r\n";
$sent = @mail($to, $subject, $body, $headers, '-fcontact@scaleitupbd.com');

echo json_encode(['ok'=>true,'mailed'=>(bool)$sent]);
