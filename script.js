const marketData = [
    {
        sector: "Technology",
        stocks: [
            { s: "NVDA", p: "182.21", c: -1.9, size: "lg" },
            { s: "AAPL", p: "260.20", c: -0.3, size: "lg" },
            { s: "AVGO", p: "338.72", c: -4.5, size: "md" },
            { s: "CSCO", p: "74.72", c: -1.0, size: "sm" },
            { s: "IBM", p: "305.58", c: 0.7, size: "sm" },
            { s: "INTC", p: "48.25", c: 2.0, size: "sm" },
            { s: "QCOM", p: "163.85", c: -0.8, size: "sm" },
            { s: "MU", p: "336.39", c: -0.5, size: "sm" },
            { s: "ADI", p: "220.10", c: -0.1, size: "xs" },
            { s: "TXN", p: "175.40", c: 1.2, size: "xs" }
        ]
    },
    {
        sector: "Computer Software",
        stocks: [
            { s: "MSFT", p: "465.43", c: -1.1, size: "lg" },
            { s: "GOOG", p: "334.53", c: -0.6, size: "lg" },
            { s: "META", p: "620.99", c: -1.6, size: "lg" },
            { s: "ORCL", p: "197.02", c: -2.6, size: "md" },
            { s: "PLTR", p: "178.52", c: -0.3, size: "sm" },
            { s: "CRM", p: "240.31", c: -0.3, size: "sm" },
            { s: "NOW", p: "1036.95", c: -0.9, size: "sm" },
            { s: "ADBE", p: "485.20", c: -1.2, size: "xs" },
            { s: "PANW", p: "310.15", c: 0.5, size: "xs" }
        ]
    },
    {
        sector: "Finance",
        stocks: [
            { s: "BRK.A", p: "743448", c: 0.0, size: "lg" },
            { s: "JPM", p: "307.96", c: -0.9, size: "md" },
            { s: "BAC", p: "51.98", c: -4.6, size: "md" },
            { s: "WFC", p: "89.13", c: -4.8, size: "sm" },
            { s: "GS", p: "930.05", c: -0.8, size: "sm" },
            { s: "AXP", p: "355.28", c: -0.7, size: "sm" },
            { s: "MS", p: "102.45", c: 1.1, size: "xs" },
            { s: "C", p: "65.12", c: -0.4, size: "xs" }
        ]
    },
    {
        sector: "Consumer Goods",
        stocks: [
            { s: "PG", p: "165.40", c: 0.2, size: "lg" },
            { s: "KO", p: "68.12", c: -0.5, size: "md" },
            { s: "PEP", p: "175.30", c: -1.2, size: "md" },
            { s: "PM", p: "115.40", c: 0.8, size: "sm" },
            { s: "EL", p: "145.20", c: -3.4, size: "sm" },
            { s: "CL", p: "92.15", c: 0.1, size: "xs" }
        ]
    },
    {
        sector: "Healthcare",
        stocks: [
            { s: "UNH", p: "585.20", c: 1.2, size: "lg" },
            { s: "PFE", p: "28.15", c: -1.1, size: "md" },
            { s: "ABT", p: "105.40", c: 0.4, size: "md" },
            { s: "TMO", p: "560.12", c: -0.8, size: "sm" },
            { s: "BMY", p: "52.30", c: -0.2, size: "xs" },
            { s: "AMGN", p: "315.45", c: 0.7, size: "xs" }
        ]
    },
    {
        sector: "Pharmaceuticals",
        stocks: [
            { s: "LLY", p: "1066.76", c: -0.9, size: "lg" },
            { s: "JNJ", p: "217.22", c: 1.7, size: "md" },
            { s: "ABBV", p: "222.71", c: 0.9, size: "md" },
            { s: "MRK", p: "123.41", c: 0.0, size: "sm" }
        ]
    },
    {
        sector: "Energy",
        stocks: [
            { s: "XOM", p: "115.40", c: 2.3, size: "lg" },
            { s: "CVX", p: "155.12", c: 1.8, size: "md" },
            { s: "COP", p: "120.45", c: 3.1, size: "sm" },
            { s: "SLB", p: "45.12", c: 0.5, size: "xs" },
            { s: "EOG", p: "125.30", c: 1.4, size: "xs" }
        ]
    },
    {
        sector: "Communication Services",
        stocks: [
            { s: "DIS", p: "105.40", c: -1.2, size: "lg" },
            { s: "TMUS", p: "185.12", c: 0.4, size: "md" },
            { s: "VZ", p: "42.15", c: -0.8, size: "sm" },
            { s: "T", p: "18.45", c: 0.2, size: "sm" },
            { s: "NFLX", p: "650.12", c: 2.1, size: "sm" }
        ]
    },
    {
        sector: "Retail",
        stocks: [
            { s: "AMZN", p: "239.29", c: -1.4, size: "lg" },
            { s: "WMT", p: "120.17", c: -0.2, size: "md" },
            { s: "HD", p: "378.14", c: -0.4, size: "md" },
            { s: "COST", p: "936.19", size: "sm", c: 1.0 },
            { s: "LOW", p: "245.12", c: -0.6, size: "xs" }
        ]
    },
    {
        sector: "Utilities",
        stocks: [
            { s: "NEE", p: "75.40", c: 0.5, size: "lg" },
            { s: "DUK", p: "102.12", c: 0.2, size: "md" },
            { s: "SO", p: "82.15", c: -0.1, size: "sm" },
            { s: "AEP", p: "95.12", c: 0.4, size: "xs" }
        ]
    },
    {
        sector: "Transportation",
        stocks: [
            { s: "UPS", p: "145.40", c: -1.5, size: "lg" },
            { s: "UNP", p: "245.12", c: 0.8, size: "md" },
            { s: "FDX", p: "265.15", c: -0.4, size: "sm" },
            { s: "LUV", p: "28.45", c: -2.1, size: "xs" }
        ]
    }
];

