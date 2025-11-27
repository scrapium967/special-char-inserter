<<<<<<< HEAD
# special-char-inserter
=======
# Special Character Inserter for Obsidian

A simple and efficient Obsidian plugin to insert special characters (Greek letters, mathematical symbols, scientific notation, etc.) with ease.

## Features

- 🎯 Quick access with `Ctrl + .` hotkey
- ⌨️ Full keyboard navigation support
- 🎨 Clean and intuitive interface
- 📝 Easy to customize characters via JSON file
- 🔄 Category switching with Page Up/Down

## Installation

### Manual Installation

1. Download the latest release
2. Extract the files to your vault's plugins folder: `<vault>/.obsidian/plugins/special-char-inserter/`
3. Reload Obsidian
4. Enable the plugin in Settings → Community Plugins

### For Development
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/obsidian-special-char-inserter.git

# Navigate to your vault's plugin folder
cd /path/to/vault/.obsidian/plugins/special-char-inserter

# Install dependencies
npm install

# Build the plugin
npm run build
```

## Usage

1. Press `Ctrl + .` (or `Cmd + .` on Mac) to open the character selector
2. Use the mouse or keyboard to navigate:
   - **Arrow keys**: Move selection
   - **Page Up/Down**: Switch categories
   - **Enter**: Insert selected character
   - **Escape**: Close the modal
3. Click on any character to insert it

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl + .` | Open character selector |
| `←` `→` `↑` `↓` | Navigate characters |
| `Page Up` / `Page Down` | Switch categories |
| `Enter` | Insert selected character |
| `Escape` | Close modal |

## Customization

You can customize the available characters by editing the `special-chars.json` file:
```json
{
  "Greek": ["α", "β", "γ", "δ", ...],
  "Math": ["∞", "≈", "≠", "≤", ...],
  "YourCategory": ["your", "custom", "chars"]
}
```

After editing, rebuild the plugin:
```bash
npm run build
```

## Categories

- **Greek**: Greek letters (lowercase and uppercase)
- **Math**: Mathematical symbols
- **Science**: Scientific notation and arrows
- **Superscript**: Superscript numbers and symbols
- **Subscript**: Subscript numbers and symbols
- **Currency**: Currency symbols
- **Punctuation**: Special punctuation marks

## Development
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Build for development (with watch mode)
npm run dev
```

## License

MIT License - feel free to use and modify as needed.

## Support

If you encounter any issues or have suggestions, please open an issue on GitHub.

## Credits

Created for the Obsidian community.
>>>>>>> b073808 (Initial commit: Special Character Inserter plugin)
