<?php
/* Desa i recupera les respostes dels alumnes en fitxers JSON (dades/<alumne>.json).
   GET  guarda.php?alumne=NOM          -> {"estat": {...}}
   POST guarda.php  {alumne, canvis}   -> {"ok": true}   (canvis: clau => valor | null per esborrar) */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function error($codi, $missatge) {
    http_response_code($codi);
    echo json_encode(['error' => $missatge]);
    exit;
}

// Nom d'alumne -> identificador segur per al nom de fitxer
function identificador($nom) {
    $nom = mb_strtolower(trim((string)$nom), 'UTF-8');
    $nom = strtr($nom, [
        'à' => 'a', 'á' => 'a', 'â' => 'a', 'ä' => 'a', 'è' => 'e', 'é' => 'e', 'ê' => 'e', 'ë' => 'e',
        'ì' => 'i', 'í' => 'i', 'î' => 'i', 'ï' => 'i', 'ò' => 'o', 'ó' => 'o', 'ô' => 'o', 'ö' => 'o',
        'ù' => 'u', 'ú' => 'u', 'û' => 'u', 'ü' => 'u', 'ç' => 'c', 'ñ' => 'n', 'l·l' => 'll',
    ]);
    $nom = preg_replace('/[^a-z0-9]+/', '-', $nom);
    return substr(trim($nom, '-'), 0, 40);
}

$dir = __DIR__ . '/dades';
if (!is_dir($dir)) {
    @mkdir($dir, 0750, true);
}
if (!is_dir($dir) || !is_writable($dir)) {
    error(500, 'No es pot escriure a la carpeta dades');
}
// Impedeix que els fitxers siguin accessibles directament per URL
$htaccess = $dir . '/.htaccess';
if (!file_exists($htaccess)) {
    @file_put_contents($htaccess,
        "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n");
}

$metode = $_SERVER['REQUEST_METHOD'];

if ($metode === 'GET') {
    $id = identificador($_GET['alumne'] ?? '');
    if ($id === '') error(400, 'Falta el nom de l\'alumne');
    $fitxer = "$dir/$id.json";
    $estat = [];
    if (is_file($fitxer)) {
        $llegit = json_decode((string)file_get_contents($fitxer), true);
        if (is_array($llegit)) $estat = $llegit;
    }
    echo json_encode(['estat' => (object)$estat], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($metode === 'POST') {
    $cos = file_get_contents('php://input', false, null, 0, 200001);
    if ($cos === false || strlen($cos) > 200000) error(413, 'Petició massa gran');
    $dades = json_decode($cos, true);
    if (!is_array($dades)) error(400, 'JSON no vàlid');

    $id = identificador($dades['alumne'] ?? '');
    if ($id === '') error(400, 'Falta el nom de l\'alumne');
    $canvis = $dades['canvis'] ?? null;
    if (!is_array($canvis) || count($canvis) > 500) error(400, 'Canvis no vàlids');

    $fitxer = "$dir/$id.json";
    // Límit de fitxers d'alumne per evitar abusos
    if (!is_file($fitxer) && count(glob("$dir/*.json")) >= 2000) error(507, 'Massa alumnes');

    $fp = fopen($fitxer, 'c+');
    if (!$fp) error(500, 'No es pot obrir el fitxer');
    flock($fp, LOCK_EX);
    $estat = json_decode((string)stream_get_contents($fp), true);
    if (!is_array($estat)) $estat = [];

    foreach ($canvis as $clau => $valor) {
        // clau: «<id-pestanya>:<número d'exercici>»
        if (!preg_match('/^[a-z0-9_-]{1,60}:[0-9]{1,4}$/', (string)$clau)) continue;
        if ($valor === null) {
            unset($estat[$clau]);
            continue;
        }
        if (!is_array($valor) || !isset($valor['resp']) || !is_array($valor['resp']) || count($valor['resp']) > 60) continue;
        $resp = [];
        foreach ($valor['resp'] as $r) {
            $resp[] = mb_substr((string)$r, 0, 200, 'UTF-8');
        }
        $estat[$clau] = ['resp' => $resp, 'ok' => !empty($valor['ok'])];
    }
    if (count($estat) > 2000) {
        flock($fp, LOCK_UN); fclose($fp);
        error(413, 'Massa dades');
    }

    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode((object)$estat, JSON_UNESCAPED_UNICODE));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    echo json_encode(['ok' => true]);
    exit;
}

error(405, 'Mètode no permès');
