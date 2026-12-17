import { readFileSync, writeFileSync } from "node:fs";
import { Script } from "node:vm";
import assert from "node:assert/strict";
const read = (path) => readFileSync("dist/" + path, "utf8");
const html = read("index.html");
assert.equal((html.match(/<summary>/g) || []).length, 76);
const tag = html.match(/<script [^>]*src="([^"]+)"><\/script>/);
const script = read(tag[1]).replaceAll("</script", "<\\/script");
new Script(script);
const page = html
  .replace(
    "</body>",
    () =>
      '<script id="sheet-data" type="text/plain">data:application/pdf;base64,' +
      readFileSync("public/Tandem-81-Cards.pdf").toString("base64") +
      "<\/script><\/body>",
  )
  .replace(tag[0], "")
  .replace(
    /<link [^>]*href="([^"]+\.css)">/,
    (_, path) => "<style>" + read(path) + "</style>",
  )
  .replace("</body>", () => "<script>" + script + "</script></body>");
const notices = read("NOTICE.txt").replaceAll("--", "—");
writeFileSync("Tandem.html", page + "\n<!--\n" + notices + "\n-->");
