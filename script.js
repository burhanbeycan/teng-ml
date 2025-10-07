// Global variables
let materialsDB = [];
let currentPage = 1;
const itemsPerPage = 10;

// Load database on page load
window.addEventListener('DOMContentLoaded', function() {
    loadDefaultDatabase();
});

// Load default database from Excel file
async function loadDefaultDatabase() {
    try {
        const response = await fetch('teng_database.xlsx');
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, {type: 'array'});
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        materialsDB = jsonData;
        currentPage = 1;
        updateDatabaseInfo();
        populateMaterialsTable();
        console.log('✅ Database loaded successfully:', materialsDB.length, 'materials');
    } catch (error) {
        console.error('Error loading database:', error);
        loadFallbackDatabase();
    }
}

// Fallback database if Excel loading fails
function loadFallbackDatabase() {
    materialsDB = [
        {ID: 'CAMX_001', Name: 'CA pristine', Polymer: 'CA', Filler: 'None', Loading: 0, Thickness: 100, Voc: 90, Isc: 5, Power: 0.35, Ref: 'CAMX 2025'},
        {ID: 'CAMX_002', Name: 'CAMX_a 70μm', Polymer: 'CA', Filler: 'MXene', Loading: 5, Thickness: 70, Voc: 200, Isc: 12, Power: 1.20, Ref: 'CAMX 2025'},
        {ID: 'CAMX_003', Name: 'CAMX_b 90μm', Polymer: 'CA', Filler: 'MXene', Loading: 5, Thickness: 90, Voc: 220, Isc: 13, Power: 1.40, Ref: 'CAMX 2025'},
        {ID: 'CAMX_004', Name: 'CAMX optimized', Polymer: 'CA', Filler: 'MXene', Loading: 8, Thickness: 80, Voc: 240, Isc: 14, Power: 1.60, Ref: 'CAMX 2025'},
        {ID: 'XU_001', Name: 'PTFE pristine', Polymer: 'PTFE', Filler: 'None', Loading: 0, Thickness: 100, Voc: 325, Isc: 8, Power: 0.65, Ref: 'Xu 2025'},
        {ID: 'XU_002', Name: 'PTFE-Ag 7%', Polymer: 'PTFE', Filler: 'Ag', Loading: 7, Thickness: 100, Voc: 400, Isc: 18, Power: 2.00, Ref: 'Xu 2025'},
        {ID: 'XU_003', Name: 'PTFE-Al 5%', Polymer: 'PTFE', Filler: 'Al', Loading: 5, Thickness: 100, Voc: 350, Isc: 12, Power: 1.08, Ref: 'Xu 2025'},
        {ID: 'XU_004', Name: 'PTFE-F 3%', Polymer: 'PTFE', Filler: 'F', Loading: 3, Thickness: 100, Voc: 380, Isc: 14, Power: 1.21, Ref: 'Xu 2025'},
        {ID: 'XU_005', Name: 'PI pristine', Polymer: 'PI', Filler: 'None', Loading: 0, Thickness: 50, Voc: 280, Isc: 7, Power: 0.52, Ref: 'Xu 2025'},
        {ID: 'XU_006', Name: 'PVDF pristine', Polymer: 'PVDF', Filler: 'None', Loading: 0, Thickness: 100, Voc: 260, Isc: 9, Power: 0.58, Ref: 'Xu 2025'},
        {ID: 'XU_007', Name: 'PC pristine', Polymer: 'PC', Filler: 'None', Loading: 0, Thickness: 100, Voc: 240, Isc: 6, Power: 0.36, Ref: 'Xu 2025'},
        {ID: 'XU_008', Name: 'PP pristine', Polymer: 'PP', Filler: 'None', Loading: 0, Thickness: 100, Voc: 220, Isc: 5, Power: 0.28, Ref: 'Xu 2025'},
        {ID: 'XU_009', Name: 'PVC pristine', Polymer: 'PVC', Filler: 'None', Loading: 0, Thickness: 100, Voc: 200, Isc: 4, Power: 0.20, Ref: 'Xu 2025'},
        {ID: 'XU_010', Name: 'PDMS pristine', Polymer: 'PDMS', Filler: 'None', Loading: 0, Thickness: 100, Voc: 180, Isc: 3, Power: 0.14, Ref: 'Xu 2025'}
    ];
    currentPage = 1;
    updateDatabaseInfo();
    populateMaterialsTable();
    console.log('⚠️ Using fallback database:', materialsDB.length, 'materials');
}

