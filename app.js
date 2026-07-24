/* ==========================================================================
   VEDA CAMPUS & VEDA GURU - ENTERPRISE SCHOOL ERP CORE SCRIPT
   ========================================================================== */

// --- GLOBAL APPLICATION STATE ---
const appState = {
  isLoggedIn: false,
  activeRole: 'principal', // Default selected role
  activeTab: 'overview',
  theme: 'light',
  nfcMode: 'gate', // 'gate' | 'library' | 'canteen'
  selectedNfcStudentId: 'NFC-99824',
  canteenCart: [],
  whiteboardTool: 'pen',
  whiteboardColor: '#0071e3',
  whiteboardSize: 3,

  // Announcements List (Broadcasting Engine)
  announcements: [
    { id: 1, title: 'Annual Science & Robotics Exhibition', target: 'All (Faculty, Students & Parents)', date: '2026-07-24', author: 'Principal Vance' },
    { id: 2, title: 'Q3 STEM Lesson Plan Submission Deadline', target: 'Teachers & Staff Only', date: '2026-07-22', author: 'Principal Vance' },
    { id: 3, title: 'Parent-Teacher Council Conference', target: 'Parents Only', date: '2026-07-20', author: 'School Admin' }
  ],

  // Student Models (Includes 12-Month Attendance Matrix)
  students: [
    {
      id: 'STU-1001',
      nfcId: 'NFC-99824',
      name: 'Aarav Sharma',
      grade: 'Grade 10-A',
      rollNo: 14,
      parentName: 'Rajesh Sharma',
      parentPhone: '+91 98765 43210',
      parentEmail: 'rajesh.sharma@example.com',
      walletBalance: 145.50,
      attendanceStatus: 'Present',
      entryTime: '08:12 AM',
      exitTime: '--',
      gpa: '3.92 / 4.0',
      feesDue: 350.00,
      borrowedBooks: [
        { id: 'BK-101', title: 'Concepts of Physics (Vol 1)', dueDate: '2026-08-01' }
      ],
      // 12-Month Numeric Attendance Days Breakdown (Present / Total)
      monthlyAttendance: {
        'Jan': { present: 22, total: 22 },
        'Feb': { present: 20, total: 20 },
        'Mar': { present: 21, total: 22 },
        'Apr': { present: 20, total: 20 },
        'May': { present: 22, total: 22 },
        'Jun': { present: 19, total: 20 },
        'Jul': { present: 18, total: 18 },
        'Aug': { present: 21, total: 22 },
        'Sep': { present: 20, total: 20 },
        'Oct': { present: 22, total: 22 },
        'Nov': { present: 21, total: 21 },
        'Dec': { present: 18, total: 18 }
      }
    },
    {
      id: 'STU-1002',
      nfcId: 'NFC-99825',
      name: 'Ananya Patel',
      grade: 'Grade 10-A',
      rollNo: 15,
      parentName: 'Vikram Patel',
      parentPhone: '+91 98765 12345',
      parentEmail: 'vikram.p@example.com',
      walletBalance: 88.00,
      attendanceStatus: 'Present',
      entryTime: '08:05 AM',
      exitTime: '--',
      gpa: '3.88 / 4.0',
      feesDue: 0.00,
      borrowedBooks: [],
      monthlyAttendance: {
        'Jan': { present: 21, total: 22 }, 'Feb': { present: 20, total: 20 }, 'Mar': { present: 22, total: 22 },
        'Apr': { present: 19, total: 20 }, 'May': { present: 22, total: 22 }, 'Jun': { present: 20, total: 20 },
        'Jul': { present: 18, total: 18 }, 'Aug': { present: 22, total: 22 }, 'Sep': { present: 20, total: 20 },
        'Oct': { present: 22, total: 22 }, 'Nov': { present: 21, total: 21 }, 'Dec': { present: 18, total: 18 }
      }
    },
    {
      id: 'STU-1003',
      nfcId: 'NFC-99826',
      name: 'Rohan Gupta',
      grade: 'Grade 9-B',
      rollNo: 22,
      parentName: 'Sanjay Gupta',
      parentPhone: '+91 98123 45678',
      parentEmail: 'sanjay.g@example.com',
      walletBalance: 210.00,
      attendanceStatus: 'Absent',
      entryTime: '--',
      exitTime: '--',
      gpa: '3.45 / 4.0',
      feesDue: 120.00,
      borrowedBooks: [],
      monthlyAttendance: {
        'Jan': { present: 19, total: 22 }, 'Feb': { present: 18, total: 20 }, 'Mar': { present: 20, total: 22 },
        'Apr': { present: 18, total: 20 }, 'May': { present: 21, total: 22 }, 'Jun': { present: 18, total: 20 },
        'Jul': { present: 16, total: 18 }, 'Aug': { present: 20, total: 22 }, 'Sep': { present: 19, total: 20 },
        'Oct': { present: 20, total: 22 }, 'Nov': { present: 19, total: 21 }, 'Dec': { present: 16, total: 18 }
      }
    }
  ],

  // Staff Profiles
  staff: [
    { id: 'STF-201', name: 'Dr. Robert Vance', role: 'principal', dept: 'Executive Office' },
    { id: 'STF-202', name: 'Prof. Sunita Menon', role: 'teacher', dept: 'Physics & STEM' },
    { id: 'STF-203', name: 'Marcus Sterling', role: 'accountant', dept: 'Finance Office' },
    { id: 'STF-204', name: 'Elena Rostova', role: 'librarian', dept: 'Library' },
    { id: 'STF-205', name: 'Kavita Singh', role: 'receptionist', dept: 'Front Desk' }
  ],

  // Real-Time NFC Gate & Activity Logs (Pushed Live to Parent View)
  attendanceLogs: [
    { id: 1, student: 'Aarav Sharma', nfcId: 'NFC-99824', mode: 'Gate Entrance Tap', time: '08:12 AM Today', action: 'Entry Granted', notified: 'SMS Dispatched' },
    { id: 2, student: 'Ananya Patel', nfcId: 'NFC-99825', mode: 'Gate Entrance Tap', time: '08:05 AM Today', action: 'Entry Granted', notified: 'SMS Dispatched' }
  ],

  // Parent Real-time NFC Feed
  parentNfcAlertLogs: [
    { id: 101, title: 'Gate Entrance Check-In', details: 'Aarav tapped NFC Card at Entrance Gate #1', time: '08:12 AM Today', type: 'gate' },
    { id: 102, title: 'Canteen POS Purchase', details: 'Aarav purchased Fresh Fruit Smoothie ($4.50) via NFC wallet tap', time: '10:15 AM Today', type: 'canteen' },
    { id: 103, title: 'Library Book Checkout', details: 'Aarav checked out "Concepts of Physics (Vol 1)" using NFC card', time: '11:40 AM Yesterday', type: 'library' }
  ],

  // Library Inventory
  libraryBooks: [
    { id: 'BK-101', title: 'Concepts of Physics (Vol 1)', isbn: '978-019923', author: 'H.C. Verma', status: 'Issued', borrower: 'Aarav Sharma', dueDate: '2026-08-01' },
    { id: 'BK-102', title: 'Advanced Organic Chemistry', isbn: '978-032177', author: 'Morrison & Boyd', status: 'Available', borrower: '--', dueDate: '--' },
    { id: 'BK-103', title: 'Fundamentals of Calculus', isbn: '978-013444', author: 'Thomas & Finney', status: 'Available', borrower: '--', dueDate: '--' },
    { id: 'BK-104', title: 'World History: Modern Era', isbn: '978-007888', author: 'Jackson Spielvogel', status: 'Available', borrower: '--', dueDate: '--' }
  ],

  // Canteen Menu
  canteenItems: [
    { id: 'CN-01', name: 'Fresh Fruit Smoothie & Granola', price: 4.50, category: 'Canteen' },
    { id: 'CN-02', name: 'Whole Wheat Veggie Meal Box', price: 6.00, category: 'Lunch Special' },
    { id: 'CN-03', name: 'Graph Paper Notebook (200p)', price: 3.50, category: 'Stationery' },
    { id: 'CN-04', name: 'Official School Badge & Tie', price: 12.00, category: 'Uniform Shop' }
  ],

  // POS Transactions
  posTransactions: [
    { id: 'TXN-901', student: 'Aarav Sharma', item: 'Fresh Fruit Smoothie & Granola', amount: 4.50, time: '10:15 AM', method: 'NFC Card Tap' }
  ],

  // Fee Invoices
  feeLedger: [
    { id: 'INV-401', student: 'Aarav Sharma', description: 'Q3 Tuition & Computer Lab Fee', amount: 350.00, dueDate: '2026-08-10', status: 'Unpaid' },
    { id: 'INV-402', student: 'Ananya Patel', description: 'Q3 Tuition Fee', amount: 300.00, dueDate: '2026-08-10', status: 'Paid' },
    { id: 'INV-403', student: 'Rohan Gupta', description: 'Transport & Library Fee', amount: 120.00, dueDate: '2026-07-30', status: 'Unpaid' }
  ],

  // Reception Logs
  visitors: [
    { id: 'VIS-01', name: 'David Miller', purpose: 'Vendor Delivery', passNo: 'GP-889', checkIn: '09:30 AM', status: 'Active' }
  ],
  phoneCallLogs: [
    { id: 1, caller: 'Meera Kapoor (Parent)', reason: 'Inquiry regarding Sports Day timings', time: '10:05 AM', handledBy: 'Kavita Singh' }
  ],

  // Homework Assignments
  homeworkList: [
    { id: 1, subject: 'Physics & STEM', title: 'Faraday’s Law Numerical Set', dueDate: '2026-07-28', status: 'Assigned' },
    { id: 2, subject: 'Advanced Math', title: 'Calculus Integration Practice', dueDate: '2026-07-30', status: 'Assigned' }
  ]
};

