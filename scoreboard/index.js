const homeBoard = document.getElementById('home-board');
let homeCount = 0;

const guestBoard = document.getElementById('guest-board');
let guestCount = 0;

const homeBtnOne = () => {
    homeCount++
    homeBoard.textContent = homeCount;
}

const homeBtnTwo = () => {
    homeCount += 2
    homeBoard.textContent = homeCount;
}

const homeBtnThree = () => {
    homeCount += 3
    homeBoard.textContent = homeCount;
}

const guestBtnOne = () => {
    guestCount++
    guestBoard.textContent = guestCount;
}

const guestBtnTwo = () => {
    guestCount += 2
    guestBoard.textContent = guestCount;
}

const guestBtnThree = () => {
    guestCount += 3
    guestBoard.textContent = guestCount;
}