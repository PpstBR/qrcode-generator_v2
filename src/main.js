import "./css/style.css";
import App from "./js/app";

const app = new App();


const content = document.getElementById("qrcode_content");
const name = document.getElementById("qrcode_name");
const logoOption = document.getElementById("logo-selector");
document.getElementById("generate-btn").addEventListener("click", () => {
    app.data = content.value;
    app.name = name.value;
    app.logo = logoOption.value === "default" ? "default" : undefined;
    if (document.getElementById("qrcode").firstChild) {
            app.update();
    } else {
        app.createQRCode();
        document.getElementById("download-svg-btn").style.display = "block";
        document.getElementById("download-png-btn").style.display = "block";
    }
});
document.getElementById("download-svg-btn").addEventListener("click", () => {
    app.download(name.value, "svg");
});
document.getElementById("download-png-btn").addEventListener("click", () => {
    app.download(name.value, "png");
});