// --- APPLICATION INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initRoleSelector();
  initNfcStudentOptions();
});

// --- LOGIN BARRIER FUNCTIONS ---
function selectLoginRole(role, btnEl) {
  appState.activeRole = role;
  document.querySelectorAll('.role-btn-chip').forEach(b => b.classList.remove('selected'));
  btnEl.classList.add('selected');

  const emails = {
    principal: 'dr.vance@vedacampus.edu',
    teacher: 's.menon@vedacampus.edu',
    student: 'aarav.sharma@vedacampus.edu',
    parent: 'rajesh.sharma@example.com',
    accountant: 'm.sterling@vedacampus.edu',
    librarian: 'e.rostova@vedacampus.edu',
    school_admin: 'admin@vedacampus.edu',
    receptionist: 'reception@vedacampus.edu',
    super_admin: 'superadmin@vedacampus.edu'
  };
  document.getElementById('login-username-input').value = emails[role] || 'user@vedacampus.edu';
}

function performPortalLogin() {
  appState.isLoggedIn = true;
  document.getElementById('login-overlay').style.display = 'none';
  document.getElementById('app-container').style.display = 'flex';
  confetti({ particleCount: 40 });
  renderApp();
}

function performLogout() {
  appState.isLoggedIn = false;
  document.getElementById('app-container').style.display = 'none';
  document.getElementById('login-overlay').style.display = 'flex';
}

// --- NAVIGATION CONFIG & ROLE MATRIX ---
const roleConfigs = {
  super_admin: {
    name: 'Super Admin',
    subtitle: 'System Control, SaaS Tenants & Global Security',
    user: 'Alexander Vance (Super Admin)',
    avatar: 'SA',
    navs: [
      { id: 'overview', label: 'System Control & SaaS', icon: 'ri-dashboard-3-line' },
      { id: 'audit_logs', label: 'Security Audit Stream', icon: 'ri-shield-check-line' }
    ]
  },
  school_admin: {
    name: 'School Admin',
    subtitle: 'Admissions, NFC Cards & Master Setup',
    user: 'Eleanor Riggs (Admin)',
    avatar: 'ADM',
    navs: [
      { id: 'overview', label: 'Admin Command Center', icon: 'ri-apps-2-line' },
      { id: 'nfc_cards', label: 'NFC Card Management', icon: 'ri-rfid-line' }
    ]
  },
  principal: {
    name: 'Principal',
    subtitle: 'Executive Leadership & Global Broadcasting',
    user: 'Dr. Robert Vance (Principal)',
    avatar: 'DR',
    navs: [
      { id: 'overview', label: 'Executive Dashboard', icon: 'ri-pie-chart-2-line' },
      { id: 'announcements', label: 'Broadcast Announcements', icon: 'ri-broadcast-line' }
    ]
  },
  teacher: {
    name: 'Teacher',
    subtitle: 'Smart Board, Homework & Class Matrix',
    user: 'Prof. Sunita Menon (Physics)',
    avatar: 'PM',
    navs: [
      { id: 'smartboard', label: 'Smart Board Studio', icon: 'ri-slideshow-3-line' },
      { id: 'homework_push', label: 'Homework & Marks Push', icon: 'ri-upload-cloud-line' },
      { id: 'class_attendance', label: 'Class Attendance', icon: 'ri-checkbox-line' }
    ]
  },
  student: {
    name: 'Student',
    subtitle: 'NFC Digital Identity & Learning Portal',
    user: 'Aarav Sharma (Grade 10-A)',
    avatar: 'AS',
    navs: [
      { id: 'overview', label: 'NFC ID & Student Hub', icon: 'ri-user-smile-line' },
      { id: '12month_attendance', label: '12-Month Attendance Record', icon: 'ri-calendar-event-line' },
      { id: 'my_academics', label: 'Grades & Report Card', icon: 'ri-file-chart-line' },
      { id: 'my_library', label: 'My Borrowed Books', icon: 'ri-book-open-line' }
    ]
  },
  parent: {
    name: 'Parent',
    subtitle: 'Real-time Child Safety & NFC Activity Logs',
    user: 'Rajesh Sharma (Parent)',
    avatar: 'RS',
    navs: [
      { id: 'overview', label: 'Child Safety & Live NFC Logs', icon: 'ri-shield-user-line' },
      { id: 'teacher_chat', label: 'Teacher Messaging', icon: 'ri-chat-3-line' }
    ]
  },
  accountant: {
    name: 'Accountant',
    subtitle: 'Fee Ledger, Digital Receipts & POS Register',
    user: 'Marcus Sterling (Accountant)',
    avatar: 'MS',
    navs: [
      { id: 'overview', label: 'Fee Collections & Invoices', icon: 'ri-money-dollar-circle-line' },
      { id: 'pos_counter', label: 'Canteen & Store POS', icon: 'ri-shopping-cart-2-line' }
    ]
  },
  librarian: {
    name: 'Librarian',
    subtitle: 'Real-Time NFC Book Desk & Catalog',
    user: 'Elena Rostova (Librarian)',
    avatar: 'ER',
    navs: [
      { id: 'overview', label: 'NFC Book Issue & Return', icon: 'ri-book-mark-line' },
      { id: 'catalog', label: 'Catalog Inventory', icon: 'ri-archive-line' }
    ]
  },
  receptionist: {
    name: 'Reception Staff',
    subtitle: 'Visitor Passes, Call Logs & NFC Tag Issuing',
    user: 'Kavita Singh (Front Desk)',
    avatar: 'KS',
    navs: [
      { id: 'overview', label: 'Visitor & Call Desk', icon: 'ri-phone-line' }
    ]
  }
};

