<?php
header('Content-Type: application/json');
function out($ok){ echo json_encode(['ok'=>$ok]); exit; }
$to = 'metalcoatingsales@awtadgroup.net';   // where quote requests go
if ($_SERVER['REQUEST_METHOD']!=='POST' || !empty($_POST['website'])) out(false);
$v = fn($k)=>trim(str_replace(["\r","\0"],'',$_POST[$k] ?? ''));
$email = filter_var($v('email'), FILTER_VALIDATE_EMAIL);
if (!$email || !$v('name') || !$v('phone') || !$v('message')) out(false);
$body='';
foreach (['name','company','email','phone','service','message'] as $k) $body.=ucfirst($k).': '.$v($k)."\n";
$b = md5(uniqid());
$host = preg_replace('/[^a-z0-9.\-]/i','',preg_replace('/^www\./','',$_SERVER['SERVER_NAME']));
$head = "From: website@$host\r\nReply-To: $email\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=$b";
$msg = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n$body\r\n";
$f = $_FILES['file'] ?? null;
if ($f && $f['error']!==4) {
  $n = preg_replace('/[^\w.\-]/','_',basename($f['name']));
  if ($f['error'] || $f['size']>5e6 || !preg_match('/\.(pdf|dwg|dxf|xlsx?|jpe?g|png)$/i',$n)) out(false);
  $msg .= "--$b\r\nContent-Type: application/octet-stream; name=\"$n\"\r\nContent-Disposition: attachment; filename=\"$n\"\r\nContent-Transfer-Encoding: base64\r\n\r\n".chunk_split(base64_encode(file_get_contents($f['tmp_name'])));
}
out(mail($to,'Website quote request',$msg."--$b--",$head));
