/**
 * @name TheFontHub
 * @author CheeseDoodleman
 * @description Best uh Font thing for dc.
 * @version 8.5.0
 */

module.exports = class TheFontHub {
    constructor() {
        const repoBase = "https://cdn.jsdelivr.net/gh/cheesedoodleman24-cmd/Fontss@main";
        
        // 67
        this.fonts = [
            { name: "Bestime", file: "Bestime.ttf" },
            { name: "Crystal Universe", file: "CrystalUniverse-Oblique.ttf" },
            { name: "Game Of Squids", file: "Game%20Of%20Squids.ttf" },
            { name: "Gwenchana", file: "Gwenchana.ttf" },
            { name: "Roblox", file: "RobloxFont-Regular.ttf" },
            { name: "Spicy Sale", file: "Spicy%20Sale.ttf" },
            { name: "Super Kidpop", file: "Super%20Kidpop.ttf" },
            { name: "Adrip", file: "adrip1.ttf" },
            { name: "Kindergarten", file: "kindergarten.ttf" }
        ].map(font => ({
            name: font.name,
            url: `${repoBase}/${font.file}`
        }));
    }

    start() {
        const saved = BdApi.Data.load("TheFontHub", "activeFont");
        if (saved) this.applyFont(saved);
    }

    stop() {
        BdApi.DOM.removeStyle("FontHubGlobal");
        BdApi.DOM.removeStyle("FontHubSettingsUI");
    }

    applyFont(font) {
        BdApi.DOM.removeStyle("FontHubGlobal");
        
        let family = `'${font.name}'`;
        let face = "";

        if (font.url) {
            face = `@font-face { 
                font-family: '${font.name}Remote'; 
                src: url('${font.url}'); 
            }`;
            family = `'${font.name}Remote'`;
        }

        BdApi.DOM.addStyle("FontHubGlobal", `
            ${face}
            
            :root {
                --font-primary: ${family}, "gg sans", sans-serif !important;
                --font-display: ${family}, "gg sans", sans-serif !important;
                --font-headline: ${family}, "gg sans", sans-serif !important;
            }

            html, body, div, span, label, input, textarea, h1, h2, h3, h4, h5, h6, section, strong, em, button {
                font-family: ${family}, "gg sans", sans-serif !important;
            }
        `);
    }

    getSettingsPanel() {
        const root = document.createElement("div");
        const activeFont = BdApi.Data.load("TheFontHub", "activeFont")?.name;

        let customCSS = `
            .fonthub-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
                gap: 12px;
                margin-bottom: 20px;
            }
            .fonthub-btn {
                background-color: var(--background-secondary-alt);
                border: 2px solid var(--background-tertiary);
                border-radius: 8px;
                padding: 15px 10px;
                color: var(--text-normal);
                cursor: pointer;
                text-align: center;
                transition: all 0.2s ease;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 80px;
            }
            .fonthub-btn:hover {
                background-color: var(--background-modifier-hover);
                transform: translateY(-2px);
                border-color: var(--brand-experiment-500);
            }
            .fonthub-btn.active {
                border-color: var(--brand-experiment);
                background-color: var(--brand-experiment-15a);
            }
            .fonthub-title {
                font-size: 18px;
                margin-bottom: 5px;
            }
            .fonthub-reset {
                width: 100%;
                padding: 12px;
                background-color: var(--button-danger-background);
                color: white;
                border: none;
                border-radius: 5px;
                font-weight: bold;
                cursor: pointer;
                transition: background 0.2s ease;
            }
            .fonthub-reset:hover {
                background-color: var(--button-danger-background-hover);
            }
        `;

        this.fonts.forEach(f => {
            customCSS += `
                @font-face {
                    font-family: '${f.name}Preview';
                    src: url('${f.url}');
                }
            `;
        });

        BdApi.DOM.addStyle("FontHubSettingsUI", customCSS);

        const grid = document.createElement("div");
        grid.className = "fonthub-grid";

        this.fonts.forEach(f => {
            const btn = document.createElement("div");
            btn.className = `fonthub-btn ${activeFont === f.name ? "active" : ""}`;
            
            const title = document.createElement("div");
            title.className = "fonthub-title";
            title.textContent = f.name;
            title.style.fontFamily = `'${f.name}Preview', sans-serif`;

            btn.appendChild(title);

            btn.onclick = () => {
                Array.from(grid.children).forEach(child => child.classList.remove("active"));
                btn.classList.add("active");
                
                this.applyFont(f);
                BdApi.Data.save("TheFontHub", "activeFont", f);
                BdApi.UI.showToast(`Applied Font: ${f.name}`, { type: "success" });
            };

            grid.appendChild(btn);
        });

        root.appendChild(grid);

        const resetBtn = document.createElement("button");
        resetBtn.className = "fonthub-reset";
        resetBtn.textContent = "RESET TO DEFAULT";
        resetBtn.onclick = () => {
            BdApi.DOM.removeStyle("FontHubGlobal");
            BdApi.Data.delete("TheFontHub", "activeFont");
            Array.from(grid.children).forEach(child => child.classList.remove("active"));
            BdApi.UI.showToast("Reset to Default", { type: "info" });
        };
        root.appendChild(resetBtn);

        return root;
    }
};
