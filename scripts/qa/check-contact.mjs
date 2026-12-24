import { chromium } from "@playwright/test";

import { resolveBaseUrl } from "./lib/qa-paths.mjs";

const baseUrl = resolveBaseUrl();
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
await page.goto(`${baseUrl}/contact`, { waitUntil: "networkidle" });

// Topic chip syncs the subject field.
await page.getByRole("button", { name: "Data Analyst role" }).click();
const subject = await page.locator("#contact-subject").inputValue();
console.log("subject after chip:", JSON.stringify(subject));
if (subject !== "Data Analyst role") throw new Error("chip did not sync subject");

// Empty submit shows field-specific messages and focuses the first invalid field.
await page.getByRole("button", { name: "Send message" }).click();
await page.waitForTimeout(250);
const nameError = await page.locator("#contact-name-hint").innerText();
const emailError = await page.locator("#contact-email-hint").innerText();
const messageError = await page.locator("#contact-message-hint").innerText();
const focused = await page.evaluate(() => document.activeElement?.id);
console.log("name error:", JSON.stringify(nameError));
console.log("email error:", JSON.stringify(emailError));
console.log("message error:", JSON.stringify(messageError));
console.log("focused:", focused);
if (!nameError.includes("Enter your name")) throw new Error("bad name error");
if (!emailError.toLowerCase().includes("email")) throw new Error("bad email error");
if (!messageError.toLowerCase().includes("message")) throw new Error("bad message error");
if (focused !== "contact-name") throw new Error("first invalid not focused");

// Intro mode exposes preference slots and changes the submit label.
await page.getByRole("button", { name: "Request intro" }).click();
await page.getByRole("button", { name: "Weekday afternoon" }).click();
const pressed = await page
  .getByRole("button", { name: "Weekday afternoon" })
  .getAttribute("aria-pressed");
const submitLabel = await page.locator('button[type="submit"]').innerText();
console.log("slot pressed:", pressed, "submit:", JSON.stringify(submitLabel));
if (pressed !== "true") throw new Error("slot not selected");
if (!submitLabel.includes("Request intro")) throw new Error("submit label wrong");

await browser.close();
console.log("contact interaction checks passed");
