
<?php

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

// Enable detailed server-side logging during testing.
// Set to false after successful production testing.
define('GHL_DEBUG', true);

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');

    echo json_encode($body);
    exit;
}

function value_length(string $value): int
{
    return function_exists('mb_strlen')
        ? mb_strlen($value, 'UTF-8')
        : strlen($value);
}

function is_string_list($value): bool
{
    if (!is_array($value)) {
        return false;
    }

    foreach ($value as $item) {
        if (!is_string($item)) {
            return false;
        }
    }

    return true;
}

function get_env_value(string $key): string
{
    $value = getenv($key);

    if ($value === false || trim((string) $value) === '') {
        $value = $_SERVER[$key]
            ?? $_ENV[$key]
            ?? $_SERVER['REDIRECT_' . $key]
            ?? '';
    }

    return trim((string) $value);
}

function ghl_error(
    int $status,
    string $message,
    array $debug = []
): void {

    error_log(
        'GHL CONTACT ERROR: ' .
        json_encode(
            [
                'message' => $message,
                'debug' => $debug,
            ],
            JSON_UNESCAPED_SLASHES |
            JSON_UNESCAPED_UNICODE
        )
    );

    $response = [
        'error' => 'We could not send your enquiry right now. Please try again.',
    ];

    // Never expose internal API response details to website visitors.
    respond($status, $response);
}

// --------------------------------------------------
// 1. Allow POST requests only
// --------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {

    header('Allow: POST');

    respond(405, [
        'error' => 'Method not allowed.',
    ]);
}

// --------------------------------------------------
// 2. Validate content type
// --------------------------------------------------

$contentType = strtolower(
    trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])
);

