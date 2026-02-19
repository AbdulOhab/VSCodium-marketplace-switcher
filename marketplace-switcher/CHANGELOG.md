# Change Log

All notable changes to the "marketplace-switcher" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [0.0.1] - 2026-02-19

### Added
- Initial release
- Switch between Microsoft Marketplace and Open VSX Registry
- Status check command to view current marketplace
- Cross-platform support (Linux, macOS, Windows)
- Configurable settings for custom product.json paths
- Platform-specific default path settings
- Custom path priority system (custom → platform-specific → built-in)
- Better error handling with detailed error messages
- Support for portable VSCodium installations

### Features
- `Marketplace: Switch Source` - Toggle between marketplaces
- `Marketplace: Check Status` - Display current marketplace
- Settings configuration for custom paths
- Auto-detection of VSCodium installation location
- Windows: Support for both user and system installations

### Technical
- Uses VSCode Extension API
- Modifies `product.json` file
- CommonJS module format
- ESLint configuration for code quality