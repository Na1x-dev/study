// http://localhost:3000/na1x_1024_gmail_com?x=4&y=6
const http = require("http");
const ENDPOINT = "/na1x_1024_gmail_com";
const PORT = process.env.PORT || 3000;

function gcd(a, b) {
  while (b !== 0n) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function isNatural(str) {
  if (!str) return false;
  return /^[1-9]\d*$/.test(str);
}

const server = http.createServer((req, res) => {
  const fullURL = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "GET" && fullURL.pathname === ENDPOINT) {
    const strx = fullURL.searchParams.get("x");
    const stry = fullURL.searchParams.get("y");
    if (!isNatural(strx) || !isNatural(stry)) {
      res.end("NaN");
      return;
    }

    x = BigInt(strx)
    y = BigInt(stry)

    const lcm = (x * y) / gcd(x, y);
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(lcm.toString());
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`server port ${PORT}`);
});
