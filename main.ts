import { App, Editor, MarkdownView, Modal, Plugin } from 'obsidian';

type SpecialCharsData = {
    [category: string]: string[];
};

class SpecialCharModal extends Modal {
    editor: Editor;
    selectedIndex: number = 0;
    currentCategory: string;
    categories: string[] = [];
    gridContainer: HTMLElement | null = null;
    charsData: SpecialCharsData;
    plugin: SpecialCharPlugin;
    
    constructor(app: App, editor: Editor, plugin: SpecialCharPlugin) {
        super(app);
        this.editor = editor;
        this.plugin = plugin;
        this.charsData = plugin.charsData;
        this.categories = Object.keys(this.charsData);
        this.currentCategory = this.categories[0] || 'Greek';
    }
    
    onOpen() {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.addClass('special-char-modal');
        
        // Title
        contentEl.createEl('h2', { text: 'Insert Special Character' });
        
        // Category tabs
        const tabContainer = contentEl.createDiv({ cls: 'char-category-tabs' });
        
        this.categories.forEach(cat => {
            const tab = tabContainer.createEl('button', {
                text: cat,
                cls: cat === this.currentCategory ? 'active' : ''
            });
            tab.addEventListener('click', () => {
                this.currentCategory = cat;
                this.selectedIndex = 0;
                this.updateDisplay();
            });
        });
        
        // Characters grid container
        this.gridContainer = contentEl.createDiv({ cls: 'char-grid-container' });
        
        this.updateDisplay();
    }
    
    updateDisplay() {
        if (!this.gridContainer) return;
        
        this.gridContainer.empty();
        
        const currentChars = this.charsData[this.currentCategory] || [];
        
        // Update active tab
        const tabs = this.contentEl.querySelectorAll('.char-category-tabs button');
        tabs.forEach((tab, idx) => {
            if (this.categories[idx] === this.currentCategory) {
                tab.addClass('active');
            } else {
                tab.removeClass('active');
            }
        });
        
        // Create grid
        const grid = this.gridContainer.createDiv({ cls: 'char-grid' });
        
        currentChars.forEach((char, index) => {
            const charEl = grid.createDiv({
                cls: index === this.selectedIndex ? 'char-item selected' : 'char-item'
            });
            charEl.setAttribute('data-index', index.toString());
            charEl.textContent = char;
            
            charEl.addEventListener('click', () => {
                this.insertChar(char);
            });
        });
        
        // Scroll to selected item
        this.scrollToSelected();
    }
    
    scrollToSelected() {
        if (!this.gridContainer) return;
        
        const selectedEl = this.gridContainer.querySelector('.char-item.selected') as HTMLElement;
        if (selectedEl) {
            selectedEl.scrollIntoView({ 
                block: 'nearest',
                inline: 'nearest',
                behavior: 'smooth'
            });
        }
    }
    
    insertChar(char: string) {
        this.editor.replaceSelection(char);
        this.close();
    }
    
    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
    
    switchCategory(direction: number) {
        const currentIndex = this.categories.indexOf(this.currentCategory);
        let newIndex = currentIndex + direction;
        
        // Wrap around
        if (newIndex < 0) {
            newIndex = this.categories.length - 1;
        } else if (newIndex >= this.categories.length) {
            newIndex = 0;
        }
        
        this.currentCategory = this.categories[newIndex];
        this.selectedIndex = 0;
        this.updateDisplay();
    }
    
    // Keyboard navigation
    handleKeyDown(evt: KeyboardEvent) {
        const currentChars = this.charsData[this.currentCategory] || [];
        
        if (evt.key === 'ArrowDown') {
            evt.preventDefault();
            this.selectedIndex = Math.min(this.selectedIndex + 8, currentChars.length - 1);
            this.updateDisplay();
        } else if (evt.key === 'ArrowUp') {
            evt.preventDefault();
            this.selectedIndex = Math.max(this.selectedIndex - 8, 0);
            this.updateDisplay();
        } else if (evt.key === 'ArrowRight') {
            evt.preventDefault();
            this.selectedIndex = Math.min(this.selectedIndex + 1, currentChars.length - 1);
            this.updateDisplay();
        } else if (evt.key === 'ArrowLeft') {
            evt.preventDefault();
            this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
            this.updateDisplay();
        } else if (evt.key === 'PageDown') {
            evt.preventDefault();
            this.switchCategory(1);
        } else if (evt.key === 'PageUp') {
            evt.preventDefault();
            this.switchCategory(-1);
        } else if (evt.key === 'Enter') {
            evt.preventDefault();
            if (currentChars[this.selectedIndex]) {
                this.insertChar(currentChars[this.selectedIndex]);
            }
        } else if (evt.key === 'Escape') {
            this.close();
        }
    }
}

