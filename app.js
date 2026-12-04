// FrankenSpec — Client-side spec generator

const SAMPLE_IDEA = `Build a habit tracker app that lets users log daily habits, see streaks, and get reminders. 
Maybe add a leaderboard? Also needs dark mode. 
What if someone logs the same habit twice in one day? 
Export data as CSV. 
Mobile first but also desktop. 
Maybe gamification with badges.`;

const MAX_INPUT_LENGTH = 10000;
const STORAGE_KEY = 'frankenspec-checklist-state';

// ── State ──
let currentChecklist = [];

// ── DOM refs ──
const roughNotesEl = document.getElementById('rough-notes');
const loadSampleBtn = document.getElementById('load-sample');
const generateBtn = document.getElementById('generate-spec');
const errorEl = document.getElementById('error-message');
const outputAreaEl = document.getElementById('output-area');
const placeholderEl = document.getElementById('placeholder');
const summaryEl = document.getElementById('summary');
const coreScopeEl = document.getElementById('core-scope');
const edgeCasesEl = document.getElementById('edge-cases');
const checklistEl = document.getElementById('checklist');
const progressFillEl = document.getElementById('progress-fill');
const progressTextEl = document.getElementById('progress-text');
const copyMdBtn = document.getElementById('copy-markdown');
const downloadMdBtn = document.getElementById('download-md');

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
    // Opt into flicker animation for heading (after check for reduced-motion)
    const h1 = document.querySelector('header h1');
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        h1.classList.add('flicker');
    }

    loadSampleBtn.addEventListener('click', loadSample);
    generateBtn.addEventListener('click', generateSpec);
    copyMdBtn.addEventListener('click', copyMarkdown);
    downloadMdBtn.addEventListener('click', downloadMarkdown);

    // Restore checklist state if exists
    restoreChecklistState();
});

// ── Load sample ──
function loadSample() {
    roughNotesEl.value = SAMPLE_IDEA;
    hideError();
}

// ── Generate spec ──
function generateSpec() {
    const input = roughNotesEl.value.trim();

    // Validate
    if (!input) {
        showError('No notes to process');
        return;
    }
    if (input.length > MAX_INPUT_LENGTH) {
        showError(`Input too long (max ${MAX_INPUT_LENGTH} chars), processing anyway...`);
    }

    hideError();

    // Parse notes into structured spec
    const spec = parseNotes(input);

    // Render output
    renderSpec(spec);

    // Show output area
    outputAreaEl.classList.remove('hidden');
    placeholderEl.classList.add('hidden');
}

// ── Parse notes (simple heuristic logic) ──
function parseNotes(text) {
    const sentences = text
        .split(/[.!?]+/)
        .map(s => s.trim())
        .filter(s => s.length > 0);

    // Summary: first 2 sentences or first 100 chars
    const summaryRaw = sentences.slice(0, 2).join('. ') + '.';
    const summary = summaryRaw.length > 150 
        ? summaryRaw.slice(0, 147) + '...' 
        : summaryRaw;

    // Core scope: statements that describe features or actions
    const coreKeywords = /\b(build|add|create|needs|users?|log|track|show|display|export|mobile|desktop)\b/i;
    const coreScope = sentences
        .filter(s => coreKeywords.test(s) && !s.toLowerCase().includes('what if'))
        .slice(0, 5);

    // Edge cases: questions and conditionals
    const edgeKeywords = /\b(what if|maybe|also|twice|same|export|data)\b/i;
    const edgeCases = sentences
        .filter(s => edgeKeywords.test(s) || s.includes('?'))
        .slice(0, 4);

    // Checklist: generate actionable tasks from core scope
    const checklist = generateChecklist(coreScope);

    return { summary, coreScope, edgeCases, checklist };
}

// ── Generate checklist from core scope ──
function generateChecklist(coreScope) {
    const tasks = [];
    const verbs = ['Implement', 'Build', 'Add', 'Create', 'Set up'];

    coreScope.forEach((item, idx) => {
        const verb = verbs[idx % verbs.length];
        const taskText = item.length > 60 ? item.slice(0, 57) + '...' : item;
        tasks.push({ id: idx, text: `${verb}: ${taskText}`, done: false });
    });

    // Add meta tasks
    tasks.push({ id: tasks.length, text: 'Write tests', done: false });
    tasks.push({ id: tasks.length + 1, text: 'Review and deploy', done: false });

    return tasks;
}

