import { appendFileSync } from "node:fs";

const { COVERED, UNKNOWN, COVERAGE_STATUS, COMPLETE } = process.env;
const valid = [COVERED, UNKNOWN].every(n => /^[0-3]$/.test(n)) &&
  Number(COVERED) + Number(UNKNOWN) === 3;
const status = ["complete", "partial", "unknown", "unavailable", "not_checked"].includes(COVERAGE_STATUS)
  ? COVERAGE_STATUS : "unavailable";
const text = `Scheduled observation coverage: ${valid ? COVERED : "?"}/3 (${status}).`;
console.log(text);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + "\n");
if (!valid || COVERED !== "3" || COMPLETE !== "true" || status !== "complete") process.exitCode = 1;
