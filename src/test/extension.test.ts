import * as assert from 'assert';
import * as vscode from 'vscode';
import {
  base64Encode, base64Decode,
  xmlToJson, jsonToXml,
  csvToJson, jsonToCsv,
  prettifyJson
} from '../extension';

suite('DotConvert v1.1.0 Test Suite', () => {
  vscode.window.showInformationMessage('Start all tests.');

  // ─── Base64 (Regression) ───────────────────────────────────────────────

  test('Base64: round trip regression', () => {
    const text = 'Hello DotConvert 1.1.0!';
    assert.strictEqual(base64Decode(base64Encode(text)), text);
  });

  // ─── XML → JSON ────────────────────────────────────────────────────────

  test('XML → JSON: nested structure', () => {
    const xml = `<root><items><item>A</item><item>B</item></items></root>`;
    assert.ok(xmlToJson(xml).includes('items'));
  });

  test('XML → JSON: invalid XML throws error', () => {
    assert.throws(() => xmlToJson('<broken><notclosed>'));
  });

  // ─── JSON → XML ────────────────────────────────────────────────────────

  test('JSON → XML: simple object', () => {
    const result = jsonToXml(`{"person":{"name":"Kareem","age":25}}`);
    assert.ok(result.includes('Kareem'));
    assert.ok(result.includes('person'));
  });

  test('JSON → XML: invalid JSON throws error', () => {
    assert.throws(() => jsonToXml('{invalid json}'));
  });

  // ─── CSV → JSON ────────────────────────────────────────────────────────

  test('CSV → JSON: simple table', () => {
    const result = JSON.parse(csvToJson(`name,age,city\nKareem,25,Cairo\nAhmed,30,Alex`));
    assert.strictEqual(result[0].name, 'Kareem');
    assert.strictEqual(result[1].city, 'Alex');
    assert.strictEqual(result.length, 2);
  });

  test('CSV → JSON: handles quoted commas', () => {
    const result = JSON.parse(csvToJson(`name,bio\nKareem,"Developer, Designer"`));
    assert.strictEqual(result[0].bio, 'Developer, Designer');
  });

  test('CSV → JSON: skips empty lines', () => {
    const result = JSON.parse(csvToJson(`name,age\nKareem,25\n\nAhmed,30`));
    assert.strictEqual(result.length, 2);
  });

  test('CSV → JSON: missing data row throws error', () => {
    assert.throws(() => csvToJson('name,age'), /at least/);
  });

  // ─── JSON → CSV ────────────────────────────────────────────────────────

  test('JSON → CSV: simple array', () => {
    const result = jsonToCsv(`[{"name":"Kareem","age":25},{"name":"Ahmed","age":30}]`);
    assert.ok(result.includes('name,age'));
    assert.ok(result.includes('Kareem'));
  });

  test('JSON → CSV: wraps comma values in quotes', () => {
    const result = jsonToCsv(`[{"name":"Kareem","bio":"Developer, Designer"}]`);
    assert.ok(result.includes('"Developer, Designer"'));
  });

  test('JSON → CSV: non-array throws error', () => {
    assert.throws(() => jsonToCsv(`{"name":"Kareem"}`), /array/);
  });

  test('JSON → CSV: empty array throws error', () => {
    assert.throws(() => jsonToCsv(`[]`), /empty/);
  });

  // ─── CSV Round Trip ────────────────────────────────────────────────────

  test('CSV → JSON → CSV round trip', () => {
    const csv = `name,age,city\nKareem,25,Cairo\nAhmed,30,Alex`;
    const back = jsonToCsv(csvToJson(csv));
    assert.ok(back.includes('Kareem'));
    assert.ok(back.includes('Cairo'));
  });

  // ─── Prettify JSON ─────────────────────────────────────────────────────

  test('Prettify JSON: minified becomes pretty', () => {
    const result = prettifyJson(`{"name":"Kareem","age":25}`);
    assert.ok(result.includes('\n'));
    assert.ok(result.includes('  '));
  });

  test('Prettify JSON: invalid JSON throws error', () => {
    assert.throws(() => prettifyJson('{bad json}'));
  });
});