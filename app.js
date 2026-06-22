// BuildTrack Pro — app.js
// Dummy data, charts, interactivity

'use strict';

/* ══════════════════════════════════════════
   DUMMY DATA
══════════════════════════════════════════ */

const PROJECTS = [
    {
        id: 'PRJ-001',
        name: 'Marina Heights Tower',
        status: 'In Progress',
        progress: 68,
        budget: 'AED 12.4M',
        spent: 'AED 8.4M',
        spentPct: 68,
        startDate: '01 Jan 2024',
        endDate: '31 Dec 2025',
        manager: 'Omar Al Rashid',
        managerInitials: 'OA',
        managerColor: '#3b82f6',
        contractor: 'Al Futtaim Construction',
        location: 'Dubai Marina',
        workers: 142,
        description: 'A 52-storey luxury residential tower featuring 380 apartments, 3 levels of basement parking, and world-class amenities including infinity pool, gym, and sky lounge.',
        phases: [
            { name: 'Foundation', start: 5, width: 18, color: '#10b981', done: true },
            { name: 'Structure', start: 22, width: 28, color: '#3b82f6', done: true },
            { name: 'MEP Works', start: 48, width: 22, color: '#f59e0b', done: false },
            { name: 'Finishing', start: 68, width: 25, color: '#8b5cf6', done: false },
            { name: 'Handover', start: 92, width: 7, color: '#1a8a7d', done: false },
        ]
    },
    {
        id: 'PRJ-002',
        name: 'Palm Residences Phase 2',
        status: 'In Progress',
        progress: 45,
        budget: 'AED 8.7M',
        spent: 'AED 3.9M',
        spentPct: 45,
        startDate: '15 Mar 2024',
        endDate: '30 Jun 2026',
        manager: 'Priya Sharma',
        managerInitials: 'PS',
        managerColor: '#8b5cf6',
        contractor: 'Emirates Build Group',
        location: 'Palm Jumeirah',
        workers: 98,
        description: 'Second phase of the Palm Residences development comprising 12 luxury villas with private pools, landscaped gardens, and direct beach access.',
        phases: [
            { name: 'Site Prep', start: 5, width: 12, color: '#10b981', done: true },
            { name: 'Foundation', start: 16, width: 20, color: '#3b82f6', done: true },
            { name: 'Superstructure', start: 34, width: 28, color: '#f59e0b', done: false },
            { name: 'Services', start: 58, width: 22, color: '#8b5cf6', done: false },
            { name: 'Landscaping', start: 78, width: 18, color: '#1a8a7d', done: false },
        ]
    },
    {
        id: 'PRJ-003',
        name: 'Downtown Mall Extension',
        status: 'On Hold',
        progress: 32,
        budget: 'AED 6.2M',
        spent: 'AED 2.0M',
        spentPct: 32,
        startDate: '01 Jun 2024',
        endDate: '31 Mar 2026',
        manager: 'James Whitfield',
        managerInitials: 'JW',
        managerColor: '#f59e0b',
        contractor: 'Arabtec Holdings',
        location: 'Downtown Dubai',
        workers: 0,
        description: 'Extension of the existing Downtown Mall adding 45,000 sq ft of retail space, a multi-level food court, and an underground parking facility with 600 spaces.',
        phases: [
            { name: 'Design', start: 5, width: 15, color: '#10b981', done: true },
            { name: 'Demolition', start: 18, width: 10, color: '#3b82f6', done: true },
            { name: 'Foundation', start: 26, width: 18, color: '#f59e0b', done: false },
            { name: 'Structure', start: 40, width: 30, color: '#8b5cf6', done: false },
            { name: 'Interior', start: 68, width: 28, color: '#1a8a7d', done: false },
        ]
    },
    {
        id: 'PRJ-004',
        name: 'Al Wasl Sports Complex',
        status: 'In Progress',
        progress: 81,
        budget: 'AED 9.8M',
        spent: 'AED 7.9M',
        spentPct: 81,
        startDate: '15 Aug 2023',
        endDate: '30 Sep 2025',
        manager: 'Fatima Al Zaabi',
        managerInitials: 'FA',
        managerColor: '#10b981',
        contractor: 'ALEC Construction',
        location: 'Al Wasl, Dubai',
        workers: 86,
        description: 'State-of-the-art sports complex featuring a 5,000-seat stadium, Olympic swimming pool, indoor courts, and athletic training facilities for community use.',
        phases: [
            { name: 'Foundation', start: 5, width: 14, color: '#10b981', done: true },
            { name: 'Main Structure', start: 18, width: 25, color: '#3b82f6', done: true },
            { name: 'Roofing', start: 40, width: 18, color: '#f59e0b', done: true },
            { name: 'Interiors', start: 55, width: 22, color: '#8b5cf6', done: false },
            { name: 'External Works', start: 75, width: 20, color: '#1a8a7d', done: false },
        ]
    },
    {
        id: 'PRJ-005',
        name: 'Jumeirah Office Park',
        status: 'Completed',
        progress: 100,
        budget: 'AED 5.1M',
        spent: 'AED 4.9M',
        spentPct: 96,
        startDate: '01 Jan 2023',
        endDate: '30 Apr 2025',
        manager: 'Ryan Castellano',
        managerInitials: 'RC',
        managerColor: '#ef4444',
        contractor: 'Binladin Group UAE',
        location: 'Jumeirah, Dubai',
        workers: 0,
        description: 'A modern Grade-A office development comprising three interconnected towers with shared amenities, smart building systems, and LEED Gold certification.',
        phases: [
            { name: 'Foundation', start: 5, width: 15, color: '#10b981', done: true },
            { name: 'Structure', start: 18, width: 25, color: '#3b82f6', done: true },
            { name: 'MEP', start: 38, width: 25, color: '#f59e0b', done: true },
            { name: 'Finishing', start: 60, width: 30, color: '#8b5cf6', done: true },
            { name: 'Handover', start: 92, width: 7, color: '#1a8a7d', done: true },
        ]
    },
    {
        id: 'PRJ-006',
        name: 'Creek District Waterfront',
        status: 'In Progress',
        progress: 22,
        budget: 'AED 11.2M',
        spent: 'AED 2.5M',
        spentPct: 22,
        startDate: '01 Nov 2024',
        endDate: '31 Dec 2027',
        manager: 'Omar Al Rashid',
        managerInitials: 'OA',
        managerColor: '#3b82f6',
        contractor: 'Drake & Scull',
        location: 'Dubai Creek, Dubai',
        workers: 58,
        description: 'A landmark mixed-use waterfront development integrating residential towers, promenade retail, a boutique hotel, and public waterfront amenities along Dubai Creek.',
        phases: [
            { name: 'Site Clearing', start: 3, width: 10, color: '#10b981', done: true },
            { name: 'Piling', start: 12, width: 15, color: '#3b82f6', done: false },
            { name: 'Substructure', start: 24, width: 20, color: '#f59e0b', done: false },
            { name: 'Superstructure', start: 40, width: 35, color: '#8b5cf6', done: false },
            { name: 'Fit-Out', start: 72, width: 24, color: '#1a8a7d', done: false },
        ]
    }
];

