# Contributing to DotConvert

First off, thanks for taking the time to contribute! 🎉

---

## Getting Started

### 1. Fork & Clone

```bash
git clone https://github.com/kareem2099/dotconvert.git
cd dotconvert
npm install
```

### 2. Run in Development Mode

```bash
# Open in VS Code
code .

# Press F5 → opens a new Extension Development Host window
```

### 3. Run Tests

```bash
npm test
```

---

## Project Structure

```
dotconvert/
├── src/
│   ├── extension.ts        # Main extension entry point
│   └── test/
│       └── extension.test.ts  # All tests
├── images/
│   └── icon.png            # Extension icon
├── package.json            # Extension manifest
├── CHANGELOG.md
├── CONTRIBUTING.md
└── README.md
```

---

## Versioning Strategy

Each **major version** focuses on ONE category only:

| Version | Focus |
|---------|-------|
| `1.x` | JSON / Data Format Conversions |
| `2.x` | Code / Language Type Generation |
| `3.x` | CSS / Styling Conversions |
| `4.x` | Encoding / Decoding |

> 🚫 Never mix categories across major versions.

---

## Guidelines

- ✅ Every command must work via **Right-click menu AND Command Palette**
- ✅ Always handle errors gracefully with clear messages
- ✅ Write tests for every new conversion function
- ✅ Keep each minor release small — max 4–6 features
- ✅ Update `CHANGELOG.md` with every change
- 🚫 Don't add features outside the current major version's category

---

## Submitting a Pull Request

1. Create a branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Run tests: `npm test` — all must pass ✅
4. Commit: `git commit -m "feat: describe your change"`
5. Push and open a Pull Request

---

## Reporting Bugs

Open an issue on [GitHub](https://github.com/FreeRave/dotconvert/issues) with:
- VS Code version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
