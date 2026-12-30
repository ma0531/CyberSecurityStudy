// 個人情報保護士の学習コーナー（#/practice）の動作確認。test.js と同時に実行できる。
// 使い方: node practice.js <サイトのURL> [スクリーンショットの保存先]
const { launchBrowser } = require("./launch");
const path = require("path");

const SITE = process.argv[2];
const SHOT_DIR = process.argv[3] || null;
const results = [];
function check(name, ok, detail = "") {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  (" + detail + ")" : ""}`);
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await launchBrowser();
  const page = await browser.newPage();
  await page.setViewport({ width: 1100, height: 900 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  const text = () => page.$eval("#view", (el) => el.textContent);
  const has = async (t) => (await text()).includes(t);
  const hash = () => page.evaluate(() => location.hash);
  const count = (s) => page.$$eval(s, (els) => els.length);
  const go = async (h, q = "") => { await page.goto(SITE + q + h, { waitUntil: "load" }); await wait(200); };
  const shot = async (n) => { if (SHOT_DIR) await page.screenshot({ path: path.join(SHOT_DIR, n), fullPage: true }); };
  const click = async (sel, t) => {
    const el = (await page.evaluateHandle((s, t) => [...document.querySelectorAll(s)].find((e) => e.textContent.includes(t)), sel, t)).asElement();
    if (!el) throw new Error(`見つからない: ${sel} 「${t}」`);
    await el.click();
    await wait(150);
  };

  await go("#/certifications");
  const p = await page.evaluate(() => {
    const d = window.CYBER_DATA.practice;
    return {
      total: d.questions.length, title: d.title,
      lessons: d.lessons.map((l) => ({ id: l.id, title: l.title, n: d.questions.filter((q) => q.lesson_id === l.id).length })),
      sections: d.sections.map((s) => ({ name: s.name, n: d.questions.filter((q) => q.section === s.id).length })),
    };
  });
  check("問題が50問以上ある", p.total >= 50, `${p.total} 問`);
  check("すべてのレッスンに問題がある", p.lessons.every((l) => l.n > 0), p.lessons.map((l) => `${l.id}:${l.n}`).join(" "));

  await click("#view a", "レッスンと問題集へ");
  check("資格一覧から学習コーナーへ移れる", (await hash()) === "#/practice" && (await has(p.title)) && (await has(`レッスン ${p.lessons.length} 件 ／ 問題 ${p.total} 問`)));
  check("レッスンの一覧が分野ごとに出る", (await count(".practice-section")) === 3 && (await count(".practice-section .lesson-list li")) === p.lessons.length);
  check("改正法を反映していないことの注意書きがある", await has("この学習コーナーには、まだ反映していません"));
  await shot("13-practice.png");

  // レッスン → そのレッスンの問題 → 結果 → レッスンに戻る
  await click(".practice-section .lesson-list a", p.lessons[0].id);
  check("レッスン本文が開く", (await hash()) === `#/lesson/${p.lessons[0].id}` && (await has("解説")) && (await has("覚えるポイント")) && (await has("参考リンク")));
  await shot("14-practice-lesson.png");
  let opened = 0;
  for (const l of p.lessons) { await go(`#/lesson/${l.id}`); if ((await has(l.title)) && (await has(`このレッスンの問題を解く（${l.n} 問）`))) opened++; }
  check("すべてのレッスンが開ける", opened === p.lessons.length, `${opened} 件`);
  await go(`#/lesson/${p.lessons[5].id}`);
  await click("button", "このレッスンの問題を解く");
  let hint = true;
  for (let i = 0; i < p.lessons[5].n; i++) {
    await page.keyboard.press("Digit1");
    await wait(80);
    hint = hint && (await has(`関連レッスン：${p.lessons[5].id}`));
    await page.keyboard.press("Enter");
    await wait(80);
  }
  check("レッスンの問題だけが出て、関連レッスンも表示される", hint && (await hash()) === "#/quiz/result" && (await has(`${p.lessons[5].n} 問中`)));
  await click("#view a", "← 戻る");
  check("結果からレッスンに戻る", (await hash()) === `#/lesson/${p.lessons[5].id}`);
  await click("#view a", "← 一覧に戻る");
  check("レッスンから学習コーナーに戻る", (await hash()) === "#/practice");

  // 分野別と全分野
  await click("button", `この分野の問題に挑戦（${p.sections[1].n} 問）`);
  let only = true;
  for (let i = 0; i < p.sections[1].n; i++) {
    only = only && (await has("［マイナンバー法］ PQ"));
    await page.keyboard.press("Digit1");
    await wait(80);
    await page.keyboard.press("Enter");
    await wait(80);
  }
  check("分野別に出題され、最後まで解ける", only && (await has(`${p.sections[1].n} 問中`)) && !(await has("undefined")));
  await go("#/practice");
  await click("button", "全分野の問題に挑戦");
  check("全分野から出題できる", await has(`全 ${p.total} 問`));
  // 「クイズに挑戦」：個人情報保護士だけを選ぶと、その問題だけが出る。「すべて」には両方が含まれる
  const all = await page.evaluate(() => Object.values(window.CYBER_DATA.questions).flat().length + window.CYBER_DATA.practice.questions.length);
  await go("#/quiz");
  check("クイズの範囲に個人情報保護士とすべての問題がある", (await has(`個人情報保護士（${p.total} 問）`)) && (await has(`すべての問題からランダム（${all} 問）`)), `すべて ${all} 問`);
  await click("label", "個人情報保護士");
  await click("button", "スタート");
  let onlyPrivacy = await has("クイズ：個人情報保護士");
  for (let i = 0; i < 10; i++) {
    onlyPrivacy = onlyPrivacy && /［[^］]+］ PQ\d{3}/.test(await text());
    await page.keyboard.press("Digit1");
    await wait(80);
    await page.keyboard.press("Enter");
    await wait(80);
  }
  check("クイズに挑戦から、個人情報保護士の問題だけを10問解ける", onlyPrivacy && (await has("10 問中")) && !(await has("undefined")));
  await go("#/quiz");
  await click("label", "全問");
  await click("button", "スタート");
  const kinds = new Set();
  for (let i = 0; i < 60; i++) {
    kinds.add((await text()).match(/］ ([A-Z]+)\d{3}/)[1]);
    await page.keyboard.press("Digit1");
    await page.keyboard.press("Enter");
  }
  check("すべての問題では、レベル別と個人情報保護士が混ざって出る", (await has(`全 ${all} 問`)) && kinds.has("PQ") && kinds.size >= 3, [...kinds].join(" "));

  await go("#/lessons/beginner");
  await click(".tab", "個人情報保護士");
  check("レッスン一覧のタブからも移れる", (await hash()) === "#/practice");

  // 英語版：全レッスンと学習コーナーに日本語が残っていないか
  const left = [];
  for (const h of ["#/practice", ...p.lessons.map((l) => `#/lesson/${l.id}`)]) {
    await go(h, "?lang=en");
    const m = (await text()).match(/[\u3040-\u30ff\u4e00-\u9fff]+/);
    if (m) left.push(`${h}: ${m[0]}`);
  }
  // スマホ幅：全レッスン（レベル別も含む）で、横にはみ出さないか
  await page.setViewport({ width: 390, height: 844 });
  for (const q of ["", "?lang=en"]) {
    await go("#/practice", q);
    const over = await page.evaluate(async () => {
      const d = window.CYBER_DATA, root = document.documentElement, bad = [];
      const ids = [...Object.values(d.lessons).flatMap((x) => x.lessons), ...d.practice.lessons].map((l) => l.id);
      for (const h of ["#/practice", ...ids.map((id) => `#/lesson/${id}`)]) {
        location.hash = h;
        await new Promise((r) => setTimeout(r, 30));
        if (root.scrollWidth > root.clientWidth) bad.push(`${h}:${root.scrollWidth - root.clientWidth}`);
      }
      return { n: ids.length, bad };
    });
    check(`スマホ幅で全レッスンがはみ出さない（${q ? "英語" : "日本語"}）`, over.bad.length === 0, over.bad.join(" ") || `${over.n} 件`);
  }
  check("英語版に日本語が残っていない", left.length === 0, left.join(" | "));
  check("JavaScript エラーなし", errors.length === 0, errors.join(" | "));

  await browser.close().catch(() => {});
  const failed = results.filter((ok) => !ok).length;
  console.log(`\n合計 ${results.length} 件、失敗 ${failed} 件`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error("テスト実行中のエラー:", e); process.exit(2); });
