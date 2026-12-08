// Verifying ID Token with Google Auth Library

import { OAuth2Client } from "google-auth-library";

const clientId = "CLIENT_ID";

const token = "JWT_TOKEN"; // open powershell (for token without new lines) and login with google to generate token. token expires after 1 hour

const client = new OAuth2Client();

const loginTicket = await client.verifyIdToken({
  idToken: token,
  audience: clientId,
});

// console.log(loginTicket);
console.log(loginTicket.getPayload());
// console.log(loginTicket.getEnvelope());
// console.log(loginTicket.getUserId());
