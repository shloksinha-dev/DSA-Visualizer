// =============================================================================
// DSA VISUALIZER — script.js
// Sections: Utility → Tab Nav → Sorting → Searching → Stack → Queue → Linked List
// =============================================================================

// ==========================
// UTILITY
// ==========================

/**
 * Returns a Promise that resolves after `ms` milliseconds.
 * Used to pause async animation loops between steps.
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates an array of random integers.
 * Values range 20–320 so bars always have visible height.
 */
function generateRandomArray(size = 16, min = 20, max = 320) {
    const arr = [];
    for (let i = 0; i < size; i++) arr.push(randomInt(min, max));
    return arr;
}


// ==========================
// TAB NAVIGATION
// ==========================

const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels  = document.querySelectorAll('.tab-panel');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        tabButtons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        tabPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        document.getElementById('panel-' + target).classList.add('active');
    });
});


// ==========================
// SORTING SECTION
// ==========================

// --- State ---
let sortArray     = generateRandomArray(16);
let sortAnimSpeed = 250;
let sortRunning   = false;
let sortPaused    = false;
let sortAborted   = false; // set to true when Reset is clicked during a sort
let comparisons   = 0;
let swaps         = 0;

// --- DOM references ---
const sortContainer    = document.getElementById('array-container');
const sortStatusEl     = document.getElementById('sort-status');
const generateBtn      = document.getElementById('generate-btn');
const bubbleBtn        = document.getElementById('bubble-btn');
const selectionBtn     = document.getElementById('selection-btn');
const insertionBtn     = document.getElementById('insertion-btn');
const pauseBtn         = document.getElementById('pause-btn');
const resetBtn         = document.getElementById('reset-btn');
const speedControl     = document.getElementById('speed-control');
const speedDisplay     = document.getElementById('speed-display');
const sizeControl      = document.getElementById('size-control');
const sizeBadge        = document.getElementById('size-badge');
const sizeDisplay      = document.getElementById('size-display');
const algoName         = document.getElementById('algorithm-name');
const algoDesc         = document.getElementById('algorithm-description');
const timeBest         = document.getElementById('time-best');
const timeAvg          = document.getElementById('time-avg');
const timeWorst        = document.getElementById('time-worst');
const spaceComplexity  = document.getElementById('space-complexity');
const sortPseudocode   = document.getElementById('sort-pseudocode');
const comparisonsCount = document.getElementById('comparisons-count');
const swapsCount       = document.getElementById('swaps-count');

// --- Slider listeners ---
speedControl.addEventListener('input', () => {
    sortAnimSpeed = Number(speedControl.value);
    speedDisplay.textContent = sortAnimSpeed + ' ms';
});

sizeControl.addEventListener('input', () => {
    const size = Number(sizeControl.value);
    sizeBadge.textContent = size;
    if (!sortRunning) {
        sortArray = generateRandomArray(size);
        sizeDisplay.textContent = size;
        resetCounters();
        renderSortArray();
    }
});

// --- Rendering ---

/**
 * Renders the sort array as vertical bars inside #array-container.
 *
 * @param {Object} states
 *   - comparing {number[]} — indices highlighted in red (being compared)
 *   - key       {number}   — index highlighted in orange (key element in Insertion Sort)
 *   - sorted    {Set}      — indices in their final sorted position (green)
 */
function renderSortArray(states = {}) {
    sortContainer.innerHTML = '';
    if (sortArray.length === 0) return;

    const maxVal = Math.max(...sortArray);
    // Use a fixed reference height so bars look consistent even on hidden panels
    const containerH = 300;
    const hideLabels  = sortArray.length > 24;

    sortArray.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = Math.max(4, (val / maxVal) * containerH) + 'px';
        bar.dataset.value = val;

        if (hideLabels) bar.classList.add('no-label');

        // Priority: comparing overrides key, key overrides sorted
        if (states.sorted && states.sorted.has(i)) bar.classList.add('sorted');
        if (states.key === i) bar.classList.add('key-element');
        if (states.comparing && (states.comparing[0] === i || states.comparing[1] === i)) {
            bar.classList.add('comparing');
        }

        sortContainer.appendChild(bar);
    });
}

// --- Algorithm metadata (name, description, complexity, pseudocode) ---

