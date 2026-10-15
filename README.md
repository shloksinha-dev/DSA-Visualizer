# 📊 DSA Visualizer

An interactive, web-based Data Structures and Algorithms visualizer built with pure HTML, CSS, and Vanilla JavaScript. This tool helps students and engineers understand how fundamental algorithms and data structures work through real-time, step-by-step animations.

No installation, build tools, or package managers required — open `index.html` and it works.

---

## ✨ Features

### 🔄 Sorting Algorithms
Step-by-step bar visualizations with colored states (comparing, key element, sorted):

| Algorithm | Best Case | Average Case | Worst Case | Space |
|---|---|---|---|---|
| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) |
| **Insertion Sort** | O(n) | O(n²) | O(n²) | O(1) |

**What you can do:**
- **Start** any of the three sorts on a randomly generated array
- **Pause** mid-animation and **Resume** when ready
- **Reset** at any time — works even during a running sort
- Drag the **Array Size** slider (8–50 elements) to choose complexity
- Drag the **Animation Speed** slider (30ms–1000ms) to slow down or speed up
- Watch live **Comparison** and **Swap/Move** counters update each step
- Read the **step-by-step status** explaining exactly what the algorithm is doing
- View **pseudocode** and **best/average/worst time complexity** in the sidebar

> **Bubble Sort includes early exit:** if no swaps occur in a full pass, sorting stops immediately — this is why its best case is O(n), not O(n²).

---

### 🔍 Searching Algorithms

| Algorithm | Best Case | Average Case | Worst Case | Space |
|---|---|---|---|---|
| **Linear Search** | O(1) | O(n) | O(n) | O(1) |
| **Binary Search** | O(1) | O(log n) | O(log n) | O(1) |

- Linear Search scans left-to-right on any array
- Binary Search automatically sorts the array first (required), then halves the search space each step

---

### 🧱 Stack (LIFO — Last In, First Out)

Like a pile of plates — you always add and remove from the top.

| Operation | Complexity |
|---|---|
| Push | O(1) |
| Pop | O(1) |

- Push a value onto the top; Pop removes the top
- Top item is visually highlighted
- Clear the entire stack at once
- Capacity limit: 12 items (with overflow warning)
- Underflow warning when popping from an empty stack

---

### 🏃 Queue (FIFO — First In, First Out)

Like a checkout line — the first person to join is the first to leave.

| Operation | Complexity |
|---|---|
| Enqueue | O(1) |
| Dequeue | O(n) |

- Enqueue adds to the rear; Dequeue removes from the front
- This array-backed implementation uses `Array.shift()` for dequeue, so remaining items are shifted and the operation takes O(n) time
- Front item is visually highlighted
- Clear the entire queue at once
- Capacity limit: 12 items

---

### 🔗 Singly Linked List

A chain of nodes where each node stores a value and a pointer to the next node. Unlike arrays, nodes are not stored contiguously in memory.

| Operation | Complexity |
|---|---|
| Insert Head | O(1) |
| Insert Tail | O(n) |
| Delete Head | O(1) |
| Delete Tail | O(n) |

- Insert at head or tail; Delete from head or tail
- Each node visually shows its value and its `next` pointer (`next` / `null`)
- NULL terminator always shown to illustrate the end of the list
- Status messages explain how many nodes were traversed for each O(n) operation

---

## 🚀 Getting Started

### Option 1 — Just open the file
Double-click `index.html` or drag it into any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2 — Local server (recommended for development)
```bash
# Using VS Code Live Server extension (recommended)
# Or using Python:
python -m http.server 8000
# Then open: http://localhost:8000

# Or using Node.js:
npx serve .
# Then open: http://localhost:3000
```

### Option 3 — Clone from GitHub
```bash
git clone https://github.com/shloksinhaofficial7-maker/DSA-Visualizer.git
cd DSA-Visualizer
# Open index.html in your browser
```

---

## 🖱️ How to Use the Controls

### Sorting
1. Click **Bubble Sort**, **Selection Sort**, or **Insertion Sort** to start
2. Click **⏸ Pause** to pause; click **▶ Resume** to continue
3. Click **⏹ Reset** at any time to stop and start fresh
4. Drag **Array Size** slider to change the number of elements (generates a new array)
5. Drag **Animation Speed** slider — move left for faster, right for slower

### Searching
1. Enter a number in the input field
2. Click **Linear Search** or **Binary Search**
3. Click **↺ New Array** to get a fresh unsorted array

### Stack / Queue
- Type a number and click the action button (or press **Enter**)
- Click **✕ Clear** to empty the structure

### Linked List
- Type a number and use the **Insert Head** / **Insert Tail** buttons (or press **Enter** for tail insert)
- Use **Delete Head** / **Delete Tail** / **✕ Clear** to remove nodes

---

## 🛠️ Project Structure

```text
DSA-Visualizer/
├── index.html    — Application layout, tabs, controls, visualization containers
├── style.css     — Dark theme, animations, responsive layout, component styles
├── script.js     — Algorithm logic, async animation loops, DOM updates
├── .gitignore    — Ignores local editor, OS, and tooling files
└── README.md     — Project documentation
```

---

## 💻 Tech Stack

- **HTML5** — Semantic markup, ARIA roles, accessible labels
- **CSS3** — Slate dark theme (`#020617`), CSS custom properties, flexbox/grid, responsive breakpoints, `prefers-reduced-motion` support
- **JavaScript (ES6+)** — `async/await` animation loops, Promise-based pause/resume, `Set` for sorted-state tracking, `class`-based linked list nodes

---

## 🎨 Design

- Dark slate color palette (`#020617` background, `#1e293b` cards)
- Inter font (text) + JetBrains Mono (code/values)
- Indigo/violet accent color for active states
- Color-coded bar states: **Blue** (unsorted), **Red** (comparing), **Orange** (key element), **Green** (sorted), **Amber** (found)
- Keyboard-accessible with visible focus indicators
- Responsive at 1100px, 768px, and 520px breakpoints

---

## 📸 Screenshot

To capture a screenshot for your portfolio:
1. Open `index.html` in Chrome
2. Start a sort and pause it mid-way (shows the colored comparison bars)
3. Press `F12` → DevTools → toggle device toolbar to 1280×800
4. Use `Ctrl+Shift+P` → "Capture screenshot" (or use the Windows Snipping Tool)

---

## 🗂️ Repository Description (suggested)

> Interactive DSA Visualizer — step-by-step animations of Bubble, Selection & Insertion Sort with pause/resume controls, and visual Stack, Queue & Linked List operations. Built with vanilla HTML, CSS & JavaScript.

**Suggested GitHub Topics:** `algorithms`, `data-structures`, `sorting`, `visualization`, `javascript`, `educational`, `vanilla-js`, `computer-science`

---

## 🔮 Possible Future Additions

- Merge Sort and Quick Sort (divide-and-conquer visualizations)
- Graph traversal (BFS and DFS)
- Binary Search Tree insertion and traversal
- Custom array input by the user
- Step-by-step mode (advance one operation at a time)
