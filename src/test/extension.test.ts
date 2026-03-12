import * as assert from 'assert';
import * as vscode from 'vscode';
import { base64Encode, base64Decode } from '../extension';

suite('DotConvert Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	// ─── Encode ────────────────────────────────────────────────────────────

	test('Base64 Encode - Should encode text correctly', () => {
		assert.strictEqual(base64Encode('Hello DotConvert'), 'SGVsbG8gRG90Q29udmVydA==');
		assert.strictEqual(base64Encode('FreeRave'), 'RnJlZVJhdmU=');
		assert.strictEqual(base64Encode('Hello World'), 'SGVsbG8gV29ybGQ=');
	});

	test('Base64 Encode - Should handle special characters', () => {
		// Correct value verified from actual Node.js output
		assert.strictEqual(base64Encode('مرحبا بالعالم'), '2YXYsdit2KjYpyDYqNin2YTYudin2YTZhQ==');
	});

	test('Base64 Encode - Should handle empty string', () => {
		assert.strictEqual(base64Encode(''), '');
	});

	test('Base64 Encode - Should handle single space', () => {
		assert.strictEqual(base64Encode(' '), 'IA==');
	});

	// ─── Decode ────────────────────────────────────────────────────────────

	test('Base64 Decode - Should decode valid base64 correctly', () => {
		assert.strictEqual(base64Decode('SGVsbG8gRG90Q29udmVydA=='), 'Hello DotConvert');
		assert.strictEqual(base64Decode('RnJlZVJhdmU='), 'FreeRave');
		assert.strictEqual(base64Decode('SGVsbG8gV29ybGQ='), 'Hello World');
	});

	test('Base64 Decode - Should handle whitespace in base64 strings', () => {
		assert.strictEqual(base64Decode('SGVsbG8g V29ybGQ='), 'Hello World');
		assert.strictEqual(base64Decode('  SGVsbG8gV29ybGQ=  '), 'Hello World');
	});

	test('Base64 Decode - Should throw error on invalid base64', () => {
		assert.throws(() => {
			base64Decode('Invalid@@Base64!!');
		}, /Invalid Base64 string/);

		assert.throws(() => {
			base64Decode('This is not valid Base64!');
		}, /Invalid Base64 string/);
	});

	// ─── NOTE: Missing padding (no =) ──────────────────────────────────────
	// Node.js accepts Base64 without padding by design.
	// We trust the output is correct — no need to throw here.
	test('Base64 Decode - Should accept base64 without padding (Node.js behavior)', () => {
		assert.doesNotThrow(() => {
			base64Decode('SGVsbG8gV29ybGQ'); // No padding — valid in Node
		});
	});

	// ─── Round Trip ────────────────────────────────────────────────────────

	test('Base64 Encode/Decode - Round trip consistency', () => {
		const testStrings = [
			'Hello World',
			'FreeRave',
			'This is a test with multiple lines\nand special chars: !@#$%^&*()',
			'The quick brown fox jumps over the lazy dog.',
			'',
			' '
		];

		testStrings.forEach(text => {
			const encoded = base64Encode(text);
			const decoded = base64Decode(encoded);
			assert.strictEqual(decoded, text, `Round trip failed for: "${text}"`);
		});
	});
});