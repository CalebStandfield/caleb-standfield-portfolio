#!/usr/bin/env node
// Static taste check over the app source. No dependencies.
//
// Usage: node .claude/skills/taste/scripts/taste-lint.mjs [srcDir] [--json] [--only id,id]
// Default srcDir: ./portfolio/src, else ./src.
// Silence one hit with a comment on the same line or the line above: taste-ignore <id> <reason>
// Exit 1 on any FAIL.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { rules } from "./rules.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const onlyArg = args[args.indexOf("--only") + 1];
const only = args.includes("--only") && onlyArg ? new Set(onlyArg.split(",")) : null;
const root = args.find((a) => !a.startsWith("--") && a !== onlyArg) ?? (existsSync("portfolio/src") ? "portfolio/src" : "src");

if (!existsSync(root)) {
  console.error(`taste-lint: no source folder at ${root}`);
  process.exit(2);
}

const active = only ? rules.filter((r) => only.has(r.id)) : rules;

function listFiles(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => join(e.parentPath ?? e.path, e.name));
}

function ignored(lines, i, id) {
  const has = (l) => l !== undefined && new RegExp(`taste-ignore\\s+(${id}|all)\\b`).test(l);
  return has(lines[i]) || has(lines[i - 1]);
}

function hitsOn(rule, line) {
  if (rule.skip?.(line)) return [];
  if (rule.test) return rule.test(line);
  rule.pattern.lastIndex = 0;
  return [...line.matchAll(rule.pattern)].map((m) => m[0]);
}

const findings = [];
for (const file of listFiles(root)) {
  const rel = relative(root, file).split(sep).join("/");
  const applicable = active.filter((r) => r.files.test(rel));
  if (!applicable.length) continue;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const rule of applicable) {
      if (ignored(lines, i, rule.id)) continue;
      for (const hit of hitsOn(rule, line)) {
        findings.push({ id: rule.id, severity: rule.severity, file: join(root, rel), line: i + 1, hit: hit.trim(), message: rule.message });
      }
    }
  });
}

const fails = findings.filter((f) => f.severity === "fail");
const warns = findings.filter((f) => f.severity === "warn");

if (json) {
  console.log(JSON.stringify({ fails: fails.length, warns: warns.length, findings }, null, 2));
} else {
  const byRule = Map.groupBy(findings, (f) => f.id);
  for (const [id, list] of byRule) {
    console.log(`\n${list[0].severity.toUpperCase()} ${id} (${list.length}): ${list[0].message}`);
    for (const f of list) console.log(`  ${f.file}:${f.line}  ${f.hit}`);
  }
  console.log(`\nTASTE: ${fails.length ? "FAIL" : "PASS"} (${fails.length} fail, ${warns.length} warn)`);
}

process.exit(fails.length ? 1 : 0);
