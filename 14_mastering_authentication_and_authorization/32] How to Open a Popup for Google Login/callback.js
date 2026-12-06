
  // console.log("Running localhost:5500 inside the popup...");
  const code = new URLSearchParams(location.search).get("code");
  if (code) {
    window.opener.postMessage({ code });
    window.close();
}