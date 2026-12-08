// Manually Verifying ID Token

import jwt from "jsonwebtoken";

const clientId = "CLIENT_ID";

const token = "JWT_TOKEN";

const publicKey = `PUBLIC_PEM_KEY`; // decode jwt token with jwt.io

const data = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
});

console.log(data.aud === clientId);
console.log(data);
