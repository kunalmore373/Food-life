const ImageKit = require ( "@imagekit/nodejs ") ;
const { URLEndpoints } = require("@imagekit/nodejs/resources/accounts.js");

const imageKit = new ImageKit({
    publicKey: "",
    privateKey: "",
    urlEndPoint: "https://ik.imagekit.io/kunalrm"
}) ;