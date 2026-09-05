let array = [100, 200, 150, 250, 80];

let container =
    document.getElementById("array-container");

let generateButton =
    document.getElementById("generate-btn");

let bubbleButton =
    document.getElementById("bubble-btn");

let selectionButton =
    document.getElementById("selection-btn");

let insertionButton =
    document.getElementById("insertion-btn");

let resetButton =
    document.getElementById("reset-btn");

let searchInput =
    document.getElementById("search-input");

let linearButton =
    document.getElementById("linear-btn");

let binaryButton =
    document.getElementById("binary-btn");

let statusText =
    document.getElementById("status");


// ==========================
// SPEED CONTROL
// ==========================

let animationSpeed = 250;

let speedControl =
    document.getElementById("speed-control");

let speedDisplay =
    document.getElementById("speed-display");


speedControl.addEventListener(
    "input",
    function () {

        animationSpeed =
            Number(speedControl.value);

        speedDisplay.textContent =
            "Speed: " +
            animationSpeed +
            " ms";
    }
);


function sleep(ms) {

    return new Promise(resolve =>
        setTimeout(resolve, ms)
    );
}


// ==========================
// COMPLEXITY
// ==========================

let algorithmName =
    document.getElementById(
        "algorithm-name"
    );

let algorithmDescription =
    document.getElementById(
        "algorithm-description"
    );

let timeComplexity =
    document.getElementById(
        "time-complexity"
    );

let spaceComplexity =
    document.getElementById(
        "space-complexity"
    );


function showComplexity(
    name,
    time,
    space,
    description
) {

    algorithmName.textContent =
        name;

    algorithmDescription.textContent =
        description;

    timeComplexity.textContent =
        time;

    spaceComplexity.textContent =
        space;
}


// ==========================
// DISPLAY ARRAY
// ==========================

function displayArray(
    highlight1 = -1,
    highlight2 = -1,
    sortedFrom = -1,
    foundIndex = -1
) {

    container.innerHTML = "";

    for (
        let i = 0;
        i < array.length;
        i++
    ) {

        let bar =
            document.createElement("div");

        bar.className = "bar";

        bar.style.height =
            array[i] + "px";


        if (
            sortedFrom >= 0 &&
            i >= sortedFrom
        ) {

            bar.style.backgroundColor =
                "green";
        }


        if (
            i === highlight1 ||
            i === highlight2
        ) {

            bar.style.backgroundColor =
                "red";
        }


        if (i === foundIndex) {

            bar.style.backgroundColor =
                "orange";
        }


        container.appendChild(bar);
    }
}


// ==========================
// GENERATE ARRAY
// ==========================

function generateArray() {

    array = [];

    for (
        let i = 0;
        i < 10;
        i++
    ) {

        let randomValue =
            Math.floor(
                Math.random() * 300
            ) + 50;

        array.push(randomValue);
    }


    statusText.textContent = "";


    showComplexity(
        "Select an algorithm",
        "-",
        "-",
        "Choose an algorithm to visualize its execution."
    );


    displayArray();
}


// ==========================
// RESET
// ==========================

function resetArray() {

    array = [
        100,
        200,
        150,
        250,
        80
    ];


    statusText.textContent = "";


    showComplexity(
        "Select an algorithm",
        "-",
        "-",
        "Choose an algorithm to visualize its execution."
    );


    displayArray();
}


// ==========================
// DISABLE BUTTONS
// ==========================

function disableButtons() {

    generateButton.disabled = true;

    bubbleButton.disabled = true;

    selectionButton.disabled = true;

    insertionButton.disabled = true;

    resetButton.disabled = true;

    linearButton.disabled = true;

    binaryButton.disabled = true;


    pushButton.disabled = true;

    popButton.disabled = true;


    enqueueButton.disabled = true;

    dequeueButton.disabled = true;


    insertHeadButton.disabled = true;

    insertTailButton.disabled = true;

    deleteHeadButton.disabled = true;

    deleteTailButton.disabled = true;
}


// ==========================
// ENABLE BUTTONS
// ==========================

