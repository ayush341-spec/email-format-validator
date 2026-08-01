<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple Email Validator</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-12 col-md-8 col-lg-6">
                <div class="validator-box">
                    <h1>Email Validator</h1>
                    <p class="text-muted text-center mb-4">Enter an email address to check its format.</p>

                    <label for="email" class="form-label">Email Address</label>
                    <input type="text" id="email" class="form-control" placeholder="example@gmail.com" autocomplete="email">

                    <div class="form-text mt-2">
                        <strong>Format:</strong> username@domain.com<br>
                        Example: student@gmail.com
                    </div>

                    <button id="validateBtn" class="btn btn-primary w-100 mt-3">Validate Email</button>
                    <div id="result" class="mt-3" aria-live="polite"></div>
                </div>
            </div>
        </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="script.js"></script>
</body>
</html>
