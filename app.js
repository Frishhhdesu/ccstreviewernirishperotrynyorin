// CCST IT Support — Certiport Practice & Flashcard Studio
(function () {
  "use strict";

  const BANKS = {
    it_support: {
      title: "CCST IT Support",
      storageKey: "ccst_it_support_state_v1",
      getQuestions: () => window.QUESTIONS_BANK || [],
    },
    cybersecurity: {
      title: "CCST Cybersecurity",
      storageKey: "ccst_cybersecurity_state_v1",
      getQuestions: () => window.CYBERSECURITY_BANK || [],
    },
    ias: {
      title: "Information Security & Assurance",
      storageKey: "final_ias_state_v1",
      getQuestions: () => window.IAS_BANK || [],
    },
    sia: {
      title: "System Architecture & Integration",
      storageKey: "final_sia_state_v1",
      getQuestions: () => window.SIA_BANK || [],
    },
    spi: {
      title: "Social & Professional Issues",
      storageKey: "final_spi_state_v1",
      getQuestions: () => window.SPI_BANK || [],
    },
  };

  let currentBankId = localStorage.getItem("ccst_active_bank") || "it_support";
  if (!BANKS[currentBankId]) currentBankId = "it_support";
  let allQuestions = BANKS[currentBankId].getQuestions();
  const EXAM_SECONDS = 50 * 60;

  const state = {
    mode: "study", // "study" | "exam" | "review"
    domainFilter: "ALL",
    shuffle: false,
    flaggedOnly: false,
    filteredIds: allQuestions.map((q) => q.id),
    currentIndex: 0,
    answers: {}, // { [qId]: userAnswer }
    checked: {}, // { [qId]: "correct" | "wrong" | "revealed" }
    flagged: {}, // { [qId]: true }
    confidence: {}, // { [qId]: "mastered" | "review" }
    examSecondsLeft: EXAM_SECONDS,
    examTimerId: null,
    examFinished: false,
    examReviewMissedOnly: false,
  };

  // DOM References
  const el = {
    certTitle: document.getElementById("certTitle"),
    bankSelector: document.getElementById("bankSelector"),
    btnModeStudy: document.getElementById("btnModeStudy"),
    btnModeExam: document.getElementById("btnModeExam"),
    domainFilter: document.getElementById("domainFilter"),
    btnShuffle: document.getElementById("btnShuffle"),
    btnFilterFlagged: document.getElementById("btnFilterFlagged"),
    btnResetProgress: document.getElementById("btnResetProgress"),
    questionCounter: document.getElementById("questionCounter"),
    domainBadge: document.getElementById("domainBadge"),
    typeBadge: document.getElementById("typeBadge"),
    studyProgressWrap: document.getElementById("studyProgressWrap"),
    masteryText: document.getElementById("masteryText"),
    masteryBar: document.getElementById("masteryBar"),
    examTimerWrap: document.getElementById("examTimerWrap"),
    examTimer: document.getElementById("examTimer"),
    btnFlag: document.getElementById("btnFlag"),
    flagLabel: document.getElementById("flagLabel"),
    questionStage: document.getElementById("questionStage"),
    questionTitle: document.getElementById("questionTitle"),
    confidenceTag: document.getElementById("confidenceTag"),
    questionPrompt: document.getElementById("questionPrompt"),
    widgetContainer: document.getElementById("widgetContainer"),
    studyActions: document.getElementById("studyActions"),
    btnCheckAnswer: document.getElementById("btnCheckAnswer"),
    btnRevealAnswer: document.getElementById("btnRevealAnswer"),
    btnClearSelection: document.getElementById("btnClearSelection"),
    btnMarkReview: document.getElementById("btnMarkReview"),
    btnMarkMastered: document.getElementById("btnMarkMastered"),
    feedbackBox: document.getElementById("feedbackBox"),
    feedbackBanner: document.getElementById("feedbackBanner"),
    correctAnswerSummary: document.getElementById("correctAnswerSummary"),
    whyText: document.getElementById("whyText"),
    scoreReportStage: document.getElementById("scoreReportStage"),
    reportHeadline: document.getElementById("reportHeadline"),
    reportBadge: document.getElementById("reportBadge"),
    reportScaledScore: document.getElementById("reportScaledScore"),
    reportRawScore: document.getElementById("reportRawScore"),
    reportPercent: document.getElementById("reportPercent"),
    reportTimeUsed: document.getElementById("reportTimeUsed"),
    domainBreakdown: document.getElementById("domainBreakdown"),
    btnReviewAll: document.getElementById("btnReviewAll"),
    btnReviewMissed: document.getElementById("btnReviewMissed"),
    btnRetakeExam: document.getElementById("btnRetakeExam"),
    btnPrev: document.getElementById("btnPrev"),
    btnSummary: document.getElementById("btnSummary"),
    btnNext: document.getElementById("btnNext"),
    btnFinishExam: document.getElementById("btnFinishExam"),
    summaryModal: document.getElementById("summaryModal"),
    summaryGrid: document.getElementById("summaryGrid"),
    btnCloseSummary: document.getElementById("btnCloseSummary"),
    btnCloseSummaryBottom: document.getElementById("btnCloseSummaryBottom"),
  };

  function loadSavedState() {
    state.flagged = {};
    state.confidence = {};
    state.answers = {};
    state.checked = {};
    try {
      const raw = localStorage.getItem(BANKS[currentBankId].storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.flagged) state.flagged = parsed.flagged;
      if (parsed.confidence) state.confidence = parsed.confidence;
      if (parsed.answers) state.answers = parsed.answers;
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        BANKS[currentBankId].storageKey,
        JSON.stringify({
          flagged: state.flagged,
          confidence: state.confidence,
          answers: state.answers,
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function populateDomains() {
    el.domainFilter.innerHTML = `<option value="ALL">All Domains (${allQuestions.length})</option>`;
    const counts = {};
    allQuestions.forEach((q) => {
      counts[q.domain] = (counts[q.domain] || 0) + 1;
    });
    Object.keys(counts).forEach((domain) => {
      const opt = document.createElement("option");
      opt.value = domain;
      opt.textContent = `${domain} (${counts[domain]})`;
      el.domainFilter.appendChild(opt);
    });
    el.domainFilter.value = "ALL";
    state.domainFilter = "ALL";
  }

  function switchBank(bankId) {
    if (!BANKS[bankId]) return;
    stopExamTimer();
    currentBankId = bankId;
    localStorage.setItem("ccst_active_bank", bankId);
    allQuestions = BANKS[bankId].getQuestions();
    el.certTitle.textContent = BANKS[bankId].title;
    el.bankSelector.value = bankId;
    state.mode = "study";
    state.examFinished = false;
    state.examReviewMissedOnly = false;
    state.flaggedOnly = false;
    el.btnFilterFlagged.classList.remove("active");
    el.btnModeStudy.classList.add("active");
    el.btnModeExam.classList.remove("active");
    loadSavedState();
    populateDomains();
    applyFilters();
  }

  function applyFilters(preserveQuestionId) {
    let list = allQuestions.slice();
    if (state.domainFilter !== "ALL") {
      list = list.filter((q) => q.domain === state.domainFilter);
    }
    if (state.flaggedOnly) {
      list = list.filter((q) => state.flagged[q.id] || state.confidence[q.id] === "review");
    }
    if (state.mode === "review" && state.examReviewMissedOnly) {
      list = list.filter((q) => !gradeQuestion(q, state.answers[q.id]));
    }
    if (state.shuffle) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    state.filteredIds = list.map((q) => q.id);
    if (preserveQuestionId) {
      const idx = state.filteredIds.indexOf(preserveQuestionId);
      state.currentIndex = idx >= 0 ? idx : 0;
    } else {
      state.currentIndex = 0;
    }
    render();
  }

  function getCurrentQuestion() {
    if (!state.filteredIds.length) return null;
    const id = state.filteredIds[state.currentIndex];
    return allQuestions.find((q) => q.id === id) || null;
  }

  function getTypeLabel(q) {
    switch (q.type) {
      case "single":
      case "ticket_cards":
        return "Single Choice";
      case "multi":
        return `Multiple Select (Choose ${q.chooseCount})`;
      case "tf_matrix":
        return "True / False Table";
      case "sequence":
        return `Sequence (${q.stepsCount} Steps)`;
      case "matching":
      case "visual_connectors":
      case "visual_ports":
      case "visual_motherboard":
        return "Matching";
      case "dropdown_sentence":
        return "Fill-in-the-Blank";
      case "visual_task_manager":
      case "visual_display_settings":
      case "visual_device_manager_icons":
      case "visual_permissions":
      case "visual_linux_ip":
        return "Interactive Simulation";
      default:
        return "Question";
    }
  }

  function isAnswered(q) {
    const ans = state.answers[q.id];
    if (ans === undefined || ans === null) return false;
    switch (q.type) {
      case "single":
      case "ticket_cards":
      case "visual_permissions":
        return typeof ans === "number";
      case "multi":
        return Array.isArray(ans) && ans.length > 0;
      case "tf_matrix":
        return typeof ans === "object" && Object.keys(ans).length === q.rows.length;
      case "sequence":
        return Array.isArray(ans) && ans.length === q.stepsCount;
      case "matching":
      case "visual_connectors":
      case "visual_ports":
      case "visual_motherboard":
        return typeof ans === "object" && Object.keys(ans).length === q.rows.length &&
          Object.values(ans).every((v) => v !== "");
      case "dropdown_sentence":
        return typeof ans === "object" && Object.keys(ans).length === q.parts.length &&
          Object.values(ans).every((v) => v !== "");
      case "visual_linux_ip":
        return typeof ans === "object" && Object.keys(ans).length === q.subQuestions.length &&
          Object.values(ans).every((v) => v !== "");
      case "visual_task_manager":
      case "visual_display_settings":
      case "visual_device_manager_icons":
        return typeof ans === "string" && ans.length > 0;
      default:
        return false;
    }
  }

  function hasAnswerKey(q) {
    if (q.type === "single" || q.type === "ticket_cards" || q.type === "visual_permissions") {
      return typeof q.answer === "number";
    }
    if (q.type === "multi") {
      return Array.isArray(q.answer) && q.answer.length > 0;
    }
    return true;
  }

  function gradeQuestion(q, ans) {
    if (!hasAnswerKey(q)) return false;
    if (ans === undefined || ans === null) return false;
    switch (q.type) {
      case "single":
      case "ticket_cards":
      case "visual_permissions":
        return ans === q.answer;
      case "multi": {
        if (!Array.isArray(ans) || ans.length !== q.answer.length) return false;
        const a = [...ans].sort((x, y) => x - y);
        const b = [...q.answer].sort((x, y) => x - y);
        return a.every((v, i) => v === b[i]);
      }
      case "tf_matrix":
        return q.rows.every((r, idx) => ans[idx] === r.answer);
      case "sequence":
        return Array.isArray(ans) && ans.length === q.answer.length &&
          ans.every((v, i) => v === q.answer[i]);
      case "matching":
      case "visual_connectors":
      case "visual_ports":
      case "visual_motherboard":
        return q.rows.every((r, idx) => ans[idx] === r.answer);
      case "dropdown_sentence":
        return q.parts.every((p, idx) => ans[idx] === p.answer);
      case "visual_linux_ip":
        return q.subQuestions.every((sq, idx) => ans[idx] === sq.answer);
      case "visual_task_manager":
      case "visual_display_settings":
      case "visual_device_manager_icons":
        return ans === q.answer;
      default:
        return false;
    }
  }

  function formatCorrectAnswer(q) {
    if (!hasAnswerKey(q)) {
      return "No answer key was marked in the exported bank for this item.";
    }
    switch (q.type) {
      case "single":
        return q.choices[q.answer];
      case "ticket_cards":
        return `Option ${q.answer + 1} (Detailed summary with both interactions, Chrome workaround, proxy server finding, and Tier 2 escalation)`;
      case "multi":
        return q.answer.map((i) => q.choices[i]).join(" • ");
      case "tf_matrix":
        return q.rows.map((r) => `${r.statement} → ${r.answer ? "True" : "False"}`).join(" | ");
      case "sequence":
        return q.answer.map((i, idx) => `${idx + 1}. ${q.choices[i]}`).join(" → ");
      case "matching":
      case "visual_connectors":
      case "visual_ports":
      case "visual_motherboard":
        return q.rows.map((r) => `${r.prompt || r.label} → ${r.answer}`).join(" | ");
      case "dropdown_sentence":
        return q.parts.map((p) => p.answer).join(" / ");
      case "visual_linux_ip":
        return q.subQuestions.map((sq) => sq.answer).join(" | ");
      case "visual_task_manager":
      case "visual_display_settings":
        return q.answer;
      case "visual_device_manager_icons": {
        const c = q.choices.find((x) => x.id === q.answer);
        return c ? `${c.id}: ${c.label}` : q.answer;
      }
      case "visual_permissions":
        return `${q.rows[q.answer].principal} (${q.rows[q.answer].type}: ${q.rows[q.answer].access})`;
      default:
        return "";
    }
  }

  function updateHeaderAndSubbar(q) {
    const masteredCount = allQuestions.filter((item) => state.confidence[item.id] === "mastered").length;
    el.masteryText.textContent = `Mastered: ${masteredCount} / ${allQuestions.length}`;
    el.masteryBar.style.width = `${Math.round((masteredCount / allQuestions.length) * 100)}%`;

    const isExam = state.mode === "exam";
    el.studyProgressWrap.classList.toggle("hidden", isExam);
    el.examTimerWrap.classList.toggle("hidden", !isExam);
    el.studyActions.classList.toggle("hidden", isExam || state.mode === "review");
    el.btnFinishExam.classList.toggle("hidden", !isExam);

    if (!q) {
      el.questionCounter.textContent = "0 of 0";
      el.domainBadge.textContent = "No matching items";
      el.typeBadge.textContent = "-";
      return;
    }

    el.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${state.filteredIds.length}`;
    el.domainBadge.textContent = q.domain;
    el.typeBadge.textContent = getTypeLabel(q);

    const isFlagged = !!state.flagged[q.id];
    el.btnFlag.classList.toggle("flagged", isFlagged);
    el.btnFlag.setAttribute("aria-pressed", String(isFlagged));
    el.flagLabel.textContent = isFlagged ? "Flagged for Review" : "Mark for Review";

    const conf = state.confidence[q.id];
    if (conf === "mastered") {
      el.confidenceTag.textContent = "Mastered";
      el.confidenceTag.className = "confidence-pill mastered";
    } else if (conf === "review") {
      el.confidenceTag.textContent = "Needs Review";
      el.confidenceTag.className = "confidence-pill review";
    } else {
      el.confidenceTag.className = "confidence-pill hidden";
    }

    el.btnMarkMastered.classList.toggle("active", conf === "mastered");
    el.btnMarkReview.classList.toggle("active", conf === "review");

    el.btnPrev.disabled = state.currentIndex <= 0;
    el.btnNext.disabled = state.currentIndex >= state.filteredIds.length - 1;
  }

  function render() {
    if (state.mode === "exam" && state.examFinished) {
      el.questionStage.classList.add("hidden");
      el.scoreReportStage.classList.remove("hidden");
      return;
    }

    el.scoreReportStage.classList.add("hidden");
    el.questionStage.classList.remove("hidden");

    const q = getCurrentQuestion();
    updateHeaderAndSubbar(q);

    if (!q) {
      el.questionTitle.textContent = "No questions match the current filter";
      el.questionPrompt.textContent = "Try clearing the 'Flagged Only' filter or selecting 'All Domains'.";
      el.widgetContainer.innerHTML = "";
      el.feedbackBox.classList.add("hidden");
      return;
    }

    el.questionTitle.textContent = `Item #${q.id}: ${q.title}`;
    el.questionPrompt.textContent = q.prompt;

    const showResult =
      state.mode === "review" ||
      (state.mode === "study" && !!state.checked[q.id]);

    renderWidget(q, showResult);
    renderFeedback(q, showResult);
  }

  function renderFeedback(q, showResult) {
    if (!showResult) {
      el.feedbackBox.classList.add("hidden");
      return;
    }

    el.feedbackBox.classList.remove("hidden", "is-correct", "is-wrong", "is-revealed");
    const status = state.mode === "review"
      ? (gradeQuestion(q, state.answers[q.id]) ? "correct" : "wrong")
      : state.checked[q.id];

    if (status === "correct") {
      el.feedbackBox.classList.add("is-correct");
      el.feedbackBanner.textContent = "Correct!";
    } else if (status === "wrong") {
      el.feedbackBox.classList.add("is-wrong");
      el.feedbackBanner.textContent = "Incorrect — Review the explanation below";
    } else {
      el.feedbackBox.classList.add("is-revealed");
      el.feedbackBanner.textContent = "Flashcard Answer Revealed";
    }

    el.correctAnswerSummary.textContent = `Answer: ${formatCorrectAnswer(q)}`;
    el.whyText.textContent = q.why;
  }

  function renderWidget(q, showResult) {
    const c = el.widgetContainer;
    c.innerHTML = "";

    if (q.type === "single") {
      if (q.terminal) {
        const term = document.createElement("div");
        term.className = "terminal-box";
        term.textContent = q.terminal;
        c.appendChild(term);
      }
      const list = document.createElement("div");
      list.className = "choice-list";
      q.choices.forEach((choice, idx) => {
        const label = document.createElement("label");
        label.className = "choice-item";
        const selected = state.answers[q.id] === idx;
        if (selected) label.classList.add("selected");
        if (showResult && hasAnswerKey(q)) {
          if (idx === q.answer) label.classList.add("correct-highlight");
          else if (selected) label.classList.add("wrong-highlight");
        }
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q_${q.id}`;
        input.checked = selected;
        input.addEventListener("change", () => {
          state.answers[q.id] = idx;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        const span = document.createElement("span");
        span.className = "choice-text";
        span.textContent = choice;
        label.append(input, span);
        list.appendChild(label);
      });
      c.appendChild(list);
      return;
    }

    if (q.type === "multi") {
      const list = document.createElement("div");
      list.className = "choice-list";
      const current = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
      q.choices.forEach((choice, idx) => {
        const label = document.createElement("label");
        label.className = "choice-item";
        const selected = current.includes(idx);
        if (selected) label.classList.add("selected");
        if (showResult) {
          if (q.answer.includes(idx)) label.classList.add("correct-highlight");
          else if (selected) label.classList.add("wrong-highlight");
        }
        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = selected;
        input.addEventListener("change", () => {
          let next = Array.isArray(state.answers[q.id]) ? [...state.answers[q.id]] : [];
          if (input.checked) {
            if (!next.includes(idx)) next.push(idx);
          } else {
            next = next.filter((v) => v !== idx);
          }
          state.answers[q.id] = next;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        const span = document.createElement("span");
        span.className = "choice-text";
        span.textContent = choice;
        label.append(input, span);
        list.appendChild(label);
      });
      c.appendChild(list);
      return;
    }

    if (q.type === "ticket_cards") {
      const grid = document.createElement("div");
      grid.className = "ticket-grid";
      q.choices.forEach((item, idx) => {
        const card = document.createElement("label");
        card.className = "ticket-card";
        const selected = state.answers[q.id] === idx;
        if (selected) card.classList.add("selected");
        if (showResult) {
          if (idx === q.answer) card.classList.add("correct-highlight");
          else if (selected) card.classList.add("wrong-highlight");
        }
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q_${q.id}`;
        input.checked = selected;
        input.addEventListener("change", () => {
          state.answers[q.id] = idx;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        const body = document.createElement("div");
        body.className = "ticket-body";
        body.textContent = item.body;
        card.append(input, body);
        grid.appendChild(card);
      });
      c.appendChild(grid);
      return;
    }

    if (q.type === "tf_matrix") {
      const ans = state.answers[q.id] || {};
      const table = document.createElement("table");
      table.className = "cert-table";
      table.innerHTML = `<thead><tr><th>${q.columnHeader}</th><th style="width:180px">${q.answerHeader}</th></tr></thead>`;
      const tbody = document.createElement("tbody");
      q.rows.forEach((row, idx) => {
        const tr = document.createElement("tr");
        if (showResult) {
          tr.className = ans[idx] === row.answer ? "row-correct" : "row-wrong";
        }
        const td1 = document.createElement("td");
        td1.textContent = row.statement;
        const td2 = document.createElement("td");
        const pills = document.createElement("div");
        pills.className = "tf-pills";
        [true, false].forEach((val) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "tf-pill" + (ans[idx] === val ? " active" : "");
          btn.textContent = val ? "True" : "False";
          btn.addEventListener("click", () => {
            const next = { ...(state.answers[q.id] || {}), [idx]: val };
            state.answers[q.id] = next;
            if (state.mode === "study") delete state.checked[q.id];
            saveState();
            render();
          });
          pills.appendChild(btn);
        });
        td2.appendChild(pills);
        tr.append(td1, td2);
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      c.appendChild(table);
      return;
    }

    if (q.type === "sequence") {
      const current = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
      const wrap = document.createElement("div");
      wrap.className = "sequence-layout";

      const left = document.createElement("div");
      left.className = "seq-panel";
      left.innerHTML = "<h3>Available Actions (Click to add)</h3>";
      q.choices.forEach((choice, idx) => {
        const used = current.includes(idx);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "seq-option" + (used ? " used" : "");
        btn.disabled = used || current.length >= q.stepsCount;
        btn.innerHTML = `<span>${choice}</span><span>${used ? "Added" : "+"}</span>`;
        btn.addEventListener("click", () => {
          if (current.length < q.stepsCount && !current.includes(idx)) {
            state.answers[q.id] = [...current, idx];
            if (state.mode === "study") delete state.checked[q.id];
            saveState();
            render();
          }
        });
        left.appendChild(btn);
      });

      const right = document.createElement("div");
      right.className = "seq-panel";
      right.innerHTML = `<h3>Your Sequence (${q.stepsCount} Steps)</h3>`;
      for (let slotIdx = 0; slotIdx < q.stepsCount; slotIdx++) {
        const slot = document.createElement("div");
        const choiceIdx = current[slotIdx];
        const filled = choiceIdx !== undefined;
        slot.className = "seq-slot" + (filled ? " filled" : "");
        if (showResult && filled) {
          slot.classList.add(choiceIdx === q.answer[slotIdx] ? "slot-correct" : "slot-wrong");
        }
        const num = document.createElement("span");
        num.className = "seq-num";
        num.textContent = String(slotIdx + 1);
        const text = document.createElement("span");
        text.textContent = filled ? q.choices[choiceIdx] : "Select an action from the left...";
        slot.append(num, text);
        if (filled) {
          const rem = document.createElement("button");
          rem.type = "button";
          rem.className = "seq-remove";
          rem.title = "Remove step";
          rem.innerHTML = "&times;";
          rem.addEventListener("click", () => {
            const next = current.filter((_, i) => i !== slotIdx);
            state.answers[q.id] = next;
            if (state.mode === "study") delete state.checked[q.id];
            saveState();
            render();
          });
          slot.appendChild(rem);
        }
        right.appendChild(slot);
      }

      wrap.append(left, right);
      c.appendChild(wrap);
      return;
    }

    if (
      q.type === "matching" ||
      q.type === "visual_connectors" ||
      q.type === "visual_ports" ||
      q.type === "visual_motherboard"
    ) {
      if (q.type === "visual_connectors") {
        c.appendChild(buildConnectorsDiagram());
      } else if (q.type === "visual_ports") {
        c.appendChild(buildPortsDiagram());
      } else if (q.type === "visual_motherboard") {
        c.appendChild(buildMotherboardDiagram());
      }

      const ans = state.answers[q.id] || {};
      const table = document.createElement("table");
      table.className = "cert-table";
      table.innerHTML = `<thead><tr><th>${q.leftHeader || "Item"}</th><th style="width:280px">${q.rightHeader || "Match"}</th></tr></thead>`;
      const tbody = document.createElement("tbody");
      q.rows.forEach((row, idx) => {
        const tr = document.createElement("tr");
        if (showResult) {
          tr.className = ans[idx] === row.answer ? "row-correct" : "row-wrong";
        }
        const td1 = document.createElement("td");
        td1.textContent = row.prompt || row.label;
        const td2 = document.createElement("td");
        const sel = document.createElement("select");
        sel.className = "match-select";
        const emptyOpt = document.createElement("option");
        emptyOpt.value = "";
        emptyOpt.textContent = "-- Select --";
        sel.appendChild(emptyOpt);
        q.options.forEach((optVal) => {
          const opt = document.createElement("option");
          opt.value = optVal;
          opt.textContent = optVal;
          if (ans[idx] === optVal) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.addEventListener("change", () => {
          state.answers[q.id] = { ...(state.answers[q.id] || {}), [idx]: sel.value };
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        td2.appendChild(sel);
        tr.append(td1, td2);
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      c.appendChild(table);
      return;
    }

    if (q.type === "dropdown_sentence") {
      const ans = state.answers[q.id] || {};
      const box = document.createElement("div");
      box.className = "dropdown-sentence-box";
      q.parts.forEach((part, idx) => {
        const line = document.createElement("div");
        line.className = "sentence-line";
        line.append(document.createTextNode(part.prefix));
        const sel = document.createElement("select");
        sel.className = "inline-select";
        if (showResult) {
          sel.classList.add(ans[idx] === part.answer ? "select-correct" : "select-wrong");
        }
        const defOpt = document.createElement("option");
        defOpt.value = "";
        defOpt.textContent = "-- choose --";
        sel.appendChild(defOpt);
        part.options.forEach((optText) => {
          const opt = document.createElement("option");
          opt.value = optText;
          opt.textContent = optText;
          if (ans[idx] === optText) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.addEventListener("change", () => {
          state.answers[q.id] = { ...(state.answers[q.id] || {}), [idx]: sel.value };
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        line.append(sel, document.createTextNode(part.suffix));
        box.appendChild(line);
      });
      c.appendChild(box);
      return;
    }

    if (q.type === "visual_task_manager") {
      const win = document.createElement("div");
      win.className = "sim-window";
      win.innerHTML = `<div class="sim-titlebar"><span>Task Manager</span><span>Click the correct tab</span></div>`;
      const tabsBar = document.createElement("div");
      tabsBar.className = "tm-tabs";
      q.tabs.forEach((tabName) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tm-tab";
        const selected = state.answers[q.id] === tabName;
        if (selected) btn.classList.add("selected");
        if (showResult) {
          if (tabName === q.answer) btn.classList.add("correct-highlight");
          else if (selected) btn.classList.add("wrong-highlight");
        }
        btn.textContent = tabName;
        btn.addEventListener("click", () => {
          state.answers[q.id] = tabName;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        tabsBar.appendChild(btn);
      });
      const body = document.createElement("div");
      body.className = "tm-body";
      body.innerHTML = `
        <div class="tm-mock-row tm-mock-head"><span>Name</span><span>CPU</span><span>Memory</span><span>Disk</span></div>
        <div class="tm-mock-row"><span>Google Chrome (12)</span><span>2%</span><span>1,020 MB</span><span>0.1 MB/s</span></div>
        <div class="tm-mock-row"><span>Microsoft Edge (8) (Not Responding)</span><span>18%</span><span>940 MB</span><span>0.0 MB/s</span></div>
        <div class="tm-mock-row"><span>Desktop Window Manager</span><span>1%</span><span>92 MB</span><span>0.0 MB/s</span></div>
      `;
      win.append(tabsBar, body);
      c.appendChild(win);
      return;
    }

    if (q.type === "visual_display_settings") {
      const sim = document.createElement("div");
      sim.className = "display-sim";
      sim.innerHTML = `
        <div style="font-size:0.84rem;font-weight:600;color:#4e5d70;margin-bottom:10px;">System &gt; Display</div>
        <div class="display-monitors">
          <div class="monitor-box monitor-1">1</div>
          <div class="monitor-box monitor-2">2</div>
        </div>
      `;
      const list = document.createElement("div");
      list.className = "choice-list";
      q.options.forEach((optText) => {
        const label = document.createElement("label");
        label.className = "choice-item";
        const selected = state.answers[q.id] === optText;
        if (selected) label.classList.add("selected");
        if (showResult) {
          if (optText === q.answer) label.classList.add("correct-highlight");
          else if (selected) label.classList.add("wrong-highlight");
        }
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q_${q.id}`;
        input.checked = selected;
        input.addEventListener("change", () => {
          state.answers[q.id] = optText;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        const span = document.createElement("span");
        span.className = "choice-text";
        span.textContent = optText;
        label.append(input, span);
        list.appendChild(label);
      });
      sim.appendChild(list);
      c.appendChild(sim);
      return;
    }

    if (q.type === "visual_device_manager_icons") {
      const grid = document.createElement("div");
      grid.className = "icon-choice-grid";
      q.choices.forEach((item) => {
        const card = document.createElement("label");
        card.className = "icon-choice-card";
        const selected = state.answers[q.id] === item.id;
        if (selected) card.classList.add("selected");
        if (showResult) {
          if (item.id === q.answer) card.classList.add("correct-highlight");
          else if (selected) card.classList.add("wrong-highlight");
        }
        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q_${q.id}`;
        input.checked = selected;
        input.addEventListener("change", () => {
          state.answers[q.id] = item.id;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        const iconBox = document.createElement("div");
        iconBox.innerHTML = getDeviceManagerIconSVG(item.iconType);
        const text = document.createElement("div");
        text.innerHTML = `<strong>${item.id}.</strong> <span style="font-size:0.86rem;color:#4e5d70">${item.label}</span>`;
        card.append(input, iconBox, text);
        grid.appendChild(card);
      });
      c.appendChild(grid);
      return;
    }

    if (q.type === "visual_linux_ip") {
      const term = document.createElement("div");
      term.className = "terminal-box";
      term.textContent = q.terminal;
      c.appendChild(term);

      const ans = state.answers[q.id] || {};
      const list = document.createElement("div");
      list.className = "sub-q-list";
      q.subQuestions.forEach((sq, idx) => {
        const card = document.createElement("div");
        card.className = "sub-q-card";
        const title = document.createElement("div");
        title.className = "sub-q-title";
        title.textContent = `${idx + 1}. ${sq.question}`;
        const sel = document.createElement("select");
        sel.className = "match-select";
        if (showResult) {
          sel.style.borderColor = ans[idx] === sq.answer ? "var(--success)" : "var(--danger)";
          sel.style.background = ans[idx] === sq.answer ? "var(--success-bg)" : "var(--danger-bg)";
        }
        const def = document.createElement("option");
        def.value = "";
        def.textContent = "-- Select Answer --";
        sel.appendChild(def);
        sq.options.forEach((optVal) => {
          const opt = document.createElement("option");
          opt.value = optVal;
          opt.textContent = optVal;
          if (ans[idx] === optVal) opt.selected = true;
          sel.appendChild(opt);
        });
        sel.addEventListener("change", () => {
          state.answers[q.id] = { ...(state.answers[q.id] || {}), [idx]: sel.value };
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        card.append(title, sel);
        list.appendChild(card);
      });
      c.appendChild(list);
      return;
    }

    if (q.type === "visual_permissions") {
      const win = document.createElement("div");
      win.className = "sim-window";
      win.innerHTML = `
        <div class="sim-titlebar"><span>Advanced Security Settings for Test.docx</span><span>Click the misconfigured row</span></div>
        <div style="padding:10px 14px;background:#f8fafc;border-bottom:1px solid #d5dce4;font-size:0.83rem;">
          <div><strong>Name:</strong> ${q.fileName}</div>
          <div><strong>Owner:</strong> ${q.owner}</div>
        </div>
      `;
      const table = document.createElement("table");
      table.className = "cert-table";
      table.innerHTML = `<thead><tr><th>Principal</th><th>Type</th><th>Access</th><th>Inherited from</th></tr></thead>`;
      const tbody = document.createElement("tbody");
      q.rows.forEach((row, idx) => {
        const tr = document.createElement("tr");
        tr.className = "perm-row";
        const selected = state.answers[q.id] === idx;
        if (selected) tr.classList.add("selected");
        if (showResult) {
          if (idx === q.answer) tr.classList.add("correct-highlight");
          else if (selected) tr.classList.add("wrong-highlight");
        }
        tr.innerHTML = `<td>${row.principal}</td><td><strong>${row.type}</strong></td><td>${row.access}</td><td>${row.inherited}</td>`;
        tr.addEventListener("click", () => {
          state.answers[q.id] = idx;
          if (state.mode === "study") delete state.checked[q.id];
          saveState();
          render();
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      win.appendChild(table);
      c.appendChild(win);
    }
  }

  // SVG Builders
  function getDeviceManagerIconSVG(type) {
    const base = `<rect x="4" y="10" width="28" height="20" rx="2" fill="#5b6b7c" stroke="#2c3a4b" stroke-width="1.5"/><rect x="8" y="14" width="20" height="12" fill="#dbeafe"/>`;
    let overlay = "";
    if (type === "warning") {
      overlay = `<polygon points="28,16 38,34 18,34" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/><text x="28" y="31" text-anchor="middle" font-size="13" font-weight="bold" fill="#000">!</text>`;
    } else if (type === "error") {
      overlay = `<circle cx="29" cy="26" r="8" fill="#dc2626" stroke="#fff" stroke-width="1.5"/><path d="M25 22 L33 30 M33 22 L25 30" stroke="#fff" stroke-width="2"/>`;
    } else if (type === "disabled") {
      overlay = `<circle cx="29" cy="26" r="8" fill="#475569" stroke="#fff" stroke-width="1.5"/><path d="M29 21 V30 M25 27 L29 31 L33 27" stroke="#fff" stroke-width="2" fill="none"/>`;
    }
    return `<svg width="42" height="38" viewBox="0 0 42 38">${base}${overlay}</svg>`;
  }

  function buildConnectorsDiagram() {
    const div = document.createElement("div");
    div.className = "diagram-wrap";
    div.innerHTML = `
      <svg width="780" height="125" viewBox="0 0 780 125">
        <rect x="0" y="0" width="780" height="125" rx="6" fill="#1e293b"/>
        <!-- A: Mini DisplayPort -->
        <text x="65" y="24" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">A</text>
        <polygon points="44,50 86,50 86,68 78,76 52,76 44,68" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <rect x="52" y="59" width="26" height="5" fill="#cbd5e1"/>
        <!-- B: USB-A -->
        <text x="190" y="24" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">B</text>
        <rect x="162" y="48" width="56" height="28" rx="2" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <rect x="168" y="54" width="44" height="8" fill="#3b82f6"/>
        <!-- C: RJ-45 -->
        <text x="315" y="24" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">C</text>
        <rect x="295" y="44" width="40" height="34" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
        <rect x="307" y="37" width="16" height="9" fill="#94a3b8"/>
        <path d="M303 52 v16 M308 52 v16 M313 52 v16 M318 52 v16 M323 52 v16 M328 52 v16" stroke="#d97706" stroke-width="2"/>
        <!-- D: DVI -->
        <text x="450" y="24" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">D</text>
        <polygon points="405,46 495,46 490,78 410,78" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="422" cy="56" r="2" fill="#cbd5e1"/><circle cx="432" cy="56" r="2" fill="#cbd5e1"/><circle cx="442" cy="56" r="2" fill="#cbd5e1"/><circle cx="452" cy="56" r="2" fill="#cbd5e1"/><circle cx="462" cy="56" r="2" fill="#cbd5e1"/>
        <circle cx="422" cy="68" r="2" fill="#cbd5e1"/><circle cx="432" cy="68" r="2" fill="#cbd5e1"/><circle cx="442" cy="68" r="2" fill="#cbd5e1"/><circle cx="452" cy="68" r="2" fill="#cbd5e1"/><circle cx="462" cy="68" r="2" fill="#cbd5e1"/>
        <rect x="473" y="57" width="10" height="8" fill="#cbd5e1"/>
        <!-- E: HDMI -->
        <text x="585" y="24" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">E</text>
        <polygon points="555,50 615,50 615,65 605,74 565,74 555,65" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <rect x="565" y="59" width="40" height="4" fill="#eab308"/>
        <!-- F: Power Cable (IEC C13) -->
        <text x="710" y="24" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">F</text>
        <polygon points="682,46 738,46 738,78 682,78" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        <rect x="706" y="51" width="8" height="10" fill="#cbd5e1"/>
        <rect x="692" y="63" width="8" height="10" fill="#cbd5e1"/>
        <rect x="720" y="63" width="8" height="10" fill="#cbd5e1"/>
      </svg>
    `;
    return div;
  }

  function buildPortsDiagram() {
    const div = document.createElement("div");
    div.className = "diagram-wrap";
    div.innerHTML = `
      <svg width="700" height="110" viewBox="0 0 700 110">
        <rect x="0" y="0" width="700" height="110" rx="6" fill="#18181b"/>
        <!-- 1: HDMI -->
        <polygon points="65,36 145,36 145,56 132,68 78,68 65,56" fill="#09090b" stroke="#a1a1aa" stroke-width="2.5"/>
        <rect x="78" y="49" width="54" height="5" fill="#71717a"/>
        <text x="105" y="92" fill="#f4f4f5" font-size="13" font-weight="bold" text-anchor="middle">Port 1</text>
        <!-- 2: DisplayPort -->
        <polygon points="225,35 305,35 305,67 238,67 225,56" fill="#09090b" stroke="#a1a1aa" stroke-width="2.5"/>
        <rect x="238" y="48" width="56" height="5" fill="#71717a"/>
        <text x="265" y="92" fill="#f4f4f5" font-size="13" font-weight="bold" text-anchor="middle">Port 2</text>
        <!-- 3: USB-C -->
        <rect x="385" y="43" width="60" height="20" rx="10" fill="#09090b" stroke="#a1a1aa" stroke-width="2.5"/>
        <rect x="396" y="51" width="38" height="4" fill="#71717a"/>
        <text x="415" y="92" fill="#f4f4f5" font-size="13" font-weight="bold" text-anchor="middle">Port 3</text>
        <!-- 4: LAN (RJ-45) -->
        <rect x="530" y="28" width="76" height="48" rx="3" fill="#09090b" stroke="#a1a1aa" stroke-width="2.5"/>
        <rect x="554" y="23" width="28" height="8" fill="#27272a"/>
        <path d="M546 66 v8 M552 66 v8 M558 66 v8 M564 66 v8 M570 66 v8 M576 66 v8 M582 66 v8 M588 66 v8" stroke="#eab308" stroke-width="2.2"/>
        <text x="568" y="92" fill="#f4f4f5" font-size="13" font-weight="bold" text-anchor="middle">Port 4</text>
      </svg>
    `;
    return div;
  }

  function buildMotherboardDiagram() {
    const div = document.createElement("div");
    div.className = "diagram-wrap";
    div.innerHTML = `
      <svg width="560" height="230" viewBox="0 0 560 230">
        <rect x="20" y="10" width="520" height="210" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <!-- Rear I/O -->
        <rect x="26" y="24" width="28" height="90" fill="#94a3b8" rx="2"/>
        <!-- Location 1: CPU Socket -->
        <rect x="130" y="34" width="95" height="95" rx="4" fill="#cbd5e1" stroke="#f59e0b" stroke-width="2.5"/>
        <rect x="148" y="52" width="59" height="59" fill="#475569"/>
        <text x="177" y="26" fill="#fbbf24" font-size="13" font-weight="bold" text-anchor="middle">Location 1</text>
        <!-- Location 2: RAM Slots -->
        <rect x="285" y="28" width="12" height="110" fill="#38bdf8"/>
        <rect x="305" y="28" width="12" height="110" fill="#38bdf8"/>
        <rect x="325" y="28" width="12" height="110" fill="#38bdf8"/>
        <rect x="345" y="28" width="12" height="110" fill="#38bdf8"/>
        <text x="321" y="21" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">Location 2</text>
        <!-- PCIe Expansion Slot (Unused distractor) -->
        <rect x="105" y="160" width="220" height="16" fill="#0284c7" stroke="#bae6fd" stroke-width="1"/>
        <text x="215" y="192" fill="#94a3b8" font-size="11" text-anchor="middle">(Long PCIe Slot)</text>
        <!-- Location 3: SATA Connectors -->
        <rect x="440" y="145" width="38" height="14" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/>
        <rect x="440" y="165" width="38" height="14" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/>
        <rect x="485" y="145" width="38" height="14" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/>
        <rect x="485" y="165" width="38" height="14" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/>
        <text x="480" y="135" fill="#fca5a5" font-size="13" font-weight="bold" text-anchor="middle">Location 3</text>
      </svg>
    `;
    return div;
  }

  // Mode Switching & Exam Timer
  function startExamTimer() {
    stopExamTimer();
    updateTimerDisplay();
    state.examTimerId = setInterval(() => {
      state.examSecondsLeft--;
      updateTimerDisplay();
      if (state.examSecondsLeft <= 0) {
        finishExam();
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(Math.max(0, state.examSecondsLeft) / 60);
    const secs = Math.max(0, state.examSecondsLeft) % 60;
    el.examTimer.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    el.examTimerWrap.classList.toggle("low-time", state.examSecondsLeft <= 300);
  }

  function switchMode(newMode) {
    stopExamTimer();
    state.mode = newMode;
    state.examFinished = false;
    state.examReviewMissedOnly = false;

    el.btnModeStudy.classList.toggle("active", newMode === "study");
    el.btnModeExam.classList.toggle("active", newMode === "exam");

    if (newMode === "exam") {
      state.answers = {};
      state.checked = {};
      state.examSecondsLeft = EXAM_SECONDS;
      startExamTimer();
    }
    applyFilters();
  }

  function finishExam() {
    stopExamTimer();
    state.examFinished = true;

    const total = allQuestions.length;
    let correct = 0;
    const domainStats = {};

    allQuestions.forEach((q) => {
      if (!domainStats[q.domain]) domainStats[q.domain] = { total: 0, correct: 0 };
      domainStats[q.domain].total++;
      if (gradeQuestion(q, state.answers[q.id])) {
        correct++;
        domainStats[q.domain].correct++;
      }
    });

    const pct = Math.round((correct / total) * 100);
    const scaled = Math.round((correct / total) * 1000);
    const passed = scaled >= 700;
    const usedSec = EXAM_SECONDS - Math.max(0, state.examSecondsLeft);
    const usedMin = Math.floor(usedSec / 60);
    const usedRem = usedSec % 60;

    el.reportHeadline.textContent = passed ? "Congratulations! You Passed" : "Keep Practicing — Almost There";
    el.reportBadge.textContent = passed ? "PASS" : "FAIL";
    el.reportBadge.className = "report-status-badge " + (passed ? "pass" : "fail");
    el.reportScaledScore.textContent = `${scaled} / 1000`;
    el.reportRawScore.textContent = `${correct} / ${total}`;
    el.reportPercent.textContent = `${pct}%`;
    el.reportTimeUsed.textContent = `${String(usedMin).padStart(2, "0")}:${String(usedRem).padStart(2, "0")}`;

    el.domainBreakdown.innerHTML = "";
    Object.entries(domainStats).forEach(([domain, stats]) => {
      const dPct = Math.round((stats.correct / stats.total) * 100);
      const row = document.createElement("div");
      row.className = "domain-row";
      row.innerHTML = `
        <span>${domain}</span>
        <div class="domain-bar-track"><div class="domain-bar-fill" style="width:${dPct}%"></div></div>
        <span style="text-align:right;font-weight:700">${stats.correct}/${stats.total} (${dPct}%)</span>
      `;
      el.domainBreakdown.appendChild(row);
    });

    render();
  }

  // Summary Grid Modal
  function openSummaryModal() {
    el.summaryGrid.innerHTML = "";
    state.filteredIds.forEach((id, idx) => {
      const q = allQuestions.find((x) => x.id === id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-item";
      btn.textContent = String(idx + 1);
      if (idx === state.currentIndex) btn.classList.add("current");
      if (isAnswered(q)) btn.classList.add("answered");
      if (state.confidence[id] === "mastered") btn.classList.add("mastered");
      if (state.flagged[id]) btn.classList.add("flagged");
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        closeSummaryModal();
        render();
      });
      el.summaryGrid.appendChild(btn);
    });
    el.summaryModal.classList.remove("hidden");
  }

  function closeSummaryModal() {
    el.summaryModal.classList.add("hidden");
  }

  // Event Listeners
  el.bankSelector.addEventListener("change", () => switchBank(el.bankSelector.value));
  el.btnModeStudy.addEventListener("click", () => switchMode("study"));
  el.btnModeExam.addEventListener("click", () => switchMode("exam"));

  el.domainFilter.addEventListener("change", () => {
    state.domainFilter = el.domainFilter.value;
    applyFilters();
  });

  el.btnShuffle.addEventListener("click", () => {
    state.shuffle = !state.shuffle;
    el.btnShuffle.textContent = `Shuffle: ${state.shuffle ? "On" : "Off"}`;
    el.btnShuffle.classList.toggle("active", state.shuffle);
    applyFilters();
  });

  el.btnFilterFlagged.addEventListener("click", () => {
    state.flaggedOnly = !state.flaggedOnly;
    el.btnFilterFlagged.classList.toggle("active", state.flaggedOnly);
    applyFilters();
  });

  el.btnResetProgress.addEventListener("click", () => {
    if (!confirm("Reset all saved answers, flags, and mastery progress?")) return;
    state.answers = {};
    state.checked = {};
    state.flagged = {};
    state.confidence = {};
    saveState();
    render();
  });

  el.btnFlag.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    if (state.flagged[q.id]) delete state.flagged[q.id];
    else state.flagged[q.id] = true;
    saveState();
    render();
  });

  el.btnCheckAnswer.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    if (!hasAnswerKey(q)) {
      state.checked[q.id] = "revealed";
    } else {
      state.checked[q.id] = gradeQuestion(q, state.answers[q.id]) ? "correct" : "wrong";
    }
    render();
  });

  el.btnRevealAnswer.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    state.checked[q.id] = state.checked[q.id] === "revealed" ? undefined : "revealed";
    if (!state.checked[q.id]) delete state.checked[q.id];
    render();
  });

  el.btnClearSelection.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    delete state.answers[q.id];
    delete state.checked[q.id];
    saveState();
    render();
  });

  el.btnMarkMastered.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    const wasMastered = state.confidence[q.id] === "mastered";
    if (wasMastered) {
      delete state.confidence[q.id];
    } else {
      state.confidence[q.id] = "mastered";
      if (state.currentIndex < state.filteredIds.length - 1) {
        state.currentIndex++;
      }
    }
    saveState();
    render();
  });

  el.btnMarkReview.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    state.confidence[q.id] = state.confidence[q.id] === "review" ? undefined : "review";
    if (!state.confidence[q.id]) delete state.confidence[q.id];
    saveState();
    render();
  });

  el.btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      render();
    }
  });

  el.btnNext.addEventListener("click", () => {
    if (state.currentIndex < state.filteredIds.length - 1) {
      state.currentIndex++;
      render();
    }
  });

  el.btnFinishExam.addEventListener("click", () => {
    const unanswered = allQuestions.filter((q) => !isAnswered(q)).length;
    if (unanswered > 0) {
      if (!confirm(`You have ${unanswered} unanswered question(s). Finish exam now?`)) return;
    }
    finishExam();
  });

  el.btnReviewAll.addEventListener("click", () => {
    state.mode = "review";
    state.examFinished = false;
    state.examReviewMissedOnly = false;
    applyFilters();
  });

  el.btnReviewMissed.addEventListener("click", () => {
    state.mode = "review";
    state.examFinished = false;
    state.examReviewMissedOnly = true;
    applyFilters();
  });

  el.btnRetakeExam.addEventListener("click", () => switchMode("exam"));

  el.btnSummary.addEventListener("click", openSummaryModal);
  el.btnCloseSummary.addEventListener("click", closeSummaryModal);
  el.btnCloseSummaryBottom.addEventListener("click", closeSummaryModal);
  el.summaryModal.addEventListener("click", (e) => {
    if (e.target === el.summaryModal) closeSummaryModal();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowLeft") el.btnPrev.click();
    else if (e.key === "ArrowRight") el.btnNext.click();
    else if (e.key.toLowerCase() === "f") el.btnFlag.click();
    else if (e.key === "Enter" && state.mode === "study") {
      const q = getCurrentQuestion();
      if (q && isAnswered(q)) el.btnCheckAnswer.click();
      else el.btnRevealAnswer.click();
    }
  });

  // Init
  el.certTitle.textContent = BANKS[currentBankId].title;
  el.bankSelector.value = currentBankId;
  loadSavedState();
  populateDomains();
  applyFilters();
})();