function renderApp() {
  const config = roleConfigs[appState.activeRole];
  document.getElementById('user-display-name').innerText = config.user;
  document.getElementById('user-role-badge').innerText = config.name;
  document.getElementById('user-avatar-initials').innerText = config.avatar;

  if (!config.navs.some(n => n.id === appState.activeTab)) {
    appState.activeTab = config.navs[0].id;
  }

  const activeNavObj = config.navs.find(n => n.id === appState.activeTab);
  document.getElementById('page-title').innerText = activeNavObj ? activeNavObj.label : config.name;
  document.getElementById('page-subtitle').innerText = config.subtitle;

  renderSidebar();
  renderMainView();
}

function renderSidebar() {
  const config = roleConfigs[appState.activeRole];
  const navContainer = document.getElementById('sidebar-nav');
  navContainer.innerHTML = config.navs.map(nav => `
    <div class="nav-item ${appState.activeTab === nav.id ? 'active' : ''}" onclick="switchTab('${nav.id}')">
      <i class="${nav.icon}"></i>
      <span>${nav.label}</span>
    </div>
  `).join('');
}

function switchTab(tabId) {
  appState.activeTab = tabId;
  renderApp();
}

function initRoleSelector() {
  const selector = document.getElementById('role-selector');
  selector.value = appState.activeRole;
  selector.addEventListener('change', (e) => {
    appState.activeRole = e.target.value;
    appState.activeTab = roleConfigs[appState.activeRole].navs[0].id;
    renderApp();
  });
}

// --- DYNAMIC MAIN VIEW RENDERERS ---
function renderMainView() {
  const view = document.getElementById('main-content-view');

  switch (appState.activeRole) {
    case 'principal':
      if (appState.activeTab === 'announcements') {
        view.innerHTML = renderAnnouncementsView();
      } else {
        view.innerHTML = renderPrincipalView();
        setTimeout(initPrincipalCharts, 50);
      }
      break;

    case 'teacher':
      if (appState.activeTab === 'smartboard') {
        view.innerHTML = renderSmartBoardView();
        setTimeout(initWhiteboardCanvas, 50);
      } else if (appState.activeTab === 'homework_push') {
        view.innerHTML = renderTeacherHomeworkView();
      } else {
        view.innerHTML = renderTeacherView();
      }
      break;

    case 'student':
      if (appState.activeTab === '12month_attendance') {
        view.innerHTML = render12MonthAttendanceView();
      } else if (appState.activeTab === 'my_library') {
        view.innerHTML = renderStudentLibraryView();
      } else if (appState.activeTab === 'my_academics') {
        view.innerHTML = renderStudentAcademicsView();
      } else {
        view.innerHTML = renderStudentView();
      }
      break;

    case 'parent':
      view.innerHTML = renderParentView();
      break;

    case 'librarian':
      view.innerHTML = renderLibrarianView();
      break;

    case 'accountant':
      if (appState.activeTab === 'pos_counter') {
        view.innerHTML = renderPosCounterView();
      } else {
        view.innerHTML = renderAccountantView();
      }
      break;

    case 'school_admin':
      view.innerHTML = renderSchoolAdminView();
      break;

    case 'receptionist':
      view.innerHTML = renderReceptionistView();
      break;

    case 'super_admin':
      view.innerHTML = renderSuperAdminView();
      break;

    default:
      view.innerHTML = `<div class="glass-panel" style="padding: 1.5rem;">Active View: ${appState.activeTab}</div>`;
  }
}