const ALGO_INFO = {
    bubble: {
        name:   'Bubble Sort',
        desc:   'Repeatedly compares adjacent elements and swaps them if they are out of order. The largest element "bubbles up" to its correct position each pass. Includes early exit: if no swaps happen in a full pass, the array is already sorted — making best-case O(n).',
        best:   'O(n)',
        avg:    'O(n²)',
        worst:  'O(n²)',
        space:  'O(1)',
        pseudo: `for pass = 0 to n-2:
  swapped = false
  for j = 0 to n-pass-2:
    if arr[j] > arr[j+1]:
      swap(arr[j], arr[j+1])
      swapped = true
  if not swapped:
    break  ← early exit (already sorted)`
    },
    selection: {
        name:   'Selection Sort',
        desc:   'Divides the array into a sorted region (left) and unsorted region (right). Each pass finds the minimum element in the unsorted region and swaps it into the next sorted position. No early exit possible — always runs all comparisons.',
        best:   'O(n²)',
        avg:    'O(n²)',
        worst:  'O(n²)',
        space:  'O(1)',
        pseudo: `for i = 0 to n-2:
  minIdx = i
  for j = i+1 to n-1:
    if arr[j] < arr[minIdx]:
      minIdx = j
  swap(arr[i], arr[minIdx])`
    },
    insertion: {
        name:   'Insertion Sort',
        desc:   'Builds a sorted region from left to right. For each new element (the "key"), it shifts sorted elements one position right until it finds the correct slot, then inserts the key. Very efficient on nearly-sorted arrays.',
        best:   'O(n)',
        avg:    'O(n²)',
        worst:  'O(n²)',
        space:  'O(1)',
        pseudo: `for i = 1 to n-1:
  key = arr[i]       ← element to insert
  j = i - 1
  while j >= 0 and arr[j] > key:
    arr[j+1] = arr[j]  ← shift right
    j = j - 1
  arr[j+1] = key     ← insert key`
    }
};

function showAlgoInfo(type) {
    const info = ALGO_INFO[type] || {};
    algoName.textContent        = info.name  || 'Select an Algorithm';
    algoDesc.textContent        = info.desc  || 'Choose a sorting algorithm above to see details and watch it run.';
    timeBest.textContent        = info.best  || '—';
    timeAvg.textContent         = info.avg   || '—';
    timeWorst.textContent       = info.worst || '—';
    spaceComplexity.textContent = info.space || '—';
    sortPseudocode.textContent  = info.pseudo || '';
}

// --- Button state ---

const sortAlgoButtons = [bubbleBtn, selectionBtn, insertionBtn];

function disableSortButtons() {
    sortAlgoButtons.forEach(b => b.disabled = true);
    generateBtn.disabled  = true;
    sizeControl.disabled  = true;
    pauseBtn.disabled     = false;
    sortRunning = true;
}

function enableSortButtons() {
    sortAlgoButtons.forEach(b => b.disabled = false);
    generateBtn.disabled  = false;
    sizeControl.disabled  = false;
    pauseBtn.disabled     = true;
    pauseBtn.textContent  = '⏸ Pause';
    sortRunning = false;
    sortPaused  = false;
}

// --- Counters ---

function resetCounters() {
    comparisons = 0;
    swaps = 0;
    updateCounterDisplay();
}

function updateCounterDisplay() {
    comparisonsCount.textContent = comparisons;
    swapsCount.textContent = swaps;
}

// --- Pause / Resume ---
// The sort loops call `await checkPaused()` after each step.
// When paused, checkPaused() returns a Promise that blocks until the user clicks Resume.
// When resumed, resumeSort() resolves that Promise.

let pauseResolve = null;

function checkPaused() {
    if (sortPaused) {
        return new Promise(resolve => { pauseResolve = resolve; });
    }
    return Promise.resolve();
}

function resumeSort() {
    if (pauseResolve) {
        pauseResolve();
        pauseResolve = null;
    }
}

pauseBtn.addEventListener('click', () => {
    if (!sortRunning) return;
    sortPaused = !sortPaused;
    if (sortPaused) {
        pauseBtn.textContent = '▶ Resume';
        sortStatusEl.textContent = '⏸ Paused — click Resume to continue.';
    } else {
        pauseBtn.textContent = '⏸ Pause';
        resumeSort();
    }
});

