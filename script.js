let scanner;
let scanned = false;

function showError(msg) {
    document.getElementById("status").textContent = msg;
    document.getElementById("retry").hidden = false;
}

function onScanSuccess(decodedText) {
    if (scanned) return;          // ignore repeat detections
    scanned = true;
    scanner.stop().catch(() => {}).finally(() => {
        window.location.href = "loader.html?data=" + encodeURIComponent(decodedText);
    });
}

async function startScanner() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showError("This browser can't use the camera. Please open this page in Chrome or Safari.");
        return;
    }

    scanner = new Html5Qrcode("my-qr-reader");
    const config = {
        fps: 10,
        qrbox: (w, h) => {               // 70% of the smaller side, fits any screen
            const s = Math.floor(Math.min(w, h) * 0.7);
            return { width: s, height: s };
        }
    };

    try {
        // Ask for the back camera directly
        await scanner.start({ facingMode: "environment" }, config, onScanSuccess);
    } catch (err) {
        // Fallback: use the last camera in the list (usually a back camera)
        try {
            const cams = await Html5Qrcode.getCameras();
            if (!cams.length) throw err;
            await scanner.start(cams[cams.length - 1].id, config, onScanSuccess);
        } catch (err2) {
            showError("Could not open camera: " + err2 +
                ". Check camera permission, or open this page in Chrome/Safari (not inside another app).");
        }
    }
}

document.addEventListener("DOMContentLoaded", startScanner);
