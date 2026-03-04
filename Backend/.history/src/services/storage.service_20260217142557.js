const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const imageKit = new ImageKit({
    publicKey: "public_qOQNvfnhOKWdEQ1TlxYn/sK8pFw=",
    privateKey: "private_OGhagQ1BBiSA62mqiXbXhLSGJtY=",
    urlEndpoint: "https://ik.imagekit.io/kunalrm"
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