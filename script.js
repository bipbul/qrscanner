// script.js file

function domReady(fn) {
    if (
        document.readyState === "complete" ||
        document.readyState === "interactive"
    ) {
        setTimeout(fn, 1000);
    } else {
        document.addEventListener("DOMContentLoaded", fn);
    }
}

domReady(function () {

    // If found you qr code
    function onScanSuccess(decodeText, decodeResult) {
       window.location.href = "https://script.google.com/macros/s/AKfycbwcCO-5aS3Z3PVBruKcPOsddZaDaDMoJfLM24xORZ2nsb-Es9-CsYpqV5CrBXM6oupG/exec?par1=" + decodeText;
    }

    let htmlscanner = new Html5QrcodeScanner(
        "my-qr-reader",
        { fps: 10, qrbos: 250 }
    );
    htmlscanner.render(onScanSuccess);
});