// --- Generate / Reset ---

generateBtn.addEventListener('click', () => {
    if (sortRunning) return;
    const size = Number(sizeControl.value);
    sortArray = generateRandomArray(size);
    sizeDisplay.textContent = size;
    sortStatusEl.textContent = '';
    showAlgoInfo(null);
    resetCounters();
    renderSortArray();
});

resetBtn.addEventListener('click', () => {
    if (sortRunning) {
        // Signal abort so the running loop exits cleanly on its next iteration
        sortAborted = true;
        sortPaused  = false;
        resumeSort(); // unblock any paused promise immediately
    } else {
        sortArray = generateRandomArray(Number(sizeControl.value));
        sizeDisplay.textContent = sizeControl.value;
        sortStatusEl.textContent = '';
        showAlgoInfo(null);
        resetCounters();
        renderSortArray();
    }
});


// =============================================================================
// BUBBLE SORT
// Time: O(n) best (with early exit), O(n²) avg/worst. Space: O(1)
// =============================================================================

bubbleBtn.addEventListener('click', async () => {
    if (sortRunning) return;
    disableSortButtons();
    showAlgoInfo('bubble');
    sortAborted = false;
    resetCounters();

    const sorted = new Set();
    const n = sortArray.length;
    let passCount = 0;

    // Outer loop: each pass places the next largest element at its final position
    outerLoop:
    for (let i = 0; i < n - 1; i++) {
        passCount++;
        let swappedThisPass = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (sortAborted) break outerLoop;
            await checkPaused();
            if (sortAborted) break outerLoop;

            comparisons++;
            updateCounterDisplay();
            renderSortArray({ comparing: [j, j + 1], sorted });
            sortStatusEl.textContent = `Pass ${passCount}: comparing [${j}]=${sortArray[j]} and [${j+1}]=${sortArray[j+1]}`;
            await sleep(sortAnimSpeed);

            if (sortArray[j] > sortArray[j + 1]) {
                [sortArray[j], sortArray[j + 1]] = [sortArray[j + 1], sortArray[j]];
                swaps++;
                swappedThisPass = true;
                updateCounterDisplay();
                renderSortArray({ comparing: [j, j + 1], sorted });
                sortStatusEl.textContent = `Swapped! Now [${j}]=${sortArray[j]}, [${j+1}]=${sortArray[j+1]}`;
                await sleep(sortAnimSpeed);
            }
        }

        // The element now at n-1-i is in its final position
        sorted.add(n - 1 - i);
        renderSortArray({ sorted });

        // Early exit: if no swaps occurred, the array is fully sorted
        if (!swappedThisPass) {
            sortStatusEl.textContent = 'Early exit — no swaps in this pass means the array is already sorted!';
            break;
        }
    }

    if (!sortAborted) {
        for (let k = 0; k < n; k++) sorted.add(k);
        renderSortArray({ sorted });
        sortStatusEl.textContent = `✓ Sorted in ${passCount} pass${passCount === 1 ? '' : 'es'}! ${comparisons} comparisons, ${swaps} swaps.`;
    } else {
        sortArray = generateRandomArray(Number(sizeControl.value));
        resetCounters();
        renderSortArray();
        showAlgoInfo(null);
        sortStatusEl.textContent = 'Reset.';
    }

    enableSortButtons();
});


// =============================================================================
// SELECTION SORT
// Time: O(n²) all cases. Space: O(1)
// =============================================================================

