#!/bin/bash

# VSCodium Marketplace Switcher Script
# Supports: Linux

FILE_PATH="/opt/vscodium/resources/app/product.json"

# Check if file exists
if [ ! -f "$FILE_PATH" ]; then
    echo "Error: product.json not found at $FILE_PATH"
    exit 1
fi

# Function to check status
check_status() {
    if grep -q "visualstudio.com" "$FILE_PATH"; then
        echo "🔵 Current Status: Microsoft Marketplace"
    else
        echo "🟢 Current Status: Open VSX"
    fi
}

# Function to switch marketplaces
switch_market() {
    if grep -q "visualstudio.com" "$FILE_PATH"; then
        echo "Switching to Open VSX..."
        sudo sed -i 's|"serviceUrl": "https://marketplace.visualstudio.com/_apis/public/gallery"|"serviceUrl": "https://open-vsx.org/vscode/gallery"|g' "$FILE_PATH"
        sudo sed -i 's|"itemUrl": "https://marketplace.visualstudio.com/items"|"itemUrl": "https://open-vsx.org/vscode/item"|g' "$FILE_PATH"
        echo "Done! Please restart VSCodium."
    else
        echo "Switching to MS Marketplace..."
        sudo sed -i 's|"serviceUrl": "https://open-vsx.org/vscode/gallery"|"serviceUrl": "https://marketplace.visualstudio.com/_apis/public/gallery"|g' "$FILE_PATH"
        sudo sed -i 's|"itemUrl": "https://open-vsx.org/vscode/item"|"itemUrl": "https://marketplace.visualstudio.com/items"|g' "$FILE_PATH"
        echo "Done! Please restart VSCodium."
    fi
}

# Menu
echo "--- VSCodium Marketplace Manager ---"
echo "1) Check Status"
echo "2) Switch Marketplace"
echo "3) Exit"
read -p "Select an option [1-3]: " choice

case $choice in
    1) check_status ;;
    2) switch_market ;;
    3) exit 0 ;;
    *) echo "Invalid option" ;;
esac