function enableButtons() {

    generateButton.disabled = false;

    bubbleButton.disabled = false;

    selectionButton.disabled = false;

    insertionButton.disabled = false;

    resetButton.disabled = false;

    linearButton.disabled = false;

    binaryButton.disabled = false;


    pushButton.disabled = false;

    popButton.disabled = false;


    enqueueButton.disabled = false;

    dequeueButton.disabled = false;


    insertHeadButton.disabled = false;

    insertTailButton.disabled = false;

    deleteHeadButton.disabled = false;

    deleteTailButton.disabled = false;
}


// ==========================
// BUBBLE SORT
// ==========================

async function bubbleSort() {

    disableButtons();


    showComplexity(
        "Bubble Sort",
        "O(n²)",
        "O(1)",
        "Repeatedly compares adjacent elements and swaps them when they are in the wrong order."
    );


    for (
        let i = 0;
        i < array.length;
        i++
    ) {

        for (
            let j = 0;
            j < array.length - i - 1;
            j++
        ) {

            displayArray(
                j,
                j + 1,
                array.length - i
            );


            await sleep(
                animationSpeed
            );


            if (
                array[j] >
                array[j + 1]
            ) {

                let temp =
                    array[j];

                array[j] =
                    array[j + 1];

                array[j + 1] =
                    temp;


                displayArray(
                    j,
                    j + 1,
                    array.length - i
                );


                await sleep(
                    animationSpeed
                );
            }
        }


        displayArray(
            -1,
            -1,
            array.length - i - 1
        );


        await sleep(
            animationSpeed
        );
    }


    displayArray(
        -1,
        -1,
        0
    );


    enableButtons();
}


// ==========================
// SELECTION SORT
// ==========================

async function selectionSort() {

    disableButtons();


    showComplexity(
        "Selection Sort",
        "O(n²)",
        "O(1)",
        "Finds the smallest element and places it in its correct position."
    );


    for (
        let i = 0;
        i < array.length - 1;
        i++
    ) {

        let minIndex = i;


        for (
            let j = i + 1;
            j < array.length;
            j++
        ) {

            displayArray(
                minIndex,
                j,
                i
            );


            await sleep(
                animationSpeed
            );


            if (
                array[j] <
                array[minIndex]
            ) {

                minIndex = j;


                displayArray(
                    minIndex,
                    j,
                    i
                );


                await sleep(
                    animationSpeed
                );
            }
        }


        if (
            minIndex !== i
        ) {

            let temp =
                array[i];

            array[i] =
                array[minIndex];

            array[minIndex] =
                temp;


            displayArray(
                i,
                minIndex,
                i
            );


            await sleep(
                animationSpeed
            );
        }


        displayArray(
            -1,
            -1,
            i + 1
        );


        await sleep(
            animationSpeed
        );
    }


    displayArray(
        -1,
        -1,
        0
    );


    enableButtons();
}


// ==========================
// INSERTION SORT
// ==========================

async function insertionSort() {

    disableButtons();


    showComplexity(
        "Insertion Sort",
        "O(n²)",
        "O(1)",
        "Builds the sorted portion of the array by inserting each element into its correct position."
    );


    for (
        let i = 1;
        i < array.length;
        i++
    ) {

        let key =
            array[i];

        let j =
            i - 1;


        displayArray(
            i,
            j,
            i
        );


        await sleep(
            animationSpeed
        );


        while (
            j >= 0 &&
            array[j] > key
        ) {

            array[j + 1] =
                array[j];


            displayArray(
                j,
                j + 1,
                i
            );


            await sleep(
                animationSpeed
            );


            j--;
        }


        array[j + 1] =
            key;


        displayArray(
            j + 1,
            i,
            i
        );


        await sleep(
            animationSpeed
        );
    }


    displayArray(
        -1,
        -1,
        0
    );


    enableButtons();
}


// ==========================
// LINEAR SEARCH
// ==========================

