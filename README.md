# Source Swap for VSCodium

Switch between Microsoft Marketplace and Open VSX Registry in VSCodium. VSCodium ships with Open VSX by default, so using the Microsoft Marketplace or other official sources for installing extensions becomes very difficult. Source Swap flips the underlying `product.json` config between the two registries, and can auto-detect your install and fix file permissions for you.

### VSIX Extension

1. **One-time Setup**
   - Press `Ctrl+Shift+P`
   - Run `Source Swap: Auto-Detect & Fix Setup`. It finds your VSCodium install and fixes permissions if needed (see [TECHNICAL-DETAILS.md](TECHNICAL-DETAILS.md#fixing-permissions-manually) for the manual steps)

2. **Use Commands**
   - Press `Ctrl+Shift+P`
   - Type `Source Swap: Switch Source` or `Source Swap: Check Status`

3. **Configure Custom Path** (Optional)
   - Go to Settings (`Ctrl+,` or `Cmd+,`)
   - Search for "Source Swap"
   - Set custom `product.json` path if needed

## Available Commands

### Extension Commands

Press `Ctrl+Shift+P` (Linux/Windows) or `Cmd+Shift+P` (macOS):

| Command                                 | Description                                    |
| ---------------------------------------- | ----------------------------------------------- |
| `Source Swap: Switch Source`             | Toggle between MS Marketplace and Open VSX      |
| `Source Swap: Check Status`              | Show currently active marketplace               |
| `Source Swap: Auto-Detect & Fix Setup`   | Find your VSCodium install and fix permissions  |

## Configuration Settings

Access via `Ctrl+,` (or `Cmd+,`) → Search "Source Swap":

| Setting                                        | Description                                      |
| ---------------------------------------------- | ------------------------------------------------ |
| `Source Swap: Product Json Path`               | Custom path to product.json (overrides defaults) |
| `Source Swap: Linux Path`                      | Default path for Linux systems                   |
| `Source Swap: Mac Path`                        | Default path for macOS systems                   |
| `Source Swap: Windows User Path`               | User installation path for Windows               |
| `Source Swap: Windows System Path`             | System installation path for Windows             |

**Custom Path Support**: Configure custom paths in Settings if your VSCodium installation is in a non-standard location.

## Building from Source

```bash
npm install
npm run lint
vsce package
```

**Requirements**:

- Node.js
- VSCodium 1.104+
- VSCode Engine: ^1.104.0

## Troubleshooting

### Permission Denied

Run `Source Swap: Auto-Detect & Fix Setup` (`Ctrl+Shift+P`). It detects the file and walks you through fixing permissions. For the manual command, see [TECHNICAL-DETAILS.md](TECHNICAL-DETAILS.md#fixing-permissions-manually).

> Permissions may need re-fixing after VSCodium updates via your package manager.

### File Not Found

Verify your VSCodium installation path matches the platform defaults in [TECHNICAL-DETAILS.md](TECHNICAL-DETAILS.md#file-paths), or configure a custom path:

1. Open Settings (`Ctrl+,` or `Cmd+,`)
2. Search for "Source Swap: Product Json Path"
3. Enter full path: `/your/custom/path/product.json`
4. Restart VSCodium

### Extension Not Working

1. Reload VSCodium: `Ctrl+Shift+P` → "Reload Window"
2. Reinstall VSIX file
3. Check console for errors (Help → Toggle Developer Tools)

## License

MIT, see [LICENSE](LICENSE).