const CONTRACTORS = [
    { company: 'Al Futtaim Construction', spec: 'High-Rise Residential', workers: 142, rating: 5, status: 'Active' },
    { company: 'Emirates Build Group', spec: 'Villa & Hospitality', workers: 98, rating: 4, status: 'Active' },
    { company: 'Arabtec Holdings', spec: 'Commercial & Retail', workers: 0, rating: 4, status: 'On Hold' },
    { company: 'ALEC Construction', spec: 'Sports & Recreation', workers: 86, rating: 5, status: 'Active' },
    { company: 'Binladin Group UAE', spec: 'Mixed-Use Development', workers: 0, rating: 4, status: 'Completed' },
    { company: 'Drake & Scull', spec: 'MEP & Waterfront', workers: 58, rating: 3, status: 'Active' },
    { company: 'Ghantoot Transport', spec: 'Earthworks & Civil', workers: 47, rating: 4, status: 'Active' },
    { company: 'National Contracting', spec: 'Infrastructure', workers: 31, rating: 3, status: 'Active' },
];

const EQUIPMENT = [
    { name: 'Tower Crane TC-01', project: 'Marina Heights Tower', status: 'Active', lastService: '12 Apr 2025' },
    { name: 'Tower Crane TC-02', project: 'Al Wasl Sports Complex', status: 'Active', lastService: '05 Mar 2025' },
    { name: 'Concrete Pump CP-01', project: 'Palm Residences Phase 2', status: 'Active', lastService: '20 Apr 2025' },
    { name: 'Excavator EX-03', project: 'Creek District Waterfront', status: 'Active', lastService: '18 Mar 2025' },
    { name: 'Bulldozer BD-01', project: 'Unassigned', status: 'Maintenance', lastService: '01 May 2025' },
    { name: 'Mobile Crane MC-02', project: 'Al Wasl Sports Complex', status: 'Active', lastService: '14 Apr 2025' },
    { name: 'Piling Rig PR-01', project: 'Creek District Waterfront', status: 'Active', lastService: '10 May 2025' },
    { name: 'Generator GN-04', project: 'Unassigned', status: 'Available', lastService: '22 Feb 2025' },
    { name: 'Forklift FK-02', project: 'Marina Heights Tower', status: 'Active', lastService: '08 May 2025' },
    { name: 'Compressor CO-01', project: 'Unassigned', status: 'Maintenance', lastService: '15 Jan 2025' },
];

