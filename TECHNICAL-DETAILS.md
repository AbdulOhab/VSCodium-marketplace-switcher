# Technical Details

How Source Swap works under the hood, and how to do the same thing by hand without the extension.

## How It Works

VSCodium (and VS Code) decide which extension marketplace to query based on the `extensionsGallery` block inside their `product.json` file. Source Swap edits that block directly. It doesn't call any API, it just rewrites JSON on disk and asks you to restart VSCodium so the change takes effect.

### `Source Swap: Switch Source` (`source-swap.switch`)

1. Resolves the path to `product.json` (see [Path Resolution](#path-resolution)).
2. Reads and parses the file.
3. Checks whether `extensionsGallery.serviceUrl` currently contains `visualstudio.com`.
4. Replaces the whole `extensionsGallery` object with the *other* marketplace's config (see [Marketplace Configurations](#marketplace-configurations)) and writes the file back.

### `Source Swap: Check Status` (`source-swap.status`)

Same read + check as `switch`, but only reports the current source. It never writes to the file.

### `Source Swap: Auto-Detect & Setup` (`source-swap.autoSetup`)

1. Scans a list of known VSCodium install locations for the current OS (see [File Paths](#file-paths)) and picks the first one that exists.
2. Saves that path to the `sourceSwap.productJsonPath` setting automatically, so `switch`/`status` use it without any manual configuration.
3. Checks whether the file is writable. If it isn't, it opens an integrated terminal and runs the platform's permission-fix command (see [Fixing Permissions](#fixing-permissions)). You type your own password directly into that terminal or OS prompt. The extension never reads, stores, or transmits it.

## Path Resolution

`getProductJsonPath()` picks a path in this priority order:

1. `sourceSwap.productJsonPath` (custom override, if set, e.g. by `autoSetup`)
2. The platform-specific setting (`sourceSwap.linuxPath` / `macPath` / `windowsUserPath` / `windowsSystemPath`)
3. The built-in default for your platform

## Marketplace Configurations

**Open VSX Registry** (VSCodium default):

```json
{
  "serviceUrl": "https://open-vsx.org/vscode/gallery",
  "itemUrl": "https://open-vsx.org/vscode/item",
  "latestUrlTemplate": "https://open-vsx.org/vscode/gallery/{publisher}/{name}/latest",
  "controlUrl": "https://raw.githubusercontent.com/EclipseFdn/publish-extensions/refs/heads/master/extension-control/extensions.json"
}
```

**Microsoft Marketplace** (VS Code default):

```json
{
  "serviceUrl": "https://marketplace.visualstudio.com/_apis/public/gallery",
  "cacheUrl": "https://vscode.blob.core.windows.net/gallery/index",
  "itemUrl": "https://marketplace.visualstudio.com/items",
  "latestUrlTemplate": "https://open-vsx.org/vscode/gallery/{publisher}/{name}/latest",
  "controlUrl": "https://raw.githubusercontent.com/EclipseFdn/publish-extensions/refs/heads/master/extension-control/extensions.json"
}
```

## File Paths

### Defaults (used if no custom path is set)

| Platform    | product.json Location                                            |
| ----------- | ---------------------------------------------------------------- |
| **Linux**   | `/usr/share/codium/resources/app/product.json`                   |
| **macOS**   | `/Applications/VSCodium.app/Contents/Resources/app/product.json` |
| **Windows** | `%LOCALAPPDATA%\Programs\VSCodium\resources\app\product.json`     |

### Candidates checked by Auto-Detect & Setup

| Platform    | Locations scanned, in order                                                                                                                                                                            |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Linux**   | `/usr/share/codium/...` (official apt/dnf/zypper repo), `/usr/share/vscodium/...` (AUR `vscodium`), `/opt/vscodium-bin/...` (AUR `vscodium-bin`), `/opt/vscodium/...` (manual tarball install), `/snap/codium/current/...` (Snap), `~/.local/share/flatpak/app/com.vscodium.codium/current/active/files/share/codium/...` (Flatpak, per-user), `/var/lib/flatpak/app/com.vscodium.codium/current/active/files/share/codium/...` (Flatpak, system-wide) |
| **macOS**   | `/Applications/VSCodium.app/...`, `~/Applications/VSCodium.app/...`                                                                                                                                    |
| **Windows** | `%LOCALAPPDATA%\Programs\VSCodium\...` (per-user), `%LOCALAPPDATA%\VSCodium\...` (older per-user layout), `C:\Program Files\VSCodium\...`, `C:\Program Files (x86)\VSCodium\...`                       |

If none of these match your install, set `sourceSwap.productJsonPath` manually in Settings.

> Flatpak note: editing `product.json` inside a Flatpak install works, but the next time Flatpak updates VSCodium it reinstalls that file and your marketplace choice reverts. Re-run `Source Swap: Switch Source` after each update, or use one of the non-Flatpak install methods above if that's not workable for you.

## Fixing Permissions Manually

`product.json` is usually installed by a package manager and owned by root/Administrator, so writing to it needs elevated permissions once. `Source Swap: Auto-Detect & Setup` automates this, but if you'd rather do it yourself:

### Linux / macOS

```bash
sudo chown "$(whoami)" /path/to/product.json
```

> Re-run this after VSCodium updates through your package manager. Updates often reset ownership back to root.

### Windows (system-wide installs only)

Per-user installs under `%LOCALAPPDATA%` are already owned by you and normally don't need this. For a system-wide `Program Files` install, run PowerShell **as Administrator**:

```powershell
icacls "C:\Program Files\VSCodium\resources\app\product.json" /grant "$env:USERNAME:F"
```

## Switching Manually (without the extension)

1. Open `product.json` in a text editor with the permissions above already applied.
2. Find the `extensionsGallery` key and replace its value with one of the two configs under [Marketplace Configurations](#marketplace-configurations).
3. Save the file and restart VSCodium.
