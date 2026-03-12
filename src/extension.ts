import * as vscode from "vscode";
import { XMLParser, XMLBuilder } from "fast-xml-parser";

// ─── Helpers ────────────────────────────────────────────────────────────────

function getSelectedText(editor: vscode.TextEditor): string {
  return editor.document.getText(editor.selection);
}

function replaceSelectedText(
  editor: vscode.TextEditor,
  text: string
): Thenable<boolean> {
  return editor.edit((editBuilder) => {
    editBuilder.replace(editor.selection, text);
  });
}

function showError(msg: string) {
  vscode.window.showErrorMessage(`DotConvert: ${msg}`);
}

function showSuccess(msg: string) {
  vscode.window.showInformationMessage(`DotConvert ✓ ${msg}`);
}

// ─── Base64 ──────────────────────────────────────────────────────────────────

export function base64Encode(text: string): string {
  return Buffer.from(text, "utf8").toString("base64");
}

export function base64Decode(text: string): string {
  const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
  const cleaned = text.replace(/\s/g, "");
  if (!base64Regex.test(cleaned)) {
    throw new Error("Invalid Base64 string");
  }
  return Buffer.from(cleaned, "base64").toString("utf8");
}

// ─── XML ↔ JSON ───────────────────────────────────────────────────────────────

export function xmlToJson(xml: string): string {
  const trimmed = xml.trim();

  // Must start with a valid XML tag
  if (!trimmed.startsWith("<") || !/<[a-zA-Z]/.test(trimmed)) {
    throw new Error("Invalid XML: must start with a valid tag");
  }

  // Must have at least one closing tag or self-closing tag
  if (!/<\/[a-zA-Z]/.test(trimmed) && !/<[^>]+\/>/.test(trimmed)) {
    throw new Error("Invalid XML: no closing tags found");
  }

  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    parseAttributeValue: true,
    parseTagValue: true,
  });
  const result = parser.parse(trimmed);
  return JSON.stringify(result, null, 2);
}

export function jsonToXml(json: string): string {
  const obj = JSON.parse(json);
  const builder = new XMLBuilder({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    format: true,
  });
  return builder.build(obj);
}

// ─── CSV ↔ JSON ───────────────────────────────────────────────────────────────

export function csvToJson(csv: string): string {
  const lines = csv.trim().split("\n");
  if (lines.length < 2) {
    throw new Error("CSV must have at least a header row and one data row");
  }

  const headers = parseCsvLine(lines[0]);
  const result = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) { continue; }
    const values = parseCsvLine(line);
    const obj: Record<string, string> = {};
    headers.forEach((header, index) => {
      obj[header.trim()] = values[index]?.trim() ?? "";
    });
    result.push(obj);
  }

  return JSON.stringify(result, null, 2);
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

export function jsonToCsv(json: string): string {
  const arr = JSON.parse(json);
  if (!Array.isArray(arr)) {
    throw new Error("JSON must be an array of objects to convert to CSV");
  }
  if (arr.length === 0) {
    throw new Error("JSON array is empty");
  }

  const headers = Object.keys(arr[0]);
  const csvLines = [headers.join(",")];

  for (const item of arr) {
    const row = headers.map((h) => {
      const val = String(item[h] ?? "");
      // Wrap in quotes if contains comma, quote, or newline
      return val.includes(",") || val.includes('"') || val.includes("\n")
        ? `"${val.replace(/"/g, '""')}"`
        : val;
    });
    csvLines.push(row.join(","));
  }

  return csvLines.join("\n");
}

// ─── JSON Tools ───────────────────────────────────────────────────────────────

export function prettifyJson(json: string): string {
  const obj = JSON.parse(json);
  return JSON.stringify(obj, null, 2);
}

// ─── Command Handlers ────────────────────────────────────────────────────────

async function handleBase64Encode() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    return showError("No active editor found.");
  }

  const selected = getSelectedText(editor);
  if (!selected) {
    return showError("Please select some text first.");
  }

  const encoded = base64Encode(selected);
  await replaceSelectedText(editor, encoded);
  showSuccess("Base64 Encoded!");
}

async function handleBase64Decode() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    return showError("No active editor found.");
  }

  const selected = getSelectedText(editor);
  if (!selected) {
    return showError("Please select some text first.");
  }

  try {
    const decoded = base64Decode(selected);
    await replaceSelectedText(editor, decoded);
    showSuccess("Base64 Decoded!");
  } catch {
    showError("Invalid Base64 string. Please check the selected text.");
  }
}

async function handleXmlToJson() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return showError("No active editor found."); }
  const selected = getSelectedText(editor);
  if (!selected) { return showError("Please select some XML first."); }
  try {
    await replaceSelectedText(editor, xmlToJson(selected));
    showSuccess("XML → JSON Done!");
  } catch {
    showError("Invalid XML. Please check the selected text.");
  }
}

async function handleJsonToXml() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return showError("No active editor found."); }
  const selected = getSelectedText(editor);
  if (!selected) { return showError("Please select some JSON first."); }
  try {
    await replaceSelectedText(editor, jsonToXml(selected));
    showSuccess("JSON → XML Done!");
  } catch {
    showError("Invalid JSON. Please check the selected text.");
  }
}

async function handleCsvToJson() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return showError("No active editor found."); }
  const selected = getSelectedText(editor);
  if (!selected) { return showError("Please select some CSV first."); }
  try {
    await replaceSelectedText(editor, csvToJson(selected));
    showSuccess("CSV → JSON Done!");
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    showError(`Invalid CSV: ${msg}`);
  }
}

async function handleJsonToCsv() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return showError("No active editor found."); }
  const selected = getSelectedText(editor);
  if (!selected) { return showError("Please select some JSON first."); }
  try {
    await replaceSelectedText(editor, jsonToCsv(selected));
    showSuccess("JSON → CSV Done!");
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    showError(`Invalid JSON: ${msg}`);
  }
}

async function handlePrettifyJson() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) { return showError("No active editor found."); }
  const selected = getSelectedText(editor);
  if (!selected) { return showError("Please select some JSON first."); }
  try {
    await replaceSelectedText(editor, prettifyJson(selected));
    showSuccess("JSON Prettified!");
  } catch {
    showError("Invalid JSON. Please check the selected text.");
  }
}

// ─── Activate ────────────────────────────────────────────────────────────────

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand("dotconvert.base64Encode", handleBase64Encode),
    vscode.commands.registerCommand("dotconvert.base64Decode", handleBase64Decode),
    vscode.commands.registerCommand("dotconvert.xmlToJson", handleXmlToJson),
    vscode.commands.registerCommand("dotconvert.jsonToXml", handleJsonToXml),
    vscode.commands.registerCommand("dotconvert.csvToJson", handleCsvToJson),
    vscode.commands.registerCommand("dotconvert.jsonToCsv", handleJsonToCsv),
    vscode.commands.registerCommand("dotconvert.prettifyJson", handlePrettifyJson),
  );
}

export function deactivate() {}