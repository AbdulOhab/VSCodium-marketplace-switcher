# Marketplace Switcher for VSCodium

Switch between Microsoft Marketplace and Open VSX Registry in VSCodium with a single command.

## 📦 What's Included

This project provides **two ways** to switch marketplaces:

1. **VSIX Extension** - Install directly into VSCodium (Cross-platform)
2. **Shell Script** - Standalone bash script (Linux only)

Both methods modify VSCodium's `product.json` to change the extension gallery source.

---

## 🚀 Quick Start

### Option 1: VSIX Extension (Recommended)

1. **Install Extension**
   ```
   Open VSCodium → Extensions (Ctrl+Shift+X) → ⋯ → Install from VSIX
   Select: marketplace-switcher-0.0.1.vsix
   ```

2. **Linux Setup** (one-time)
   ```bash
   sudo chown $USER:$USER /opt/vscodium/resources/app/product.json
   ```

3. **Use Commands**
   - Press `Ctrl+Shift+P`
   - Type `Marketplace: Switch Source` or `Marketplace: Check Status`

### Option 2: Shell Script (Linux Only)

```bash
chmod +x vscodium-marketplace-switcher.sh
./vscodium-marketplace-switcher.sh
```

Interactive menu:
- Check current status
- Switch marketplace
- Auto-detects current source

---

## ✨ Features

| Feature | Extension | Script |
|---------|-----------|--------|
| Toggle Marketplaces | ✅ | ✅ |
| Check Status | ✅ | ✅ |
| Linux | ✅ | ✅ |
| Windows | ✅ | ❌ |
| macOS | ✅ | ❌ |
| GUI Integration | ✅ | ❌ |
| Terminal Use | ❌ | ✅ |

---

## 📋 Available Commands

### Extension Commands

Press `Ctrl+Shift+P` (Linux/Windows) or `Cmd+Shift+P` (macOS):

| Command | Description |
|---------|-------------|
| `Marketplace: Switch Source` | Toggle between MS Marketplace and Open VSX |
| `Marketplace: Check Status` | Show currently active marketplace |

### Shell Script Menu

```
--- VSCodium Marketplace Manager ---
1) Check Status
2) Switch Marketplace
3) Exit
```

---

## 🔧 Technical Details

### Marketplace Configurations

**Open VSX Registry** (VSCodium Default):
```json
{
  "serviceUrl": "https://open-vsx.org/vscode/gallery",
  "itemUrl": "https://open-vsx.org/vscode/item"
}
```

**Microsoft Marketplace** (VS Code Default):
```json
{
  "serviceUrl": "https://marketplace.visualstudio.com/_apis/public/gallery",
  "cacheUrl": "https://vscode.blob.core.windows.net/gallery/index",
  "itemUrl": "https://marketplace.visualstudio.com/items"
}
```

### File Paths

| Platform | product.json Location |
|----------|----------------------|
| **Linux** | `/opt/vscodium/resources/app/product.json` |
| **macOS** | `/Applications/VSCodium.app/Contents/Resources/app/product.json` |
| **Windows** | `%LOCALAPPDATA%\VSCodium\resources\app\product.json` |

---

## 🛠️ Building from Source

```bash
cd marketplace-switcher/
npm install
npm run lint
npm run test
vsce package
```

**Requirements**:
- Node.js
- VSCodium 1.104+
- VSCode Engine: ^1.104.0

---

## 🔍 Troubleshooting

### Permission Denied (Linux)

```bash
sudo chown $USER:$USER /opt/vscodium/resources/app/product.json
```

> ⚠️ Re-run after VSCodium updates via package manager

### File Not Found

Verify VSCodium installation path matches platform defaults above.

### Extension Not Working

1. Reload VSCodium: `Ctrl+Shift+P` → "Reload Window"
2. Reinstall VSIX file
3. Check console for errors (Help → Toggle Developer Tools)

---

## 📁 Project Structure

```
marketplace-switcher/
├── marketplace-switcher/
│   ├── extension.js              # Main extension logic
│   ├── package.json              # Extension manifest
│   ├── icon.png                  # Extension icon
│   ├── marketplace-switcher-0.0.1.vsix  # Built package
│   └── README.md                 # Extension docs
├── vscodium-marketplace-switcher.sh  # Shell script
└── README.md                     # This file
```

---

## 💡 Usage Tips

### Verify Current Marketplace

**Microsoft Marketplace**: Search for proprietary extensions (GitHub Copilot, Live Share)

**Open VSX**: Extension URLs point to `open-vsx.org`

### When to Switch

- **Use MS Marketplace** for proprietary extensions
- **Use Open VSX** for open-source alternatives

---

## 📄 License

This extension is provided as-is for VSCodium users.

---

## 🙏 Credits

Built for the VSCodium community to enjoy the best of both worlds.

*Part of the [VSCodium Marketplace Switcher](https://github.com/AbdulOhab/VSCodium-marketplace-switcher) project.*