function getColor(change) {
    if (change === 0) return "#333";
    if (change > 0) {
        if (change > 2) return "#065f46"; // 深绿
        return "#059669"; // 绿
    } else {
        if (change < -2) return "#7f1d1d"; // 深红
        return "#b91c1c"; // 红
    }
}

function renderHeatmap() {
    const grid = document.getElementById('heatmap-grid');
    if (!grid) return;
    grid.innerHTML = '';

    marketData.forEach(data => {
        const sectorContainer = document.createElement('div');
        sectorContainer.className = 'sector-container';

        const title = document.createElement('div');
        title.className = 'sector-title';
        title.innerText = data.sector;
        sectorContainer.appendChild(title);

        const stocksBox = document.createElement('div');
        stocksBox.className = 'stocks-box';

        data.stocks.forEach(stock => {
            const node = document.createElement('div');
            node.className = `stock-node size-${stock.size}`;
            node.style.backgroundColor = getColor(stock.c);

            node.innerHTML = `
                <span class="stock-symbol">${stock.s}</span>
                <span class="stock-price">$${stock.p}</span>
                <span class="stock-change">${stock.c > 0 ? '+' : ''}${stock.c}%</span>
            `;

            stocksBox.appendChild(node);
        });

        sectorContainer.appendChild(stocksBox);
        grid.appendChild(sectorContainer);
    });
}

const screenerData = [
    { s: "SKM", name: "SK Telecom Co., Ltd. American...", trend: "Hold", mcap: "8.1B", last: "$21.01", change: 1.79, nextEarn: 28, nextDiv: "-", lastEarn: 76, beta: 0.4, iv: "100%", vol: 0 },
    { s: "UONE", name: "Urban One, Inc. Class A Comm...", trend: "N/A", mcap: "48M", last: "$1.08", change: 2.49, nextEarn: 71, nextDiv: "-", lastEarn: 71, beta: 0.6, iv: "100%", vol: 0 },
    { s: "BBDC", name: "Barings BDC, Inc.", trend: "N/A", mcap: "958M", last: "$9.11", change: 0.55, nextEarn: 36, nextDiv: 1, lastEarn: 69, beta: 0.7, iv: "100%", vol: 59 },
    { s: "AISP", name: "Airship AI Holdings, Inc. Class ...", trend: "N/A", mcap: "106M", last: "$3.09", change: -1.67, nextEarn: 47, nextDiv: "-", lastEarn: 58, beta: 1.9, iv: "100%", vol: 395 },
    { s: "GDEN", name: "Golden Entertainment, Inc. Co...", trend: "N/A", mcap: "717M", last: "$27.38", change: 0.7, nextEarn: 43, nextDiv: 1, lastEarn: 69, beta: 1.4, iv: "100%", vol: 0 },
    { s: "BANR", name: "Banner Corp.", trend: "Neutral", mcap: "2.2B", last: "$63.38", change: 0.18, nextEarn: 7, nextDiv: 1, lastEarn: 91, beta: 0.9, iv: "100%", vol: 0 },
    { s: "CBZ", name: "CBIZ, Inc.", trend: "Hold", mcap: "2.9B", last: "$53.83", change: 0.35, nextEarn: 42, nextDiv: "-", lastEarn: 77, beta: 0.9, iv: "100%", vol: 17 },
    { s: "GAU", name: "Galiano Gold Inc.", trend: "N/A", mcap: "761M", last: "$2.93", change: 2.45, nextEarn: 52, nextDiv: "-", lastEarn: 33, beta: 0.9, iv: "100%", vol: 899 },
    { s: "CIA", name: "Citizens, Inc.", trend: "N/A", mcap: "257M", last: "$5.11", change: -0.1, nextEarn: 57, nextDiv: "-", lastEarn: 69, beta: 0.4, iv: "100%", vol: 80 },
    { s: "CAE", name: "CAE INC", trend: "Hold", mcap: "10B", last: "$32.65", change: -0.57, nextEarn: 29, nextDiv: "-", lastEarn: 64, beta: 1.1, iv: "100%", vol: 3 },
    { s: "DRVN", name: "Driven Brands Holdings Inc. Co...", trend: "Neutral", mcap: "2.6B", last: "$15.59", change: 0.22, nextEarn: 41, nextDiv: "-", lastEarn: 71, beta: 1, iv: "100%", vol: 0 },
    { s: "INNV", name: "InnovAge Holding Corp. Comm...", trend: "N/A", mcap: "746M", last: "$5.5", change: -3.51, nextEarn: 20, nextDiv: "-", lastEarn: 71, beta: 0.5, iv: "100%", vol: 2 },
    { s: "FJP", name: "First Trust Japan AlphaDEX Fund", trend: "N/A", mcap: "N/A", last: "$70.79", change: 1.41, nextEarn: "-", nextDiv: "-", lastEarn: "-", beta: 0.6, iv: "100%", vol: 0 },
    { s: "FSBC", name: "Five Star Bancorp Common Sto...", trend: "N/A", mcap: "779M", last: "$36.47", change: -0.3, nextEarn: 12, nextDiv: 1, lastEarn: 79, beta: 0.5, iv: "100%", vol: 0 },
    { s: "PRGO", name: "PERRIGO COMPANY PLC", trend: "Hold", mcap: "2.1B", last: "$14.96", change: -0.66, nextEarn: 43, nextDiv: 1, lastEarn: 70, beta: 0.4, iv: "100%", vol: 133 }
];