if ($contentType === 'multipart/form-data') {

    $requiredApplicationFields = [
        'firstName',
        'lastName',
        'email',
        'phone',
        'city',
        'country',
        'address',
        'position',
        'additionalInfo',
        'website',
    ];

    foreach ($requiredApplicationFields as $field) {
        if (!isset($_POST[$field]) || !is_string($_POST[$field])) {
            respond(400, [
                'error' => 'Please complete the application form and try again.',
            ]);
        }
    }

    if (trim($_POST['website']) !== '') {
        respond(200, ['ok' => true]);
    }

    $firstName = trim($_POST['firstName']);
    $lastName = trim($_POST['lastName']);
    $email = strtolower(trim($_POST['email']));
    $phone = trim($_POST['phone']);
    $city = trim($_POST['city']);
    $country = trim($_POST['country']);
    $address = trim($_POST['address']);
    $position = trim($_POST['position']);
    $additionalInfo = trim($_POST['additionalInfo']);
    $allowedPositions = [
        'Project Manager',
        'Graphic Designer',
        'Content Writer',
        'SEO Specialist',
        'Front End Developer',
        'AI Engineer',
    ];

    $validApplication =
        $firstName !== '' &&
        value_length($firstName) <= 100 &&
        $lastName !== '' &&
        value_length($lastName) <= 100 &&
        filter_var($email, FILTER_VALIDATE_EMAIL) !== false &&
        value_length($email) <= 254 &&
        preg_match('/^[+()\d.\-\s]{7,30}$/', $phone) === 1 &&
        $city !== '' &&
        value_length($city) <= 150 &&
        $country !== '' &&
        value_length($country) <= 150 &&
        $address !== '' &&
        value_length($address) <= 500 &&
        in_array($position, $allowedPositions, true) &&
        value_length($additionalInfo) <= 5000;

    if (!$validApplication) {
        respond(400, [
            'error' => 'Please check your details and try again.',
        ]);
    }

    $resume = $_FILES['resume'] ?? null;
    $allowedResumeExtensions = ['pdf', 'doc', 'docx'];
    $resumeExtension = is_array($resume)
        ? strtolower(pathinfo((string) ($resume['name'] ?? ''), PATHINFO_EXTENSION))
        : '';

    if (
        !is_array($resume) ||
        ($resume['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK ||
        !isset($resume['tmp_name'], $resume['name'], $resume['size']) ||
        !is_uploaded_file($resume['tmp_name']) ||
        (int) $resume['size'] <= 0 ||
        (int) $resume['size'] > 10 * 1024 * 1024 ||
        !in_array($resumeExtension, $allowedResumeExtensions, true)
    ) {
        respond(400, [
            'error' => 'Attach one PDF, DOC, or DOCX CV no larger than 10 MB.',
        ]);
    }

    $token = get_env_value('GHL_API_TOKEN');
    $locationId = get_env_value('GHL_LOCATION_ID');

    if ($token === '' || $locationId === '') {
        ghl_error(503, 'GHL credentials are missing.', [
            'token_configured' => $token !== '',
            'location_configured' => $locationId !== '',
        ]);
    }

    if (!function_exists('curl_init')) {
        ghl_error(503, 'PHP cURL extension is not enabled.');
    }

    $resumeMime = function_exists('mime_content_type')
        ? mime_content_type($resume['tmp_name'])
        : 'application/octet-stream';
    $resumeFile = curl_file_create(
        $resume['tmp_name'],
        is_string($resumeMime) ? $resumeMime : 'application/octet-stream',
        basename($resume['name'])
    );
    $uploadCurl = curl_init('https://services.leadconnectorhq.com/medias/upload-file');

    if ($uploadCurl === false) {
        ghl_error(502, 'Unable to initialize GHL resume upload.');
    }

    curl_setopt_array($uploadCurl, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $token,
            'Accept: application/json',
            'Version: 2021-07-28',
        ],
        CURLOPT_POSTFIELDS => [
            'locationId' => $locationId,
            'file' => $resumeFile,
        ],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 15,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_FOLLOWLOCATION => false,
    ]);

    $uploadResponse = curl_exec($uploadCurl);
    $uploadInfo = curl_getinfo($uploadCurl);
    $uploadError = curl_error($uploadCurl);
    $uploadStatus = (int) ($uploadInfo['http_code'] ?? 0);
    curl_close($uploadCurl);

    if ($uploadResponse === false || $uploadStatus < 200 || $uploadStatus >= 300) {
        ghl_error(502, 'GHL rejected the resume upload.', [
            'ghl_http_status' => $uploadStatus,
            'curl_error' => $uploadError,
        ]);
    }

    $uploadData = json_decode($uploadResponse, true);
    if (isset($uploadData['data']) && is_array($uploadData['data'])) {
        $uploadData = $uploadData['data'];
    }
    $resumeUrl = is_array($uploadData)
        ? ($uploadData['url'] ?? $uploadData['fileUrl'] ?? $uploadData['uploadedFileUrl'] ?? '')
        : '';

    if (!is_string($resumeUrl) || $resumeUrl === '') {
        ghl_error(502, 'GHL did not return a resume URL.');
    }

    $applicationPayload = [
        'locationId' => $locationId,
        'tags' => ['career-application'],
        'firstName' => $firstName,
        'lastName' => $lastName,
        'email' => $email,
        'phone' => $phone,
        'city' => $city,
        'country' => $country,
        'address1' => $address,
        'customFields' => [
            [
                'id' => '8gsdhktKzE6iDdxtiQ27',
                'value' => $position,
            ],
            [
                'id' => '9rPbEWBAi9zoskNy9TqP',
                'value' => $additionalInfo,
            ],
            [
                'id' => 'ai84iUZYwiRJkfJf0Cis',
                'value' => $resumeUrl,
            ],
        ],
    ];
    $applicationJson = json_encode(
        $applicationPayload,
        JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
    );

    if ($applicationJson === false) {
        ghl_error(500, 'Unable to encode GHL application request.');
    }

    $contactCurl = curl_init('https://services.leadconnectorhq.com/contacts/');
    if ($contactCurl === false) {
        ghl_error(502, 'Unable to initialize GHL application request.');
    }

    curl_setopt_array($contactCurl, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $token,
            'Content-Type: application/json',
            'Accept: application/json',
            'Version: 2021-07-28',
        ],
        CURLOPT_POSTFIELDS => $applicationJson,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 15,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_FOLLOWLOCATION => false,
    ]);

    $contactResponse = curl_exec($contactCurl);
    $contactInfo = curl_getinfo($contactCurl);
    $contactError = curl_error($contactCurl);
    $contactStatus = (int) ($contactInfo['http_code'] ?? 0);
    curl_close($contactCurl);

    if ($contactResponse === false || $contactStatus < 200 || $contactStatus >= 300) {
        ghl_error(502, 'GHL rejected the application.', [
            'ghl_http_status' => $contactStatus,
            'curl_error' => $contactError,
        ]);
    }

    respond(200, ['ok' => true]);
}

