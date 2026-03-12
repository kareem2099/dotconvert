# DotConvert 🔄

> Quick data conversions right inside VS Code — no more switching to external websites.

[![Version](https://img.shields.io/badge/version-1.1.0-6d6aff)](https://marketplace.visualstudio.com/items?itemName=FreeRave.dotconvert)
[![License](https://img.shields.io/badge/license-MIT-6affd4)](LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.85.0-blue)](https://code.visualstudio.com/)

---

## Features

### ✅ v1.1.0 — XML, CSV & JSON Conversions

### ✅ v1.0.0 — Base64 Encode / Decode

Select any text in your editor, right-click, and convert instantly.

**How to use:**
1. Select the text you want to convert
2. Right-click → **DotConvert** → choose action
3. Done ✅

Or use the **Command Palette** (`Ctrl+Shift+P`) and type `DotConvert`.

---

## Available Commands

| Command | Description |
|---------|-------------|
| `DotConvert: Base64 Encode` | Encode selected text to Base64 |
| `DotConvert: Base64 Decode` | Decode selected Base64 to plain text |
| `DotConvert: XML → JSON` | Convert selected XML to formatted JSON |
| `DotConvert: JSON → XML` | Convert selected JSON to XML |
| `DotConvert: CSV → JSON` | Convert selected CSV to JSON array |
| `DotConvert: JSON → CSV` | Convert selected JSON array to CSV |

---

## Roadmap

| Version | Theme | Status |
|---------|-------|--------|
| `1.0.0` | Base64 Encode / Decode | ✅ Shipped |
| `1.1.0` | XML ↔ JSON, CSV ↔ JSON | ✅ Shipped |
| `1.2.0` | JSON Power Tools (Minify, Sort, Validate) | 🔜 Next |
| `2.0.0` | JSON → TypeScript / Python / Go Types | 🗺️ Future |
| `3.0.0` | CSS ↔ Tailwind, SCSS → CSS | 🗺️ Future |
| `4.0.0` | JWT, Timestamp, URL Encode/Decode | 🗺️ Future |

---

## Requirements

- VS Code `^1.85.0`
- No setup needed — works out of the box

---

## Known Issues

None at the moment. Found a bug? [Open an issue](https://github.com/kareem2099/dotconvert/issues).

---

## Release Notes

### 1.1.0
- XML → JSON and JSON → XML
- CSV → JSON and JSON → CSV
- Error handling for invalid XML and CSV

### 1.0.0
- Initial release
- Base64 Encode / Decode via right-click and Command Palette
- DotConvert submenu (visible only when text is selected)

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

[MIT](LICENSE) © FreeRave