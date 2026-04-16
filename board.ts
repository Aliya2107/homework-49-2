const whiteCell = '  ';
const blackCell = '██';

let board = '';

for (let i = 0; i < 8; i++) {
  let line = '';

  for (let j = 0; j < 8; j++) {
    if ((i + j) % 2 === 0) {
      line += whiteCell;
    } else {
      line += blackCell;
    }
  }

  board += line + '\n';
}


console.log(board);