const INVENTORY = [
    { material: 'Portland Cement (50kg bags)', sku: 'CEM-001', inStock: 4820, minLevel: 1000, status: 'OK', lastRestocked: '10 May 2025', category: 'Cement' },
    { material: 'Ready Mix Concrete M30', sku: 'CON-003', inStock: 280, minLevel: 500, status: 'Low', lastRestocked: '28 Apr 2025', category: 'Cement' },
    { material: 'Reinforcement Steel 12mm', sku: 'STL-001', inStock: 18400, minLevel: 5000, status: 'OK', lastRestocked: '05 May 2025', category: 'Steel' },
    { material: 'Structural Steel I-Beam 200', sku: 'STL-004', inStock: 95, minLevel: 200, status: 'Critical', lastRestocked: '15 Apr 2025', category: 'Steel' },
    { material: 'Steel Rebar 16mm', sku: 'STL-002', inStock: 9200, minLevel: 3000, status: 'OK', lastRestocked: '08 May 2025', category: 'Steel' },
    { material: 'Formwork Timber Boards', sku: 'TIM-002', inStock: 620, minLevel: 800, status: 'Low', lastRestocked: '20 Apr 2025', category: 'Timber' },
    { material: 'Plywood Sheets 18mm', sku: 'TIM-003', inStock: 1100, minLevel: 400, status: 'OK', lastRestocked: '30 Apr 2025', category: 'Timber' },
    { material: 'Electrical Cable 10mm² (m)', sku: 'ELC-001', inStock: 8400, minLevel: 2000, status: 'OK', lastRestocked: '25 Apr 2025', category: 'Electrical' },
    { material: 'Distribution Boards DB-24', sku: 'ELC-005', inStock: 12, minLevel: 20, status: 'Critical', lastRestocked: '10 Mar 2025', category: 'Electrical' },
    { material: 'LED Panel Lights 60W', sku: 'ELC-009', inStock: 340, minLevel: 100, status: 'OK', lastRestocked: '02 May 2025', category: 'Electrical' },
    { material: 'HDPE Pipes 110mm (m)', sku: 'PLM-002', inStock: 3200, minLevel: 1000, status: 'OK', lastRestocked: '14 May 2025', category: 'Plumbing' },
    { material: 'Gate Valves 50mm', sku: 'PLM-006', inStock: 48, minLevel: 100, status: 'Low', lastRestocked: '01 Apr 2025', category: 'Plumbing' },
    { material: 'Copper Fittings (assorted)', sku: 'PLM-010', inStock: 870, minLevel: 300, status: 'OK', lastRestocked: '18 Apr 2025', category: 'Plumbing' },
];

const TRANSACTIONS = [
    { date: '14 May 2025', description: 'Steel Supply — Marina Heights', type: 'Expense', amount: '-AED 284,000', project: 'PRJ-001' },
    { date: '13 May 2025', description: 'Progress Invoice #INV-2043', type: 'Revenue', amount: '+AED 1,200,000', project: 'PRJ-004' },
    { date: '12 May 2025', description: 'Labour Payroll — Week 19', type: 'Expense', amount: '-AED 178,500', project: 'ALL' },
    { date: '10 May 2025', description: 'Equipment Hire — Tower Crane', type: 'Expense', amount: '-AED 42,000', project: 'PRJ-002' },
    { date: '09 May 2025', description: 'Milestone Payment #INV-2041', type: 'Revenue', amount: '+AED 850,000', project: 'PRJ-001' },
    { date: '08 May 2025', description: 'Concrete Supply — Creek District', type: 'Expense', amount: '-AED 196,000', project: 'PRJ-006' },
    { date: '07 May 2025', description: 'Variation Order Approval #VO-18', type: 'Revenue', amount: '+AED 320,000', project: 'PRJ-002' },
    { date: '06 May 2025', description: 'Site Security — April', type: 'Expense', amount: '-AED 28,000', project: 'ALL' },
    { date: '05 May 2025', description: 'Final Retention Release #INV-2039', type: 'Revenue', amount: '+AED 510,000', project: 'PRJ-005' },
    { date: '03 May 2025', description: 'Electrical Materials', type: 'Expense', amount: '-AED 87,200', project: 'PRJ-004' },
];

const INVOICES = [
    { inv: 'INV-2045', client: 'Marina Heights Developer LLC', amount: 'AED 1,800,000', date: '01 May 2025', due: '31 May 2025', status: 'Pending' },
    { inv: 'INV-2044', client: 'Al Wasl Municipality', amount: 'AED 960,000', date: '22 Apr 2025', due: '22 May 2025', status: 'Overdue' },
    { inv: 'INV-2043', client: 'Al Wasl Municipality', amount: 'AED 1,200,000', date: '15 Apr 2025', due: '15 May 2025', status: 'Paid' },
    { inv: 'INV-2042', client: 'Palm Residences LLC', amount: 'AED 740,000', date: '10 Apr 2025', due: '10 May 2025', status: 'Paid' },
    { inv: 'INV-2041', client: 'Marina Heights Developer LLC', amount: 'AED 850,000', date: '01 Apr 2025', due: '01 May 2025', status: 'Paid' },
    { inv: 'INV-2040', client: 'Creek District Properties', amount: 'AED 620,000', date: '20 Mar 2025', due: '20 Apr 2025', status: 'Overdue' },
    { inv: 'INV-2039', client: 'Jumeirah Office REIT', amount: 'AED 510,000', date: '15 Mar 2025', due: '15 Apr 2025', status: 'Paid' },
];