// 1. PRINCIPAL VIEW & ANNOUNCEMENT BROADCASTING
function renderPrincipalView() {
  return `
    <div class="grid-4">
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>Total Enrolled Students</p><h3>1,420</h3></div>
        <div class="stat-icon-wrapper stat-icon-indigo"><i class="ri-user-star-line"></i></div>
      </div>
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>NFC Campus Attendance</p><h3>96.5%</h3></div>
        <div class="stat-icon-wrapper stat-icon-emerald"><i class="ri-checkbox-circle-line"></i></div>
      </div>
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>Active Announcements</p><h3>${appState.announcements.length}</h3></div>
        <div class="stat-icon-wrapper stat-icon-purple"><i class="ri-broadcast-line"></i></div>
      </div>
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>Fee Collection (Q3)</p><h3>$428,500</h3></div>
        <div class="stat-icon-wrapper stat-icon-cyan"><i class="ri-money-dollar-box-line"></i></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-line-chart-line" style="color: var(--accent-primary)"></i> Real-Time Campus Attendance Trend</div>
          <span class="badge badge-success"><i class="ri-pulse-line"></i> NFC Synced</span>
        </div>
        <div style="height: 250px; position: relative;"><canvas id="attendanceChartCanvas"></canvas></div>
      </div>

      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-broadcast-line" style="color: var(--accent-primary)"></i> Broadcast Dispatch Center</div>
          <button class="btn-action btn-primary" onclick="openAnnouncementModal()"><i class="ri-add-line"></i> Create Announcement</button>
        </div>

        <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 0.85rem;">Send targeted notifications to Faculty, Students, or Parents:</p>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${appState.announcements.map(a => `
            <div style="background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 0.85rem;">
                <span>${a.title}</span>
                <span class="badge badge-indigo">${a.target}</span>
              </div>
              <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.2rem;">By ${a.author} • ${a.date}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderAnnouncementsView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-broadcast-line" style="color: var(--accent-primary)"></i> All Active Announcements & Differentiated Messages</div>
        <button class="btn-action btn-primary" onclick="openAnnouncementModal()"><i class="ri-send-plane-fill"></i> New Differentiated Message</button>
      </div>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Announcement Title</th>
              <th>Target Audience</th>
              <th>Author</th>
              <th>Date Dispatched</th>
            </tr>
          </thead>
          <tbody>
            ${appState.announcements.map(a => `
              <tr>
                <td>#ANC-${a.id}</td>
                <td style="font-weight: 700;">${a.title}</td>
                <td><span class="badge badge-indigo">${a.target}</span></td>
                <td>${a.author}</td>
                <td>${a.date}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openAnnouncementModal() {
  document.getElementById('announcement-modal').classList.add('active');
}

function closeAnnouncementModal() {
  document.getElementById('announcement-modal').classList.remove('active');
}

function dispatchBroadcastAnnouncement() {
  const target = document.getElementById('announcement-target-select').value;
  const title = document.getElementById('announcement-title-input').value.trim();
  const body = document.getElementById('announcement-body-input').value.trim();

  if (title) {
    appState.announcements.unshift({
      id: appState.announcements.length + 1,
      title: title,
      target: target,
      date: new Date().toISOString().split('T')[0],
      author: 'Principal Dr. Vance'
    });

    closeAnnouncementModal();
    confetti({ particleCount: 50 });
    renderApp();
    alert(`📢 Differentiated Message Dispatched to ${target}!`);
  }
}

// 2. TEACHER VIEW (HOMEWORK PUSH, SMART BOARD & REPORT CARDS)
function renderTeacherHomeworkView() {
  return `
    <div class="grid-2">
      <!-- Upload Homework Form -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-upload-cloud-line" style="color: var(--accent-primary)"></i> Homework & Assignment Push</div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          <div>
            <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">SUBJECT</label>
            <select id="hw-subject-select" class="role-select" style="margin-top: 0.25rem;">
              <option value="Physics & STEM">Physics & STEM</option>
              <option value="Advanced Mathematics">Advanced Mathematics</option>
              <option value="Organic Chemistry">Organic Chemistry</option>
            </select>
          </div>

          <div>
            <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">ASSIGNMENT TITLE</label>
            <input type="text" id="hw-title-input" class="role-select" placeholder="e.g. Electromagnetic Induction Lab Report" style="margin-top: 0.25rem;">
          </div>

          <div>
            <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">DUE DATE</label>
            <input type="date" id="hw-due-input" class="role-select" value="2026-08-02" style="margin-top: 0.25rem;">
          </div>

          <button class="btn-action btn-primary" style="justify-content: center; padding: 0.75rem; margin-top: 0.5rem;" onclick="pushHomeworkAssignment()">
            <i class="ri-send-plane-fill"></i> Click to Push Homework to Student Devices
          </button>
        </div>
      </div>

      <!-- Report Card Download Center -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-file-chart-line" style="color: var(--accent-primary)"></i> Student Report Card Generator</div>
        </div>

        <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 1rem;">Click to preview and download official student report cards:</p>
        
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${appState.students.map(s => `
            <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md);">
              <div>
                <div style="font-weight: 700; font-size: 0.88rem;">${s.name} (${s.grade})</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">GPA: ${s.gpa}</div>
              </div>
              <button class="btn-action btn-primary" style="padding: 0.35rem 0.75rem; font-size: 0.78rem;" onclick="openReportCardModal()">
                <i class="ri-download-2-line"></i> Download PDF
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function pushHomeworkAssignment() {
  const subj = document.getElementById('hw-subject-select').value;
  const title = document.getElementById('hw-title-input').value.trim();
  const due = document.getElementById('hw-due-input').value;

  if (title) {
    appState.homeworkList.unshift({
      id: appState.homeworkList.length + 1,
      subject: subj,
      title: title,
      dueDate: due,
      status: 'Assigned'
    });
    confetti({ particleCount: 40 });
    alert(`🚀 Homework "${title}" pushed to all Class 10-A student dashboards!`);
    document.getElementById('hw-title-input').value = '';
  }
}

function openReportCardModal() {
  document.getElementById('report-card-modal').classList.add('active');
}

function closeReportCardModal() {
  document.getElementById('report-card-modal').classList.remove('active');
}

function triggerReportCardDownload() {
  confetti({ particleCount: 50 });
  alert("📄 Official PDF Report Card for Aarav Sharma generated and downloaded successfully!");
}

function renderTeacherView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-checkbox-line" style="color: var(--accent-primary)"></i> Grade 10-A Daily Attendance & Marks Register</div>
        <div>
          <button class="btn-action btn-secondary" onclick="openNfcSimulator()"><i class="ri-nfc-line"></i> NFC Scan Attendance</button>
          <button class="btn-action btn-primary" onclick="alert('Attendance & Marks Saved!')"><i class="ri-save-line"></i> Save Register</button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Roll #</th>
              <th>Student Name</th>
              <th>NFC Tag ID</th>
              <th>Gate Check-In</th>
              <th>Class Status</th>
              <th>Update Marks</th>
            </tr>
          </thead>
          <tbody>
            ${appState.students.map(s => `
              <tr>
                <td>${s.rollNo}</td>
                <td style="font-weight: 700;">${s.name}</td>
                <td><span class="badge badge-indigo">${s.nfcId}</span></td>
                <td>${s.entryTime}</td>
                <td><span class="badge ${s.attendanceStatus === 'Present' ? 'badge-success' : 'badge-danger'}">${s.attendanceStatus}</span></td>
                <td>
                  <button class="btn-secondary" style="padding: 0.25rem 0.6rem; font-size: 0.75rem;" onclick="promptGradeUpdate('${s.name}')">Click to Update Marks</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function promptGradeUpdate(name) {
  const mark = prompt(`Enter updated Physics exam marks for ${name} (0-100):`, '95');
  if (mark) {
    alert(`Updated ${name}'s physics score to ${mark}/100.`);
  }
}

// 3. STUDENT VIEW (12-MONTH ATTENDANCE & REAL-TIME LIBRARY SYNC)
function renderStudentView() {
  const student = appState.students[0]; // Aarav

  return `
    <div class="grid-2">
      <!-- Digital NFC ID Card -->
      <div class="glass-panel" style="padding: 1.25rem; text-align: center;">
        <div class="card-header">
          <div class="card-title"><i class="ri-rfid-line" style="color: var(--accent-primary)"></i> Student NFC Identity Card</div>
          <span class="badge badge-success"><i class="ri-pulse-line"></i> NFC Active</span>
        </div>

        <div class="nfc-card-graphic" style="margin-bottom: 1rem;">
          <div class="nfc-wifi-icon"><i class="ri-wifi-line"></i></div>
          <div class="nfc-chip"></div>
          <div style="font-size: 0.7rem; text-transform: uppercase; opacity: 0.85;">VEDA SMART CAMPUS ID</div>
          <div style="font-size: 1.25rem; font-weight: 800; margin-top: 0.4rem;">${student.name}</div>
          <div style="font-size: 0.8rem;">${student.grade} • Roll #${student.rollNo}</div>
          <div style="position: absolute; bottom: 1rem; right: 1.15rem; font-weight: 700;">$${student.walletBalance.toFixed(2)} Wallet</div>
        </div>

        <div style="display: flex; gap: 0.5rem;">
          <button class="btn-action btn-primary" style="flex: 1; justify-content: center;" onclick="triggerStudentFeePayment()">
            <i class="ri-wallet-3-line"></i> Pay Tuition Fee ($${student.feesDue})
          </button>
          <button class="btn-action btn-secondary" onclick="openReportCardModal()">
            <i class="ri-file-chart-line"></i> Report Card
          </button>
        </div>
      </div>

      <!-- Real-Time Synced Library Books -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-book-open-line" style="color: var(--accent-primary)"></i> Real-Time Synced Borrowed Books</div>
          <span class="badge badge-indigo">Live Librarian Sync</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${student.borrowedBooks.length > 0 ? student.borrowedBooks.map(b => `
            <div style="background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <div style="font-weight: 700; font-size: 0.88rem;">${b.title}</div>
              <div style="font-size: 0.75rem; color: var(--accent-amber); margin-top: 0.2rem;">Due Date: ${b.dueDate}</div>
            </div>
          `).join('') : '<p style="color: var(--text-muted); font-size: 0.85rem;">No books borrowed right now.</p>'}
        </div>
      </div>
    </div>
  `;
}

function triggerStudentFeePayment() {
  const student = appState.students[0];
  if (student.feesDue > 0) {
    if (confirm(`Confirm payment of $${student.feesDue} for Q3 Tuition Fee via Veda Pay?`)) {
      student.feesDue = 0;
      confetti({ particleCount: 50 });
      renderApp();
      alert("✅ Fee payment successfully completed! Digital receipt generated.");
    }
  } else {
    alert("🎉 No pending fee dues! All fees paid.");
  }
}

function render12MonthAttendanceView() {
  const student = appState.students[0];
  const months = student.monthlyAttendance;

  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-calendar-event-line" style="color: var(--accent-primary)"></i> 12-Month Detailed Attendance Breakdown (${student.name})</div>
        <button class="btn-action btn-nfc" onclick="openNfcSimulator()"><i class="ri-nfc-line"></i> Tap NFC to Scan Today's Gate Entry</button>
      </div>

      <p style="font-size: 0.85rem; color: var(--text-secondary);">Numeric Breakdown of Attendance Days & Percentages Across All 12 Months:</p>

      <div class="grid-12-months">
        ${Object.keys(months).map(m => {
          const item = months[m];
          const pct = ((item.present / item.total) * 100).toFixed(0);
          return `
            <div class="month-stat-box">
              <div class="month-name">${m}</div>
              <div class="month-val">${item.present}/${item.total}</div>
              <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.2rem;">${pct}% Present</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderStudentLibraryView() {
  const student = appState.students[0];
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-book-open-line" style="color: var(--accent-primary)"></i> My Library Borrowing History & Live Status</div>
        <span class="badge badge-success">Librarian Real-Time Synced</span>
      </div>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Book Title</th>
              <th>Borrow Status</th>
              <th>Due Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${student.borrowedBooks.map(b => `
              <tr>
                <td style="font-weight: 700;">${b.title}</td>
                <td><span class="badge badge-warning">Borrowed</span></td>
                <td>${b.dueDate}</td>
                <td><button class="btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="openNfcSimulator('library')">Tap NFC at Desk to Return</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStudentAcademicsView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-file-chart-line" style="color: var(--accent-primary)"></i> Academic Performance & Report Cards</div>
        <button class="btn-action btn-primary" onclick="openReportCardModal()"><i class="ri-download-2-line"></i> Download Official Report Card PDF</button>
      </div>

      <div style="margin-top: 1rem;">
        <h3>Subject Grades:</h3>
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">Physics: 96% (A+) | Mathematics: 94% (A+) | Chemistry: 88% (A) | Literature: 92% (A+)</p>
      </div>
    </div>
  `;
}

// 4. PARENT VIEW (REAL-TIME NFC USAGE LOGS)
function renderParentView() {
  return `
    <div class="grid-2">
      <!-- Live NFC Activity Logs Feed -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-shield-user-line" style="color: var(--accent-green)"></i> Real-Time Parent NFC Activity Log Stream</div>
          <button class="btn-action btn-nfc" onclick="openNfcSimulator()"><i class="ri-play-circle-line"></i> Test NFC Scan</button>
        </div>

        <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 0.85rem;">Every NFC tap at campus gate, canteen POS, or library sends instant notifications here:</p>

        <div style="display: flex; flex-direction: column; gap: 0.55rem;">
          ${appState.parentNfcAlertLogs.map(log => `
            <div style="background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 0.85rem;">
                <span>${log.title}</span>
                <span class="badge badge-success">${log.time}</span>
              </div>
              <div style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 0.25rem;">${log.details}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Teacher Messenger -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-chat-3-line" style="color: var(--accent-primary)"></i> Direct Teacher Message Backend</div>
        </div>

        <div class="chat-container" style="height: 260px;">
          <div class="chat-messages">
            <div class="chat-bubble ai">Prof. Menon: Hello Mr. Sharma! Aarav performed brilliantly in today’s Smart Board Physics quiz.</div>
            <div class="chat-bubble user">Rajesh Sharma: Thank you Professor! Glad to see his NFC entry & quiz alerts.</div>
          </div>
          <div class="chat-input-bar">
            <input type="text" class="chat-input" placeholder="Message school backend..." onkeypress="if(event.key==='Enter') alert('Message sent to teacher!')">
            <button class="btn-action btn-primary" onclick="alert('Message sent to teacher backend!')"><i class="ri-send-plane-fill"></i></button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 5. LIBRARIAN VIEW (REAL-TIME MUTATION TO STUDENT PROFILES)
function renderLibrarianView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-book-mark-line" style="color: var(--accent-primary)"></i> Real-Time NFC Library Desk</div>
        <button class="btn-action btn-nfc" onclick="openNfcSimulator('library')"><i class="ri-nfc-line"></i> Tap NFC Card to Issue / Return</button>
      </div>

      <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">Changes made here instantly update the student's borrowed books portal in real-time:</p>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Book Title</th>
              <th>ISBN</th>
              <th>Author</th>
              <th>Status</th>
              <th>Borrower Student</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${appState.libraryBooks.map(bk => `
              <tr>
                <td style="font-weight: 700;">${bk.title}</td>
                <td>${bk.isbn}</td>
                <td>${bk.author}</td>
                <td><span class="badge ${bk.status === 'Available' ? 'badge-success' : 'badge-warning'}">${bk.status}</span></td>
                <td>${bk.borrower}</td>
                <td>
                  <button class="btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="toggleBookBorrowState('${bk.id}')">
                    ${bk.status === 'Available' ? 'Issue Book' : 'Return Book'}
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function toggleBookBorrowState(bookId) {
  const bk = appState.libraryBooks.find(b => b.id === bookId);
  const student = appState.students[0]; // Aarav

  if (bk) {
    if (bk.status === 'Available') {
      bk.status = 'Issued';
      bk.borrower = student.name;
      bk.dueDate = '2026-08-15';
      student.borrowedBooks.push({ id: bk.id, title: bk.title, dueDate: '2026-08-15' });

      // Push real-time log to parent
      appState.parentNfcAlertLogs.unshift({
        id: Date.now(),
        title: 'Library Book Issued',
        details: `Aarav checked out "${bk.title}" at Library Desk`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'library'
      });

      alert(`📚 Issued "${bk.title}" to ${student.name}. Synced live to student & parent dashboards!`);
    } else {
      bk.status = 'Available';
      bk.borrower = '--';
      bk.dueDate = '--';
      student.borrowedBooks = student.borrowedBooks.filter(b => b.id !== bk.id);

      appState.parentNfcAlertLogs.unshift({
        id: Date.now(),
        title: 'Library Book Returned',
        details: `Aarav returned "${bk.title}" at Library Desk`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'library'
      });

      alert(`✅ Returned "${bk.title}". Updated live!`);
    }
    renderApp();
  }
}

// 6. ACCOUNTANT VIEW
function renderAccountantView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-money-dollar-circle-line" style="color: var(--accent-primary)"></i> School Fee & Invoice Ledger</div>
        <button class="btn-action btn-primary" onclick="alert('Digital Invoice Created & Emailed!')"><i class="ri-add-line"></i> Create New Invoice</button>
      </div>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${appState.feeLedger.map(fee => `
              <tr>
                <td style="font-weight: 700;">${fee.student}</td>
                <td>${fee.description}</td>
                <td style="font-weight: 700;">$${fee.amount.toFixed(2)}</td>
                <td><span class="badge ${fee.status === 'Paid' ? 'badge-success' : 'badge-danger'}">${fee.status}</span></td>
                <td>
                  ${fee.status === 'Unpaid' ? `<button class="btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="collectFeePayment('${fee.id}')">Collect Payment</button>` : '<span class="badge badge-indigo">Receipt Issued</span>'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function collectFeePayment(feeId) {
  const fee = appState.feeLedger.find(f => f.id === feeId);
  if (fee) {
    fee.status = 'Paid';
    const student = appState.students.find(s => s.name === fee.student);
    if (student) student.feesDue = 0;
    confetti({ particleCount: 50 });
    renderApp();
    alert(`💳 Fee payment of $${fee.amount} collected. Receipt generated!`);
  }
}

function renderPosCounterView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-shopping-cart-2-line" style="color: var(--accent-primary)"></i> Canteen & Store POS Register</div>
        <button class="btn-action btn-nfc" onclick="openNfcSimulator('canteen')"><i class="ri-fingerprint-line"></i> Tap NFC Card on Terminal</button>
      </div>

      <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">Select items to purchase via Student NFC Card Tap:</p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem; margin-bottom: 1rem;">
        ${appState.canteenItems.map(item => `
          <div style="background: var(--bg-tertiary); padding: 0.85rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="font-weight: 700; font-size: 0.88rem;">${item.name}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${item.category}</div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
              <span style="font-weight: 800; color: var(--accent-primary);">$${item.price.toFixed(2)}</span>
              <button class="btn-secondary" style="padding: 0.25rem 0.6rem; font-size: 0.75rem;" onclick="addToPosCart('${item.id}')">+ Add to Cart</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function addToPosCart(itemId) {
  const item = appState.canteenItems.find(i => i.id === itemId);
  if (item) {
    appState.canteenCart.push(item);
    alert(`Added ${item.name} ($${item.price.toFixed(2)}) to cart! Tap NFC card to complete.`);
  }
}

// 7. RECEPTIONIST VIEW (CLICKABLE CALLS & VISITOR LOGS)
function renderReceptionistView() {
  return `
    <div class="grid-2">
      <!-- Visitor Gate Passes -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-user-location-line" style="color: var(--accent-primary)"></i> Visitor & Gate Pass Desk</div>
          <button class="btn-action btn-primary" onclick="promptNewVisitor()"><i class="ri-add-line"></i> Issue Guest Pass</button>
        </div>

        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Pass #</th>
                <th>Visitor Name</th>
                <th>Purpose</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${appState.visitors.map(v => `
                <tr>
                  <td><span class="badge badge-purple">${v.passNo}</span></td>
                  <td style="font-weight: 700;">${v.name}</td>
                  <td>${v.purpose}</td>
                  <td><span class="badge badge-success">${v.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Call Logs & NFC Card Register Button -->
      <div class="glass-panel" style="padding: 1.25rem;">
        <div class="card-header">
          <div class="card-title"><i class="ri-phone-line" style="color: var(--accent-primary)"></i> Phone Calls & NFC Desk</div>
          <button class="btn-action btn-nfc" onclick="openAddNfcModal()"><i class="ri-rfid-line"></i> Register New NFC Tag</button>
        </div>

        <button class="btn-action btn-secondary" style="width: 100%; justify-content: center; margin-bottom: 1rem;" onclick="promptNewCallLog()">
          <i class="ri-phone-fill"></i> Log Incoming Phone Call
        </button>

        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${appState.phoneCallLogs.map(c => `
            <div style="background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <div style="font-weight: 700; font-size: 0.85rem;">${c.caller}</div>
              <div style="font-size: 0.75rem; color: var(--text-secondary);">${c.reason}</div>
              <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 0.2rem;">At ${c.time} • By ${c.handledBy}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function promptNewVisitor() {
  const name = prompt("Enter Visitor Name:");
  const purpose = prompt("Enter Purpose of Visit:");
  if (name && purpose) {
    appState.visitors.unshift({
      id: `VIS-0${appState.visitors.length + 1}`,
      name: name,
      purpose: purpose,
      passNo: `GP-${Math.floor(800 + Math.random() * 100)}`,
      checkIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Active'
    });
    renderApp();
    alert("🎫 Guest NFC Visitor Pass Printed!");
  }
}

function promptNewCallLog() {
  const caller = prompt("Enter Caller Name / Phone:");
  const reason = prompt("Enter Reason for Call:");
  if (caller && reason) {
    appState.phoneCallLogs.unshift({
      id: Date.now(),
      caller: caller,
      reason: reason,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      handledBy: 'Kavita Singh'
    });
    renderApp();
  }
}

function openAddNfcModal() {
  document.getElementById('add-nfc-modal').classList.add('active');
}

function closeAddNfcModal() {
  document.getElementById('add-nfc-modal').classList.remove('active');
}

function registerNewNfcCardData() {
  const name = document.getElementById('new-nfc-student-name').value.trim();
  const grade = document.getElementById('new-nfc-grade').value.trim();
  const uid = document.getElementById('new-nfc-uid').value.trim();

  if (name && uid) {
    appState.students.push({
      id: `STU-${1000 + appState.students.length + 1}`,
      nfcId: uid,
      name: name,
      grade: grade || 'Grade 10-A',
      rollNo: appState.students.length + 10,
      parentName: 'Parent of ' + name,
      parentPhone: '+91 98000 00000',
      parentEmail: 'parent@example.com',
      walletBalance: 100.00,
      attendanceStatus: 'Present',
      entryTime: '08:30 AM',
      exitTime: '--',
      gpa: '3.85 / 4.0',
      feesDue: 0.00,
      borrowedBooks: [],
      monthlyAttendance: {
        'Jan': { present: 22, total: 22 }, 'Feb': { present: 20, total: 20 }, 'Mar': { present: 22, total: 22 },
        'Apr': { present: 20, total: 20 }, 'May': { present: 22, total: 22 }, 'Jun': { present: 20, total: 20 },
        'Jul': { present: 18, total: 18 }, 'Aug': { present: 22, total: 22 }, 'Sep': { present: 20, total: 20 },
        'Oct': { present: 22, total: 22 }, 'Nov': { present: 21, total: 21 }, 'Dec': { present: 18, total: 18 }
      }
    });

    initNfcStudentOptions();
    closeAddNfcModal();
    confetti({ particleCount: 50 });
    renderApp();
    alert(`💳 NFC Card (${uid}) successfully linked to ${name}!`);
  }
}

// 8. SCHOOL ADMIN & SUPER ADMIN VIEWS
function renderSchoolAdminView() {
  return `
    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-rfid-line" style="color: var(--accent-primary)"></i> School NFC Card & Student Registry</div>
        <button class="btn-action btn-primary" onclick="openAddNfcModal()"><i class="ri-add-line"></i> Register New NFC Tag</button>
      </div>

      <div class="table-responsive">
        <table class="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Grade</th>
              <th>NFC Tag Hardware UID</th>
              <th>NFC Wallet</th>
            </tr>
          </thead>
          <tbody>
            ${appState.students.map(s => `
              <tr>
                <td>${s.id}</td>
                <td style="font-weight: 700;">${s.name}</td>
                <td>${s.grade}</td>
                <td><span class="badge badge-indigo">${s.nfcId}</span></td>
                <td style="font-weight: 700; color: var(--accent-green);">$${s.walletBalance.toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSuperAdminView() {
  return `
    <div class="grid-4">
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>Active School Tenants</p><h3>12 Schools</h3></div>
        <div class="stat-icon-wrapper stat-icon-indigo"><i class="ri-building-4-line"></i></div>
      </div>
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>NFC Latency</p><h3>12 ms</h3></div>
        <div class="stat-icon-wrapper stat-icon-emerald"><i class="ri-pulse-line"></i></div>
      </div>
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>Database Backup</p><h3>Automated</h3></div>
        <div class="stat-icon-wrapper stat-icon-purple"><i class="ri-database-2-line"></i></div>
      </div>
      <div class="glass-panel stat-card">
        <div class="stat-info"><p>SaaS MRR Revenue</p><h3>$28,400/mo</h3></div>
        <div class="stat-icon-wrapper stat-icon-cyan"><i class="ri-line-chart-line"></i></div>
      </div>
    </div>

    <div class="glass-panel" style="padding: 1.5rem;">
      <div class="card-header">
        <div class="card-title"><i class="ri-shield-check-line" style="color: var(--accent-green)"></i> Global System Security & Audit Log</div>
        <button class="btn-action btn-primary" onclick="alert('Backup Snapshot Created!')"><i class="ri-cloud-upload-line"></i> Create Backup Snapshot</button>
      </div>

      <div style="font-family: monospace; font-size: 0.8rem; color: #10b981; background: #000; padding: 1rem; border-radius: var(--radius-md);">
        [2026-07-24 08:12:44] [NFC_GATE] Reader #01 packet for NFC-99824. Status: OK.<br>
        [2026-07-24 08:15:10] [AUTH] Login barrier authenticated session for Principal Dr. Vance.<br>
        [2026-07-24 09:30:02] [VEDA_GURU] AI query completed.<br>
        [2026-07-24 10:15:00] [POS_LEDGER] Wallet balance updated for Aarav Sharma (-$4.50).
      </div>
    </div>
  `;
}

// --- NFC SIMULATOR HARDWARE EXECUTION & REAL-TIME MUTATOR ---
function openNfcSimulator(mode = 'gate') {
  setNfcMode(mode);
  document.getElementById('nfc-modal').classList.add('active');
}

function closeNfcSimulator() {
  document.getElementById('nfc-modal').classList.remove('active');
}

function setNfcMode(mode) {
  appState.nfcMode = mode;
  ['gate', 'library', 'canteen'].forEach(m => {
    const btn = document.getElementById(`nfc-tab-${m}`);
    if (btn) {
      if (m === mode) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  });

  const opts = document.getElementById('nfc-mode-options');
  if (mode === 'gate') {
    opts.innerHTML = `
      <div style="font-size: 0.85rem; font-weight: 600;">Gate Scan Direction:</div>
      <div style="display: flex; gap: 1rem; margin-top: 0.4rem;">
        <label><input type="radio" name="gateDir" value="entry" checked> Entrance Check-In</label>
        <label><input type="radio" name="gateDir" value="exit"> Departure Check-Out</label>
      </div>
    `;
  } else if (mode === 'library') {
    opts.innerHTML = `
      <div style="font-size: 0.85rem; font-weight: 600;">Library Book Select:</div>
      <select id="nfc-book-select" class="role-select" style="margin-top: 0.4rem;">
        ${appState.libraryBooks.map(b => `<option value="${b.id}">${b.title} (${b.status})</option>`).join('')}
      </select>
    `;
  } else if (mode === 'canteen') {
    const cartTotal = appState.canteenCart.reduce((sum, item) => sum + item.price, 0) || 4.50;
    opts.innerHTML = `
      <div style="font-size: 0.85rem; font-weight: 600; display: flex; justify-content: space-between;">
        <span>Cart Items: ${appState.canteenCart.length || '1 (Default Smoothie)'}</span>
        <span style="color: var(--accent-primary); font-weight: 800;">Total: $${cartTotal.toFixed(2)}</span>
      </div>
    `;
  }
}

function initNfcStudentOptions() {
  const sel = document.getElementById('nfc-student-select');
  if (sel) {
    sel.innerHTML = appState.students.map(s => `
      <option value="${s.nfcId}">${s.name} (${s.grade} - ${s.nfcId})</option>
    `).join('');
    updateNfcPreview();
  }
}

function updateNfcPreview() {
  const sel = document.getElementById('nfc-student-select');
  if (!sel) return;
  const nfcId = sel.value;
  appState.selectedNfcStudentId = nfcId;

  const stu = appState.students.find(s => s.nfcId === nfcId);
  if (stu) {
    document.getElementById('nfc-card-name').innerText = stu.name.toUpperCase();
    document.getElementById('nfc-card-details').innerText = `${stu.grade} • ID #${stu.nfcId}`;
    document.getElementById('nfc-card-balance').innerText = `$${stu.walletBalance.toFixed(2)} Wallet`;
  }
}

function executeNfcTap() {
  const student = appState.students.find(s => s.nfcId === appState.selectedNfcStudentId);
  if (!student) return;

  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const logEl = document.getElementById('nfc-terminal-log');

  if (appState.nfcMode === 'gate') {
    const isEntry = document.querySelector('input[name="gateDir"]:checked')?.value === 'entry';
    student.attendanceStatus = 'Present';
    if (isEntry) student.entryTime = now;
    else student.exitTime = now;

    // Mutate 12-Month July attendance numeric count
    if (student.monthlyAttendance['Jul']) {
      student.monthlyAttendance['Jul'].present = Math.min(student.monthlyAttendance['Jul'].present + 1, 18);
    }

    appState.attendanceLogs.unshift({
      id: Date.now(),
      student: student.name,
      nfcId: student.nfcId,
      mode: 'NFC Entrance Scanner',
      time: now,
      action: isEntry ? 'Entry Granted' : 'Exit Granted',
      notified: `SMS sent to ${student.parentPhone}`
    });

    appState.parentNfcAlertLogs.unshift({
      id: Date.now(),
      title: isEntry ? 'Gate Entry Check-In' : 'Gate Departure Check-Out',
      details: `${student.name} tapped NFC Card at Campus Gate. ${isEntry ? 'Entry' : 'Exit'} recorded.`,
      time: now,
      type: 'gate'
    });

    logEl.innerHTML = `[${now}] NFC SUCCESS: ${student.name} (${student.nfcId}) ${isEntry ? 'CHECKED IN' : 'CHECKED OUT'}. Dispatched to parent logs.<br>` + logEl.innerHTML;
    confetti({ particleCount: 35 });

  } else if (appState.nfcMode === 'library') {
    const bookId = document.getElementById('nfc-book-select')?.value;
    const book = appState.libraryBooks.find(b => b.id === bookId);
    if (book) {
      if (book.status === 'Available') {
        book.status = 'Issued';
        book.borrower = student.name;
        book.dueDate = '2026-08-15';
        student.borrowedBooks.push({ id: book.id, title: book.title, dueDate: '2026-08-15' });

        appState.parentNfcAlertLogs.unshift({
          id: Date.now(),
          title: 'Library Book Issued',
          details: `${student.name} checked out "${book.title}" via NFC tap`,
          time: now,
          type: 'library'
        });

        logEl.innerHTML = `[${now}] LIBRARY ISSUED: "${book.title}" to ${student.name}. Synced live!<br>` + logEl.innerHTML;
      } else {
        book.status = 'Available';
        book.borrower = '--';
        book.dueDate = '--';
        student.borrowedBooks = student.borrowedBooks.filter(b => b.id !== book.id);

        appState.parentNfcAlertLogs.unshift({
          id: Date.now(),
          title: 'Library Book Returned',
          details: `${student.name} returned "${book.title}" via NFC tap`,
          time: now,
          type: 'library'
        });

        logEl.innerHTML = `[${now}] LIBRARY RETURNED: "${book.title}" by ${student.name}. Fine: $0.<br>` + logEl.innerHTML;
      }
    }
  } else if (appState.nfcMode === 'canteen') {
    const charge = appState.canteenCart.reduce((sum, item) => sum + item.price, 0) || 4.50;
    if (student.walletBalance >= charge) {
      student.walletBalance -= charge;

      appState.posTransactions.unshift({
        id: `TXN-${Math.floor(Math.random() * 900 + 100)}`,
        student: student.name,
        item: appState.canteenCart.map(i => i.name).join(', ') || 'Canteen Meal',
        amount: charge,
        time: now,
        method: 'NFC Card Tap'
      });

      appState.parentNfcAlertLogs.unshift({
        id: Date.now(),
        title: 'Canteen POS Purchase',
        details: `${student.name} spent $${charge.toFixed(2)} via NFC card tap. Wallet remaining: $${student.walletBalance.toFixed(2)}`,
        time: now,
        type: 'canteen'
      });

      appState.canteenCart = [];
      logEl.innerHTML = `[${now}] POS DEDUCTED: $${charge.toFixed(2)} from ${student.name}'s NFC wallet.<br>` + logEl.innerHTML;
      confetti({ particleCount: 45 });
    } else {
      logEl.innerHTML = `[${now}] POS ERROR: Insufficient NFC wallet balance.<br>` + logEl.innerHTML;
    }
  }

  updateNfcPreview();
  renderApp();
}

// --- VEDA GURU AI CHAT ---
function openVedaGuruModal() {
  document.getElementById('vedaguru-modal').classList.add('active');
}

function closeVedaGuruModal() {
  document.getElementById('vedaguru-modal').classList.remove('active');
}

function handleVedaKeyPress(e) {
  if (e.key === 'Enter') sendVedaGuruMessage();
}

function sendVedaGuruMessage() {
  const input = document.getElementById('vedaguru-input');
  const text = input.value.trim();
  if (!text) return;

  const chatLogs = document.getElementById('vedaguru-chat-logs');
  chatLogs.innerHTML += `<div class="chat-bubble user">${text}</div>`;
  input.value = '';

  setTimeout(() => {
    chatLogs.innerHTML += `
      <div class="chat-bubble ai">
        <strong>Veda Guru AI:</strong> I have processed your request for "${text}".<br><br>
        • Practice quiz generated.<br>
        • PDF summary and Smart Board notes ready for export.
      </div>
    `;
    chatLogs.scrollTop = chatLogs.scrollHeight;
  }, 500);
}

// --- SMART BOARD CANVAS ---
function initWhiteboardCanvas() {
  const canvas = document.getElementById('whiteboardCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let drawing = false;

  canvas.onmousedown = (e) => {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  };

  canvas.onmousemove = (e) => {
    if (!drawing) return;
    ctx.lineWidth = appState.whiteboardTool === 'eraser' ? 24 : appState.whiteboardSize;
    ctx.lineCap = 'round';
    ctx.strokeStyle = appState.whiteboardTool === 'eraser' ? '#fbfbfd' : appState.whiteboardColor;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
  };

  canvas.onmouseup = () => drawing = false;
  canvas.onmouseleave = () => drawing = false;

  ctx.strokeStyle = '#0071e3';
  ctx.lineWidth = 3;
  ctx.font = 'bold 18px -apple-system, sans-serif';
  ctx.fillStyle = '#1d1d1f';
  ctx.fillText("Physics Smart Board: Faraday's Law Diagram", 40, 50);

  ctx.beginPath();
  ctx.rect(100, 120, 160, 60);
  ctx.fillStyle = '#ff3b30';
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.fillText("N   MAGNET   S", 115, 158);
}

function setBoardTool(tool) {
  appState.whiteboardTool = tool;
  renderApp();
}

function clearBoardCanvas() {
  const canvas = document.getElementById('whiteboardCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function triggerSmartBoardQuiz() {
  alert('🚀 Live Interactive Quiz pushed to all connected student devices!');
  confetti({ particleCount: 50 });
}

function initPrincipalCharts() {
  const ctx = document.getElementById('attendanceChartCanvas');
  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Today'],
        datasets: [{
          label: 'NFC Attendance %',
          data: [95.2, 96.8, 94.5, 97.1, 98.0, 96.5],
          borderColor: '#0071e3',
          backgroundColor: 'rgba(0, 113, 227, 0.12)',
          fill: true,
          tension: 0.4,
          borderWidth: 3
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }
}
