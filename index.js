
// Defining 
let homeCount = 0
let homeRes = document.getElementById("home-res")

let guestCount = 0
let guestRes = document.getElementById("guest-res")

// Home Functions
function addOneHome() {
    homeCount += 1
    homeRes.textContent = homeCount
}

function addTwoHome() {
    homeCount += 2
    homeRes.textContent = homeCount
}

function addThreeHome() {
    homeCount += 3
    homeRes.textContent = homeCount
}

// Guest Functions
function addOneGuest() {
    guestCount += 1
    guestRes.textContent = guestCount
}

function addTwoGuest() {
    guestCount += 2
    guestRes.textContent = guestCount
}

function addThreeGuest() {
    guestCount += 3
    guestRes.textContent = guestCount
}

// New Game
function newGame() {
    guestCount = 0
    homeCount = 0
    guestRes.textContent = guestCount
    homeRes.textContent = homeCount
}