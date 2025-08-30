let board = [
    ['_', '_', '_'],
    ['_', '_', '_'],
    ['_', '_', '_']
];

let user = 'x';
let haveWinner = false;

while (true) {
    let boardStr = '\n' +
        board[0].join('  ') +
        '\n' +
        board[1].join('  ') +
        '\n' +
        board[2].join('  ') +
        '\n';

    // asking cordinates for x or o  when the game is going
    if (!haveWinner) {
        var row = +prompt('Write the row for ' + user + '\n' + boardStr);
        var column = +prompt('Write the column for ' + user + '\n' + boardStr);
    }


    // Giving up
    if (row === 911 || column === 911) {
        let message = 'The ' + user.toUpperCase() + ' player loses';
        alert(message);
        break;
    }

    // checking the thing when the game is going
    if (!haveWinner) {
        if (row <= 2 && column <= 2) {
            if (board[row][column] !== '_') {
                continue;
            }
        } else {
            continue;
        }
    }


    // adding x or o
    if (!haveWinner) {
        board[row][column] = user;
    }


    // checking the winner
    if (board[0][0] === user && board[0][1] === user && board[0][2] === user) { // 1st row 

        board[0][0] === user.toUpperCase();
        board[0][1] === user.toUpperCase();
        board[0][2] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[1][0] === user && board[1][1] === user && board[1][2] === user) { // 2nd row

        board[1][0] === user.toUpperCase();
        board[1][1] === user.toUpperCase();
        board[1][2] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[2][0] === user && board[2][1] === user && board[2][2] === user) { // 3rd row

        board[2][0] === user.toUpperCase();
        board[2][1] === user.toUpperCase();
        board[2][2] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[0][0] === user && board[1][0] === user && board[2][0] === user) { // 1st column

        board[0][0] === user.toUpperCase();
        board[1][0] === user.toUpperCase();
        board[2][0] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[0][1] === user && board[1][1] === user && board[2][1] === user) { // 2nd column

        board[0][1] === user.toUpperCase();
        board[1][1] === user.toUpperCase();
        board[2][1] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[0][2] === user && board[1][2] === user && board[2][2] === user) { // 3rd column

        board[0][2] === user.toUpperCase();
        board[1][2] === user.toUpperCase();
        board[2][2] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[0][0] === user && board[1][1] === user && board[2][2] === user) { // win like X

        board[0][0] === user.toUpperCase();
        board[1][1] === user.toUpperCase();
        board[2][2] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    } else if (board[0][2] === user && board[1][1] === user && board[2][0] === user) { // win like X
      
        board[0][2] === user.toUpperCase();
        board[1][1] === user.toUpperCase();
        board[2][0] === user.toUpperCase();

        if (haveWinner) {
            alert('The winner is ' + user.toUpperCase() + ' player' + '\n' + boardStr);
            break;
        } else {
            haveWinner = true;
            continue;
        }

    }


    // user change
    if (user === 'x') {
        user = 'o';
    } else if (user === 'o') {
        user = 'x';
    }

}

