<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

$products = [
    ['id' => 'everyday-tote', 'name' => 'The Everyday Tote', 'category' => 'Tote', 'price' => 68, 'compareAt' => 82, 'image' => 'static/images/products/categories/download.jpeg', 'color' => 'Warm caramel', 'badge' => 'Bestseller', 'description' => 'Room for the day, and then some.'],
    ['id' => 'soft-structure', 'name' => 'Soft Structure Bag', 'category' => 'Shoulder', 'price' => 74, 'compareAt' => null, 'image' => 'static/images/products/categories/images (6).jpeg', 'color' => 'Soft sand', 'badge' => 'Just in', 'description' => 'A polished shape with an easy feel.'],
    ['id' => 'pink-hour', 'name' => 'The Pink Hour', 'category' => 'Crossbody', 'price' => 59, 'compareAt' => null, 'image' => 'static/images/products/categories/download (2).jpeg', 'color' => 'Petal pink', 'badge' => null, 'description' => 'A little color for every kind of day.'],
    ['id' => 'city-crossbody', 'name' => 'City Sidekick', 'category' => 'Crossbody', 'price' => 64, 'compareAt' => 78, 'image' => 'static/images/products/categories/images (14).jpeg', 'color' => 'Ink print', 'badge' => 'A favorite', 'description' => 'Hands-free plans start right here.'],
    ['id' => 'weekender-tote', 'name' => 'The Little Weekender', 'category' => 'Tote', 'price' => 88, 'compareAt' => null, 'image' => 'static/images/products/categories/images (1).jpeg', 'color' => 'Heritage check', 'badge' => null, 'description' => 'Your plus-one for a change of plans.'],
    ['id' => 'after-hours', 'name' => 'After Hours', 'category' => 'Shoulder', 'price' => 79, 'compareAt' => null, 'image' => 'static/images/products/dark-collection/download (10).jpeg', 'color' => 'Classic black', 'badge' => 'Bestseller', 'description' => 'A little dressed up, a lot like you.'],
    ['id' => 'daylight-carryall', 'name' => 'Daylight Carryall', 'category' => 'Tote', 'price' => 96, 'compareAt' => null, 'image' => 'static/images/products/dark-collection/images (5).jpeg', 'color' => 'Midnight', 'badge' => null, 'description' => 'A modern classic with room to roam.'],
    ['id' => 'weekend-mini', 'name' => 'The Weekend Mini', 'category' => 'Mini', 'price' => 48, 'compareAt' => null, 'image' => 'static/images/products/categories/images (14).jpeg', 'color' => 'Rose print', 'badge' => 'Just in', 'description' => 'Small bag, big plans.'],
    ['id' => 'everywhere-bag', 'name' => 'The Everywhere Bag', 'category' => 'Shoulder', 'price' => 82, 'compareAt' => 95, 'image' => 'static/images/products/white-product/images (3).jpeg', 'color' => 'Mushroom', 'badge' => 'A favorite', 'description' => 'Your everyday, with a little extra polish.'],
    ['id' => 'market-day', 'name' => 'Market Day Tote', 'category' => 'Tote', 'price' => 72, 'compareAt' => null, 'image' => 'static/images/products/categories/images (6).jpeg', 'color' => 'Natural taupe', 'badge' => null, 'description' => 'Made for the long way home.'],
    ['id' => 'little-black-bag', 'name' => 'Little Black Bag', 'category' => 'Mini', 'price' => 54, 'compareAt' => null, 'image' => 'static/images/products/dark-collection/download (10).jpeg', 'color' => 'Black', 'badge' => null, 'description' => 'Just the essentials, beautifully kept.'],
    ['id' => 'daily-crossbody', 'name' => 'Daily Crossbody', 'category' => 'Crossbody', 'price' => 62, 'compareAt' => null, 'image' => 'static/images/products/categories/download (2).jpeg', 'color' => 'Blush', 'badge' => null, 'description' => 'A hands-free favorite in a lovely shade.'],
];

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? 'products';

if ($method === 'GET' && $action === 'products') {
    respond(200, ['products' => $products]);
}

if ($method !== 'POST' || $action !== 'checkout') {
    header('Allow: GET, POST');
    respond(405, ['error' => 'This API action is not available.']);
}

