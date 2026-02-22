// ============================================
// JAVASCRIPT BASICS - Learning Web Programming
// ============================================

// This file demonstrates fundamental JavaScript concepts:
// - Variables and data types
// - Functions
// - Event listeners
// - DOM manipulation
// - Array methods

console.log('🚀 JavaScript is loaded! Open the console (F12) to see this message.');

// ============================================
// 1. COUNTER FUNCTIONALITY
// ============================================

// Variable to store the counter value
let counter = 0;

// Get references to HTML elements using their IDs
const counterDisplay = document.getElementById('counterDisplay');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');

// Function to update the counter display
function updateCounter() {
    counterDisplay.textContent = counter;
    console.log('Counter updated to:', counter);
}

// Event listener for increase button
increaseBtn.addEventListener('click', function() {
    counter++; // Increment counter by 1
    updateCounter();
    console.log('Increased button clicked!');
});

// Event listener for decrease button
decreaseBtn.addEventListener('click', function() {
    counter--; // Decrement counter by 1
    updateCounter();
    console.log('Decreased button clicked!');
});

// Event listener for reset button
resetBtn.addEventListener('click', function() {
    counter = 0; // Reset counter to 0
    updateCounter();
    console.log('Reset button clicked!');
});

// ============================================
// 2. BACKGROUND COLOR CHANGER
// ============================================

const colorBtn = document.getElementById('colorBtn');
const colorInfo = document.getElementById('colorInfo');

// Array of colors to cycle through
const colors = [
    { name: 'Default', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { name: 'Ocean', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { name: 'Sunset', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { name: 'Forest', value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { name: 'Purple', value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
    { name: 'Dark', value: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)' }
];

let currentColorIndex = 0;

colorBtn.addEventListener('click', function() {
    // Move to next color, wrap around if at end
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    
    // Apply the color to the body
    document.body.style.background = colors[currentColorIndex].value;
    
    // Update the info text
    colorInfo.textContent = `Current color: ${colors[currentColorIndex].name}`;
    
    console.log('Color changed to:', colors[currentColorIndex].name);
});

// ============================================
// 3. INTERACTIVE FORM
// ============================================

const nameForm = document.getElementById('nameForm');
const nameInput = document.getElementById('nameInput');
const greetingMessage = document.getElementById('greetingMessage');

// Handle form submission
nameForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page reload
    
    // Get the value from the input field
    const userName = nameInput.value.trim();
    
    // Check if name is not empty
    if (userName) {
        // Create a personalized greeting
        greetingMessage.textContent = `Hello, ${userName}! 👋 Welcome to web programming!`;
        greetingMessage.classList.add('show');
        
        // Clear the input
        nameInput.value = '';
        
        console.log('Form submitted with name:', userName);
    } else {
        alert('Please enter your name!');
    }
});

// ============================================
// 4. DYNAMIC LIST
// ============================================

const listInput = document.getElementById('listInput');
const addBtn = document.getElementById('addBtn');
const itemList = document.getElementById('itemList');

// Array to store list items
let items = [];

// Function to render the list
function renderList() {
    // Clear the current list
    itemList.innerHTML = '';
    
    // Create a list item for each item in the array
    items.forEach(function(item, index) {
        const listItem = document.createElement('li');
        
        // Create span for the text
        const itemText = document.createElement('span');
        itemText.textContent = item;
        
        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        
        // Add click event to delete button
        deleteBtn.addEventListener('click', function() {
            // Remove item from array
            items.splice(index, 1);
            // Re-render the list
            renderList();
            console.log('Item deleted:', item);
        });
        
        // Append elements to list item
        listItem.appendChild(itemText);
        listItem.appendChild(deleteBtn);
        
        // Append list item to the list
        itemList.appendChild(listItem);
    });
    
    console.log('List rendered. Items:', items);
}

// Add button click handler
addBtn.addEventListener('click', function() {
    const newItem = listInput.value.trim();
    
    if (newItem) {
        // Add item to array
        items.push(newItem);
        // Clear input
        listInput.value = '';
        // Re-render list
        renderList();
        console.log('Item added:', newItem);
    } else {
        alert('Please enter an item!');
    }
});

// Allow adding items by pressing Enter key
listInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addBtn.click(); // Trigger the add button click
    }
});

// ============================================
// BONUS: Console Messages for Learning
// ============================================

console.log('💡 Tips for learning:');
console.log('1. Try modifying the counter values');
console.log('2. Add more colors to the colors array');
console.log('3. Change the greeting message format');
console.log('4. Add more features to the list (like editing items)');
console.log('5. Experiment with CSS variables in styles.css');

// Display current page info
console.log('📄 Page loaded successfully!');
console.log('Current URL:', window.location.href);
console.log('Window width:', window.innerWidth, 'px');
