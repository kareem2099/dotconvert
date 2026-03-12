import * as vscode from "vscode";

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

// ─── Commands ────────────────────────────────────────────────────────────────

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

// ─── Activate ────────────────────────────────────────────────────────────────

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "dotconvert.base64Encode",
      handleBase64Encode
    ),
    vscode.commands.registerCommand(
      "dotconvert.base64Decode",
      handleBase64Decode
    )
  );
}

export function deactivate() {}