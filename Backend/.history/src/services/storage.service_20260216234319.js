const ImageKit = require ( "@imagekit/nodejs ") ;
const { URLEndpoints } = require("@imagekit/nodejs/resources/accounts.js");

const imageKit = new ImageKit({
    publicKey: "public_qOQNvfnhOKWdEQ1TlxYn/sK8pFw=",
    privateKey: "private_OGhagQ1BBiSA62mqiXbXhLSGJtY=",
    urlEndPoint: "https://ik.imagekit.io/kunalrm"
}) ;


async function uploafFile( file , fileName ){
    const result = await imageKit.upload({
        file: file ,
        fileName: fileName ,
    })

    return result.url ;
}

module.exports = {
    uploadFile
}