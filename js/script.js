// Crisis Terminal JavaScript

// Data
const crisisData = [
    {
        id: 1,
        type: "Climate",
        severity: "HIGH",
        location: "Arctic Region",
        description: "Accelerated ice sheet melting detected",
        impact: "Sea level rise threatening coastal populations",
        lastUpdate: "2 hours ago",
        details: {
            coordinates: "71.0°N, 8.0°W",
            affectedArea: "2.3 million km²",
            temperatureRise: "+3.2°C above baseline",
            riskLevel: "Immediate action required",
            responseTeams: 47,
            estimatedCost: "$23.7 billion",
            timeline: "Critical phase: 6-12 months",
            recommendations: [
                "Deploy emergency ice monitoring stations",
                "Coordinate international climate response",
                "Implement coastal evacuation protocols"
            ]
        }
    },
    {
        id: 2,
        type: "Economic",
        severity: "MEDIUM",
        location: "Global",
        description: "Supply chain disruptions in major trade routes",
        impact: "Increased commodity prices affecting 2.1B people",
        lastUpdate: "45 minutes ago",
        details: {
            coordinates: "Multiple shipping lanes",
            affectedArea: "Global trade networks",
            priceIncrease: "+34% average commodity cost",
            riskLevel: "Moderate disruption expected",
            responseTeams: 23,
            estimatedCost: "$127.4 billion",
            timeline: "Recovery expected: 8-14 months",
            recommendations: [
                "Establish alternative trade routes",
                "Increase strategic reserves",
                "Implement price stabilization measures"
            ]
        }
    },
    {
        id: 3,
        type: "Humanitarian",
        severity: "CRITICAL",
        location: "Sub-Saharan Africa",
        description: "Water scarcity crisis escalating",
        impact: "674 million people without access to clean water",
        lastUpdate: "12 minutes ago",
        details: {
            coordinates: "15.0°S, 25.0°E",
            affectedArea: "4.7 million km²",
            waterLevel: "-67% below normal capacity",
            riskLevel: "Catastrophic humanitarian crisis",
            responseTeams: 156,
            estimatedCost: "$89.2 billion",
            timeline: "Immediate intervention required",
            recommendations: [
                "Deploy emergency water purification units",
                "Establish refugee assistance centers",
                "Coordinate international aid distribution"
            ]
        }
    },
    {
        id: 4,
        type: "Technological",
        severity: "LOW",
        location: "Southeast Asia",
        description: "Cyber infrastructure vulnerability detected",
        impact: "Potential data breach affecting financial sectors",
        lastUpdate: "1 hour ago",
        details: {
            coordinates: "Digital infrastructure networks",
            affectedArea: "Regional banking systems",
            vulnerabilityScore: "6.7/10 CVSS rating",
            riskLevel: "Contained but monitored",
            responseTeams: 12,
            estimatedCost: "$3.4 billion",
            timeline: "Patch deployment: 2-4 weeks",
            recommendations: [
                "Implement security patches immediately",
                "Enhance monitoring protocols",
                "Conduct security audits"
            ]
        }
    }
];

