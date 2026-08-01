$(document).ready(function () {
    $("#validateBtn").click(function () {
        let email = $("#email").val();
        let errors = [];

        if (email.trim() === "") {
            errors.push("Email address is required.");
        } else {
            if (email !== email.trim()) {
                errors.push("Remove spaces from the beginning or end.");
            }

            if (/\s/.test(email)) {
                errors.push("Email cannot contain spaces.");
            }

            let atCount = (email.match(/@/g) || []).length;

            if (atCount === 0) {
                errors.push("Missing '@' symbol. Example: student@gmail.com");
            }

            if (atCount > 1) {
                errors.push("Email can contain only one '@' symbol.");
            }

            if (atCount === 1) {
                let parts = email.split("@");
                let username = parts[0];
                let domain = parts[1];

                if (username === "") {
                    errors.push("Username is missing before '@'.");
                }

                if (username.startsWith(".") || username.endsWith(".")) {
                    errors.push("Username cannot start or end with a dot.");
                }

                if (username.includes("..")) {
                    errors.push("Username cannot contain consecutive dots.");
                }

                if (domain === "") {
                    errors.push("Domain is missing after '@'.");
                } else {
                    if (!domain.includes(".")) {
                        errors.push("Domain extension is missing. Example: gmail.com");
                    }

                    if (domain.startsWith(".") || domain.endsWith(".")) {
                        errors.push("Domain cannot start or end with a dot.");
                    }

                    if (domain.includes("..")) {
                        errors.push("Domain cannot contain consecutive dots.");
                    }

                    let domainParts = domain.split(".");
                    let extension = domainParts[domainParts.length - 1];

                    if (extension.length < 2) {
                        errors.push("Domain extension must have at least 2 characters.");
                    }

                    if (!/^[A-Za-z]+$/.test(extension)) {
                        errors.push("Domain extension should contain letters only.");
                    }
                }

                let allowedCharacters = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+$/;
                if (!allowedCharacters.test(email)) {
                    errors.push("Email contains unsupported characters.");
                }
            }
        }

        if (errors.length > 0) {
            let errorList = "";

            errors.forEach(function (error) {
                errorList += "<li>" + error + "</li>";
            });

            $("#result").html(
                '<div class="alert alert-danger text-start">' +
                '<h5>Please fix the following:</h5>' +
                '<ul class="mb-0">' + errorList + '</ul>' +
                '<hr><strong>Correct format:</strong> username@domain.com' +
                '</div>'
            );
            return;
        }

        $("#result").html('<div class="alert alert-info">Checking email...</div>');

        $.post("save_email.php", { email: email.trim() }, function (response) {
            if (response === "Email saved successfully.") {
                $("#result").html(
                    '<div class="alert alert-success">' +
                    '<h5>Valid Email Format</h5>' +
                    '<p class="mb-0">' + email.trim() + ' is a valid email address.</p>' +
                    '<small>Email saved in the database.</small>' +
                    '</div>'
                );
            } else {
                $("#result").html('<div class="alert alert-warning">' + response + '</div>');
            }
        }).fail(function () {
            $("#result").html('<div class="alert alert-danger">Could not connect to the server or database.</div>');
        });
    });
});
