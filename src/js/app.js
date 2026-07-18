import QRCodeStyling from "qr-code-styling";

export default class App {

    constructor() {
    }
    createQRCode(name = this.name, data = this.data, logo = this.logo) {
        this.qrCode = new QRCodeStyling({

            type: "svg",

            data: data,

            image: logo === "default" ? "../../../logos/default.jpg" : logo,

            imageOptions: {
                hideBackgroundDots: true,
                imageSize: 1,
                margin: 8
            }

        });

        this.qrCode.append(document.getElementById("qrcode"));
    }

    update(data = this.data, name = this.name, logo = this.logo) {
        this.qrCode.update({
            data: data,
            image: logo === "default" ? "../../../logos/default.jpg" : logo,
            name: name
        });
    }

    download(name = this.name, extension = this.extension) {
        this.qrCode.download({
            extension: extension,
            name: name
        });

    }
}