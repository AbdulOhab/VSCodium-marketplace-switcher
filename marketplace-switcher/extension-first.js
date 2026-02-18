const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

/**
 * This method is called when your extension is activated.
 */
function activate(context) {
    // Register the command
    let disposable = vscode.commands.registerCommand('marketplace-switcher.switch', function () {
        let filePath = '';

        // Detect Operating System
        if (process.platform === 'linux') {
            filePath = '/opt/vscodium/resources/app/product.json';
        } else if (process.platform === 'darwin') { // macOS
            filePath = '/Applications/VSCodium.app/Contents/Resources/app/product.json';
        } else if (process.platform === 'win32') { // Windows
            filePath = path.join(process.env.LOCALAPPDATA, 'VSCodium', 'resources', 'app', 'product.json');
            
            // Fallback for System-wide (Global) installation
            if (!fs.existsSync(filePath)) {
                filePath = 'C:\\Program Files\\VSCodium\\resources\\app\\product.json';
            }
        }

        // Check if the file exists
        if (!fs.existsSync(filePath)) {
            vscode.window.showErrorMessage(`Configuration file not found at: ${filePath}`);
            return;
        }

        try {
            // Read and parse product.json
            let content = fs.readFileSync(filePath, 'utf8');
            let json = JSON.parse(content);

            // Switching Logic: Replace the entire extensionsGallery object
            if (json.extensionsGallery.serviceUrl.includes('visualstudio.com')) {
                
                // --- SWITCHING TO OPEN-VSX (VSCodium Default) ---
                json.extensionsGallery = {
                    "serviceUrl": "https://open-vsx.org/vscode/gallery",
                    "itemUrl": "https://open-vsx.org/vscode/item",
                    "latestUrlTemplate": "https://open-vsx.org/vscode/gallery/{publisher}/{name}/latest",
                    "controlUrl": "https://raw.githubusercontent.com/EclipseFdn/publish-extensions/refs/heads/master/extension-control/extensions.json"
                };
                
                // Show simple notification without button
                vscode.window.showInformationMessage('Switched to Open VSX! Please restart VSCodium manually.');

            } else {
                
                // --- SWITCHING TO MICROSOFT MARKETPLACE (VS Code Default) ---
                json.extensionsGallery = {
                    "serviceUrl": "https://marketplace.visualstudio.com/_apis/public/gallery",
                    "cacheUrl": "https://vscode.blob.core.windows.net/gallery/index",
                    "itemUrl": "https://marketplace.visualstudio.com/items",
                    "latestUrlTemplate": "https://open-vsx.org/vscode/gallery/{publisher}/{name}/latest",
                    "controlUrl": "https://raw.githubusercontent.com/EclipseFdn/publish-extensions/refs/heads/master/extension-control/extensions.json"
                };

                // Show simple notification without button
                vscode.window.showInformationMessage('Switched to MS Marketplace! Please restart VSCodium manually.');
            }

            // Save the file with formatting
            fs.writeFileSync(filePath, JSON.stringify(json, null, 2));

        } catch (err) {
            vscode.window.showErrorMessage('Permission Denied! Please check file permissions or run as Admin.');
        }
    });

    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
}