// ── Render spec ──
function renderSpec(spec) {
    // Summary
    summaryEl.textContent = spec.summary;

    // Core scope
    coreScopeEl.innerHTML = '';
    spec.coreScope.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        coreScopeEl.appendChild(li);
    });

    // Edge cases
    edgeCasesEl.innerHTML = '';
    if (spec.edgeCases.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No edge cases identified';
        li.style.fontStyle = 'italic';
        edgeCasesEl.appendChild(li);
    } else {
        spec.edgeCases.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            edgeCasesEl.appendChild(li);
        });
    }

    // Checklist
    currentChecklist = spec.checklist;
    renderChecklist();
}

// ── Render checklist ──
function renderChecklist() {
    checklistEl.innerHTML = '';
    currentChecklist.forEach((task, idx) => {
        const li = document.createElement('li');
        li.className = task.done ? 'done' : '';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.setAttribute('data-idx', idx);
        checkbox.addEventListener('change', handleCheckboxChange);

        const label = document.createElement('span');
        label.textContent = task.text;

        li.appendChild(checkbox);
        li.appendChild(label);
        checklistEl.appendChild(li);
    });

    updateProgress();
}

// ── Handle checkbox change ──
function handleCheckboxChange(event) {
    const idx = parseInt(event.target.getAttribute('data-idx'), 10);
    currentChecklist[idx].done = event.target.checked;

    // Update UI
    const li = event.target.closest('li');
    if (event.target.checked) {
        li.classList.add('done');
    } else {
        li.classList.remove('done');
    }

    updateProgress();
    saveChecklistState();
}

// ── Update progress bar ──
function updateProgress() {
    const total = currentChecklist.length;
    const completed = currentChecklist.filter(t => t.done).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    progressFillEl.style.width = `${percent}%`;
    progressTextEl.textContent = `⚡ ${percent}% complete`;
}

// ── Save checklist state to localStorage ──
function saveChecklistState() {
    try {
        const state = currentChecklist.map(t => ({ id: t.id, done: t.done }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
        // Silently fail if localStorage unavailable
    }
}

// ── Restore checklist state from localStorage ──
function restoreChecklistState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const state = JSON.parse(saved);
            if (currentChecklist.length > 0) {
                state.forEach(savedTask => {
                    const task = currentChecklist.find(t => t.id === savedTask.id);
                    if (task) task.done = savedTask.done;
                });
                renderChecklist();
            }
        }
    } catch (err) {
        // Silently fail
    }
}

// ── Copy markdown ──
function copyMarkdown() {
    const markdown = buildMarkdown();
    
    // Try modern Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(markdown).then(() => {
            showFeedback(copyMdBtn, 'Copied!');
        }).catch(() => {
            fallbackCopy(markdown);
        });
    } else {
        fallbackCopy(markdown);
    }
}

// ── Fallback copy (textarea + execCommand) ──
function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showFeedback(copyMdBtn, 'Copied!');
    } catch (err) {
        showError('Copy failed');
    }
    document.body.removeChild(textarea);
}

// ── Download markdown ──
function downloadMarkdown() {
    const markdown = buildMarkdown();
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'frankenspec-output.md';
    a.click();
    URL.revokeObjectURL(url);
    showFeedback(downloadMdBtn, 'Downloaded!');
}

// ── Build markdown string ──
function buildMarkdown() {
    let md = '# Project Spec\n\n';

    md += '## Summary\n\n';
    md += summaryEl.textContent + '\n\n';

    md += '## Core Scope\n\n';
    Array.from(coreScopeEl.children).forEach(li => {
        md += `- ${li.textContent}\n`;
    });
    md += '\n';

    md += '## Edge Cases\n\n';
    Array.from(edgeCasesEl.children).forEach(li => {
        md += `- ${li.textContent}\n`;
    });
    md += '\n';

    md += '## Actionable Checklist\n\n';
    currentChecklist.forEach(task => {
        const check = task.done ? 'x' : ' ';
        md += `- [${check}] ${task.text}\n`;
    });

    return md;
}

// ── Show error ──
function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove('hidden');
}

// ── Hide error ──
function hideError() {
    errorEl.classList.add('hidden');
}

// ── Show feedback (temporary button text change) ──
function showFeedback(btn, msg) {
    const originalText = btn.textContent;
    btn.textContent = msg;
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
    }, 1500);
}
