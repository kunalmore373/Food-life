const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const imageKit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(fileBuffer, fileName) {
    const file = await toFile(fileBuffer, fileName);
    const result = await imageKit.files.upload({
        file: file,
        fileName: fileName,
    });

    return result.url;
}

module.exports = {
    uploadFile,
};