// テスト用のブラウザを起動する。Chrome を先に試し、無ければ Edge を使う
// （Edge は起動に失敗したとき、後始末のエラーでテストごと止まることがあるため）。
// 使うブラウザを決めたいときは、環境変数 BROWSER_PATH（または以前の EDGE_PATH）に実行ファイルの場所を入れる。
const puppeteer = require("puppeteer-core");

const CANDIDATES = [
  process.env.BROWSER_PATH,
  process.env.EDGE_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);

async function launchBrowser() {
  const errors = [];
  for (const executablePath of CANDIDATES) {
    try {
      return await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox"], timeout: 30000 });
    } catch (e) {
      // 入っていない、または起動できないときは、次の候補を試す
      errors.push(`${executablePath}: ${String(e.message).split("\n")[0]}`);
    }
  }
  throw new Error("ブラウザを起動できませんでした。\n" + errors.join("\n"));
}

module.exports = { launchBrowser };
