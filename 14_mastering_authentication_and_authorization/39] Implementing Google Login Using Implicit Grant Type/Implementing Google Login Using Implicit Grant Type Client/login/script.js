// function googleLoginCallback(response) {
//   console.log(response);
// }

const clientId = "CLIENT_ID";

window.onload = function () {
  google.accounts.id.initialize({
    client_id: clientId,
    callback: (response) => {
      if (response.credential) {
        loginUserWithIdToken(response.credential);
      } else {
        console.log("Something went wrong!");
      }
    },
  });
  google.accounts.id.renderButton(document.getElementById("google-login"), {
    theme: "filled_blue",
    shape: "pill",
  });
  google.accounts.id.prompt();
};

async function loginUserWithIdToken(idToken) {
  const baseURL = "http://localhost:4000";

  console.log(idToken);
  const response = await fetch(`${baseURL}/auth/google`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idToken }),
  });

  if (response.status === 200) {
    location.href = "/";
  }
}