selectionBtn.addEventListener('click', async () => {
    if (sortRunning) return;
    disableSortButtons();
    showAlgoInfo('selection');
    sortAborted = false;
    resetCounters();

    const sorted = new Set();
    const n = sortArray.length;

    for (let i = 0; i < n - 1; i++) {
        if (sortAborted) break;
        let minIdx = i;

        // Find the minimum in the unsorted region [i+1 .. n-1]
        for (let j = i + 1; j < n; j++) {
            if (sortAborted) break;
            await checkPaused();
            if (sortAborted) break;

            comparisons++;
            updateCounterDisplay();
            renderSortArray({ comparing: [minIdx, j], sorted });
            sortStatusEl.textContent = `Scanning: [${j}]=${sortArray[j]} vs current min [${minIdx}]=${sortArray[minIdx]}`;
            await sleep(sortAnimSpeed);

            if (sortArray[j] < sortArray[minIdx]) {
                minIdx = j;
                sortStatusEl.textContent = `New minimum found: ${sortArray[minIdx]} at index ${minIdx}`;
            }
        }

        if (sortAborted) break;

        if (minIdx !== i) {
            [sortArray[i], sortArray[minIdx]] = [sortArray[minIdx], sortArray[i]];
            swaps++;
            updateCounterDisplay();
            sortStatusEl.textContent = `Placed minimum (${sortArray[i]}) at index ${i}`;
        } else {
            sortStatusEl.textContent = `Minimum (${sortArray[i]}) is already in correct position at index ${i}`;
        }

        sorted.add(i);
        renderSortArray({ sorted });
        await sleep(sortAnimSpeed);
    }

    if (!sortAborted) {
        for (let k = 0; k < n; k++) sorted.add(k);
        renderSortArray({ sorted });
        sortStatusEl.textContent = `✓ Sorted! ${comparisons} comparisons, ${swaps} swaps.`;
    } else {
        sortArray = generateRandomArray(Number(sizeControl.value));
        resetCounters();
        renderSortArray();
        showAlgoInfo(null);
        sortStatusEl.textContent = 'Reset.';
    }

    enableSortButtons();
});


// =============================================================================
// INSERTION SORT
// Time: O(n) best, O(n²) avg/worst. Space: O(1)
// =============================================================================

insertionBtn.addEventListener('click', async () => {
    if (sortRunning) return;
    disableSortButtons();
    showAlgoInfo('insertion');
    sortAborted = false;
    resetCounters();

    const sorted = new Set([0]); // index 0 is trivially sorted at the start
    const n = sortArray.length;

    for (let i = 1; i < n; i++) {
        if (sortAborted) break;
        await checkPaused();
        if (sortAborted) break;

        const key = sortArray[i]; // the element to insert into the sorted region
        let j = i - 1;

        sortStatusEl.textContent = `Picking key=${key} from index ${i} — inserting into sorted region [0..${i-1}]`;
        renderSortArray({ comparing: [j, i], key: i, sorted });
        await sleep(sortAnimSpeed);

        // Shift elements right while they're larger than the key
        while (j >= 0 && sortArray[j] > key) {
            if (sortAborted) break;
            await checkPaused();
            if (sortAborted) break;

            comparisons++;
            sortArray[j + 1] = sortArray[j]; // shift one step to the right
            swaps++;
            updateCounterDisplay();

            renderSortArray({ comparing: [j, j + 1], key: j + 1, sorted });
            sortStatusEl.textContent = `Shifting ${sortArray[j + 1]} right — key=${key} belongs further left`;
            await sleep(sortAnimSpeed);

            j--;
        }

        // Count the comparison that broke the while-loop (or the initial check if no shifts)
        if (j >= 0) comparisons++;
        updateCounterDisplay();

        // Place the key in its correct position
        sortArray[j + 1] = key;
        sorted.add(i);

        renderSortArray({ sorted });
        sortStatusEl.textContent = `Inserted key=${key} at index ${j + 1}`;
        await sleep(sortAnimSpeed);
    }

    if (!sortAborted) {
        for (let k = 0; k < n; k++) sorted.add(k);
        renderSortArray({ sorted });
        sortStatusEl.textContent = `✓ Sorted! ${comparisons} comparisons, ${swaps} shifts.`;
    } else {
        sortArray = generateRandomArray(Number(sizeControl.value));
        resetCounters();
        renderSortArray();
        showAlgoInfo(null);
        sortStatusEl.textContent = 'Reset.';
    }

    enableSortButtons();
});

// --- Initial render ---
renderSortArray();
comparisonsCount.textContent = '—';
swapsCount.textContent = '—';


// ==========================
// SEARCHING SECTION
// ==========================

let searchArray     = generateRandomArray(16);
let searchAnimSpeed = 250;
let searchRunning   = false;