async function linearSearch() {

    let target =
        Number(searchInput.value);


    if (
        searchInput.value === ""
    ) {

        statusText.textContent =
            "Enter a value to search.";

        return;
    }


    disableButtons();


    showComplexity(
        "Linear Search",
        "O(n)",
        "O(1)",
        "Checks each element one by one until the target value is found."
    );


    statusText.textContent =
        "Searching...";


    for (
        let i = 0;
        i < array.length;
        i++
    ) {

        displayArray(i);


        await sleep(
            animationSpeed
        );


        if (
            array[i] === target
        ) {

            displayArray(
                -1,
                -1,
                -1,
                i
            );


            statusText.textContent =
                "Found " +
                target +
                " at index " +
                i;


            enableButtons();

            return;
        }
    }


    displayArray();


    statusText.textContent =
        target +
        " was not found.";


    enableButtons();
}


// ==========================
// BINARY SEARCH
// ==========================

async function binarySearch() {

    let target =
        Number(searchInput.value);


    if (
        searchInput.value === ""
    ) {

        statusText.textContent =
            "Enter a value to search.";

        return;
    }


    disableButtons();


    showComplexity(
        "Binary Search",
        "O(log n)",
        "O(1)",
        "Repeatedly divides the sorted array in half to efficiently locate the target."
    );


    array.sort(
        (a, b) => a - b
    );


    displayArray();


    await sleep(
        animationSpeed
    );


    let left = 0;

    let right =
        array.length - 1;


    while (
        left <= right
    ) {

        let middle =
            Math.floor(
                (left + right) / 2
            );


        displayArray(
            left,
            right
        );


        await sleep(
            animationSpeed
        );


        if (
            array[middle] === target
        ) {

            displayArray(
                -1,
                -1,
                -1,
                middle
            );


            statusText.textContent =
                "Found " +
                target +
                " at index " +
                middle;


            enableButtons();

            return;
        }


        if (
            array[middle] < target
        ) {

            left =
                middle + 1;

        } else {

            right =
                middle - 1;
        }
    }


    displayArray();


    statusText.textContent =
        target +
        " was not found.";


    enableButtons();
}


// ==========================
// STACK
// ==========================

let stack = [];


let stackInput =
    document.getElementById(
        "stack-input"
    );


let pushButton =
    document.getElementById(
        "push-btn"
    );


let popButton =
    document.getElementById(
        "pop-btn"
    );


let stackContainer =
    document.getElementById(
        "stack-container"
    );


// ==========================
// DISPLAY STACK
// ==========================

function displayStack() {

    stackContainer.innerHTML = "";


    for (
        let i = 0;
        i < stack.length;
        i++
    ) {

        let item =
            document.createElement(
                "div"
            );


        item.className =
            "stack-item";


        item.textContent =
            stack[i];


        stackContainer.appendChild(
            item
        );
    }
}


// ==========================
// PUSH
// ==========================

function pushStack() {

    if (
        stackInput.value === ""
    ) {
        return;
    }


    let value =
        Number(
            stackInput.value
        );


    stack.push(value);


    stackInput.value = "";


    displayStack();
}


// ==========================
// POP
// ==========================

function popStack() {

    if (
        stack.length === 0
    ) {
        return;
    }


    stack.pop();


    displayStack();
}


// ==========================
// QUEUE
// ==========================

let queue = [];


let queueInput =
    document.getElementById(
        "queue-input"
    );


let enqueueButton =
    document.getElementById(
        "enqueue-btn"
    );


let dequeueButton =
    document.getElementById(
        "dequeue-btn"
    );


let queueContainer =
    document.getElementById(
        "queue-container"
    );


// ==========================
// DISPLAY QUEUE
// ==========================

function displayQueue() {

    queueContainer.innerHTML = "";


    for (
        let i = 0;
        i < queue.length;
        i++
    ) {

        let item =
            document.createElement(
                "div"
            );


        item.className =
            "queue-item";


        item.textContent =
            queue[i];


        queueContainer.appendChild(
            item
        );
    }
}


// ==========================
// ENQUEUE
// ==========================

function enqueue() {

    if (
        queueInput.value === ""
    ) {
        return;
    }


    let value =
        Number(
            queueInput.value
        );


    queue.push(value);


    queueInput.value = "";


    displayQueue();
}


// ==========================
// DEQUEUE
// ==========================

function dequeue() {

    if (
        queue.length === 0
    ) {
        return;
    }


    queue.shift();


    displayQueue();
}


// ==========================
// LINKED LIST
// ==========================