const hotspotData = [
    {
        id: 1,
        region: "Arctic Circle",
        status: "CRITICAL",
        temp: "-15°C",
        change: "+4.2°C",
        threat: "Ice sheet collapse",
        details: {
            coordinates: "90°N, 0°E",
            affectedArea: "14 million km²",
            currentTemp: "-15°C (4.2°C above normal)",
            iceThickness: "2.1m (down 67% from 1980)",
            seaLevelRisk: "3.2m potential rise by 2100",
            ecosystemThreat: "Polar bear population: -30% decline",
            populationAtRisk: "5 million people in coastal regions",
            economicImpact: "$890 billion in coastal damages",
            timeline: "Irreversible changes within 5-8 years",
            recommendations: [
                "Implement emergency carbon reduction protocols",
                "Deploy advanced ice monitoring satellites",
                "Establish Arctic research stations",
                "Create coastal defense infrastructure"
            ]
        }
    },
    {
        id: 2,
        region: "Pacific Ring",
        status: "HIGH",
        activity: "7.2 Magnitude",
        change: "↑23%",
        threat: "Seismic activity",
        details: {
            coordinates: "40°N, 140°E",
            affectedArea: "40,000 km coastline",
            recentActivity: "7.2 magnitude earthquake (23% increase)",
            volcanoStatus: "12 active volcanoes monitored",
            tsunamiRisk: "High probability within 6 months",
            populationAtRisk: "127 million people",
            economicImpact: "$340 billion in infrastructure risk",
            timeline: "Major event expected within 12 months",
            recommendations: [
                "Enhance earthquake early warning systems",
                "Strengthen building codes in high-risk zones",
                "Conduct mass evacuation drills",
                "Deploy deep-sea monitoring equipment"
            ]
        }
    },
    {
        id: 3,
        region: "Sahel Region",
        status: "HIGH",
        rainfall: "12mm",
        change: "-67%",
        threat: "Drought conditions",
        details: {
            coordinates: "15°N, 10°E",
            affectedArea: "5.4 million km²",
            precipitation: "12mm (67% below normal)",
            soilMoisture: "Critical levels across 8 countries",
            cropFailure: "84% reduction in agricultural yield",
            populationAtRisk: "50 million people facing food insecurity",
            economicImpact: "$125 billion in agricultural losses",
            timeline: "Famine conditions expected in 4-6 months",
            recommendations: [
                "Deploy emergency water distribution systems",
                "Establish drought-resistant crop programs",
                "Create regional food reserves",
                "Implement water conservation technologies"
            ]
        }
    },
    {
        id: 4,
        region: "South China Sea",
        status: "MEDIUM",
        shipping: "87%",
        change: "-13%",
        threat: "Trade disruption",
        details: {
            coordinates: "12°N, 113°E",
            affectedArea: "3.5 million km²",
            shippingCapacity: "87% operational (-13% from normal)",
            tradeVolume: "$3.4 trillion annually affected",
            vesselDelays: "Average 4.7 days per route",
            supplyChainImpact: "Electronics, automotive, textiles",
            populationAtRisk: "200 million people dependent on trade",
            economicImpact: "$89 billion in delayed goods",
            timeline: "Full recovery expected in 8-12 months",
            recommendations: [
                "Establish alternative shipping routes",
                "Increase port capacity in secondary hubs",
                "Deploy maritime security protocols",
                "Create emergency supply stockpiles"
            ]
        }
    }
];

const alertData = [
    { time: "14:23", msg: "Tsunami warning issued for Pacific coast", priority: "HIGH" },
    { time: "14:18", msg: "Economic instability detected in EUR markets", priority: "MEDIUM" },
    { time: "14:12", msg: "Water crisis escalation in Sub-Saharan region", priority: "CRITICAL" },
    { time: "14:07", msg: "Cyber threat neutralized in ASEAN networks", priority: "LOW" },
    { time: "14:03", msg: "Climate monitoring station offline in Greenland", priority: "MEDIUM" }
];

const systemStatus = [
    { service: "Satellite Network", status: "ONLINE", uptime: "99.8%" },
    { service: "Data Processing", status: "ONLINE", uptime: "99.9%" },
    { service: "Alert System", status: "ONLINE", uptime: "100%" },
    { service: "Global Comms", status: "ONLINE", uptime: "98.7%" }
];

const recentUpdates = [
    { title: "Arctic Ice Loss", change: "-2.3M km²", timeframe: "Last 30 days" },
    { title: "Global Food Prices", change: "+12.4%", timeframe: "This quarter" },
    { title: "Displaced Populations", change: "847K people", timeframe: "This month" },
    { title: "Response Efficiency", change: "+8.2%", timeframe: "Last week" }
];

const chartData = [
    { type: 'Climate', percentage: 35 },
    { type: 'Economic', percentage: 28 },
    { type: 'Humanitarian', percentage: 22 },
    { type: 'Technological', percentage: 15 }
];

const metricsData = [
    { label: "Population at Risk", value: "2.8B" },
    { label: "Economic Loss (USD)", value: "$847B" },
    { label: "Response Teams", value: "1,247" },
    { label: "Recovery Rate", value: "67%" }
];

// State
let currentSection = 'overview';
let selectedCrisis = null;
let selectedHotspot = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Populate initial content
    populateContent();
    
    // Start terminal animation
    startTerminalAnimation();
});

function setupEventListeners() {
    // Navigation tabs
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const section = e.currentTarget.dataset.section;
            switchSection(section);
        });
    });
    
    // Twitter button
    const twitterBtn = document.getElementById('twitterBtn');
    if (twitterBtn) {
        twitterBtn.addEventListener('click', () => {
            window.open('https://x.com/CrisisSolCoin', '_blank');
        });
    }
}