function renderScreener() {
    const view = document.getElementById('screener-view');
    if (!view) return;
    view.innerHTML = `
        <table class="screener-table">
            <thead>
                <tr>
                    <th>Ticker</th>
                    <th>Name</th>
                    <th>TrendsAI</th>
                    <th>M/Cap</th>
                    <th>Last</th>
                    <th>Change</th>
                    <th>Next Earn</th>
                    <th>Next Div</th>
                    <th>Last Earn</th>
                    <th>Beta</th>
                    <th>Options IV %</th>
                    <th>Options Vol</th>
                </tr>
            </thead>
            <tbody>
                ${screenerData.map(d => `
                    <tr>
                        <td class="ticker-cell">${d.s}</td>
                        <td class="stock-name-cell" title="${d.name}">${d.name}</td>
                        <td>
                            <div class="trend-badge">
                                <span class="dot ${d.trend === 'Hold' ? 'green' : (d.trend === 'Neutral' ? 'yellow' : 'gray')}"></span>
                                ${d.trend}
                            </div>
                        </td>
                        <td>${d.mcap}</td>
                        <td>${d.last}</td>
                        <td class="${d.change >= 0 ? 'text-green' : 'text-red'}">
                            ${d.change >= 0 ? '+' : ''}${d.change}%
                        </td>
                        <td>${d.nextEarn}</td>
                        <td>${d.nextDiv}</td>
                        <td>${d.lastEarn}</td>
                        <td>${d.beta}</td>
                        <td>${d.iv}</td>
                        <td>${d.vol}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function renderNewsSummary() {
    const summaryEl = document.getElementById('news-summary');
    const heatmapSummaryEl = document.getElementById('heatmap-summary');
    if (!summaryEl) return;

    const summaryText = `The Health and Fitness watchlist is showing defensive leadership with internal divergence. Large-cap healthcare names are providing stability, while performance within pharmaceuticals remains mixed, reflecting stock-specific positioning rather than sector-wide momentum.<br><br>` +
        `Managed care and medical services are leading, with select names up +1.0% to +1.5%, supported by predictable cash flows and limited macro sensitivity. Price action is steady, with muted volatility, indicating institutional accumulation rather than short-term trading.<br><br>` +
        `Pharmaceuticals are more fragmented. While several large-cap drugmakers are up +0.8% to +1.7%, others are down close to −1%, highlighting rotation within the group as capital shifts toward names with clearer growth or pipeline visibility. This is not broad pharma strength, but selective conviction.<br><br>` +
        `On the consumer health side, staples-linked names are slightly positive (~+0.2% to +0.5%), acting as capital anchors rather than return drivers. There is little evidence of speculative inflows, but downside pressure remains contained.`;

    const colorized = summaryText
        .replace(/~?\+\d+(\.\d+)?%/g, (match) => `<span class="num-positive">${match}</span>`)
        .replace(/[−-]\d+(\.\d+)?%/g, (match) => `<span class="num-negative">${match}</span>`);

    summaryEl.innerHTML = colorized;
    if (heatmapSummaryEl) heatmapSummaryEl.innerHTML = colorized;
}

document.addEventListener('DOMContentLoaded', () => {
    // 首先获取所有必要的 DOM元素
    const modeCheckbox = document.getElementById('mode-checkbox');
    const watchlistDropdown = document.getElementById('watchlist-dropdown');
    const accountTrigger = document.getElementById('account-trigger');
    const accountDropdown = document.getElementById('account-dropdown');
    
    // 初始化渲染 Heatmap / Screener / News summary
    renderHeatmap();
    renderScreener();
    renderNewsSummary();

    // Market tabs (Heatmap / Screener)
    const marketTabs = document.querySelectorAll('.market-tab');
    const heatmapGrid = document.getElementById('heatmap-grid');
    const screenerView = document.getElementById('screener-view');
    marketTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            marketTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (tab.dataset.view === 'heatmap') {
                heatmapGrid.style.display = 'grid';
                screenerView.style.display = 'none';
            } else {
                heatmapGrid.style.display = 'none';
                screenerView.style.display = 'block';
            }
        });
    });

    // 处理模式切换
    if (modeCheckbox) {
        modeCheckbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                document.body.classList.add('dark-theme');
            } else {
                document.body.classList.remove('dark-theme');
            }
        });
    }

    // 处理 Watchlist 下拉菜单 (触发器改为 .dropdown-arrow-btn)
    const watchlistTrigger = document.getElementById('current-watchlist');
    if (watchlistTrigger && watchlistDropdown) {
        watchlistTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            watchlistDropdown.classList.toggle('show');
            if (accountDropdown) accountDropdown.classList.remove('show');
        });
    }

    // 处理 Account 下拉菜单
    if (accountTrigger && accountDropdown) {
        accountTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            accountDropdown.classList.toggle('show');
            if (watchlistDropdown) watchlistDropdown.classList.remove('show');
        });
    }

    // 点击页面其他地方关闭所有下拉菜单
    document.addEventListener('click', () => {
        if (watchlistDropdown) watchlistDropdown.classList.remove('show');
        if (accountDropdown) accountDropdown.classList.remove('show');
    });

    // 阻止下拉菜单内部点击关闭
    if (watchlistDropdown) watchlistDropdown.addEventListener('click', (e) => e.stopPropagation());
    if (accountDropdown) accountDropdown.addEventListener('click', (e) => e.stopPropagation());

    // Watchlist 选项切换逻辑
    const options = document.querySelectorAll('.watchlist-option');
    options.forEach(option => {
        option.addEventListener('click', () => {
            const name = option.querySelector('.option-name').innerText;
            const currentName = document.querySelector('.entity-name');
            const currentIcon = document.querySelector('.entity-icon');
            
            if (currentName) currentName.innerText = name;
            
            // 更新图标
            if (currentIcon) {
                const iconElement = option.querySelector('.watchlist-icon-flag, .watchlist-icon-img');
                if (iconElement) {
                    if (iconElement.classList.contains('watchlist-icon-flag')) {
                        currentIcon.style.backgroundColor = iconElement.style.backgroundColor;
                        currentIcon.innerText = name.charAt(0);
                    } else {
                        currentIcon.style.backgroundColor = '#333';
                        currentIcon.innerText = iconElement.innerText;
                    }
                }
            }
            
            options.forEach(opt => opt.classList.remove('selected'));
            document.querySelectorAll('.check-mark').forEach(m => m.remove());
            
            option.classList.add('selected');
            const check = document.createElement('span');
            check.className = 'check-mark';
            check.innerText = '✓';
            option.appendChild(check);
            
            if (watchlistDropdown) watchlistDropdown.classList.remove('show');
        });
    });

    // Events 周选择切换
    const dayCards = document.querySelectorAll('.day-card');
    dayCards.forEach(card => {
        card.addEventListener('click', () => {
            dayCards.forEach(item => item.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // Watchlist card menu (ellipsis)
    const menuButtons = document.querySelectorAll('.card-menu-btn');
    const menuWrappers = document.querySelectorAll('.watchlist-card-menu');

    menuButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const wrapper = btn.closest('.watchlist-card-menu');
            menuWrappers.forEach(w => {
                if (w !== wrapper) w.classList.remove('open');
            });
            if (wrapper) wrapper.classList.toggle('open');
        });
    });

    document.addEventListener('click', () => {
        menuWrappers.forEach(w => w.classList.remove('open'));
    });

    // 侧边导航 - Watchlist 直接跳转
    const navWatchlist = document.getElementById('nav-watchlist');
    if (navWatchlist) {
        navWatchlist.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.assign('watchlist.html');
        });
    }
});