const DEADLINES = [
    { project: 'Al Wasl Sports Complex', milestone: 'Interior Completion', date: '30 May 2025', days: 11, priority: 'Critical' },
    { project: 'Marina Heights Tower', milestone: 'MEP Inspection Approval', date: '15 Jun 2025', days: 27, priority: 'High' },
    { project: 'Downtown Mall Extension', milestone: 'Hold Review Meeting', date: '20 Jun 2025', days: 32, priority: 'Medium' },
    { project: 'Palm Residences Phase 2', milestone: 'Foundation Sign-Off', date: '30 Jun 2025', days: 42, priority: 'High' },
    { project: 'Creek District Waterfront', milestone: 'Piling Works Complete', date: '15 Jul 2025', days: 57, priority: 'Medium' },
];

/* ══════════════════════════════════════════
   SIDEBAR ACTIVE LINK
══════════════════════════════════════════ */

function setActiveSidebarLink() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === page || (page === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ══════════════════════════════════════════
   DATE
══════════════════════════════════════════ */

function setDate() {
    const el = document.getElementById('current-date');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ══════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════ */

function initDashboard() {
    if (!document.getElementById('project-progress-chart')) return;

    // Project Progress Bar Chart
    const ctx1 = document.getElementById('project-progress-chart').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['Marina Heights', 'Palm Residences', 'Downtown Mall', 'Al Wasl Sports', 'Jumeirah Office', 'Creek District'],
            datasets: [{
                label: 'Completion %',
                data: [68, 45, 32, 81, 100, 22],
                backgroundColor: [
                    'rgba(26,138,125,0.85)',
                    'rgba(59,130,246,0.85)',
                    'rgba(245,158,11,0.85)',
                    'rgba(16,185,129,0.85)',
                    'rgba(139,92,246,0.85)',
                    'rgba(239,68,68,0.85)',
                ],
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.parsed.y}% Complete`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: v => v + '%',
                        color: '#94a3b8',
                        font: { size: 11 }
                    },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    ticks: { color: '#94a3b8', font: { size: 10 } },
                    grid: { display: false }
                }
            }
        }
    });

    // Budget Donut Chart
    const ctx2 = document.getElementById('budget-donut-chart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Marina Heights', 'Al Wasl Sports', 'Creek District', 'Palm Residences', 'Jumeirah Office', 'Downtown Mall'],
            datasets: [{
                data: [12.4, 9.8, 11.2, 8.7, 5.1, 6.2],
                backgroundColor: [
                    '#1a8a7d', '#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'
                ],
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 12,
                        font: { size: 11 },
                        color: '#64748b',
                        usePointStyle: true,
                        pointStyleWidth: 8
                    }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` AED ${ctx.parsed}M`
                    }
                }
            }
        }
    });

    renderDeadlinesTable();
}

function renderDeadlinesTable() {
    const tbody = document.getElementById('deadlines-tbody');
    if (!tbody) return;
    tbody.innerHTML = DEADLINES.map(d => {
        const priorityClass = d.priority === 'Critical' ? 'badge-danger' : d.priority === 'High' ? 'badge-warning' : 'badge-info';
        return `
        <tr>
            <td class="font-bold">${d.project}</td>
            <td>${d.milestone}</td>
            <td>${d.date}</td>
            <td><span class="font-bold" style="color:${d.days <= 14 ? '#dc2626' : d.days <= 30 ? '#d97706' : '#059669'}">${d.days}d</span></td>
            <td><span class="badge ${priorityClass}">${d.priority}</span></td>
        </tr>`;
    }).join('');
}

/* ══════════════════════════════════════════
   PROJECTS PAGE
══════════════════════════════════════════ */

function initProjects() {
    if (!document.getElementById('projects-grid')) return;
    renderProjectCards(PROJECTS);
    setupProjectFilters();
    setupProjectModal();
}

function renderProjectCards(list) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.innerHTML = list.map(p => {
        const statusClass = p.status === 'In Progress' ? 'badge-info' : p.status === 'Completed' ? 'badge-success' : 'badge-warning';
        const progressColor = p.progress >= 80 ? 'green' : p.progress >= 50 ? 'teal' : p.progress >= 30 ? 'blue' : 'orange';
        return `
        <div class="project-card" onclick="openProjectModal('${p.id}')">
            <div class="project-card-header">
                <div>
                    <div class="project-name">${p.name}</div>
                    <div class="project-id">${p.id} &bull; ${p.location}</div>
                </div>
                <span class="badge ${statusClass}">${p.status}</span>
            </div>
            <div class="project-card-body">
                <div class="project-progress-section">
                    <div class="progress-label-row">
                        <span>Overall Progress</span>
                        <span>${p.progress}%</span>
                    </div>
                    <div class="progress-bar-wrap">
                        <div class="progress-bar-fill ${progressColor}" style="width:${p.progress}%"></div>
                    </div>
                </div>
                <div class="project-meta">
                    <div class="meta-item">
                        <div class="meta-label">Budget</div>
                        <div class="meta-value">${p.budget}</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Spent</div>
                        <div class="meta-value">${p.spent}</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Start</div>
                        <div class="meta-value">${p.startDate}</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">End</div>
                        <div class="meta-value">${p.endDate}</div>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <i class="fas fa-hard-hat text-muted" style="font-size:12px"></i>
                    <span class="text-sm text-muted">${p.contractor}</span>
                </div>
            </div>
            <div class="project-card-footer">
                <div class="pm-info">
                    <div class="pm-avatar" style="background:${p.managerColor}">${p.managerInitials}</div>
                    <span class="pm-name">${p.manager}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-muted">
                    <i class="fas fa-users" style="font-size:11px"></i>
                    <span>${p.workers} workers</span>
                </div>
            </div>
        </div>`;
    }).join('');
}

function setupProjectFilters() {
    const statusFilter = document.getElementById('status-filter');
    const searchInput = document.getElementById('project-search');
    if (!statusFilter && !searchInput) return;

    function applyFilters() {
        const status = statusFilter ? statusFilter.value : 'all';
        const search = searchInput ? searchInput.value.toLowerCase() : '';
        const filtered = PROJECTS.filter(p => {
            const matchStatus = status === 'all' || p.status === status;
            const matchSearch = !search || p.name.toLowerCase().includes(search) || p.manager.toLowerCase().includes(search) || p.location.toLowerCase().includes(search);
            return matchStatus && matchSearch;
        });
        renderProjectCards(filtered);
        document.getElementById('project-count').textContent = filtered.length + ' projects';
    }

    if (statusFilter) statusFilter.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
}

function setupProjectModal() {
    const overlay = document.getElementById('project-modal');
    if (!overlay) return;
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeProjectModal();
    });
}

function openProjectModal(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    const overlay = document.getElementById('project-modal');

    const statusClass = p.status === 'In Progress' ? 'badge-info' : p.status === 'Completed' ? 'badge-success' : 'badge-warning';
    const progressColor = p.progress >= 80 ? 'green' : p.progress >= 50 ? 'teal' : p.progress >= 30 ? 'blue' : 'orange';

    document.getElementById('modal-content').innerHTML = `
        <div class="modal-header">
            <div>
                <div class="modal-title">${p.name}</div>
                <div class="text-sm text-muted mt-1">${p.id} &bull; ${p.location}</div>
            </div>
            <div style="display:flex;gap:10px;align-items:center">
                <span class="badge ${statusClass}">${p.status}</span>
                <button class="modal-close" onclick="closeProjectModal()"><i class="fas fa-times"></i></button>
            </div>
        </div>
        <div class="modal-body">
            <p style="font-size:14px;color:#64748b;margin-bottom:20px;line-height:1.6">${p.description}</p>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px">
                <div style="background:#f8fafc;padding:14px;border-radius:10px;border:1px solid #e2e8f0">
                    <div class="meta-label" style="font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px">Total Budget</div>
                    <div style="font-size:20px;font-weight:800;color:#1e293b;margin-top:4px">${p.budget}</div>
                </div>
                <div style="background:#f8fafc;padding:14px;border-radius:10px;border:1px solid #e2e8f0">
                    <div class="meta-label" style="font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px">Spent to Date</div>
                    <div style="font-size:20px;font-weight:800;color:#1e293b;margin-top:4px">${p.spent}</div>
                </div>
                <div style="background:#f8fafc;padding:14px;border-radius:10px;border:1px solid #e2e8f0">
                    <div class="meta-label" style="font-size:11px;color:#94a3b8;font-weight:600;text-transform:uppercase;letter-spacing:.5px">Workers On Site</div>
                    <div style="font-size:20px;font-weight:800;color:#1e293b;margin-top:4px">${p.workers}</div>
                </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:24px;font-size:13px">
                <div><span style="color:#94a3b8;font-weight:500">Project Manager:</span> <strong>${p.manager}</strong></div>
                <div><span style="color:#94a3b8;font-weight:500">Contractor:</span> <strong>${p.contractor}</strong></div>
                <div><span style="color:#94a3b8;font-weight:500">Start Date:</span> <strong>${p.startDate}</strong></div>
                <div><span style="color:#94a3b8;font-weight:500">End Date:</span> <strong>${p.endDate}</strong></div>
            </div>

            <div style="margin-bottom:20px">
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;font-weight:600">
                    <span>Overall Completion</span>
                    <span>${p.progress}%</span>
                </div>
                <div class="progress-bar-wrap" style="height:12px">
                    <div class="progress-bar-fill ${progressColor}" style="width:${p.progress}%"></div>
                </div>
            </div>

            <div style="font-size:14px;font-weight:700;color:#1e293b;margin-bottom:14px">
                <i class="fas fa-tasks" style="color:#1a8a7d;margin-right:6px"></i> Project Phases Timeline
            </div>
            <div class="gantt-wrap">
                ${p.phases.map(ph => `
                <div class="gantt-row">
                    <div class="gantt-label">${ph.name}</div>
                    <div class="gantt-track">
                        <div class="gantt-bar" style="left:${ph.start}%;width:${ph.width}%;background:${ph.done ? ph.color : ph.color + 'aa'};opacity:${ph.done ? 1 : 0.7}">
                            ${ph.done ? '<i class="fas fa-check" style="font-size:8px"></i>' : ''}
                        </div>
                    </div>
                    <span style="font-size:11px;color:#94a3b8;width:60px;text-align:right">${ph.done ? 'Done' : 'Pending'}</span>
                </div>`).join('')}
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeProjectModal()">Close</button>
            <button class="btn btn-primary"><i class="fas fa-edit"></i> Edit Project</button>
        </div>`;

    overlay.classList.add('active');
}

function closeProjectModal() {
    document.getElementById('project-modal').classList.remove('active');
}

/* ══════════════════════════════════════════
   RESOURCES PAGE
══════════════════════════════════════════ */

function initResources() {
    if (!document.getElementById('contractors-tbody')) return;
    renderContractors();
    renderEquipment();
    renderSchedule();
}

function renderContractors() {
    const tbody = document.getElementById('contractors-tbody');
    if (!tbody) return;
    tbody.innerHTML = CONTRACTORS.map(c => {
        const statusClass = c.status === 'Active' ? 'badge-success' : c.status === 'On Hold' ? 'badge-warning' : 'badge-secondary';
        const stars = Array.from({ length: 5 }, (_, i) =>
            `<i class="fas fa-star${i < c.rating ? '' : ' empty'}"></i>`).join('');
        return `
        <tr>
            <td class="font-bold">${c.company}</td>
            <td>${c.spec}</td>
            <td>${c.workers > 0 ? '<strong>' + c.workers + '</strong>' : '<span class="text-muted">—</span>'}</td>
            <td><span class="star-rating">${stars}</span></td>
            <td><span class="badge ${statusClass}">${c.status}</span></td>
        </tr>`;
    }).join('');
}

function renderEquipment() {
    const tbody = document.getElementById('equipment-tbody');
    if (!tbody) return;
    tbody.innerHTML = EQUIPMENT.map(e => {
        const statusClass = e.status === 'Active' ? 'badge-success' : e.status === 'Maintenance' ? 'badge-warning' : 'badge-info';
        return `
        <tr>
            <td class="font-bold"><i class="fas fa-cog text-muted" style="margin-right:6px;font-size:12px"></i>${e.name}</td>
            <td>${e.project === 'Unassigned' ? '<span class="text-muted">Unassigned</span>' : e.project}</td>
            <td><span class="badge ${statusClass}">${e.status}</span></td>
            <td class="text-muted">${e.lastService}</td>
        </tr>`;
    }).join('');
}

function renderSchedule() {
    const grid = document.getElementById('schedule-grid');
    if (!grid) return;

    const days = ['Mon 19', 'Tue 20', 'Wed 21', 'Thu 22', 'Fri 23', 'Sat 24', 'Sun 25'];
    const shifts = [
        { label: '06:00–14:00', slots: ['slot-morning', 'slot-morning', 'slot-morning', 'slot-morning', 'slot-morning', 'slot-empty', 'slot-empty'], text: ['Day Shift A', 'Day Shift A', 'Day Shift A', 'Day Shift A', 'Day Shift A', '', ''] },
        { label: '14:00–22:00', slots: ['slot-afternoon', 'slot-afternoon', 'slot-afternoon', 'slot-afternoon', 'slot-afternoon', 'slot-afternoon', 'slot-empty'], text: ['Evening B', 'Evening B', 'Evening B', 'Evening B', 'Evening B', 'Weekend B', ''] },
        { label: '22:00–06:00', slots: ['slot-night', 'slot-night', 'slot-night', 'slot-night', 'slot-empty', 'slot-empty', 'slot-empty'], text: ['Night C', 'Night C', 'Night C', 'Night C', '', '', ''] },
    ];

    let html = '<div class="schedule-header"></div>';
    days.forEach(d => { html += `<div class="schedule-header">${d}</div>`; });

    shifts.forEach(s => {
        html += `<div class="schedule-time">${s.label}</div>`;
        s.slots.forEach((cls, i) => {
            html += `<div class="schedule-slot ${cls}">${s.text[i]}</div>`;
        });
    });

    grid.innerHTML = html;
}

/* ══════════════════════════════════════════
   INVENTORY PAGE
══════════════════════════════════════════ */

function initInventory() {
    if (!document.getElementById('inventory-tbody')) return;
    renderInventory(INVENTORY);
    renderAlerts();
    renderDeliveries();
    setupInventoryFilters();
    setupPOModal();
}

function renderInventory(list) {
    const tbody = document.getElementById('inventory-tbody');
    if (!tbody) return;
    tbody.innerHTML = list.map(item => {
        const statusClass = item.status === 'OK' ? 'badge-success' : item.status === 'Low' ? 'badge-warning' : 'badge-danger';
        return `
        <tr>
            <td class="font-bold">${item.material}</td>
            <td class="text-muted">${item.sku}</td>
            <td><strong>${item.inStock.toLocaleString()}</strong></td>
            <td class="text-muted">${item.minLevel.toLocaleString()}</td>
            <td><span class="badge ${statusClass}">${item.status}</span></td>
            <td class="text-muted">${item.lastRestocked}</td>
        </tr>`;
    }).join('');
}

function setupInventoryFilters() {
    const catFilter = document.getElementById('cat-filter');
    const statusFilter2 = document.getElementById('inv-status-filter');
    if (!catFilter) return;

    function applyInvFilters() {
        const cat = catFilter.value;
        const stat = statusFilter2 ? statusFilter2.value : 'all';
        const filtered = INVENTORY.filter(i => {
            const matchCat = cat === 'all' || i.category === cat;
            const matchStat = stat === 'all' || i.status === stat;
            return matchCat && matchStat;
        });
        renderInventory(filtered);
    }

    catFilter.addEventListener('change', applyInvFilters);
    if (statusFilter2) statusFilter2.addEventListener('change', applyInvFilters);
}

function renderAlerts() {
    const container = document.getElementById('alerts-container');
    if (!container) return;
    const alerts = INVENTORY.filter(i => i.status !== 'OK');
    container.innerHTML = alerts.map(a => `
        <div class="alert-item ${a.status.toLowerCase()}">
            <div class="alert-icon"><i class="fas fa-${a.status === 'Critical' ? 'exclamation-circle' : 'exclamation-triangle'}"></i></div>
            <div class="alert-text">
                <div class="alert-title">${a.material}</div>
                <div class="alert-sub">In Stock: ${a.inStock.toLocaleString()} &bull; Min: ${a.minLevel.toLocaleString()} units</div>
            </div>
            <button class="reorder-btn" onclick="openPOModal('${a.sku}')">Reorder</button>
        </div>`).join('');
}

function renderDeliveries() {
    const container = document.getElementById('deliveries-container');
    if (!container) return;
    const deliveries = [
        { id: 'DEL-0441', material: 'Portland Cement (500 bags)', supplier: 'Al Habtoor Cement Co.', eta: 'Today, 2:00 PM', icon: 'truck', color: '#10b981', colorBg: 'rgba(16,185,129,0.1)' },
        { id: 'DEL-0442', material: 'Structural Steel I-Beam 200 (200 units)', supplier: 'Emirates Steel', eta: 'Tomorrow, 9:00 AM', icon: 'dolly', color: '#3b82f6', colorBg: 'rgba(59,130,246,0.1)' },
        { id: 'DEL-0443', material: 'Distribution Boards DB-24 (30 units)', supplier: 'Schneider Electric UAE', eta: '21 May 2025', icon: 'bolt', color: '#f59e0b', colorBg: 'rgba(245,158,11,0.1)' },
        { id: 'DEL-0444', material: 'Gate Valves 50mm (80 pcs)', supplier: 'Grundfos ME', eta: '23 May 2025', icon: 'water', color: '#8b5cf6', colorBg: 'rgba(139,92,246,0.1)' },
    ];
    container.innerHTML = deliveries.map(d => `
        <div class="delivery-card">
            <div class="delivery-icon" style="background:${d.colorBg};color:${d.color}">
                <i class="fas fa-${d.icon}"></i>
            </div>
            <div class="delivery-info">
                <div class="delivery-title">${d.material}</div>
                <div class="delivery-sub">${d.id} &bull; ${d.supplier}</div>
            </div>
            <div class="delivery-eta">
                ${d.eta}
                <span>Expected</span>
            </div>
        </div>`).join('');
}

function setupPOModal() {
    const overlay = document.getElementById('po-modal');
    if (!overlay) return;
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closePOModal();
    });
}

function openPOModal(sku) {
    const item = INVENTORY.find(i => i.sku === sku) || {};
    const overlay = document.getElementById('po-modal');
    document.getElementById('po-content').innerHTML = `
        <div class="modal-header">
            <div class="modal-title"><i class="fas fa-shopping-cart" style="color:#1a8a7d;margin-right:8px"></i>Create Purchase Order</div>
            <button class="modal-close" onclick="closePOModal()"><i class="fas fa-times"></i></button>
        </div>
        <div class="modal-body">
            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">Material / Item</label>
                    <input class="form-control" value="${item.material || ''}" placeholder="Material name">
                </div>
                <div class="form-group">
                    <label class="form-label">SKU</label>
                    <input class="form-control" value="${item.sku || ''}" placeholder="SKU code">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">Quantity Required</label>
                    <input class="form-control" type="number" placeholder="e.g. 500" value="${item.minLevel ? item.minLevel * 2 : ''}">
                </div>
                <div class="form-group">
                    <label class="form-label">Unit</label>
                    <select class="form-control">
                        <option>Units</option><option>Bags</option><option>Tonnes</option><option>Metres</option><option>Sets</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">Supplier</label>
                    <select class="form-control">
                        <option>Al Habtoor Cement Co.</option>
                        <option>Emirates Steel</option>
                        <option>Schneider Electric UAE</option>
                        <option>Grundfos ME</option>
                        <option>Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Required By</label>
                    <input class="form-control" type="date">
                </div>
            </div>
            <div class="form-group">
                <label class="form-label">Assign to Project</label>
                <select class="form-control">
                    ${PROJECTS.map(p => `<option>${p.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Notes</label>
                <textarea class="form-control" rows="2" placeholder="Additional notes or delivery instructions..."></textarea>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closePOModal()">Cancel</button>
            <button class="btn btn-primary" onclick="submitPO()"><i class="fas fa-check"></i> Submit PO</button>
        </div>`;
    overlay.classList.add('active');
}

function closePOModal() {
    document.getElementById('po-modal').classList.remove('active');
}

function submitPO() {
    closePOModal();
    showToast('Purchase Order submitted successfully!', 'success');
}

/* ══════════════════════════════════════════
   FINANCE PAGE
══════════════════════════════════════════ */

function initFinance() {
    if (!document.getElementById('revenue-chart')) return;
    renderRevenueChart();
    renderBudgetTable();
    renderTransactions();
    renderInvoices();
}

function renderRevenueChart() {
    const ctx = document.getElementById('revenue-chart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'Revenue',
                    data: [3.2, 2.8, 4.1, 3.9, 5.2, 4.8, 6.1, 5.5, 4.9, 7.2, 6.8, 8.1],
                    borderColor: '#1a8a7d',
                    backgroundColor: 'rgba(26,138,125,0.08)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#1a8a7d',
                    pointRadius: 4,
                    pointHoverRadius: 7,
                    borderWidth: 2.5
                },
                {
                    label: 'Expenses',
                    data: [2.1, 2.4, 2.8, 3.0, 3.6, 3.2, 4.0, 3.8, 3.5, 4.8, 4.5, 5.2],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239,68,68,0.06)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#ef4444',
                    pointRadius: 4,
                    pointHoverRadius: 7,
                    borderWidth: 2.5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: '#64748b', font: { size: 12 }, usePointStyle: true }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => ` AED ${ctx.parsed.y}M`
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        callback: v => 'AED ' + v + 'M',
                        color: '#94a3b8',
                        font: { size: 11 }
                    },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    ticks: { color: '#94a3b8', font: { size: 11 } },
                    grid: { display: false }
                }
            }
        }
    });
}