const searchContainer    = document.getElementById('search-array-container');
const searchStatusEl     = document.getElementById('search-status');
const searchInput        = document.getElementById('search-input');
const linearBtn          = document.getElementById('linear-btn');
const binaryBtn          = document.getElementById('binary-btn');
const searchGenerateBtn  = document.getElementById('search-generate-btn');
const speedControlSearch = document.getElementById('speed-control-search');
const speedDisplaySearch = document.getElementById('speed-display-search');
const searchAlgoName     = document.getElementById('search-algorithm-name');
const searchAlgoDesc     = document.getElementById('search-algorithm-description');
const searchTimeBest     = document.getElementById('search-time-best');
const searchTimeAvg      = document.getElementById('search-time-avg');
const searchTimeWorst    = document.getElementById('search-time-worst');
const searchSpaceComp    = document.getElementById('search-space-complexity');

speedControlSearch.addEventListener('input', () => {
    searchAnimSpeed = Number(speedControlSearch.value);
    speedDisplaySearch.textContent = searchAnimSpeed + ' ms';
});

function renderSearchArray(states = {}) {
    searchContainer.innerHTML = '';
    if (searchArray.length === 0) return;
    const maxVal = Math.max(...searchArray);
    const containerH = 280;
    const hideLabels = searchArray.length > 24;

    searchArray.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = Math.max(4, (val / maxVal) * containerH) + 'px';
        bar.dataset.value = val;
        if (hideLabels) bar.classList.add('no-label');
        if (states.checking === i) bar.classList.add('comparing');
        if (states.found === i)    bar.classList.add('found');
        searchContainer.appendChild(bar);
    });
}

const SEARCH_INFO = {
    linear: {
        name:  'Linear Search',
        desc:  'Scans each element from left to right until the target is found or the array ends. Works on any array (sorted or unsorted). Simple but slow for large data — O(n) in the worst case.',
        best:  'O(1)',
        avg:   'O(n)',
        worst: 'O(n)',
        space: 'O(1)'
    },
    binary: {
        name:  'Binary Search',
        desc:  'Requires a sorted array. Compares the middle element to the target: if equal, found; if target is larger, search the right half; if smaller, search the left half. Each step halves the search space.',
        best:  'O(1)',
        avg:   'O(log n)',
        worst: 'O(log n)',
        space: 'O(1)'
    }
};

function showSearchInfo(type) {
    const info = SEARCH_INFO[type] || {};
    searchAlgoName.textContent  = info.name  || 'Select an Algorithm';
    searchAlgoDesc.textContent  = info.desc  || 'Enter a value and choose a search algorithm.';
    searchTimeBest.textContent  = info.best  || '—';
    searchTimeAvg.textContent   = info.avg   || '—';
    searchTimeWorst.textContent = info.worst || '—';
    searchSpaceComp.textContent = info.space || '—';
}

const searchButtons = [linearBtn, binaryBtn, searchGenerateBtn];

function disableSearchButtons() {
    searchButtons.forEach(b => b.disabled = true);
    searchInput.disabled = true;
    searchRunning = true;
}

function enableSearchButtons() {
    searchButtons.forEach(b => b.disabled = false);
    searchInput.disabled = false;
    searchRunning = false;
}

searchGenerateBtn.addEventListener('click', () => {
    if (searchRunning) return;
    searchArray = generateRandomArray(16);
    searchStatusEl.textContent = '';
    showSearchInfo(null);
    renderSearchArray();
});

function getSearchTarget() {
    const raw = searchInput.value.trim();
    if (raw === '') {
        searchStatusEl.textContent = '⚠ Please enter a target value to search for.';
        return null;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
        searchStatusEl.textContent = '⚠ Please enter a valid number.';
        return null;
    }
    return n;
}

// Linear Search — O(n)
linearBtn.addEventListener('click', async () => {
    if (searchRunning) return;
    const target = getSearchTarget();
    if (target === null) return;

    disableSearchButtons();
    showSearchInfo('linear');
    searchStatusEl.textContent = `Searching for ${target}…`;

    for (let i = 0; i < searchArray.length; i++) {
        renderSearchArray({ checking: i });
        searchStatusEl.textContent = `Checking index ${i} — value: ${searchArray[i]}`;
        await sleep(searchAnimSpeed);

        if (searchArray[i] === target) {
            renderSearchArray({ found: i });
            searchStatusEl.textContent = `✓ Found ${target} at index ${i}! (checked ${i + 1} element${i === 0 ? '' : 's'})`;
            enableSearchButtons();
            return;
        }
    }

    renderSearchArray();
    searchStatusEl.textContent = `✗ ${target} not found. Scanned all ${searchArray.length} elements.`;
    enableSearchButtons();
});