class Node {

    constructor(value) {

        this.value = value;

        this.next = null;
    }
}


let head = null;


let linkedListInput =
    document.getElementById(
        "linked-list-input"
    );


let insertHeadButton =
    document.getElementById(
        "insert-head-btn"
    );


let insertTailButton =
    document.getElementById(
        "insert-tail-btn"
    );


let deleteHeadButton =
    document.getElementById(
        "delete-head-btn"
    );


let deleteTailButton =
    document.getElementById(
        "delete-tail-btn"
    );


let linkedListContainer =
    document.getElementById(
        "linked-list-container"
    );


// ==========================
// DISPLAY LINKED LIST
// ==========================

function displayLinkedList() {

    linkedListContainer.innerHTML = "";


    let current = head;


    while (
        current !== null
    ) {

        let node =
            document.createElement(
                "div"
            );


        node.className =
            "linked-node";


        let value =
            document.createElement(
                "div"
            );


        value.className =
            "node-value";


        value.textContent =
            current.value;


        node.appendChild(value);


        let arrow =
            document.createElement(
                "span"
            );


        arrow.className =
            "arrow";


        arrow.textContent =
            "→";


        node.appendChild(arrow);


        linkedListContainer.appendChild(
            node
        );


        current =
            current.next;
    }


    if (
        head !== null
    ) {

        let end =
            document.createElement(
                "span"
            );


        end.className =
            "arrow";


        end.textContent =
            "NULL";


        linkedListContainer.appendChild(
            end
        );
    }
}


// ==========================
// INSERT HEAD
// ==========================

function insertHead() {

    if (
        linkedListInput.value === ""
    ) {
        return;
    }


    let value =
        Number(
            linkedListInput.value
        );


    let newNode =
        new Node(value);


    newNode.next =
        head;


    head =
        newNode;


    linkedListInput.value = "";


    displayLinkedList();
}


// ==========================
// INSERT TAIL
// ==========================

function insertTail() {

    if (
        linkedListInput.value === ""
    ) {
        return;
    }


    let value =
        Number(
            linkedListInput.value
        );


    let newNode =
        new Node(value);


    if (
        head === null
    ) {

        head =
            newNode;

    } else {

        let current =
            head;


        while (
            current.next !== null
        ) {

            current =
                current.next;
        }


        current.next =
            newNode;
    }


    linkedListInput.value = "";


    displayLinkedList();
}


// ==========================
// DELETE HEAD
// ==========================

function deleteHead() {

    if (
        head === null
    ) {
        return;
    }


    head =
        head.next;


    displayLinkedList();
}


// ==========================
// DELETE TAIL
// ==========================

function deleteTail() {

    if (
        head === null
    ) {
        return;
    }


    if (
        head.next === null
    ) {

        head = null;


        displayLinkedList();

        return;
    }


    let current =
        head;


    while (
        current.next.next !== null
    ) {

        current =
            current.next;
    }


    current.next =
        null;


    displayLinkedList();
}


// ==========================
// BUTTON EVENTS
// ==========================

generateButton.addEventListener(
    "click",
    generateArray
);


bubbleButton.addEventListener(
    "click",
    bubbleSort
);


selectionButton.addEventListener(
    "click",
    selectionSort
);


insertionButton.addEventListener(
    "click",
    insertionSort
);


resetButton.addEventListener(
    "click",
    resetArray
);


linearButton.addEventListener(
    "click",
    linearSearch
);


binaryButton.addEventListener(
    "click",
    binarySearch
);


pushButton.addEventListener(
    "click",
    pushStack
);


popButton.addEventListener(
    "click",
    popStack
);


enqueueButton.addEventListener(
    "click",
    enqueue
);


dequeueButton.addEventListener(
    "click",
    dequeue
);


insertHeadButton.addEventListener(
    "click",
    insertHead
);


insertTailButton.addEventListener(
    "click",
    insertTail
);


deleteHeadButton.addEventListener(
    "click",
    deleteHead
);


deleteTailButton.addEventListener(
    "click",
    deleteTail
);


// ==========================
// INITIAL DISPLAY
// ==========================

displayArray();

displayStack();

displayQueue();

displayLinkedList();