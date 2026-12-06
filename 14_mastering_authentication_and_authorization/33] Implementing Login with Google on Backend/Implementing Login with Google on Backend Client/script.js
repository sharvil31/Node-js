const nameElement = document.querySelector("#name");
const emailElement = document.querySelector("#email");
const imageElement = document.querySelector("#image");

const BASE_URL = "http://localhost:4000";

const response = await fetch(`${BASE_URL}/profile`, {
  credentials: "include",
});

if (response.status === 401) {
  location.href = "./login";
}
const { name: userName, email, picture } = await response.json();

nameElement.textContent = userName;
emailElement.textContent = email;
imageElement.src = picture;