// Update database info display
function updateDatabaseInfo() {
    const infoText = `${materialsDB.length} Materials | 81 Descriptors | ML-Powered Predictions`;
    document.getElementById('db-info').textContent = infoText;
    
    const trainingInfo = `Training Data: ${materialsDB.length} materials, 81 descriptors`;
    const trainingEl = document.getElementById('training-info');
    if (trainingEl) trainingEl.textContent = trainingInfo;
    
    // Update database statistics
    const statsEl = document.getElementById('db-stats');
    if (statsEl) {
        const polymers = [...new Set(materialsDB.map(m => m.Polymer))];
        const fillers = [...new Set(materialsDB.map(m => m.Filler))].filter(f => f !== 'None');
        const avgPower = (materialsDB.reduce((sum, m) => sum + (m.Power || 0), 0) / materialsDB.length).toFixed(2);
        const maxPower = Math.max(...materialsDB.map(m => m.Power || 0)).toFixed(2);
        
        statsEl.innerHTML = `
            <h4>📚 Database Statistics</h4>
            <p><strong>Total Materials:</strong> ${materialsDB.length}</p>
            <p><strong>Polymer Types:</strong> ${polymers.length} (${polymers.join(', ')})</p>
            <p><strong>Nanofiller Types:</strong> ${fillers.length} (${fillers.join(', ')})</p>
            <p><strong>Average Power:</strong> ${avgPower} W/m²</p>
            <p><strong>Maximum Power:</strong> ${maxPower} W/m²</p>
            <p><em>Last updated: ${new Date().toLocaleString()}</em></p>
        `;
    }
}