// Binary Search — O(log n) — requires sorted array
binaryBtn.addEventListener('click', async () => {
    if (searchRunning) return;
    const target = getSearchTarget();
    if (target === null) return;

    disableSearchButtons();
    showSearchInfo('binary');

    // Sort the array (Binary Search requires sorted input)
    searchArray = [...searchArray].sort((a, b) => a - b);
    renderSearchArray();
    searchStatusEl.textContent = 'Array sorted for Binary Search. Starting search…';
    await sleep(searchAnimSpeed);

    let left  = 0;
    let right = searchArray.length - 1;
    let steps = 0;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        steps++;
        renderSearchArray({ checking: mid });
        searchStatusEl.textContent = `Step ${steps}: mid=[${mid}] value=${searchArray[mid]} | left=${left}, right=${right}`;
        await sleep(searchAnimSpeed);

        if (searchArray[mid] === target) {
            renderSearchArray({ found: mid });
            searchStatusEl.textContent = `✓ Found ${target} at index ${mid} in ${steps} step${steps === 1 ? '' : 's'}!`;
            enableSearchButtons();
            return;
        } else if (searchArray[mid] < target) {
            left = mid + 1;
            searchStatusEl.textContent = `${searchArray[mid]} < ${target} → target is in right half, move left pointer`;
            await sleep(searchAnimSpeed / 2);
        } else {
            right = mid - 1;
            searchStatusEl.textContent = `${searchArray[mid]} > ${target} → target is in left half, move right pointer`;
            await sleep(searchAnimSpeed / 2);
        }
    }

    renderSearchArray();
    searchStatusEl.textContent = `✗ ${target} not found. Search space exhausted in ${steps} step${steps === 1 ? '' : 's'}.`;
    enableSearchButtons();
});

renderSearchArray();


// ==========================
// STACK SECTION
// ==========================

const STACK_MAX = 12; // UI capacity limit

let stack = [];

const stackInput     = document.getElementById('stack-input');
const pushBtn        = document.getElementById('push-btn');
const popBtn         = document.getElementById('pop-btn');
const stackClearBtn  = document.getElementById('stack-clear-btn');
const stackContainer = document.getElementById('stack-container');
const stackStatus    = document.getElementById('stack-status');

/**
 * Renders the stack.
 * Because #stack-container uses flex-direction: column-reverse in CSS,
 * the DOM element rendered LAST appears at the TOP visually.
 * So we iterate from index 0 (bottom) to length-1 (top),
 * and the last-appended item will appear at the top.
 */
function renderStack() {
    stackContainer.innerHTML = '';

    if (stack.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'stack-empty';
        empty.textContent = 'Stack is empty';
        stackContainer.appendChild(empty);
        return;
    }

    stack.forEach((val, i) => {
        const item = document.createElement('div');
        item.className = 'stack-item';
        item.setAttribute('role', 'listitem');
        item.textContent = val;
        // The topmost item (last pushed) gets a visual highlight
        if (i === stack.length - 1) item.classList.add('stack-top');
        stackContainer.appendChild(item);
    });
}

pushBtn.addEventListener('click', () => {
    const raw = stackInput.value.trim();
    if (raw === '') {
        stackStatus.textContent = '⚠ Enter a value to push.';
        return;
    }
    if (stack.length >= STACK_MAX) {
        stackStatus.textContent = `⚠ Stack is full (max ${STACK_MAX} items). Pop before pushing.`;
        return;
    }
    const num = Number(raw);
    stack.push(num);
    stackInput.value = '';
    stackInput.focus();
    stackStatus.textContent = `Pushed ${num} → stack size: ${stack.length}/${STACK_MAX}`;
    renderStack();
});

popBtn.addEventListener('click', () => {
    if (stack.length === 0) {
        stackStatus.textContent = '⚠ Stack underflow — the stack is empty, nothing to pop!';
        return;
    }
    const val = stack.pop();
    stackStatus.textContent = `Popped ${val} from top ← stack size: ${stack.length}/${STACK_MAX}`;
    renderStack();
});

