// Manually Verifying ID Token

import jwt from "jsonwebtoken";

const clientId = "CLIENT_ID";

const token = "JWT_TOKEN"; // open powershell (for token without new lines) and login with google to generate token. token expires after 1 hour

const publicKey = `PUBLIC_PEM_KEY`; // decode jwt token with jwt.io

const data = jwt.verify(token, publicKey, {
  algorithms: ["RS256"],
});

console.log(data.aud === clientId);
console.log(data);