export default class SpecialCharPlugin extends Plugin {
    charsData: SpecialCharsData = {};
    
    async onload() {
        // Load character data from JSON file
        await this.loadCharacterData();
        
        // Add command
        this.addCommand({
            id: 'open-special-char-modal',
            name: 'Open Special Character Selector',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                const modal = new SpecialCharModal(this.app, editor, this);
                modal.open();
                
                // Add keyboard event listener
                const keyHandler = (evt: KeyboardEvent) => {
                    modal.handleKeyDown(evt);
                };
                modal.contentEl.addEventListener('keydown', keyHandler);
                
                // Remove listener on close
                const originalClose = modal.onClose.bind(modal);
                modal.onClose = () => {
                    modal.contentEl.removeEventListener('keydown', keyHandler);
                    originalClose();
                };
            },
            hotkeys: [{ modifiers: ['Ctrl'], key: '.' }]
        });

        // Add styles
        this.addStyles();
        
        // Add command to reload character data
        this.addCommand({
            id: 'reload-special-chars',
            name: 'Reload Special Characters',
            callback: async () => {
                await this.loadCharacterData();
                console.log('Special characters reloaded');
            }
        });
    }
    
    async loadCharacterData() {
        try {
            const configPath = this.manifest.dir + '/special-chars.json';
            const data = await this.app.vault.adapter.read(configPath);
            this.charsData = JSON.parse(data);
        } catch (error) {
            console.error('Failed to load special-chars.json:', error);
            // Fallback to default characters
            this.charsData = {
                "Greek": ["α", "β", "γ", "δ", "ε", "ζ", "η", "θ", "λ", "μ", "π", "σ", "φ", "ω"],
                "Math": ["∞", "≈", "≠", "≤", "≥", "±", "×", "÷", "∑", "∫", "∂", "√", "∈", "∉"],
                "Science": ["°", "Å", "µ", "→", "←", "↔", "↑", "↓"]
            };
        }
    }
    
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .special-char-modal {
                padding: 20px;
            }
            
            .special-char-modal h2 {
                margin-top: 0;
                margin-bottom: 15px;
            }
            
            .char-category-tabs {
                display: flex;
                gap: 5px;
                margin-bottom: 15px;
                flex-wrap: wrap;
            }
            
            .char-category-tabs button {
                padding: 6px 12px;
                border: 1px solid var(--background-modifier-border);
                background: var(--background-primary);
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
            }
            
            .char-category-tabs button:hover {
                background: var(--background-modifier-hover);
            }
            
            .char-category-tabs button.active {
                background: var(--interactive-accent);
                color: var(--text-on-accent);
                border-color: var(--interactive-accent);
            }
            
            .char-grid-container {
                max-height: 400px;
                overflow-y: auto;
            }
            
            .char-grid {
                display: grid;
                grid-template-columns: repeat(8, 1fr);
                gap: 8px;
            }
            
            .char-item {
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 15px 10px;
                border: 2px solid var(--background-modifier-border);
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
                min-height: 50px;
                font-size: 28px;
                font-weight: bold;
            }
            
            .char-item:hover {
                background: var(--background-modifier-hover);
                border-color: var(--interactive-accent);
            }
            
            .char-item.selected {
                background: var(--interactive-accent);
                color: var(--text-on-accent);
                border-color: var(--interactive-accent);
                border-width: 3px;
            }
        `;
        document.head.appendChild(style);
    }
    
    onunload() {
    }
}