$input = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($input)) {
    respond(400, ['error' => 'Please check the submitted order details and try again.']);
}

$customer = $input['customer'] ?? null;
$items = $input['items'] ?? null;
if (!is_array($customer) || !is_array($items) || count($items) === 0 || count($items) > 50) {
    respond(422, ['error' => 'Your bag is empty or the order details are incomplete.']);
}

$fields = ['name' => 100, 'email' => 254, 'address' => 200, 'city' => 100, 'postalCode' => 20, 'country' => 80];
$cleanCustomer = [];
foreach ($fields as $field => $maxLength) {
    $value = $customer[$field] ?? null;
    if (!is_string($value)) {
        respond(422, ['error' => 'Please complete every field in the delivery form.']);
    }

    $value = trim($value);
    if ($value === '' || strlen($value) > $maxLength) {
        respond(422, ['error' => 'Please check the delivery details and try again.']);
    }
    $cleanCustomer[$field] = $value;
}

if (!filter_var($cleanCustomer['email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, ['error' => 'Please enter a valid email address.']);
}

$productById = [];
foreach ($products as $product) {
    $productById[$product['id']] = $product;
}

$orderItems = [];
$subtotalCents = 0;
foreach ($items as $item) {
    if (!is_array($item) || !isset($item['id'], $item['quantity'])) {
        respond(422, ['error' => 'One of the items in your bag is invalid.']);
    }

    $id = $item['id'];
    $quantity = filter_var($item['quantity'], FILTER_VALIDATE_INT);
    if (!is_string($id) || !isset($productById[$id]) || $quantity === false || $quantity < 1 || $quantity > 99) {
        respond(422, ['error' => 'One of the items in your bag is no longer available.']);
    }

    $product = $productById[$id];
    $subtotalCents += (int) round($product['price'] * 100) * $quantity;
    $orderItems[] = [
        'id' => $product['id'],
        'name' => $product['name'],
        'unitPrice' => $product['price'],
        'quantity' => $quantity,
    ];
}

$shippingCents = $subtotalCents >= 7500 ? 0 : 695;
$order = [
    'id' => strtoupper(bin2hex(random_bytes(4))),
    'createdAt' => gmdate('c'),
    'customer' => $cleanCustomer,
    'items' => $orderItems,
    'subtotal' => $subtotalCents / 100,
    'shipping' => $shippingCents / 100,
    'total' => ($subtotalCents + $shippingCents) / 100,
];

$dataDirectory = __DIR__ . DIRECTORY_SEPARATOR . 'data';
if (!is_dir($dataDirectory) && !mkdir($dataDirectory, 0750, true) && !is_dir($dataDirectory)) {
    error_log('Pursey checkout could not create the order storage directory.');
    respond(500, ['error' => 'We could not save your order right now. Please try again.']);
}

$storagePath = $dataDirectory . DIRECTORY_SEPARATOR . 'orders.json';
$storage = fopen($storagePath, 'c+');
if ($storage === false || !flock($storage, LOCK_EX)) {
    if (is_resource($storage)) {
        fclose($storage);
    }
    error_log('Pursey checkout could not lock the order storage file.');
    respond(500, ['error' => 'We could not save your order right now. Please try again.']);
}

$contents = stream_get_contents($storage);
$orders = $contents === '' ? [] : json_decode($contents, true);
if (!is_array($orders)) {
    flock($storage, LOCK_UN);
    fclose($storage);
    error_log('Pursey checkout found invalid order storage data.');
    respond(500, ['error' => 'We could not save your order right now. Please try again.']);
}

$orders[] = $order;
$encodedOrders = json_encode($orders, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
if ($encodedOrders === false || !rewind($storage) || !ftruncate($storage, 0) || fwrite($storage, $encodedOrders) === false) {
    flock($storage, LOCK_UN);
    fclose($storage);
    error_log('Pursey checkout failed while writing an order.');
    respond(500, ['error' => 'We could not save your order right now. Please try again.']);
}

flock($storage, LOCK_UN);
fclose($storage);

respond(201, ['orderId' => $order['id'], 'subtotal' => $order['subtotal'], 'shipping' => $order['shipping'], 'total' => $order['total']]);
