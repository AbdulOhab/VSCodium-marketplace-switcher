# Marketplace Switcher Extension

A VSCodium extension for switching between Microsoft Marketplace and Open VSX Registry.

## Features

- Toggle between marketplaces with one command
- Check current marketplace status
- Cross-platform support (Linux, Windows, macOS)
- Auto-detection & instant restart

## Installation

1. Open VSCodium Extensions (`Ctrl+Shift+X`)
2. Click ⋯ → **Install from VSIX...**
3. Select `marketplace-switcher-0.0.1.vsix`

**Linux Setup** (one-time):
```bash
sudo chown $USER:$USER /opt/vscodium/resources/app/product.json
```

## Usage

Press `Ctrl+Shift+P` → Type command:

| Command | Action |
|---------|--------|
| `Marketplace: Switch Source` | Toggle marketplace |
| `Marketplace: Check Status` | Show current source |

## Requirements

- VSCodium 1.104+
- Linux: Write permissions to `/opt/vscodium/resources/app/product.json`

## Troubleshooting

**Permission denied (Linux)**:
```bash
sudo chown $USER:$USER /opt/vscodium/resources/app/product.json
```

**File not found**: Verify VSCodium installed at default path:
- Linux: `/opt/vscodium/resources/app/product.json`
- macOS: `/Applications/VSCodium.app/Contents/Resources/app/product.json`
- Windows: `%LOCALAPPDATA%\VSCodium\resources\app\product.json`

## Quick Reference

| Platform | Command Palette | Switch Command |
|----------|----------------|----------------|
| Linux/Windows | `Ctrl+Shift+P` | `Marketplace: Switch Source` |
| macOS | `Cmd+Shift+P` | `Marketplace: Switch Source` |

## License

Provided as-is for VSCodium users.
