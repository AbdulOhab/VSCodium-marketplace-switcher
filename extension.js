const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const os = require('os');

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
                vscode.window.showInformationMessage('Current Source: Microsoft Marketplace');
            } else {
                vscode.window.showInformationMessage('Current Source: Open VSX (VSCodium Default)');
            }
        } catch (err) {
            vscode.window.showErrorMessage('Could not read status.');
        }
    });

    // --- Auto Setup: detect path, save it, fix permissions if needed ---
    let autoSetupCmd = vscode.commands.registerCommand('source-swap.autoSetup', async function () {
        const candidates = getCandidatePaths();
        const foundPath = candidates.find(candidatePath => fs.existsSync(candidatePath));

        if (!foundPath) {
            const choice = await vscode.window.showErrorMessage(
                'Could not auto-detect a VSCodium installation on this system. Set the path manually in Settings.',
                'Open Settings'
            );
            if (choice === 'Open Settings') {
                vscode.commands.executeCommand('workbench.action.openSettings', 'sourceSwap.productJsonPath');
            }
            return;
        }

        let writable = true;
        try {
            fs.accessSync(foundPath, fs.constants.W_OK);
        } catch {
            writable = false;
        }

        if (writable) {
            await vscode.workspace.getConfiguration('sourceSwap').update('productJsonPath', foundPath, vscode.ConfigurationTarget.Global);
            vscode.window.showInformationMessage(`Found and configured: ${foundPath}. No extra permissions needed — you're all set.`);
            return;
        }

        const choice = await vscode.window.showWarningMessage(
            `Found VSCodium config at ${foundPath}, but it's not writable. Fix permissions now?`,
            'Fix Now',
            'Cancel'
        );
        if (choice !== 'Fix Now') return;

        const terminal = vscode.window.createTerminal('Source Swap Setup');
        terminal.show();

        if (process.platform === 'win32') {
            terminal.sendText(
                `powershell -Command "Start-Process powershell -ArgumentList '-NoExit','-Command','icacls \\"${foundPath}\\" /grant \\"$env:USERNAME\\":F' -Verb RunAs"`
            );
            vscode.window.showInformationMessage('A Windows admin (UAC) prompt should appear — approve it to grant write access.');
        } else {
            terminal.sendText(`sudo chown "$(whoami)" "${foundPath}"`);
            vscode.window.showInformationMessage('Enter your password in the terminal that just opened to finish fixing permissions.');
        }

        await vscode.workspace.getConfiguration('sourceSwap').update('productJsonPath', foundPath, vscode.ConfigurationTarget.Global);
    });

    context.subscriptions.push(switchCmd, statusCmd, autoSetupCmd);
}

// Candidate VSCodium product.json locations per platform, used for auto-detection
function getCandidatePaths() {
    if (process.platform === 'linux') {
        return [
            '/usr/share/codium/resources/app/product.json',
            '/usr/share/vscodium/resources/app/product.json',
            '/opt/vscodium-bin/resources/app/product.json',
            '/opt/vscodium/resources/app/product.json',
            '/snap/codium/current/resources/app/product.json',
            path.join(os.homedir(), '.local/share/flatpak/app/com.vscodium.codium/current/active/files/share/codium/resources/app/product.json'),
            '/var/lib/flatpak/app/com.vscodium.codium/current/active/files/share/codium/resources/app/product.json'
        ];
    }
    if (process.platform === 'darwin') {
        return [
            '/Applications/VSCodium.app/Contents/Resources/app/product.json',
            path.join(os.homedir(), 'Applications/VSCodium.app/Contents/Resources/app/product.json')
        ];
    }
    if (process.platform === 'win32') {
        return [
            path.join(process.env.LOCALAPPDATA || '', 'Programs', 'VSCodium', 'resources', 'app', 'product.json'),
            path.join(process.env.LOCALAPPDATA || '', 'VSCodium', 'resources', 'app', 'product.json'),
            'C:\\Program Files\\VSCodium\\resources\\app\\product.json',
            'C:\\Program Files (x86)\\VSCodium\\resources\\app\\product.json'
        ];
    }
    return [];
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
        filePath = config.get('linuxPath', '/usr/share/codium/resources/app/product.json');
    } else if (process.platform === 'darwin') {
        filePath = config.get('macPath', '/Applications/VSCodium.app/Contents/Resources/app/product.json');
    } else if (process.platform === 'win32') {
        const windowsUserPath = config.get('windowsUserPath', '');
        const windowsSystemPath = config.get('windowsSystemPath', 'C:\\Program Files\\VSCodium\\resources\\app\\product.json');
        
        // Expand %LOCALAPPDATA% if present
        let userPath = windowsUserPath.replace('%LOCALAPPDATA%', process.env.LOCALAPPDATA || '');
        if (!userPath || userPath === '') {
            userPath = path.join(process.env.LOCALAPPDATA || '', 'Programs', 'VSCodium', 'resources', 'app', 'product.json');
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