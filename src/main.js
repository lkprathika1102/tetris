import { Board } from './Board.js';
import { Piece } from './Piece.js';
import { Renderer } from './Renderer.js';
import { dropInterval } from './constants.js';



const canvas = document.getElementById('c');
const board = new Board();
const renderer = new Renderer(canvas);

let peice = null;
let lastTime = 0;
let dropCounter = 0;


function spawn() {
 peice = new Piece();
 if (board.colide(peice)) {
  board.reset();
 }


  
}

function drop() {
 peice.y++;
 if (board.colide(peice)) {
  peice.y--;
  board.merge(peice);
  board.clearlines();
  spawn();
 }
 dropCounter = 0;
}

function hardDrop() {
 while (!board.colide(peice)) {
  peice.y++;
 }
 peice.y--;
 board.merge(peice);
 board.clearlines();
 spawn();
 dropCounter = 0;
}



document.addEventListener('keydown', e => {
 if (!peice) return;

  
 if (e.keyCode === 37) { peice.x--; if (board.colide(peice)) peice.x++; }
 else if (e.keyCode === 39) { peice.x++; if (board.colide(peice)) peice.x--; }
 else if (e.keyCode === 40) { drop(); }
 else if (e.keyCode === 38) {
   
  let old = peice.shape;
  peice.shape = peice.rotate();
  if (board.colide(peice)) peice.shape = old;
   
 }
 else if (e.keyCode === 32) { hardDrop(); }
});




// needs more work//



function update(time = 0) {
 let dt = time - lastTime;
 lastTime = time;
 dropCounter += dt;
 if (dropCounter > dropInterval) {
  drop();
 }


  
 renderer.draw(board, peice);
 requestAnimationFrame(update);
}

spawn();
update();
