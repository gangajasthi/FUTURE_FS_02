const LEADS_KEY = "miniCRMLeads";
const LOGIN_KEY = "miniCRMLoggedIn";
const ADMIN_EMAIL = "admin@crm.com";
const ADMIN_PASSWORD = "admin123";

const state = {
  currentView: "dashboard",
  currentLeadId: null,
  searchQuery: "",
  filterStatus: "all",
  filterSource: "all",
  editingLeadId: null,
  deletingLeadId: null
};

const sourceOptions = ["Website Form", "Social Media", "Referral", "Cold Outreach", "Event"];

const els = {
  loginScreen: document.getElementById("loginScreen"),
  appShell: document.getElementById("appShell"),
  loginForm: document.getElementById("loginForm"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  loginError: document.getElementById("loginError"),
  togglePassword: document.getElementById("togglePassword"),

  sidebar: document.getElementById("sidebar"),
  backdrop: document.getElementById("backdrop"),
  sidebarNav: document.getElementById("sidebarNav"),
  logoutBtn: document.getElementById("logoutBtn"),
  hamburger: document.getElementById("hamburger"),

  pageTitle: document.getElementById("pageTitle"),
  pageSubTitle: document.getElementById("pageSubTitle"),
  quickAddBtn: document.getElementById("quickAddBtn"),

  dashboardSection: document.getElementById("dashboardSection"),
  leadsSection: document.getElementById("leadsSection"),

  statTotal: document.getElementById("statTotal"),
  statNew: document.getElementById("statNew"),
  statContacted: document.getElementById("statContacted"),
  statConverted: document.getElementById("statConverted"),

  trendTotal: document.getElementById("trendTotal"),
  trendNew: document.getElementById("trendNew"),
  trendContacted: document.getElementById("trendContacted"),
  trendConverted: document.getElementById("trendConverted"),

  recentLeadsBody: document.getElementById("recentLeadsBody"),
  sourceBars: document.getElementById("sourceBars"),

  searchInput: document.getElementById("searchInput"),
  statusFilter: document.getElementById("statusFilter"),
  sourceFilter: document.getElementById("sourceFilter"),
  addLeadBtn: document.getElementById("addLeadBtn"),

  leadsTableBody: document.getElementById("leadsTableBody"),
  mobileLeadCards: document.getElementById("mobileLeadCards"),
  tableCount: document.getElementById("tableCount"),

  leadModalOverlay: document.getElementById("leadModalOverlay"),
  leadModalTitle: document.getElementById("leadModalTitle"),
  closeLeadModal: document.getElementById("closeLeadModal"),
  cancelLeadModal: document.getElementById("cancelLeadModal"),
  leadForm: document.getElementById("leadForm"),
  submitLeadBtn: document.getElementById("submitLeadBtn"),
  leadId: document.getElementById("leadId"),
  leadName: document.getElementById("leadName"),
  leadEmail: document.getElementById("leadEmail"),
  leadPhone: document.getElementById("leadPhone"),
  leadCompany: document.getElementById("leadCompany"),
  leadSource: document.getElementById("leadSource"),
  leadStatus: document.getElementById("leadStatus"),
  leadWebsite: document.getElementById("leadWebsite"),
  leadNotes: document.getElementById("leadNotes"),
  errorName: document.getElementById("errorName"),
  errorEmail: document.getElementById("errorEmail"),

  deleteModalOverlay: document.getElementById("deleteModalOverlay"),
  deleteLeadName: document.getElementById("deleteLeadName"),
  cancelDeleteBtn: document.getElementById("cancelDeleteBtn"),
  confirmDeleteBtn: document.getElementById("confirmDeleteBtn"),

  drawerOverlay: document.getElementById("drawerOverlay"),
  leadDrawer: document.getElementById("leadDrawer"),
  closeDrawerBtn: document.getElementById("closeDrawerBtn"),
  drawerContent: document.getElementById("drawerContent"),

  toastContainer: document.getElementById("toastContainer")
};

function createSeedLead(name, email, phone, company, source, status, dateString) {
  const iso = new Date(`${dateString}T09:00:00.000Z`).toISOString();
  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${name.split(" ")[0].toLowerCase()}`,
    name,
    email,
    phone,
    company,
    source,
    status,
    website: "",
    notes: [],
    statusHistory: [{ status, timestamp: iso }],
    createdAt: iso,
    updatedAt: iso
  };
}

function seedLeads() {
  if (localStorage.getItem(LEADS_KEY)) {
    return;
  }
  const seedData = [
    createSeedLead("Priya Sharma", "priya@techcorp.in", "+91 98765 43210", "TechCorp India", "Website Form", "converted", "2026-01-05"),
    createSeedLead("Rahul Mehta", "rahul@startup.io", "+91 91234 56789", "Startup.io", "Referral", "contacted", "2026-01-10"),
    createSeedLead("Anjali Reddy", "anjali@design.co", "+91 88001 23456", "Design Co", "Social Media", "new", "2026-01-14"),
    createSeedLead("Vikram Nair", "vikram@agency.in", "+91 77889 90011", "Nair Agency", "Cold Outreach", "new", "2026-01-18"),
    createSeedLead("Sneha Kapoor", "sneha@ecomm.com", "+91 99887 76655", "EComm Solutions", "Website Form", "contacted", "2026-01-20"),
    createSeedLead("Arjun Patel", "arjun@ventures.co", "+91 70011 22334", "Patel Ventures", "Event", "converted", "2026-01-22"),
    createSeedLead("Meera Iyer", "meera@freelance.in", "+91 81122 33445", "Self Employed", "Social Media", "lost", "2026-01-25"),
    createSeedLead("Kiran Rao", "kiran@mediahouse.com", "+91 92233 44556", "Media House", "Referral", "new", "2026-02-01")
  ];
  saveLeads(seedData);
}

function getLeads() {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_err) {
    return [];
  }
}

function saveLeads(leads) {
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
}

function addLead(data) {
  const now = new Date().toISOString();
  const lead = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    source: data.source,
    status: data.status,
    website: data.website,
    notes: data.notesText ? [{ text: data.notesText, timestamp: now }] : [],
    statusHistory: [{ status: data.status, timestamp: now }],
    createdAt: now,
    updatedAt: now
  };

  const leads = getLeads();
  leads.push(lead);
  saveLeads(leads);
  renderAll();
}

function updateLead(id, data) {
  const leads = getLeads();
  const now = new Date().toISOString();
  const updated = leads.map((lead) => {
    if (lead.id !== id) {
      return lead;
    }

    const nextLead = {
      ...lead,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      source: data.source,
      website: data.website,
      updatedAt: now
    };

    if (data.status !== lead.status) {
      nextLead.status = data.status;
      nextLead.statusHistory = [
        ...(lead.statusHistory || []),
        { status: data.status, timestamp: now }
      ];
    }

    if (data.notesText) {
      nextLead.notes = [
        ...(lead.notes || []),
        { text: data.notesText, timestamp: now }
      ];
    }

    return nextLead;
  });

  saveLeads(updated);
  renderAll();
}

function deleteLead(id) {
  const leads = getLeads();
  const next = leads.filter((lead) => lead.id !== id);
  saveLeads(next);
  if (state.currentLeadId === id) {
    closeDrawer();
  }
  renderAll();
}

function addNote(id, text) {
  const now = new Date().toISOString();
  const leads = getLeads().map((lead) => {
    if (lead.id !== id) {
      return lead;
    }
    return {
      ...lead,
      notes: [{ text, timestamp: now }, ...(lead.notes || [])],
      updatedAt: now
    };
  });
  saveLeads(leads);
  renderAll();
}

function deleteNote(leadId, index) {
  const leads = getLeads().map((lead) => {
    if (lead.id !== leadId) {
      return lead;
    }
    const notes = [...(lead.notes || [])];
    notes.splice(index, 1);
    return {
      ...lead,
      notes,
      updatedAt: new Date().toISOString()
    };
  });
  saveLeads(leads);
  renderAll();
}

function updateStatus(id, s) {
  const now = new Date().toISOString();
  const leads = getLeads().map((lead) => {
    if (lead.id !== id) {
      return lead;
    }
    if (lead.status === s) {
      return lead;
    }
    return {
      ...lead,
      status: s,
      updatedAt: now,
      statusHistory: [...(lead.statusHistory || []), { status: s, timestamp: now }]
    };
  });
  saveLeads(leads);
  renderAll();
}

function filterLeads(q, s, src) {
  const query = (q || "").trim().toLowerCase();
  const leads = getLeads();
  return leads.filter((lead) => {
    const matchesQuery = !query || [lead.name, lead.email, lead.company].join(" ").toLowerCase().includes(query);
    const matchesStatus = s === "all" || lead.status === s;
    const matchesSource = src === "all" || lead.source === src;
    return matchesQuery && matchesStatus && matchesSource;
  });
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function prettyStatus(status) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("") || "NA";
}

function avatarColor(name) {
  const colors = ["#c7d2fe", "#bfdbfe", "#bae6fd", "#bbf7d0", "#fde68a", "#fecaca", "#fbcfe8", "#ddd6fe"];
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function renderStats() {
  const leads = getLeads();
  const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
  const total = leads.length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const contacted = leads.filter((l) => l.status === "contacted").length;
  const converted = leads.filter((l) => l.status === "converted").length;

  const totalWeek = leads.filter((l) => new Date(l.createdAt).getTime() >= weekAgo).length;
  const newWeek = leads.filter((l) => l.status === "new" && new Date(l.updatedAt).getTime() >= weekAgo).length;
  const contactedWeek = leads.filter((l) => l.status === "contacted" && new Date(l.updatedAt).getTime() >= weekAgo).length;
  const convertedWeek = leads.filter((l) => l.status === "converted" && new Date(l.updatedAt).getTime() >= weekAgo).length;

  els.statTotal.textContent = String(total);
  els.statNew.textContent = String(newLeads);
  els.statContacted.textContent = String(contacted);
  els.statConverted.textContent = String(converted);

  els.trendTotal.textContent = `+${totalWeek} this week`;
  els.trendNew.textContent = `+${newWeek} this week`;
  els.trendContacted.textContent = `+${contactedWeek} this week`;
  els.trendConverted.textContent = `+${convertedWeek} this week`;
}

function renderDashboard() {
  const leads = getLeads();
  const recent = [...leads].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  els.recentLeadsBody.innerHTML = recent.map((lead) => `
    <tr>
      <td>${escapeHtml(lead.name)}</td>
      <td>${escapeHtml(lead.email)}</td>
      <td>${escapeHtml(lead.source)}</td>
      <td><span class="status-badge status-${lead.status}">${prettyStatus(lead.status)}</span></td>
      <td>${formatDate(lead.createdAt)}</td>
    </tr>
  `).join("") || `
    <tr><td colspan="5" class="drawer-muted">No recent leads found</td></tr>
  `;

  const counts = sourceOptions.reduce((acc, src) => {
    acc[src] = leads.filter((l) => l.source === src).length;
    return acc;
  }, {});
  const max = Math.max(...Object.values(counts), 1);

  els.sourceBars.innerHTML = sourceOptions.map((src) => {
    const count = counts[src];
    const width = Math.max((count / max) * 100, count ? 10 : 0);
    return `
      <div class="source-row">
        <div class="source-label">${escapeHtml(src)}</div>
        <div class="source-track"><div class="source-fill" style="width:${width}%"></div></div>
        <div class="source-count">${count} lead${count === 1 ? "" : "s"}</div>
      </div>
    `;
  }).join("");
}

function renderTable(leads) {
  const total = getLeads().length;

  els.leadsTableBody.innerHTML = leads.map((lead, idx) => {
    const initials = getInitials(lead.name);
    const bg = avatarColor(lead.name);
    return `
      <tr>
        <td>${idx + 1}</td>
        <td>
          <div class="avatar-name">
            <span class="avatar" style="background:${bg}">${initials}</span>
            <span>${escapeHtml(lead.name)}</span>
          </div>
        </td>
        <td>${escapeHtml(lead.email)}</td>
        <td>${escapeHtml(lead.phone || "-")}</td>
        <td>${escapeHtml(lead.company || "-")}</td>
        <td>${escapeHtml(lead.source)}</td>
        <td><span class="status-badge status-${lead.status}">${prettyStatus(lead.status)}</span></td>
        <td>${formatDate(lead.createdAt)}</td>
        <td>
          <div class="actions">
            <button class="action-btn" data-action="view" data-id="${lead.id}" title="View">
              <svg viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="currentColor"/></svg>
            </button>
            <button class="action-btn" data-action="edit" data-id="${lead.id}" title="Edit">
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 16.2V20h3.8l11-11-3.8-3.8-11 11ZM20.7 7a1 1 0 0 0 0-1.4L18.4 3.3a1 1 0 0 0-1.4 0l-1.7 1.7 3.8 3.8L20.7 7Z" fill="currentColor"/></svg>
            </button>
            <button class="action-btn" data-action="delete" data-id="${lead.id}" title="Delete">
              <svg viewBox="0 0 24 24" fill="none"><path d="M7 21a2 2 0 0 1-2-2V7h14v12a2 2 0 0 1-2 2H7Zm3-10h2v7h-2v-7Zm4 0h2v7h-2v-7ZM9 4h6l1 2h4v2H4V6h4l1-2Z" fill="currentColor"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("") || `
    <tr><td colspan="9" class="drawer-muted">No leads match your filters</td></tr>
  `;

  els.mobileLeadCards.innerHTML = leads.map((lead) => {
    const initials = getInitials(lead.name);
    const bg = avatarColor(lead.name);
    return `
      <article class="lead-card">
        <div class="lead-card-top">
          <div class="avatar-name">
            <span class="avatar" style="background:${bg}">${initials}</span>
            <strong>${escapeHtml(lead.name)}</strong>
          </div>
          <span class="status-badge status-${lead.status}">${prettyStatus(lead.status)}</span>
        </div>
        <div class="lead-card-grid">
          <div>Email: ${escapeHtml(lead.email)}</div>
          <div>Phone: ${escapeHtml(lead.phone || "-")}</div>
          <div>Company: ${escapeHtml(lead.company || "-")}</div>
          <div>Source: ${escapeHtml(lead.source)}</div>
          <div>Date: ${formatDate(lead.createdAt)}</div>
        </div>
        <div class="lead-card-actions">
          <button class="btn btn-secondary" data-action="view" data-id="${lead.id}">View</button>
          <button class="btn btn-secondary" data-action="edit" data-id="${lead.id}">Edit</button>
          <button class="btn btn-danger" data-action="delete" data-id="${lead.id}">Delete</button>
        </div>
      </article>
    `;
  }).join("");

  els.tableCount.textContent = `Showing ${leads.length} of ${total} leads`;
}

function renderDrawer() {
  if (!state.currentLeadId) {
    return;
  }

  const lead = getLeads().find((l) => l.id === state.currentLeadId);
  if (!lead) {
    closeDrawer();
    return;
  }

  const initials = getInitials(lead.name);
  const bg = avatarColor(lead.name);
  const notes = lead.notes || [];
  const history = lead.statusHistory || [];

  els.drawerContent.innerHTML = `
    <div class="drawer-head">
      <div class="drawer-avatar" style="background:${bg}">${initials}</div>
      <div>
        <div class="drawer-name">${escapeHtml(lead.name)}</div>
        <div class="drawer-muted">${escapeHtml(lead.email)} | ${escapeHtml(lead.phone || "-")}</div>
        <div style="margin-top:6px;display:flex;gap:8px;align-items:center;">
          <span class="status-badge status-${lead.status}">${prettyStatus(lead.status)}</span>
          <select id="drawerStatusSelect" class="select" style="max-width:140px;">
            <option value="new" ${lead.status === "new" ? "selected" : ""}>New</option>
            <option value="contacted" ${lead.status === "contacted" ? "selected" : ""}>Contacted</option>
            <option value="converted" ${lead.status === "converted" ? "selected" : ""}>Converted</option>
            <option value="lost" ${lead.status === "lost" ? "selected" : ""}>Lost</option>
          </select>
        </div>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Lead Details</h4>
      <div class="kv-row"><div class="kv-label">Company</div><div>${escapeHtml(lead.company || "-")}</div></div>
      <div class="kv-row"><div class="kv-label">Source</div><div>${escapeHtml(lead.source)}</div></div>
      <div class="kv-row"><div class="kv-label">Website</div><div>${escapeHtml(lead.website || "-")}</div></div>
      <div class="kv-row"><div class="kv-label">Date Added</div><div>${formatDate(lead.createdAt)}</div></div>
      <div class="kv-row"><div class="kv-label">Last Updated</div><div>${formatDate(lead.updatedAt)}</div></div>
    </div>

    <div class="drawer-section">
      <h4>Status History</h4>
      <div class="timeline">
        ${history.map((entry) => `
          <div class="time-item">
            <span class="time-dot"></span>
            <span>${prettyStatus(entry.status)} - <span class="drawer-muted">${formatDate(entry.timestamp)}</span></span>
          </div>
        `).join("") || '<div class="drawer-muted">No status updates yet</div>'}
      </div>
    </div>

    <div class="drawer-section">
      <h4>Follow-up Notes</h4>
      <div>
        ${notes.map((n, idx) => `
          <div class="note-item">
            <div class="note-row">
              <div class="note-text">${escapeHtml(n.text)}</div>
              <button class="note-delete" data-note-delete="${idx}" title="Delete note">Delete</button>
            </div>
            <div class="note-time">${formatDate(n.timestamp)}</div>
          </div>
        `).join("") || '<div class="drawer-muted">No notes yet</div>'}
      </div>

      <div class="note-add">
        <textarea id="newNoteText" class="textarea" rows="3" placeholder="Add a note"></textarea>
        <button id="addNoteBtn" class="btn btn-primary">Add Note</button>
      </div>
    </div>
  `;

  const statusSelect = document.getElementById("drawerStatusSelect");
  statusSelect.addEventListener("change", (e) => {
    updateStatus(lead.id, e.target.value);
    showToast("Lead updated");
  });

  const addNoteBtn = document.getElementById("addNoteBtn");
  addNoteBtn.addEventListener("click", () => {
    const noteEl = document.getElementById("newNoteText");
    const text = noteEl.value.trim();
    if (!text) {
      return;
    }
    addNote(lead.id, text);
    showToast("Note added");
  });

  const noteDeleteBtns = els.drawerContent.querySelectorAll("[data-note-delete]");
  noteDeleteBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-note-delete"));
      deleteNote(lead.id, idx);
    });
  });
}