function switchSection(section) {
    // Update navigation
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.section === section);
    });
    
    // Update content
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => {
        sec.classList.toggle('active', sec.id === section);
    });
    
    currentSection = section;
    
    // Update navigation tabs if needed
    updateNavigationTabs();
}

function updateNavigationTabs() {
    const navContainer = document.querySelector('.nav-tabs');
    
    // Remove dynamic tabs
    const dynamicTabs = navContainer.querySelectorAll('[data-section="crisis-details"], [data-section="hotspot-analysis"]');
    dynamicTabs.forEach(tab => tab.remove());
    
    // Add crisis details tab if crisis is selected
    if (selectedCrisis) {
        const crisisTab = createNavTab('crisis-details', 'CRISIS DETAILS', 'alert-triangle');
        navContainer.appendChild(crisisTab);
    }
    
    // Add hotspot analysis tab if hotspot is selected
    if (selectedHotspot) {
        const hotspotTab = createNavTab('hotspot-analysis', 'HOTSPOT ANALYSIS', 'globe');
        navContainer.appendChild(hotspotTab);
    }
    
    // Re-initialize icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function createNavTab(section, label, icon) {
    const tab = document.createElement('button');
    tab.className = 'nav-tab';
    tab.dataset.section = section;
    tab.innerHTML = `
        <i data-lucide="${icon}"></i>
        <span>${label}</span>
    `;
    tab.addEventListener('click', (e) => {
        const section = e.currentTarget.dataset.section;
        switchSection(section);
    });
    return tab;
}

function populateContent() {
    populateCrisisList();
    populateHotspotsList();
    populateAlertFeed();
    populateSystemStatus();
    populateRecentUpdates();
    populateAnalytics();
}

function populateCrisisList() {
    const crisisList = document.getElementById('crisisList');
    if (!crisisList) return;
    
    crisisList.innerHTML = crisisData.map(crisis => `
        <div class="crisis-item">
            <div class="crisis-header">
                <div class="crisis-title">${crisis.type} Crisis - ${crisis.location}</div>
                <div class="severity-badge ${crisis.severity.toLowerCase() === 'critical' ? 'severity-critical' : ''}">
                    ${crisis.severity}
                </div>
            </div>
            <div class="crisis-description">${crisis.description}</div>
            <div class="crisis-impact">Impact: ${crisis.impact}</div>
            <div class="crisis-footer">
                <span>Last updated: ${crisis.lastUpdate}</span>
                <button class="view-details-btn" onclick="viewCrisisDetails(${crisis.id})">
                    View Details →
                </button>
            </div>
        </div>
    `).join('');
}

function populateHotspotsList() {
    const hotspotsList = document.getElementById('hotspotsList');
    if (!hotspotsList) return;
    
    hotspotsList.innerHTML = hotspotData.map(hotspot => `
        <div class="hotspot-item" onclick="viewHotspotAnalysis(${hotspot.id})">
            <div class="hotspot-left">
                <div class="status-dot ${hotspot.status.toLowerCase()}"></div>
                <div class="hotspot-info">
                    <h4>${hotspot.region}</h4>
                    <div class="hotspot-threat">${hotspot.threat}</div>
                </div>
            </div>
            <div class="hotspot-right">
                <div class="hotspot-value">${hotspot.temp || hotspot.activity || hotspot.rainfall || hotspot.shipping}</div>
                <div class="hotspot-change">${hotspot.change}</div>
            </div>
        </div>
    `).join('');
}

function populateAlertFeed() {
    const alertList = document.getElementById('alertList');
    if (!alertList) return;
    
    alertList.innerHTML = alertData.map(alert => `
        <div class="alert-item">
            <div class="alert-time">${alert.time}</div>
            <div class="alert-message">${alert.msg}</div>
        </div>
    `).join('');
}

function populateSystemStatus() {
    const statusList = document.getElementById('statusList');
    if (!statusList) return;
    
    statusList.innerHTML = systemStatus.map(status => `
        <div class="status-item">
            <div class="status-service">${status.service}</div>
            <div class="status-info">
                <div class="status-uptime">${status.uptime}</div>
                <div class="status-indicator"></div>
            </div>
        </div>
    `).join('');
}

