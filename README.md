# Marketplace Switcher for VSCodium

Switch between Microsoft Marketplace and Open VSX Registry in VSCodium with a single command.

## What's Included

This project provides **two ways** to switch marketplaces:

1. **VSIX Extension** - Install directly into VSCodium (Cross-platform)
2. **Shell Script** - Standalone bash script (Linux only)

Both methods modify VSCodium's `product.json` to change the extension gallery source.

## Quick Start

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

4. **Configure Custom Path** (Optional)
   - Go to Settings (`Ctrl+,` or `Cmd+,`)
   - Search for "Marketplace Switcher"
   - Set custom `product.json` path if needed

### Option 2: Shell Script (Linux Only)

```bash
chmod +x vscodium-marketplace-switcher.sh
./vscodium-marketplace-switcher.sh
```

Interactive menu:

- Check current status
- Switch marketplace
- Auto-detects current source

## Available Commands

### Extension Commands

Press `Ctrl+Shift+P` (Linux/Windows) or `Cmd+Shift+P` (macOS):

| Command                      | Description                                |
| ---------------------------- | ------------------------------------------ |
| `Marketplace: Switch Source` | Toggle between MS Marketplace and Open VSX |
| `Marketplace: Check Status`  | Show currently active marketplace          |

## Technical Details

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

| Platform    | product.json Location                                            |
| ----------- | ---------------------------------------------------------------- |
| **Linux**   | `/opt/vscodium/resources/app/product.json`                       |
| **macOS**   | `/Applications/VSCodium.app/Contents/Resources/app/product.json` |
| **Windows** | `%LOCALAPPDATA%\VSCodium\resources\app\product.json`             |

**Custom Path Support**: You can configure custom paths in Settings → Extensions → Marketplace Switcher.

## Configuration Settings

Access via `Ctrl+,` (or `Cmd+,`) → Search "Marketplace Switcher":

| Setting                      | Description                                      | Default                                          |
| ---------------------------- | ------------------------------------------------ | ------------------------------------------------ |
| `Product Json Path`          | Custom path to product.json (overrides defaults) | Empty (uses platform default)                    |
| `Linux Path`                 | Default path for Linux                           | `/opt/vscodium/resources/app/product.json`       |
| `Mac Path`                   | Default path for macOS                           | `/Applications/VSCodium.app/.../product.json`    |
| `Windows User Path`          | User installation path for Windows               | `%LOCALAPPDATA%\VSCodium\...\product.json`       |
| `Windows System Path`        | System installation path for Windows             | `C:\Program Files\VSCodium\...\product.json`    |

**Priority Order**:
1. Custom path (if set)
2. Platform-specific setting
3. Built-in default

## Building from Source

```bash
cd marketplace-switcher/
npm install
npm run lint
vsce package
```

**Requirements**:

- Node.js
- VSCodium 1.104+
- VSCode Engine: ^1.104.0

## Troubleshooting

### Permission Denied (Linux)

```bash
sudo chown $USER:$USER /opt/vscodium/resources/app/product.json
```

> Re-run after VSCodium updates via package manager

### File Not Found

Verify VSCodium installation path matches platform defaults above, or configure a custom path in Settings → Extensions → Marketplace Switcher → Product Json Path.

### Custom Installation Location

If VSCodium is installed in a non-standard location:

1. Open Settings (`Ctrl+,` or `Cmd+,`)
2. Search for "Marketplace Switcher: Product Json Path"
3. Enter the full path to your `product.json` file
4. Example: `/custom/path/vscodium/resources/app/product.json`

### Extension Not Working

1. Reload VSCodium: `Ctrl+Shift+P` → "Reload Window"
2. Reinstall VSIX file
3. Check console for errors (Help → Toggle Developer Tools)
