# DotConvert 🔄

> Quick data conversions right inside VS Code — no more switching to external websites.

[![Version](https://img.shields.io/badge/version-1.0.0-6d6aff)](https://marketplace.visualstudio.com/items?itemName=FreeRave.dotconvert)
[![License](https://img.shields.io/badge/license-MIT-6affd4)](LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.110.0-blue)](https://code.visualstudio.com/)

---

## Features

### ✅ v1.0.0 — Base64 Encode / Decode

Select any text in your editor, right-click, and convert instantly.

**How to use:**
1. Select the text you want to convert
2. Right-click → **DotConvert** → choose action
3. Done ✅

Or use the **Command Palette** (`Ctrl+Shift+P`):
- `DotConvert: Base64 Encode`
- `DotConvert: Base64 Decode`

---

## Roadmap

| Version | Theme | Status |
|---------|-------|--------|
| `1.0.0` | Base64 Encode / Decode | ✅ Shipped |
| `1.1.0` | XML ↔ JSON, CSV ↔ JSON | 🔜 Next |
| `1.2.0` | JSON Power Tools (Minify, Prettify, Sort) | 💡 Planned |
| `2.0.0` | JSON → TypeScript / Python / Go Types | 🗺️ Future |
| `3.0.0` | CSS ↔ Tailwind, SCSS → CSS | 🗺️ Future |
| `4.0.0` | JWT, Timestamp, URL Encode/Decode | 🗺️ Future |

---

## Requirements

No dependencies required for v1.0.0. Works out of the box.

---

## Known Issues

None at the moment. Found a bug? [Open an issue](https://github.com/kareem2099/dotconvert/issues).

---

## Release Notes

### 1.0.0
- Initial release
- Base64 Encode via right-click and Command Palette
- Base64 Decode via right-click and Command Palette
- Error handling for invalid Base64 strings
- DotConvert submenu in context menu (only shown when text is selected)

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

[MIT](LICENSE) © FreeRave