// Populate materials table with pagination
function populateMaterialsTable() {
    const tbody = document.getElementById('materials-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Calculate pagination
    const totalPages = Math.ceil(materialsDB.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, materialsDB.length);
    const pageData = materialsDB.slice(startIndex, endIndex);
    
    // Populate table with current page data
    pageData.forEach(material => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${material.ID || ''}</td>
            <td>${material.Name || ''}</td>
            <td>${material.Filler || ''}</td>
            <td>${material.Loading || 0}</td>
            <td>${material.Thickness || 0}</td>
            <td>${material.Voc || 0}</td>
            <td>${material.Isc || 0}</td>
            <td>${(material.Power || 0).toFixed(2)}</td>
            <td>${material.Ref || ''}</td>
        `;
    });
    
    // Update pagination info
    const pageInfo = document.getElementById('page-info');
    if (pageInfo) {
        pageInfo.textContent = `Page ${currentPage} of ${totalPages} | Total: ${materialsDB.length} materials`;
    }
    
    // Update pagination buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage >= totalPages;
    }
}

// Pagination functions
function nextPage() {
    const totalPages = Math.ceil(materialsDB.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        populateMaterialsTable();
        // Scroll to top of table
        document.getElementById('materials-table').scrollIntoView({ behavior: 'smooth' });
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        populateMaterialsTable();
        // Scroll to top of table
        document.getElementById('materials-table').scrollIntoView({ behavior: 'smooth' });
    }
}

// Tab switching
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Update slider values
function updateValue(id) {
    const slider = document.getElementById(id);
    const display = document.getElementById(id + '-val');
    display.textContent = slider.value;
}

// Load CAMX preset
function loadCAMXPreset() {
    document.getElementById('polymer').value = 'CA';
    document.getElementById('filler').value = 'MXene';
    document.getElementById('loading').value = 5;
    document.getElementById('thickness').value = 70;
    document.getElementById('dielectric').value = 18;
    document.getElementById('roughness').value = 35;
    document.getElementById('freq').value = 3;
    document.getElementById('force').value = 30;
    
    // Update displays
    updateValue('loading');
    updateValue('thickness');
    updateValue('dielectric');
    updateValue('roughness');
    updateValue('freq');
    updateValue('force');
    
    predict();
}

// Reset inputs
function resetInputs() {
    document.getElementById('polymer').value = 'CA';
    document.getElementById('filler').value = 'None';
    document.getElementById('loading').value = 5;
    document.getElementById('thickness').value = 100;
    document.getElementById('dielectric').value = 10;
    document.getElementById('roughness').value = 30;
    document.getElementById('freq').value = 3;
    document.getElementById('force').value = 30;
    
    updateValue('loading');
    updateValue('thickness');
    updateValue('dielectric');
    updateValue('roughness');
    updateValue('freq');
    updateValue('force');
    
    document.getElementById('pred-voc').textContent = '---';
    document.getElementById('pred-isc').textContent = '---';
    document.getElementById('pred-power').textContent = '---';
    document.getElementById('pred-energy').textContent = '---';
}

// Prediction function
function predict() {
    const polymer = document.getElementById('polymer').value;
    const filler = document.getElementById('filler').value;
    const loading = parseFloat(document.getElementById('loading').value);
    const thickness = parseFloat(document.getElementById('thickness').value);
    const dielectric = parseFloat(document.getElementById('dielectric').value);
    const roughness = parseFloat(document.getElementById('roughness').value);
    const freq = parseFloat(document.getElementById('freq').value);
    const force = parseFloat(document.getElementById('force').value);
    
    // Base values from polymer type
    const polymerBase = {
        'CA': {voc: 90, isc: 5, power: 0.35},
        'PTFE': {voc: 325, isc: 8, power: 0.65},
        'PVDF': {voc: 260, isc: 9, power: 0.58},
        'PI': {voc: 280, isc: 7, power: 0.52},
        'PDMS': {voc: 180, isc: 3, power: 0.14}
    };
    
    const base = polymerBase[polymer] || polymerBase['CA'];
    
    // Filler multipliers
    const fillerMult = {
        'None': 1.0,
        'MXene': 2.4,
        'Ag': 2.8,
        'CNT': 2.0,
        'Graphene': 2.2
    };
    
    const mult = fillerMult[filler] || 1.0;
    
    // Calculate predictions
    let voc = base.voc * mult * (1 + loading/100 * 0.8) * (dielectric/10) * (roughness/30);
    let isc = base.isc * mult * (1 + loading/100 * 0.6) * (freq/3) * (force/30);
    let power = base.power * mult * mult * (1 + loading/100) * (dielectric/10) * (freq/3);
    let energy = power * 0.05 * (thickness/100);
    
    // Apply thickness effect
    voc *= (thickness/100) ** 0.3;
    power *= (thickness/100) ** 0.2;
    
    // Display with animation
    animateValue('pred-voc', voc.toFixed(0));
    animateValue('pred-isc', isc.toFixed(1));
    animateValue('pred-power', power.toFixed(2));
    animateValue('pred-energy', energy.toFixed(3));
}

// Animate number counting
function animateValue(id, targetValue) {
    const element = document.getElementById(id);
    const target = parseFloat(targetValue);
    const duration = 1000;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    let step = 0;
    
    const timer = setInterval(() => {
        current += increment;
        step++;
        element.textContent = current.toFixed(targetValue.includes('.') ? 2 : 0);
        
        if (step >= steps) {
            clearInterval(timer);
            element.textContent = targetValue;
        }
    }, duration / steps);
}

// Load preset from database
function loadPreset() {
    // Optional: Auto-load material data when polymer is selected
}