stackClearBtn.addEventListener('click', () => {
    if (stack.length === 0) {
        stackStatus.textContent = 'Stack is already empty.';
        return;
    }
    stack = [];
    stackStatus.textContent = 'Stack cleared.';
    renderStack();
});

// Enter key pushes
stackInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') pushBtn.click();
});

renderStack();


// ==========================
// QUEUE SECTION
// ==========================

const QUEUE_MAX = 12; // UI capacity limit

let queue = [];

const queueInput     = document.getElementById('queue-input');
const enqueueBtn     = document.getElementById('enqueue-btn');
const dequeueBtn     = document.getElementById('dequeue-btn');
const queueClearBtn  = document.getElementById('queue-clear-btn');
const queueContainer = document.getElementById('queue-container');
const queueStatus    = document.getElementById('queue-status');

/**
 * Renders the queue left-to-right.
 * Index 0 = FRONT (dequeue end, highlighted).
 * Last index = REAR (enqueue end).
 */
function renderQueue() {
    queueContainer.innerHTML = '';

    if (queue.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'queue-empty';
        empty.textContent = 'Queue is empty';
        queueContainer.appendChild(empty);
        return;
    }

    queue.forEach((val, i) => {
        const item = document.createElement('div');
        item.className = 'queue-item';
        item.setAttribute('role', 'listitem');
        item.textContent = val;
        if (i === 0) item.classList.add('queue-front'); // highlight front
        queueContainer.appendChild(item);
    });
}

enqueueBtn.addEventListener('click', () => {
    const raw = queueInput.value.trim();
    if (raw === '') {
        queueStatus.textContent = '⚠ Enter a value to enqueue.';
        return;
    }
    if (queue.length >= QUEUE_MAX) {
        queueStatus.textContent = `⚠ Queue is full (max ${QUEUE_MAX} items). Dequeue before adding.`;
        return;
    }
    const num = Number(raw);
    queue.push(num); // adds to rear (end of array)
    queueInput.value = '';
    queueInput.focus();
    queueStatus.textContent = `Enqueued ${num} at rear → queue size: ${queue.length}/${QUEUE_MAX}`;
    renderQueue();
});

dequeueBtn.addEventListener('click', () => {
    if (queue.length === 0) {
        queueStatus.textContent = '⚠ Queue is empty — nothing to dequeue!';
        return;
    }
    const val = queue.shift(); // removes from front (index 0) — O(n) for array, O(1) for real queue
    queueStatus.textContent = `Dequeued ${val} from front ← queue size: ${queue.length}/${QUEUE_MAX}`;
    renderQueue();
});

queueClearBtn.addEventListener('click', () => {
    if (queue.length === 0) {
        queueStatus.textContent = 'Queue is already empty.';
        return;
    }
    queue = [];
    queueStatus.textContent = 'Queue cleared.';
    renderQueue();
});

// Enter key enqueues
queueInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') enqueueBtn.click();
});

renderQueue();


// ==========================
// LINKED LIST SECTION
// ==========================

/**
 * A node in a singly linked list.
 * Each node stores a value and a `next` reference.
 * Unlike an array, linked list nodes do NOT need to be stored contiguously in memory.
 */
class ListNode {
    constructor(value) {
        this.value = value;
        this.next  = null; // null means this is the last node (tail)
    }
}

let listHead = null; // null = empty list

const llInput       = document.getElementById('linked-list-input');
const insertHeadBtn = document.getElementById('insert-head-btn');
const insertTailBtn = document.getElementById('insert-tail-btn');
const deleteHeadBtn = document.getElementById('delete-head-btn');
const deleteTailBtn = document.getElementById('delete-tail-btn');
const llClearBtn    = document.getElementById('ll-clear-btn');
const llContainer   = document.getElementById('linked-list-container');
const llStatus      = document.getElementById('ll-status');

