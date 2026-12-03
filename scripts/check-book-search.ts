import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(import.meta.dir, "..");
const baseline = join(mkdtempSync(join(root, "..", "mopress-search-")), "baseline");
const run = (cwd: string, exe: string, ...args: string[]) => execFileSync(exe, args, { cwd });
run(root, "git", "clone", "--shared", root, baseline);
run(baseline, "git", "checkout", "--detach", "556917f18a9de972cf54ab92c7cacd63a0c91d19");
for (const repo of [baseline, root]) {
	run(repo, "just", "prebuild");
	run(repo, "moon", "build", "--release");
	run(join(repo, "docs"), join(repo, "_build/native/release/build/mopress.exe"), "build");
}
const button = /title="([^"]+)" id="searchOpen" aria-label="([^"]+)"/;
const dialog = /id="searchDialogTitle">([^<]+)</;
for (const [lang, page, title] of [["zh", "introduce.html", "站内搜索"], ["en", "en/introduce.html", "Search"]]) {
	const [before, after] = [baseline, root].map((repo) => readFileSync(join(repo, "docs/dest", page), "utf8"));
	for (const [kind, html, label] of [["baseline", before, "Search"], ["migration", after, title]]) {
		const actual = [...(html.match(button)?.slice(1) ?? []), html.match(dialog)?.[1]];
		assert.deepEqual(actual, [label, label, title]);
		console.log(lang, kind, ...actual);
	}
	assert.equal(after, before.replace(button, 'title="' + title + '" id="searchOpen" aria-label="' + title + '"'));
}
console.log("All other HTML bytes match, including body and navigation.");