if ($contentType !== 'application/json') {

    respond(400, [
        'error' => 'Please submit the enquiry form and try again.',
    ]);
}

// --------------------------------------------------
// 3. Read JSON request
// --------------------------------------------------

$rawInput = file_get_contents('php://input');

$payload = json_decode($rawInput, true);

if (json_last_error() !== JSON_ERROR_NONE || !is_array($payload)) {

    respond(400, [
        'error' => 'The enquiry could not be read. Please try again.',
    ]);
}

// --------------------------------------------------
// 4. Validate required form fields
// --------------------------------------------------

$requiredStringFields = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'company',
    'referralSource',
    'projectDetails',
    'website',
];

foreach ($requiredStringFields as $field) {

    if (
        !isset($payload[$field]) ||
        !is_string($payload[$field])
    ) {

        respond(400, [
            'error' => 'Please complete the enquiry form and try again.',
        ]);
    }
}

if (
    !isset($payload['serviceAreas'], $payload['engagements']) ||
    !is_string_list($payload['serviceAreas']) ||
    !is_string_list($payload['engagements'])
) {

    respond(400, [
        'error' => 'Please complete the enquiry form and try again.',
    ]);
}

// --------------------------------------------------
// 5. Honeypot spam protection
// --------------------------------------------------

if (trim($payload['website']) !== '') {

    respond(200, [
        'ok' => true,
    ]);
}

// --------------------------------------------------
// 6. Allowed form options
// --------------------------------------------------

$allowedServiceAreas = [
    'AI & Business Automation',
    'Custom Software Development',
    'Dedicated Development Teams',
    'Healthcare Technology & Operations',
    'Ecommerce Development',
    'Digital Marketing & Automation',
];

$allowedEngagements = [
    'Individual specialists',
    'Dedicated team',
    'Managed service',
    'Fixed-scope project',
];

$allowedReferralSources = [
    '',
    'Google Search',
    'Referral',
    'LinkedIn',
    'Social Media',
    'Existing Client',
    'Other',
];

// --------------------------------------------------
// 7. Validate service areas
// --------------------------------------------------

$validServiceAreas = count($payload['serviceAreas']) > 0;

foreach ($payload['serviceAreas'] as $area) {

    if (!in_array($area, $allowedServiceAreas, true)) {

        $validServiceAreas = false;
        break;
    }
}

// --------------------------------------------------
// 8. Validate engagements
// --------------------------------------------------

$validEngagements = count($payload['engagements']) > 0;

foreach ($payload['engagements'] as $engagement) {

    if (!in_array($engagement, $allowedEngagements, true)) {

        $validEngagements = false;
        break;
    }
}

// --------------------------------------------------
// 9. Sanitize form values
// --------------------------------------------------

$firstName = trim($payload['firstName']);
$lastName = trim($payload['lastName']);
$email = strtolower(trim($payload['email']));
$phone = trim($payload['phone']);
$company = trim($payload['company']);
$referralSource = trim($payload['referralSource']);
$projectDetails = trim($payload['projectDetails']);

// --------------------------------------------------
// 10. Validate submission
// --------------------------------------------------

$validSubmission =
    $firstName !== '' &&
    value_length($firstName) <= 100 &&

    $lastName !== '' &&
    value_length($lastName) <= 100 &&

    filter_var($email, FILTER_VALIDATE_EMAIL) !== false &&
    value_length($email) <= 254 &&

    preg_match('/^[+()\d.\-\s]{7,30}$/', $phone) === 1 &&

    $company !== '' &&
    value_length($company) <= 200 &&

    in_array($referralSource, $allowedReferralSources, true) &&

    value_length($projectDetails) <= 5000 &&

    $validServiceAreas &&
    $validEngagements;

if (!$validSubmission) {

    respond(400, [
        'error' => 'Please check your details and selections, then try again.',
    ]);
}

// --------------------------------------------------
// 11. Read GHL credentials from cPanel environment
// --------------------------------------------------

$token = get_env_value('GHL_API_TOKEN');
$locationId = get_env_value('GHL_LOCATION_ID');

if ($token === '' || $locationId === '') {

    ghl_error(503, 'GHL credentials are missing.', [
        'token_configured' => $token !== '',
        'location_configured' => $locationId !== '',
    ]);
}

// --------------------------------------------------
// 12. Check PHP cURL support
// --------------------------------------------------

if (!function_exists('curl_init')) {

    ghl_error(503, 'PHP cURL extension is not enabled.');
}

