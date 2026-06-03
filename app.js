document.addEventListener("DOMContentLoaded", () => {
  // --- App State ---
  let appState = {
    currentTab: "all", // "all", "focus", "tracker"
    selectedCategory: "All",
    searchQuery: "",
    focusIndex: 0,
    completedItems: {} // Key: question ID, Value: boolean
  };

  // --- DOM Elements ---
  const tabAll = document.getElementById("tabAll");
  const tabFocus = document.getElementById("tabFocus");
  const tabProgress = document.getElementById("tabProgress");

  const controlsPanel = document.getElementById("controlsPanel");
  const allModeSection = document.getElementById("allModeSection");
  const focusModeSection = document.getElementById("focusModeSection");
  const trackerSection = document.getElementById("trackerSection");

  const searchInput = document.getElementById("searchInput");
  const filterGroup = document.getElementById("filterGroup");
  const qaGrid = document.getElementById("qaGrid");

  const focusCardContainer = document.getElementById("focusCardContainer");
  const focusPrevBtn = document.getElementById("focusPrevBtn");
  const focusNextBtn = document.getElementById("focusNextBtn");
  const focusCardIndicator = document.getElementById("focusCardIndicator");

  const trackerList = document.getElementById("trackerList");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  const progressVal = document.getElementById("progressVal");
  const progressSubtext = document.getElementById("progressSubtext");

  // --- Initializers ---
  function init() {
    loadProgress();
    renderAll();
    setupEventListeners();
    updateProgressDisplay();
  }

  // --- LocalStorage Logic ---
  function loadProgress() {
    const saved = localStorage.getItem("pmicrobiology_progress");
    if (saved) {
      try {
        appState.completedItems = JSON.parse(saved);
      } catch (e) {
        appState.completedItems = {};
      }
    } else {
      appState.completedItems = {};
    }
  }

  function saveProgress() {
    localStorage.setItem("pmicrobiology_progress", JSON.stringify(appState.completedItems));
    updateProgressDisplay();
  }

  function updateProgressDisplay() {
    const total = microbiologyQuestions.length;
    const completedCount = Object.keys(appState.completedItems).filter(
      key => appState.completedItems[key]
    ).length;
    const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    
    progressVal.textContent = `${pct}%`;
    progressVal.parentElement.style.animation = "none";
    progressVal.parentElement.offsetHeight; // trigger reflow
    progressVal.parentElement.style.animation = "slideDown 0.3s ease-out";
    
    progressSubtext.textContent = `${completedCount} of ${total} items completed`;
  }

  // --- Render Functions ---
  function getFilteredQuestions() {
    return microbiologyQuestions.filter(q => {
      const matchesCategory = appState.selectedCategory === "All" || q.category === appState.selectedCategory;
      const matchesSearch = q.question.toLowerCase().includes(appState.searchQuery) ||
                            q.answer.toLowerCase().includes(appState.searchQuery) ||
                            q.tags.some(t => t.toLowerCase().includes(appState.searchQuery));
      return matchesCategory && matchesSearch;
    });
  }

  function renderAll() {
    if (appState.currentTab === "all") {
      renderFullIndex();
    } else if (appState.currentTab === "focus") {
      renderFocusDeck();
    } else if (appState.currentTab === "tracker") {
      renderTrackerList();
    }
  }

  // 1. Full Index Mode
  function renderFullIndex() {
    const questions = getFilteredQuestions();
    qaGrid.innerHTML = "";

    if (questions.length === 0) {
      qaGrid.innerHTML = `
        <div class="no-results">
          <h3>No matching Q&As found</h3>
          <p>Try refining your search terms or selecting another category filter above.</p>
        </div>
      `;
      return;
    }

    questions.forEach(q => {
      const isCompleted = appState.completedItems[q.id] || false;
      const card = document.createElement("article");
      card.className = "qa-card";
      card.setAttribute("data-category", q.category);
      card.setAttribute("data-id", q.id);

      const categoryClass = q.category === "Medical Mycology" ? "mycology" : 
                            q.category === "Virology I" ? "virology1" : "virology2";

      card.innerHTML = `
        <div class="card-header">
          <span class="badge ${categoryClass}">${q.category}</span>
          <div style="display: flex; align-items: center; gap: 0.8rem;">
            <label style="display: flex; align-items: center; gap: 0.3rem; font-size: 0.8rem; color: var(--text-secondary); cursor: pointer;">
              <input type="checkbox" class="complete-checkbox" ${isCompleted ? "checked" : ""} data-id="${q.id}">
              Mastered
            </label>
            <span class="card-number">Question #${q.id}</span>
          </div>
        </div>
        <h3 class="question-text">${q.question}</h3>
        <div class="tags-list">
          ${q.tags.map(t => `<span class="tag">#${t}</span>`).join("")}
        </div>
        <div class="action-section">
          <button class="reveal-btn toggle-answer-btn" data-id="${q.id}">
            👁️ Reveal Explanation
          </button>
        </div>
        <div class="answer-container" id="ans-${q.id}">
          ${q.answer}
        </div>
      `;

      // Event listener for expanding details
      const toggleBtn = card.querySelector(".toggle-answer-btn");
      const answerDiv = card.querySelector(`.answer-container`);
      toggleBtn.addEventListener("click", () => {
        const isOpen = answerDiv.classList.contains("open");
        if (isOpen) {
          answerDiv.classList.remove("open");
          toggleBtn.innerHTML = "👁️ Reveal Explanation";
        } else {
          answerDiv.classList.add("open");
          toggleBtn.innerHTML = "🙈 Hide Explanation";
        }
      });

      // Event listener for complete checkbox inside card
      const check = card.querySelector(".complete-checkbox");
      check.addEventListener("change", (e) => {
        appState.completedItems[q.id] = e.target.checked;
        saveProgress();
      });

      qaGrid.appendChild(card);
    });
  }

  // 2. Focus Deck Mode
  function renderFocusDeck() {
    const questions = getFilteredQuestions();
    focusCardContainer.innerHTML = "";

    if (questions.length === 0) {
      focusCardContainer.innerHTML = `
        <div class="no-results">
          <h3>No matching Q&As found</h3>
          <p>Adjust your search filters to load flashcards in focus mode.</p>
        </div>
      `;
      focusCardIndicator.textContent = "Card 0 of 0";
      return;
    }

    // Ensure index is within boundaries
    if (appState.focusIndex >= questions.length) {
      appState.focusIndex = questions.length - 1;
    }
    if (appState.focusIndex < 0) {
      appState.focusIndex = 0;
    }

    const q = questions[appState.focusIndex];
    const isCompleted = appState.completedItems[q.id] || false;
    focusCardIndicator.textContent = `Card ${appState.focusIndex + 1} of ${questions.length}`;

    const card = document.createElement("article");
    card.className = "qa-card";
    card.setAttribute("data-category", q.category);
    card.style.minHeight = "350px";
    card.style.display = "flex";
    card.style.flexDirection = "column";
    card.style.justifyContent = "space-between";

    const categoryClass = q.category === "Medical Mycology" ? "mycology" : 
                          q.category === "Virology I" ? "virology1" : "virology2";

    card.innerHTML = `
      <div>
        <div class="card-header">
          <span class="badge ${categoryClass}">${q.category}</span>
          <div style="display: flex; align-items: center; gap: 0.8rem;">
            <label style="display: flex; align-items: center; gap: 0.3rem; font-size: 0.8rem; color: var(--text-secondary); cursor: pointer;">
              <input type="checkbox" class="complete-checkbox" ${isCompleted ? "checked" : ""} data-id="${q.id}">
              Mastered
            </label>
            <span class="card-number">Question #${q.id}</span>
          </div>
        </div>
        <h3 class="question-text" style="font-size: 1.4rem; line-height: 1.5; margin-top: 1rem;">${q.question}</h3>
        <div class="tags-list" style="margin-top: 1rem;">
          ${q.tags.map(t => `<span class="tag">#${t}</span>`).join("")}
        </div>
      </div>
      
      <div>
        <div class="action-section" style="border-top: 1px dashed var(--border-color); margin-top: 1.5rem;">
          <button class="reveal-btn toggle-answer-btn" style="width: 100%; justify-content: center; font-size: 0.95rem; padding: 0.8rem;">
            👁️ Reveal Detailed Academic Answer
          </button>
        </div>
        <div class="answer-container" id="ans-${q.id}">
          ${q.answer}
        </div>
      </div>
    `;

    const toggleBtn = card.querySelector(".toggle-answer-btn");
    const answerDiv = card.querySelector(`.answer-container`);
    toggleBtn.addEventListener("click", () => {
      const isOpen = answerDiv.classList.contains("open");
      if (isOpen) {
        answerDiv.classList.remove("open");
        toggleBtn.innerHTML = "👁️ Reveal Detailed Academic Answer";
      } else {
        answerDiv.classList.add("open");
        toggleBtn.innerHTML = "🙈 Hide Explanation";
      }
    });

    const check = card.querySelector(".complete-checkbox");
    check.addEventListener("change", (e) => {
      appState.completedItems[q.id] = e.target.checked;
      saveProgress();
    });

    focusCardContainer.appendChild(card);
  }

  // 3. Completion Tracker List
  function renderTrackerList() {
    trackerList.innerHTML = "";
    
    microbiologyQuestions.forEach(q => {
      const isCompleted = appState.completedItems[q.id] || false;
      const item = document.createElement("div");
      item.style.display = "flex";
      item.style.alignItems = "center";
      item.style.justifyContent = "space-between";
      item.style.background = "hsla(222, 47%, 6%, 0.4)";
      item.style.border = "1px solid var(--border-color)";
      item.style.borderRadius = "8px";
      item.style.padding = "0.8rem 1.2rem";
      item.style.gap = "1rem";
      
      const badgeClass = q.category === "Medical Mycology" ? "mycology" : 
                         q.category === "Virology I" ? "virology1" : "virology2";

      item.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem; flex: 1;">
          <input type="checkbox" class="tracker-checkbox" ${isCompleted ? "checked" : ""} data-id="${q.id}" style="width: 18px; height: 18px; cursor: pointer;">
          <span style="font-size: 0.9rem; font-weight: 500; text-decoration: ${isCompleted ? 'line-through' : 'none'}; color: ${isCompleted ? 'var(--text-muted)' : 'var(--text-primary)'};">
            Q#${q.id}: ${q.question.substring(0, 75)}...
          </span>
        </div>
        <span class="badge ${badgeClass}" style="font-size: 0.7rem;">${q.category.replace("Medical Mycology", "Mycology")}</span>
      `;
      
      const chk = item.querySelector(".tracker-checkbox");
      chk.addEventListener("change", (e) => {
        appState.completedItems[q.id] = e.target.checked;
        saveProgress();
        renderTrackerList(); // refresh list formatting
      });
      
      trackerList.appendChild(item);
    });
  }

  // --- Navigation & Event Listeners ---
  function setupEventListeners() {
    // 1. Tab switches
    tabAll.addEventListener("click", () => switchTab("all"));
    tabFocus.addEventListener("click", () => switchTab("focus"));
    tabProgress.addEventListener("click", () => switchTab("tracker"));

    // 2. Search filtering
    searchInput.addEventListener("input", (e) => {
      appState.searchQuery = e.target.value.toLowerCase().trim();
      renderAll();
    });

    // 3. Category filters
    filterGroup.addEventListener("click", (e) => {
      const target = e.target;
      if (target.classList.contains("filter-btn")) {
        // Toggle active button UI
        filterGroup.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        target.classList.add("active");
        
        appState.selectedCategory = target.getAttribute("data-category");
        appState.focusIndex = 0; // reset deck index
        renderAll();
      }
    });

    // 4. Focus Deck Navigation
    focusPrevBtn.addEventListener("click", () => {
      const questions = getFilteredQuestions();
      if (questions.length === 0) return;
      
      appState.focusIndex = (appState.focusIndex - 1 + questions.length) % questions.length;
      renderFocusDeck();
    });

    focusNextBtn.addEventListener("click", () => {
      const questions = getFilteredQuestions();
      if (questions.length === 0) return;
      
      appState.focusIndex = (appState.focusIndex + 1) % questions.length;
      renderFocusDeck();
    });

    // 5. Reset progress logic
    resetProgressBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear all your study progress?")) {
        appState.completedItems = {};
        saveProgress();
        renderAll();
      }
    });
  }

  function switchTab(tabName) {
    appState.currentTab = tabName;

    // Toggle Tab Buttons active styling
    tabAll.classList.toggle("active", tabName === "all");
    tabAll.setAttribute("aria-selected", tabName === "all" ? "true" : "false");
    
    tabFocus.classList.toggle("active", tabName === "focus");
    tabFocus.setAttribute("aria-selected", tabName === "focus" ? "true" : "false");
    
    tabProgress.classList.toggle("active", tabName === "tracker");
    tabProgress.setAttribute("aria-selected", tabName === "tracker" ? "true" : "false");

    // Toggle active section views
    allModeSection.style.display = tabName === "all" ? "block" : "none";
    focusModeSection.style.display = tabName === "focus" ? "block" : "none";
    trackerSection.style.display = tabName === "tracker" ? "block" : "none";
    
    // Hide controls panel (search/filter) in tracker tab, show in index/focus tabs
    controlsPanel.style.display = tabName === "tracker" ? "none" : "flex";

    renderAll();
  }

  // Initialize App
  init();
});
