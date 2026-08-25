const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

/** @param {vscode.ExtensionContext} context */
function activate(context) {
    // --- Marketplace Switch ---
    let switchCmd = vscode.commands.registerCommand('source-swap.switch', function () {
        const filePath = getProductJsonPath();
        if (!filePath) return;

        try {
            let content = fs.readFileSync(filePath, 'utf8');
            let json = JSON.parse(content);

            if (json.extensionsGallery.serviceUrl.includes('visualstudio.com')) {
                // Switch to Open VSX
                json.extensionsGallery = {
                    "serviceUrl": "https://open-vsx.org/vscode/gallery",
                    "itemUrl": "https://open-vsx.org/vscode/item",
                    "latestUrlTemplate": "https://open-vsx.org/vscode/gallery/{publisher}/{name}/latest",
                    "controlUrl": "https://raw.githubusercontent.com/EclipseFdn/publish-extensions/refs/heads/master/extension-control/extensions.json"
                };
                vscode.window.showInformationMessage('Successfully switched to Open VSX! Please restart VSCodium.');
            } else {
                // Switch to MS Marketplace
                json.extensionsGallery = {
                    "serviceUrl": "https://marketplace.visualstudio.com/_apis/public/gallery",
                    "cacheUrl": "https://vscode.blob.core.windows.net/gallery/index",
                    "itemUrl": "https://marketplace.visualstudio.com/items",
                    "latestUrlTemplate": "https://open-vsx.org/vscode/gallery/{publisher}/{name}/latest",
                    "controlUrl": "https://raw.githubusercontent.com/EclipseFdn/publish-extensions/refs/heads/master/extension-control/extensions.json"
                };
                vscode.window.showInformationMessage('Successfully switched to MS Marketplace! Please restart VSCodium.');
            }

            fs.writeFileSync(filePath, JSON.stringify(json, null, 2));
        } catch (err) {
            vscode.window.showErrorMessage('Permission Denied! Run VSCodium as Admin or check file permissions.');
        }
    });

    // --- Status Check ---
    let statusCmd = vscode.commands.registerCommand('source-swap.status', function () {
        const filePath = getProductJsonPath();
        if (!filePath) return;

        try {
            let content = fs.readFileSync(filePath, 'utf8');
            let json = JSON.parse(content);

            if (json.extensionsGallery.serviceUrl.includes('visualstudio.com')) {
                vscode.window.showInformationMessage('Current Source: 🔵 Microsoft Marketplace');
            } else {
                vscode.window.showInformationMessage('Current Source: 🟢 Open VSX (VSCodium Default)');
            }
        } catch (err) {
            vscode.window.showErrorMessage('Could not read status.');
        }
    });

    context.subscriptions.push(switchCmd, statusCmd);
}

// Helper function to detect file path based on operating system
function getProductJsonPath() {
    const config = vscode.workspace.getConfiguration('sourceSwap');
    
    // First priority: Custom path from settings
    let customPath = config.get('productJsonPath', '');
    if (customPath && customPath.trim() !== '') {
        if (fs.existsSync(customPath)) {
            return customPath;
        } else {
            vscode.window.showErrorMessage(`Custom path not found: ${customPath}`);
            return null;
        }
    }
    
    // Second priority: Platform-specific settings or defaults
    let filePath = '';
    if (process.platform === 'linux') {
        filePath = config.get('linuxPath', '/opt/vscodium/resources/app/product.json');
    } else if (process.platform === 'darwin') {
        filePath = config.get('macPath', '/Applications/VSCodium.app/Contents/Resources/app/product.json');
    } else if (process.platform === 'win32') {
        const windowsUserPath = config.get('windowsUserPath', '');
        const windowsSystemPath = config.get('windowsSystemPath', 'C:\\Program Files\\VSCodium\\resources\\app\\product.json');
        
        // Expand %LOCALAPPDATA% if present
        let userPath = windowsUserPath.replace('%LOCALAPPDATA%', process.env.LOCALAPPDATA || '');
        if (!userPath || userPath === '') {
            userPath = path.join(process.env.LOCALAPPDATA || '', 'VSCodium', 'resources', 'app', 'product.json');
        }
        
        filePath = userPath;
        if (!fs.existsSync(filePath)) {
            filePath = windowsSystemPath;
        }
    }

    if (!fs.existsSync(filePath)) {
        vscode.window.showErrorMessage(`Config file not found: ${filePath}. You can set a custom path in Settings.`);
        return null;
    }
    return filePath;
}

function deactivate() {}

module.exports = { activate, deactivate };