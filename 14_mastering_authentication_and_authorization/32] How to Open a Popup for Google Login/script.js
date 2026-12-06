const button = document.querySelector("button");

const clientId = "CLIENT_ID";
const clientSecret = "CLIENT_SECRET";
const redirectUrl = "http://localhost:5500/callback.html";
const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&scope=openid email profile&redirect_uri=${redirectUrl}`;

button.addEventListener("click", () => {
  window.open(authUrl, "auth-popup", "width=500,height=600");
});

window.addEventListener("message", ({ data }) => {
  fetchIdToken(data.code);
});

const fetchIdToken = async (code) => {
  const payload = `code=${code}&client_id=${clientId}&client_secret=${clientSecret}&redirect_uri=${redirectUrl}&grant_type=authorization_code`;

  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: payload,
    });

    const data = await response.json();

    if (data.error) {
      console.log("Error occured");
      throw new Error(data.error);
    }

    const userToken = data.id_token.split(".")[1];
    const userData = JSON.parse(atob(userToken));
    console.log(data);
    console.log(userData);
  } catch (error) {
    console.log(error);
  }
};