function renderLeadsView() {
  const filtered = filterLeads(state.searchQuery, state.filterStatus, state.filterSource);
  const sorted = [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  renderTable(sorted);
}

function renderAll() {
  renderStats();
  renderDashboard();
  if (state.currentView !== "dashboard") {
    renderLeadsView();
  }
  if (state.currentLeadId) {
    renderDrawer();
  }
}

function openLeadModal(mode, lead = null) {
  state.editingLeadId = lead ? lead.id : null;
  els.leadModalTitle.textContent = mode === "edit" ? "Edit Lead" : "Add Lead";
  els.submitLeadBtn.textContent = mode === "edit" ? "Update Lead" : "Save Lead";

  els.leadId.value = lead?.id || "";
  els.leadName.value = lead?.name || "";
  els.leadEmail.value = lead?.email || "";
  els.leadPhone.value = lead?.phone || "";
  els.leadCompany.value = lead?.company || "";
  els.leadSource.value = lead?.source || "Website Form";
  els.leadStatus.value = lead?.status || "new";
  els.leadWebsite.value = lead?.website || "";
  els.leadNotes.value = "";

  validateLeadForm();
  els.leadModalOverlay.classList.remove("hidden");
}

function closeLeadModal() {
  els.leadModalOverlay.classList.add("hidden");
  state.editingLeadId = null;
  els.leadForm.reset();
  clearLeadFormErrors();
}

function clearLeadFormErrors() {
  els.errorName.classList.add("hidden");
  els.errorEmail.classList.add("hidden");
  els.errorName.textContent = "";
  els.errorEmail.textContent = "";
  els.leadName.classList.remove("invalid");
  els.leadEmail.classList.remove("invalid");
}

function validateLeadForm() {
  clearLeadFormErrors();
  const name = els.leadName.value.trim();
  const email = els.leadEmail.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  if (!name) {
    valid = false;
    els.errorName.textContent = "Full name is required";
    els.errorName.classList.remove("hidden");
    els.leadName.classList.add("invalid");
  }

  if (!email) {
    valid = false;
    els.errorEmail.textContent = "Email is required";
    els.errorEmail.classList.remove("hidden");
    els.leadEmail.classList.add("invalid");
  } else if (!emailRegex.test(email)) {
    valid = false;
    els.errorEmail.textContent = "Enter a valid email address";
    els.errorEmail.classList.remove("hidden");
    els.leadEmail.classList.add("invalid");
  }

  els.submitLeadBtn.disabled = !valid;
  return valid;
}

function openDeleteModal(lead) {
  state.deletingLeadId = lead.id;
  els.deleteLeadName.textContent = lead.name;
  els.deleteModalOverlay.classList.remove("hidden");
}

function closeDeleteModal() {
  state.deletingLeadId = null;
  els.deleteModalOverlay.classList.add("hidden");
}

function openDrawer(leadId) {
  state.currentLeadId = leadId;
  renderDrawer();
  els.drawerOverlay.classList.remove("hidden");
  els.leadDrawer.classList.add("open");
}

function closeDrawer() {
  state.currentLeadId = null;
  els.drawerOverlay.classList.add("hidden");
  els.leadDrawer.classList.remove("open");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = `✅ ${message}`;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function setActiveNav(view) {
  const navButtons = els.sidebarNav.querySelectorAll(".nav-link");
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
}

function setView(view) {
  state.currentView = view;

  const statusByView = {
    new: "new",
    contacted: "contacted",
    converted: "converted",
    lost: "lost"
  };

  if (view === "dashboard") {
    els.dashboardSection.classList.remove("hidden");
    els.leadsSection.classList.add("hidden");
    els.pageTitle.textContent = "Dashboard Overview";
    els.pageSubTitle.textContent = "Track and manage incoming business leads";
    setActiveNav("dashboard");
  } else {
    els.dashboardSection.classList.add("hidden");
    els.leadsSection.classList.remove("hidden");

    const forcedStatus = statusByView[view];
    if (forcedStatus) {
      state.filterStatus = forcedStatus;
      els.statusFilter.value = forcedStatus;
    } else if (view === "all") {
      state.filterStatus = "all";
      els.statusFilter.value = "all";
    }

    const titleMap = {
      all: "All Leads",
      new: "New Leads",
      contacted: "Contacted Leads",
      converted: "Converted Leads",
      lost: "Lost Leads"
    };

    els.pageTitle.textContent = titleMap[view] || "All Leads";
    els.pageSubTitle.textContent = "Search, filter, and manage your lead pipeline";
    setActiveNav(view);
    renderLeadsView();
  }

  if (window.innerWidth < 768) {
    els.sidebar.classList.remove("mobile-open");
    els.backdrop.classList.remove("show");
  }
}

function handleRowAction(action, id) {
  const lead = getLeads().find((l) => l.id === id);
  if (!lead) {
    return;
  }
  if (action === "view") {
    openDrawer(id);
  }
  if (action === "edit") {
    openLeadModal("edit", lead);
  }
  if (action === "delete") {
    openDeleteModal(lead);
  }
}

function setupEvents() {
  els.togglePassword.addEventListener("click", () => {
    const isPassword = els.loginPassword.getAttribute("type") === "password";
    els.loginPassword.setAttribute("type", isPassword ? "text" : "password");
    els.togglePassword.textContent = isPassword ? "Hide" : "Show";
  });

  els.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = els.loginEmail.value.trim().toLowerCase();
    const password = els.loginPassword.value.trim();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(LOGIN_KEY, "1");
      els.loginError.classList.add("hidden");
      showApp();
      return;
    }

    els.loginError.classList.remove("hidden");
  });

  els.logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(LOGIN_KEY);
    hideApp();
  });

  els.hamburger.addEventListener("click", () => {
    els.sidebar.classList.add("mobile-open");
    els.backdrop.classList.add("show");
  });

  els.backdrop.addEventListener("click", () => {
    els.sidebar.classList.remove("mobile-open");
    els.backdrop.classList.remove("show");
  });

  els.sidebarNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-link");
    if (!btn) {
      return;
    }
    setView(btn.dataset.view);
  });

  els.quickAddBtn.addEventListener("click", () => openLeadModal("add"));
  els.addLeadBtn.addEventListener("click", () => openLeadModal("add"));

  els.closeLeadModal.addEventListener("click", closeLeadModal);
  els.cancelLeadModal.addEventListener("click", closeLeadModal);

  els.leadModalOverlay.addEventListener("click", (e) => {
    if (e.target === els.leadModalOverlay) {
      closeLeadModal();
    }
  });

  [els.leadName, els.leadEmail].forEach((input) => {
    input.addEventListener("input", validateLeadForm);
  });

  els.leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateLeadForm()) {
      return;
    }

    const payload = {
      name: els.leadName.value.trim(),
      email: els.leadEmail.value.trim(),
      phone: els.leadPhone.value.trim(),
      company: els.leadCompany.value.trim(),
      source: els.leadSource.value,
      status: els.leadStatus.value,
      website: els.leadWebsite.value.trim(),
      notesText: els.leadNotes.value.trim()
    };

    if (state.editingLeadId) {
      updateLead(state.editingLeadId, payload);
      showToast("Lead updated");
    } else {
      addLead(payload);
      showToast("Lead added successfully");
    }

    closeLeadModal();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLeadsView();
  });

  els.statusFilter.addEventListener("change", (e) => {
    state.filterStatus = e.target.value;
    renderLeadsView();
  });

  els.sourceFilter.addEventListener("change", (e) => {
    state.filterSource = e.target.value;
    renderLeadsView();
  });

  const actionContainer = [els.leadsTableBody, els.mobileLeadCards];
  actionContainer.forEach((container) => {
    container.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) {
        return;
      }
      handleRowAction(actionBtn.dataset.action, actionBtn.dataset.id);
    });
  });

  els.cancelDeleteBtn.addEventListener("click", closeDeleteModal);

  els.deleteModalOverlay.addEventListener("click", (e) => {
    if (e.target === els.deleteModalOverlay) {
      closeDeleteModal();
    }
  });

  els.confirmDeleteBtn.addEventListener("click", () => {
    if (!state.deletingLeadId) {
      return;
    }
    deleteLead(state.deletingLeadId);
    closeDeleteModal();
    showToast("Lead deleted");
  });

  els.closeDrawerBtn.addEventListener("click", closeDrawer);
  els.drawerOverlay.addEventListener("click", closeDrawer);
}

function showApp() {
  els.loginScreen.classList.add("hidden");
  els.appShell.classList.remove("hidden");
  renderAll();
  setView(state.currentView);
}

function hideApp() {
  els.appShell.classList.add("hidden");
  els.loginScreen.classList.remove("hidden");
  closeLeadModal();
  closeDeleteModal();
  closeDrawer();
}

function init() {
  seedLeads();
  setupEvents();

  if (sessionStorage.getItem(LOGIN_KEY) === "1") {
    showApp();
  } else {
    hideApp();
  }
}

init();