function renderBudgetTable() {
    const tbody = document.getElementById('budget-tbody');
    if (!tbody) return;
    tbody.innerHTML = PROJECTS.map(p => {
        const pct = p.spentPct;
        const barColor = pct >= 90 ? 'red' : pct >= 70 ? 'orange' : 'teal';
        return `
        <tr>
            <td class="font-bold">${p.name}</td>
            <td>${p.budget}</td>
            <td>${p.spent}</td>
            <td>
                <div class="progress-info">
                    <div class="progress-bar-wrap" style="flex:1">
                        <div class="progress-bar-fill ${barColor}" style="width:${pct}%"></div>
                    </div>
                    <span class="progress-pct">${pct}%</span>
                </div>
            </td>
        </tr>`;
    }).join('');
}

function renderTransactions() {
    const tbody = document.getElementById('transactions-tbody');
    if (!tbody) return;
    tbody.innerHTML = TRANSACTIONS.map(t => `
        <tr>
            <td class="text-muted">${t.date}</td>
            <td>${t.description}</td>
            <td><span class="badge ${t.type === 'Revenue' ? 'badge-teal' : 'badge-secondary'}">${t.type}</span></td>
            <td class="font-bold" style="color:${t.type === 'Revenue' ? '#059669' : '#dc2626'}">${t.amount}</td>
            <td class="text-muted text-sm">${t.project}</td>
        </tr>`).join('');
}

function renderInvoices() {
    const tbody = document.getElementById('invoices-tbody');
    if (!tbody) return;
    tbody.innerHTML = INVOICES.map(inv => {
        const statusClass = inv.status === 'Paid' ? 'badge-success' : inv.status === 'Overdue' ? 'badge-danger' : 'badge-warning';
        return `
        <tr>
            <td class="font-bold" style="color:#1a8a7d">${inv.inv}</td>
            <td>${inv.client}</td>
            <td class="font-bold">${inv.amount}</td>
            <td class="text-muted">${inv.date}</td>
            <td class="text-muted">${inv.due}</td>
            <td><span class="badge ${statusClass}">${inv.status}</span></td>
        </tr>`;
    }).join('');
}

/* ══════════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════════ */

function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:10px';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bg = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6';
    toast.style.cssText = `background:${bg};color:white;padding:12px 20px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.15);display:flex;align-items:center;gap:10px;animation:slideUp 0.25s ease;max-width:320px`;
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    setActiveSidebarLink();
    setDate();
    initDashboard();
    initProjects();
    initResources();
    initInventory();
    initFinance();
});