function renderLinkedList() {
    llContainer.innerHTML = '';

    if (listHead === null) {
        const empty = document.createElement('p');
        empty.className = 'll-empty';
        empty.textContent = 'List is empty — insert a node to begin.';
        llContainer.appendChild(empty);
        return;
    }

    let current = listHead;
    while (current !== null) {
        const nodeEl = document.createElement('div');
        nodeEl.className = 'linked-node';
        nodeEl.setAttribute('role', 'listitem');

        // Arrow separator between nodes
        if (current !== listHead) {
            const arrow = document.createElement('span');
            arrow.className = 'll-arrow';
            arrow.textContent = '→';
            arrow.setAttribute('aria-hidden', 'true');
            nodeEl.appendChild(arrow);
        }

        const box = document.createElement('div');
        box.className = 'node-box';

        const valueEl = document.createElement('div');
        valueEl.className = 'node-value';
        valueEl.textContent = current.value;

        const ptrEl = document.createElement('div');
        ptrEl.className = 'node-ptr';
        ptrEl.textContent = current.next ? 'next' : 'null';

        box.appendChild(valueEl);
        box.appendChild(ptrEl);
        nodeEl.appendChild(box);
        llContainer.appendChild(nodeEl);

        current = current.next;
    }

    // Explicit NULL terminator so the user can see the list ends here
    const nullEl = document.createElement('span');
    nullEl.className = 'll-null';
    nullEl.textContent = '→ NULL';
    nullEl.setAttribute('aria-hidden', 'true');
    llContainer.appendChild(nullEl);
}

function getLLValue() {
    const raw = llInput.value.trim();
    if (raw === '') {
        llStatus.textContent = '⚠ Enter a value.';
        return null;
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
        llStatus.textContent = '⚠ Enter a valid number.';
        return null;
    }
    return n;
}

// Insert at head — O(1): just update the head pointer, no traversal
insertHeadBtn.addEventListener('click', () => {
    const val = getLLValue();
    if (val === null) return;
    const newNode  = new ListNode(val);
    newNode.next   = listHead; // point new node to old head
    listHead       = newNode;  // new node becomes the new head
    llInput.value  = '';
    llInput.focus();
    llStatus.textContent = `Inserted ${val} at head — O(1), no traversal needed.`;
    renderLinkedList();
});

// Insert at tail — O(n): must traverse to the last node
insertTailBtn.addEventListener('click', () => {
    const val = getLLValue();
    if (val === null) return;
    const newNode = new ListNode(val);
    if (listHead === null) {
        listHead = newNode;
        llStatus.textContent = `Inserted ${val} as the first (and only) node.`;
    } else {
        let cur = listHead;
        let steps = 1;
        while (cur.next !== null) { cur = cur.next; steps++; }
        cur.next = newNode;
        llStatus.textContent = `Inserted ${val} at tail — traversed ${steps} node${steps === 1 ? '' : 's'}.`;
    }
    llInput.value = '';
    llInput.focus();
    renderLinkedList();
});

// Delete head — O(1): just advance the head pointer
deleteHeadBtn.addEventListener('click', () => {
    if (listHead === null) {
        llStatus.textContent = '⚠ List is empty — nothing to delete!';
        return;
    }
    const val = listHead.value;
    listHead = listHead.next; // old head is now unreferenced (garbage collected)
    llStatus.textContent = `Deleted head (${val}). New head: ${listHead ? listHead.value : 'none (list is empty)'}.`;
    renderLinkedList();
});

// Delete tail — O(n): must traverse to the second-to-last node
deleteTailBtn.addEventListener('click', () => {
    if (listHead === null) {
        llStatus.textContent = '⚠ List is empty — nothing to delete!';
        return;
    }
    if (listHead.next === null) {
        // Only one node — deleting it empties the list
        const val = listHead.value;
        listHead = null;
        llStatus.textContent = `Deleted the only node (${val}). List is now empty.`;
        renderLinkedList();
        return;
    }
    // Traverse to the second-to-last node
    let cur = listHead;
    let steps = 1;
    while (cur.next.next !== null) { cur = cur.next; steps++; }
    const val = cur.next.value;
    cur.next = null; // sever the link — the old tail is now unreferenced
    llStatus.textContent = `Deleted tail (${val}) — traversed ${steps} node${steps === 1 ? '' : 's'}.`;
    renderLinkedList();
});

// Clear the entire list
llClearBtn.addEventListener('click', () => {
    if (listHead === null) {
        llStatus.textContent = 'List is already empty.';
        return;
    }
    listHead = null;
    llStatus.textContent = 'Linked list cleared.';
    renderLinkedList();
});

// Enter key on input inserts at tail
llInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') insertTailBtn.click();
});

renderLinkedList();
