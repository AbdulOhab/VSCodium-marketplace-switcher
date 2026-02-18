const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

function activate(context) {
    // --- Marketplace Switch ---
    let switchCmd = vscode.commands.registerCommand('marketplace-switcher.switch', function () {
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
    let statusCmd = vscode.commands.registerCommand('marketplace-switcher.status', function () {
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
    let filePath = '';
    if (process.platform === 'linux') {
        filePath = '/opt/vscodium/resources/app/product.json';
    } else if (process.platform === 'darwin') {
        filePath = '/Applications/VSCodium.app/Contents/Resources/app/product.json';
    } else if (process.platform === 'win32') {
        filePath = path.join(process.env.LOCALAPPDATA, 'VSCodium', 'resources', 'app', 'product.json');
        if (!fs.existsSync(filePath)) {
            filePath = 'C:\\Program Files\\VSCodium\\resources\\app\\product.json';
        }
    }

    if (!fs.existsSync(filePath)) {
        vscode.window.showErrorMessage(`Config file not found: ${filePath}`);
        return null;
    }
    return filePath;
}

function deactivate() {}

module.exports = { activate, deactivate };