// Base bidder data structure
let bids = [];

// DOM Elements that will be interacted with or named "classes" like in HTML for display purposes
const bidder1Input = document.getElementById('bidder1Input');
const bidder1Btn = document.getElementById('bidder1Btn');
const bidder2Input = document.getElementById('bidder2Input');
const bidder2Btn = document.getElementById('bidder2Btn');
const clearBtn = document.getElementById('clearBtn');
const historyList = document.getElementById('historyList');
const winnerName = document.getElementById('winnerName');
const winnerBid = document.getElementById('winnerBid');

// Event Listeners that are needed to trigger the main functions of the app
bidder1Btn.addEventListener('click', () => placeBid('Bidder 1', bidder1Input));
bidder2Btn.addEventListener('click', () => placeBid('Bidder 2', bidder2Input));
clearBtn.addEventListener('click', clearBids);

// Load bids from localStorage on page load
function loadBidsFromStorage() {
    const storedBids = localStorage.getItem('auctionBids'); //this is the key that is used to store the bids in localStorage, and this retrieves it when the page loads
    if (storedBids) {
        bids = JSON.parse(storedBids);
    }
}

// Save bids to localStorage so that the bid history is preserved even if the page is refreshed, and this is called whenever a new bid is placed or when the bids are cleared
function saveBidsToStorage() {
    localStorage.setItem('auctionBids', JSON.stringify(bids));
}

// Place Bid Function
function placeBid(bidderName, inputElement) {
    const bidAmount = parseFloat(inputElement.value); //parseFloat allows for decimal input and converts it to a number

    // Validation for the bid amount, checks if it's a number and greater than 0, and alerts the user if it is not
    if (!inputElement.value || isNaN(bidAmount) || bidAmount <= 0) {
        alert('Please enter a valid bid amount'); //nan is not a number, so this checks if the input is empty or not a number or less than or equal to 0
        return;
    }

    // Check if bid is greater than the last bid and alerts the user if it is not
    if (bids.length > 0) {
        const lastBid = bids[bids.length - 1].amount; // starts with the last bid in the array and checks the amount property
        if (bidAmount <= lastBid) {
            alert(`Bid must be greater than $${lastBid.toFixed(2)}`);
            return;
        }
    }

    

    // Add bid to history and timestamp
    bids.push({
        bidder: bidderName,
        amount: bidAmount,
        timestamp: new Date().toLocaleTimeString()
    }); // this pushed the new bid object into the bids array, with the bidder name, amount, and timestamp

    // Clear input obviously clears the input field
    inputElement.value = '';
    inputElement.focus();

    // Update display
    updateDisplay(); //this calls the function to update the display after a new bid is placed
    
    // Save bids to localStorage
    saveBidsToStorage();
}

// Clear Bids Function just so the button clears the bid history and resets the display
function clearBids() {
    if (bids.length === 0) {
        alert('No bids to clear');
        return;
    }

    if (confirm('Are you sure you want to clear all bids?')) {
        bids = [];
        bidder1Input.value = '';
        bidder2Input.value = '';
        // Remove from localStorage
        localStorage.removeItem('auctionBids'); //this removes the bids from localStorage when the clear button is clicked, ensuring that the bid history is cleared even if the page is refreshed
        // Clear display and reset to no bids state
        historyList.innerHTML = '<p class="empty-state">No bids yet</p>';
        winnerName.textContent = '-';
        winnerBid.textContent = '$0.00';
    }
}

// Update Display Function
function updateDisplay() {
    // Update history list
    if (bids.length === 0) {
        historyList.innerHTML = '<p class="empty-state">No bids yet</p>'; //place holder text when there are no bids, and adds a class for styling
    } else {
        historyList.innerHTML = bids
            .map((bid) => `<p>${bid.bidder}: $${bid.amount.toFixed(2)} (${bid.timestamp})</p>`)
            .join(''); //maps through the bids array and creates a string of HTML for each bid, showing the bidder name, amount, and timestamp, and then joins them together to display in the history list
    }

    // Update highest bidder
    if (bids.length === 0) {
        winnerName.textContent = '-';
        winnerBid.textContent = '$0.00';
    } else {
        const highest = bids.reduce((prev, current) =>
            prev.amount > current.amount ? prev : current
        );
        
        // Check for tie - if there are multiple bids with the same highest amount
        const tiedBids = bids.filter(bid => bid.amount === highest.amount); //classing the tiedBids variable to filter through the bids array and return an array of bids that have the same amount as the highest bid
        
        if (tiedBids.length > 1) {
            // Handle tie case
            const tiedBidders = tiedBids.map(bid => bid.bidder).join(' & '); //maps through the tiedBids array and creates a string of bidder names separated by ' & '
            winnerName.textContent = `TIE: ${tiedBidders}`; //sets the winnerName text content to show that there is a tie and lists the tied bidders
            winnerBid.textContent = `$${highest.amount.toFixed(2)}`; //sets the winnerBid text content to show the amount of the highest bid, even in a tie situation
        } else {
            // No tie - normal case
            winnerName.textContent = highest.bidder; //ignores the tie case and just shows the highest bidder's name if there is no tie
            winnerBid.textContent = `$${highest.amount.toFixed(2)}`;
        }
    }
}


loadBidsFromStorage(); //this calls the function to load the bids from localStorage when the page loads, so that the bid history is preserved even if the page is refreshed
updateDisplay();
console.log('Auction app initialized');