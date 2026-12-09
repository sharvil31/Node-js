import { OAuth2Client } from "google-auth-library";

const clientId = "CLIENT_ID";
const clientSecret = "CLIENT_SECRET";
const redirectUrl = "http://localhost:4000/auth/google/callback";

const client = new OAuth2Client({
  clientId,
  clientSecret,
  redirectUri: redirectUrl,
});

client._clientId;

export const generateGoogleAuthUrl = () => {
  return client.generateAuthUrl({
    scope: ["email", "profile", "openid"],
    // prompt: "consent", // show select a/c + consent screen for every login // also required for refresh token
    // prompt: "select_account", // show select a/c screen for every login
    // prompt: "none", // direct login without showing any screen if only one a/c is present.
    // access_type: "offline", // for refresh token
    // login_hint: "amburlesarvil@gmail.com" // automatically selects a/c if login_hint email matches. dont need to choose a/c by yourself.

    // don't set any option unless you want refresh token. Google automatically decides for you.
    // all the options at the end construct a login url.
  });
};

export async function fetchUserFromGoogle(code) {
  console.log("Running fetchIdToken function...");

  const { tokens } = await client.getToken(code);

  console.log(tokens);

  const loginTicket = await client.verifyIdToken({
    idToken: tokens.id_token, // jwt token
    audience: clientId,
  });

  const userData = loginTicket.getPayload();
  // console.log(userData);
  return userData;
}