function populateRecentUpdates() {
    const updatesGrid = document.getElementById('updatesGrid');
    if (!updatesGrid) return;
    
    updatesGrid.innerHTML = recentUpdates.map(update => `
        <div class="update-card">
            <div class="update-title">${update.title}</div>
            <div class="update-value">${update.change}</div>
            <div class="update-timeframe">${update.timeframe}</div>
        </div>
    `).join('');
}

function populateAnalytics() {
    // Chart bars
    const chartBars = document.getElementById('chartBars');
    if (chartBars) {
        chartBars.innerHTML = chartData.map(item => `
            <div class="chart-bar">
                <div class="chart-label">
                    <span>${item.type}</span>
                    <span>${item.percentage}%</span>
                </div>
                <div class="chart-bar-bg">
                    <div class="chart-bar-fill" style="width: 0%" data-width="${item.percentage}%"></div>
                </div>
            </div>
        `).join('');
        
        // Animate bars
        setTimeout(() => {
            const fills = chartBars.querySelectorAll('.chart-bar-fill');
            fills.forEach(fill => {
                fill.style.width = fill.dataset.width;
            });
        }, 100);
    }
    
    // Metrics
    const metricsList = document.getElementById('metricsList');
    if (metricsList) {
        metricsList.innerHTML = metricsData.map(metric => `
            <div class="metric-item">
                <div class="metric-label">${metric.label}</div>
                <div class="metric-value">${metric.value}</div>
            </div>
        `).join('');
    }
}

function startTerminalAnimation() {
    const terminalContent = document.getElementById('terminalContent');
    if (!terminalContent) return;
    
    const messages = [
        "SYSTEM INITIALIZED...",
        "MONITORING GLOBAL CRISIS NETWORKS...",
        "SCANNING FOR ANOMALIES...",
        "CONNECTION ESTABLISHED",
        "READY FOR OPERATION"
    ];
    
    let index = 0;
    
    function addMessage() {
        if (index < messages.length) {
            const line = document.createElement('div');
            line.className = 'terminal-line';
            line.innerHTML = `<span class="terminal-prompt">root@crisis-terminal:~$ </span>${messages[index]}`;
            terminalContent.appendChild(line);
            index++;
            setTimeout(addMessage, 800);
        } else {
            // Add cursor
            const cursorLine = document.createElement('div');
            cursorLine.className = 'terminal-line';
            cursorLine.innerHTML = `<span class="terminal-prompt">root@crisis-terminal:~$ </span><span class="terminal-cursor">_</span>`;
            terminalContent.appendChild(cursorLine);
        }
    }
    
    addMessage();
}

