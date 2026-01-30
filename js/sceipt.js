async function shorten() {
  const longUrl = document.getElementById("longUrl").value;
  if (!longUrl) return;

  const res = await fetch(
    `https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`,
  );

  const shortUrl = await res.text();
  document.getElementById("shortUrl").value = shortUrl;
}

function copyUrl() {
  const input = document.getElementById("shortUrl");
  input.select();
  document.execCommand("copy");
  alert("Shortened URL copied to clipboard!");
}
