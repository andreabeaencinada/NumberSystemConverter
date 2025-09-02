function updateFromInput(type, value) {
    value = value.trim();
    let base10;

    if (!value) {
        clearFields();
        return;
    }

    try {
        switch (type) {
            case "decimal":
                base10 = parseInt(value, 10);
                break;
            case "binary":
                base10 = parseInt(value, 2);
                break;
            case "octal":
                base10 = parseInt(value, 8);
                break;
            case "hexadecimal":
                base10 = parseInt(value, 16);
                break;
        }

        if (isNaN(base10)) {
            clearFields();
            return;
        }

        document.getElementById("decimal").value = base10.toString(10);
        document.getElementById("binary").value = base10.toString(2);
        document.getElementById("octal").value = base10.toString(8);
        document.getElementById("hexadecimal").value = base10.toString(16).toUpperCase();
    } catch {
        clearFields();
    }
}

function clearFields() {
    document.getElementById("decimal").value = "";
    document.getElementById("binary").value = "";
    document.getElementById("octal").value = "";
    document.getElementById("hexadecimal").value = "";
}

// Attach listeners to each input
window.onload = function () {
    document.getElementById("decimal").addEventListener("input", function () {
        updateFromInput("decimal", this.value);
    });
    document.getElementById("binary").addEventListener("input", function () {
        updateFromInput("binary", this.value);
    });
    document.getElementById("octal").addEventListener("input", function () {
        updateFromInput("octal", this.value);
    });
    document.getElementById("hexadecimal").addEventListener("input", function () {
        updateFromInput("hexadecimal", this.value);
    });
};