// Crisis Details Functions
function viewCrisisDetails(crisisId) {
    const crisis = crisisData.find(c => c.id === crisisId);
    if (!crisis) return;
    
    selectedCrisis = crisis;
    selectedHotspot = null;
    
    const detailsContent = document.getElementById('detailsContent');
    if (!detailsContent) return;
    
    detailsContent.innerHTML = `
        <button class="back-button" onclick="backToOverview()">← Back to Overview</button>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.5rem; font-weight: bold;">${crisis.type} Crisis - ${crisis.location}</h2>
            <div class="severity-badge ${crisis.severity.toLowerCase() === 'critical' ? 'severity-critical' : ''}">${crisis.severity}</div>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <p style="font-size: 1.125rem; color: rgba(255, 255, 255, 0.8); margin-bottom: 1rem;">${crisis.description}</p>
            <p style="color: rgba(255, 255, 255, 0.6);">Impact: ${crisis.impact}</p>
        </div>
        
        <div class="details-grid">
            <div>
                <h3 style="font-size: 1.125rem; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.2); padding-bottom: 0.5rem; margin-bottom: 1rem;">Crisis Details</h3>
                <div style="margin-bottom: 1rem;">
                    ${Object.entries(crisis.details)
                        .filter(([key]) => key !== 'recommendations')
                        .map(([key, value]) => `
                            <div class="detail-item">
                                <span class="detail-label">${formatLabel(key)}:</span>
                                <span class="detail-value">${value}</span>
                            </div>
                        `).join('')}
                </div>
            </div>
            
            <div>
                <h3 style="font-size: 1.125rem; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.2); padding-bottom: 0.5rem; margin-bottom: 1rem;">Recommended Actions</h3>
                <div>
                    ${crisis.details.recommendations.map(rec => `
                        <div class="recommendation-item">
                            <div class="recommendation-dot"></div>
                            <span style="color: rgba(255, 255, 255, 0.8);">${rec}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        
        <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid rgba(255, 255, 255, 0.2);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="color: rgba(255, 255, 255, 0.6);">Last Updated: ${crisis.lastUpdate}</span>
                <div class="action-buttons">
                    <button class="action-btn">Generate Report</button>
                    <button class="action-btn">Deploy Response</button>
                </div>
            </div>
        </div>
    `;
    
    switchSection('crisis-details');
}

// Hotspot Analysis Functions
function viewHotspotAnalysis(hotspotId) {
    const hotspot = hotspotData.find(h => h.id === hotspotId);
    if (!hotspot) return;
    
    selectedHotspot = hotspot;
    selectedCrisis = null;
    
    const analysisContent = document.getElementById('analysisContent');
    if (!analysisContent) return;
    
    analysisContent.innerHTML = `
        <button class="back-button" onclick="backToOverview()">← Back to Overview</button>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.5rem; font-weight: bold;">${hotspot.region} Crisis Zone</h2>
            <div class="severity-badge ${hotspot.status.toLowerCase() === 'critical' ? 'severity-critical' : ''}">${hotspot.status}</div>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <p style="font-size: 1.125rem; color: rgba(255, 255, 255, 0.8); margin-bottom: 1rem;">Critical Threat: ${hotspot.threat}</p>
            <p style="color: rgba(255, 255, 255, 0.6);">Current Status: ${hotspot.temp || hotspot.activity || hotspot.rainfall || hotspot.shipping}</p>
        </div>
        
        <div class="details-grid">
            <div>
                <h3 style="font-size: 1.125rem; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.2); padding-bottom: 0.5rem; margin-bottom: 1rem;">Regional Analysis</h3>
                <div style="margin-bottom: 1rem;">
                    ${Object.entries(hotspot.details)
                        .filter(([key]) => ['coordinates', 'affectedArea', 'populationAtRisk', 'economicImpact', 'timeline'].includes(key))
                        .map(([key, value]) => `
                            <div class="detail-item">
                                <span class="detail-label">${formatLabel(key)}:</span>
                                <span class="detail-value">${value}</span>
                            </div>
                        `).join('')}
                </div>
            </div>
            
            <div>
                <h3 style="font-size: 1.125rem; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.2); padding-bottom: 0.5rem; margin-bottom: 1rem;">Critical Metrics</h3>
                <div style="margin-bottom: 1rem;">
                    ${Object.entries(hotspot.details)
                        .filter(([key]) => !['coordinates', 'affectedArea', 'populationAtRisk', 'economicImpact', 'timeline', 'recommendations'].includes(key))
                        .map(([key, value]) => `
                            <div style="padding: 0.75rem; background-color: rgba(0, 0, 0, 0.3); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 4px; margin-bottom: 0.5rem;">
                                <div style="color: rgba(255, 255, 255, 0.6); font-size: 0.875rem; margin-bottom: 0.25rem;">${formatLabel(key)}</div>
                                <div style="font-family: 'Courier New', monospace; font-size: 0.875rem;">${value}</div>
                            </div>
                        `).join('')}
                </div>
            </div>
        </div>
        
        <div style="margin-top: 1.5rem;">
            <h3 style="font-size: 1.125rem; font-weight: bold; border-bottom: 1px solid rgba(255, 255, 255, 0.2); padding-bottom: 0.5rem; margin-bottom: 1rem;">Emergency Response Protocol</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem;">
                ${hotspot.details.recommendations.map(rec => `
                    <div class="recommendation-item">
                        <div class="recommendation-dot"></div>
                        <span style="color: rgba(255, 255, 255, 0.8);">${rec}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid rgba(255, 255, 255, 0.2);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="color: rgba(255, 255, 255, 0.6);">Last Updated: Real-time monitoring</span>
                <div class="action-buttons">
                    <button class="action-btn">Deploy Resources</button>
                    <button class="action-btn">Alert Authorities</button>
                </div>
            </div>
        </div>
    `;
    
    switchSection('hotspot-analysis');
}

function backToOverview() {
    selectedCrisis = null;
    selectedHotspot = null;
    switchSection('overview');
}

function formatLabel(key) {
    return key.replace(/([A-Z])/g, ' $1')
             .replace(/^./, str => str.toUpperCase())
             .trim();
}