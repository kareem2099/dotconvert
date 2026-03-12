# Changelog

All notable changes to **DotConvert** will be documented in this file.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.1.0] - 2026-03-12

### Added
- XML → JSON — select XML text → convert to formatted JSON
- JSON → XML — select JSON text → convert to XML
- CSV → JSON — select CSV text → convert to JSON array of objects (handles quoted commas + empty lines)
- JSON → CSV — select JSON array → convert to CSV with headers (auto-wraps comma values in quotes)
- Error handling for invalid XML and CSV input

### Removed
- Prettify JSON — VS Code already has Format Document (Ctrl+Shift+I) built-in

### Dependencies
- Added `fast-xml-parser ^4.5.4` for XML ↔ JSON conversion

---

## [1.0.0] - 2026-03-12

### Added
- Base64 Encode — select text → encode to Base64
- Base64 Decode — select Base64 string → decode to plain text
- Right-click context menu with **DotConvert** submenu (visible only when text is selected)
- Command Palette support for all commands
- Error handling for invalid Base64 input
- Success notifications after each conversion
- Custom icon and publisher metadata

---

## [Unreleased] — 1.2.0

### Planned
- Minify JSON
- Sort JSON Keys (A→Z)
- Validate JSON
- Escape JSON String