import { createServer } from "http";
import { readFile } from "fs/promises";
import { join } from "path";

createServer(async (r, w) => {
  w.setHeader("Content-Type", "application/json");
  try {
    w.end(await readFile(join("guests", r.url.slice(1) + ".json")));
  } catch (err) {
    w.statusCode = err.code === "ENOENT" ? 404 : 500;
    w.end(
      JSON.stringify({
        error: w.statusCode === 404 ? "guest not found" : "server failed",
      })
    );
  }
}).listen(5000, () => console.log("Listening on port 5000"));