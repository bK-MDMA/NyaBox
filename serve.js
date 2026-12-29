// NyaBox 静态服务器：支持 Range（断点/流式镜像必需）与 HEAD
const http = require("http"), fs = require("fs"), p = require("path");
const ROOT = __dirname;
const ext = {".html":"text/html",".js":"text/javascript",".css":"text/css",".bin":"application/octet-stream",".img":"application/octet-stream",".ima":"application/octet-stream",".vfd":"application/octet-stream",".dsk":"application/octet-stream",".iso":"application/octet-stream",".wasm":"application/wasm",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".ico":"image/x-icon"};
http.createServer((req, res) => {
  let f = decodeURIComponent(req.url.split("?")[0]);
  if (f === "/") f = "/nyabox.html";
  const fp = p.join(ROOT, f);
  if (!fp.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.stat(fp, (e, st) => {
    if (e || !st.isFile()) { res.writeHead(404); res.end("not found"); return; }
    const type = ext[p.extname(fp).toLowerCase()] || "application/octet-stream";
    const range = req.headers.range;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!m || (m[1] === "" && m[2] === "")) { res.writeHead(416, { "Content-Range": "bytes */" + st.size }); res.end(); return; }
      let start = m[1] === "" ? null : parseInt(m[1], 10);
      let end = m[2] === "" ? st.size - 1 : Math.min(parseInt(m[2], 10), st.size - 1);
      if (start === null) start = st.size - end, end = st.size - 1;
      if (start > end || start >= st.size) { res.writeHead(416, { "Content-Range": "bytes */" + st.size }); res.end(); return; }
      res.writeHead(206, {
        "Content-Type": type,
        "Content-Range": "bytes " + start + "-" + end + "/" + st.size,
        "Content-Length": end - start + 1,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Range",
      });
      fs.createReadStream(fp, { start, end }).pipe(res);
    } else {
      res.writeHead(200, {
        "Content-Type": type,
        "Content-Length": st.size,
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-cache",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Range",
      });
      if (req.method === "HEAD") { res.end(); return; }
      fs.createReadStream(fp).pipe(res);
    }
  });
}).listen(8735, "0.0.0.0", () => console.log("NyaBox server (with Range) on 8735"));