// --------------------------------------------------
// 13. Prepare GHL contact payload
// --------------------------------------------------

$ghlPayload = [
    'locationId' => $locationId,

    'tags' => [
        'contact-us',
    ],

    'firstName' => $firstName,
    'lastName' => $lastName,
    'email' => $email,
    'phone' => $phone,

    'companyName' => $company,

    'customFields' => [

        [
            'id' => 'oy1NKNIhHa7UL0vJb607',
            'value' => implode(', ', $payload['serviceAreas']),
        ],

        [
            'id' => '851GVosWT2sQ1mnsJMq5',
            'value' => implode(', ', $payload['engagements']),
        ],

        [
            'id' => 'O6PGENoT22ExkzCg6G1F',
            'value' => $company,
        ],

        [
            'id' => '0B4AW8emqF6ott77DjyO',
            'value' => $referralSource,
        ],

        [
            'id' => 'R12pmQol2pFhFcVd9Nez',
            'value' => $projectDetails,
        ],

    ],
];

$encodedPayload = json_encode(
    $ghlPayload,
    JSON_UNESCAPED_SLASHES |
    JSON_UNESCAPED_UNICODE
);

if ($encodedPayload === false) {

    ghl_error(500, 'Unable to encode GHL request.', [
        'json_error' => json_last_error_msg(),
    ]);
}

// --------------------------------------------------
// 14. GHL API endpoint
// --------------------------------------------------

$apiUrl = 'https://services.leadconnectorhq.com/contacts/';

$curl = curl_init($apiUrl);

if ($curl === false) {

    ghl_error(502, 'Unable to initialize cURL.');
}

// --------------------------------------------------
// 15. Configure cURL request
// --------------------------------------------------

$optionsConfigured = curl_setopt_array($curl, [

    CURLOPT_POST => true,

    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $token,
        'Content-Type: application/json',
        'Accept: application/json',
        'Version: 2021-07-28',
    ],

    CURLOPT_POSTFIELDS => $encodedPayload,

    CURLOPT_RETURNTRANSFER => true,

    CURLOPT_CONNECTTIMEOUT => 15,

    CURLOPT_TIMEOUT => 30,

    CURLOPT_SSL_VERIFYPEER => true,

    CURLOPT_SSL_VERIFYHOST => 2,

    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,

    CURLOPT_FOLLOWLOCATION => false,

]);

if (!$optionsConfigured) {

    curl_close($curl);

    ghl_error(502, 'Unable to configure cURL.');
}

// --------------------------------------------------
// 16. Execute GHL API request
// --------------------------------------------------

$ghlResponse = curl_exec($curl);

$curlError = curl_error($curl);
$curlErrno = curl_errno($curl);

$curlInfo = curl_getinfo($curl);

$status = (int) ($curlInfo['http_code'] ?? 0);

curl_close($curl);

// --------------------------------------------------
// 17. Handle cURL connection errors
// --------------------------------------------------

if ($ghlResponse === false) {

    ghl_error(502, 'Unable to connect to GHL API.', [

        'curl_errno' => $curlErrno,

        'curl_error' => $curlError,

        'ghl_http_status' => $status,

        'total_time' => $curlInfo['total_time'] ?? null,

    ]);
}

// --------------------------------------------------
// 18. Decode GHL response
// --------------------------------------------------

$ghlDecodedResponse = json_decode($ghlResponse, true);

$ghlResponseBody = is_array($ghlDecodedResponse)
    ? $ghlDecodedResponse
    : $ghlResponse;

// --------------------------------------------------
// 19. Handle GHL API errors
// --------------------------------------------------

if ($status < 200 || $status >= 300) {

    ghl_error(502, 'GHL API rejected the contact request.', [

        'ghl_http_status' => $status,

        'curl_errno' => $curlErrno,

        'total_time' => $curlInfo['total_time'] ?? null,

        'ghl_response' => $ghlResponseBody,

    ]);
}

// --------------------------------------------------
// 20. Verify successful response
// --------------------------------------------------

if (!is_array($ghlDecodedResponse)) {

    ghl_error(502, 'GHL returned an unexpected response.', [

        'ghl_http_status' => $status,

        'response_type' => 'Invalid JSON',

    ]);
}

// --------------------------------------------------
// 21. Contact successfully created Ankit
// --------------------------------------------------

respond(200, [
    'ok' => true,
]);
