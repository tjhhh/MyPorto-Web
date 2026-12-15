import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const htmlPath = path.join(rootDir, "scripts", "resume", "resume.html");
const outputPdfPath = path.join(rootDir, "public", "resume.pdf");

const browserCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browserPath = browserCandidates.find((candidate) => existsSync(candidate));

if (!browserPath) {
  throw new Error("No Chromium-based browser found. Set CHROME_PATH to your Chrome or Edge binary.");
}

const workDir = mkdtempSync(path.join(tmpdir(), "resume-pdf-"));
const tempPdfPath = path.join(workDir, "resume.pdf");

try {
  execFileSync(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--user-data-dir=${path.join(workDir, "profile")}`,
      `--print-to-pdf=${tempPdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: "inherit" },
  );

  if (!existsSync(tempPdfPath) || statSync(tempPdfPath).size === 0) {
    throw new Error(`Browser did not produce a valid PDF at ${tempPdfPath}`);
  }

  writeFileSync(outputPdfPath, readFileSync(tempPdfPath));
  console.log(`Generated ${outputPdfPath} (${statSync(outputPdfPath).size} bytes)`);
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
