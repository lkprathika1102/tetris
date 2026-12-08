import { cols, rws } from './constants.js';


export class Renderer {
 constructor(canvas) {
  this.canvas = canvas;
  this.ctx = canvas.getContext('2d');
  this.resize();
   
  window.addEventListener('resize', () => this.resize());
 }


  
 resize() {
  this.canvas.width = window.innerWidth;
  this.canvas.height = window.innerHeight;
   
 }

 draw(board, peice) {
  this.ctx.fillStyle = '#000';


   
  this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);



   
  let cellWidth = this.canvas.width / cols;
  let cellHeight = this.canvas.height / rws;

   
  for (let r = 0; r < rws; r++) {
   for (let c = 0; c < cols; c++) {
    if (board.grid[r][c]) {
      
     this.ctx.fillStyle = board.grid[r][c];
      
     this.ctx.fillRect(c * cellWidth, r * cellHeight, cellWidth, cellHeight);
    }
   }
  }

  if (peice) {
   this.ctx.fillStyle = peice.color;
   for (let r = 0; r < peice.shape.length; r++) {
     
    for (let c = 0; c < peice.shape[r].length; c++) {
     if (peice.shape[r][c]) {
       
      this.ctx.fillRect((peice.x + c) * cellWidth, (peice.y + r) * cellHeight, cellWidth, cellHeight);
     }
    }
   }
  }





   

  this.ctx.fillStyle = '#FFF';
  this.ctx.font = '24px sans-serif';
  this.ctx.textAlign = 'right';
   
  this.ctx.fillText(board.score, this.canvas.width - 20, 40);
 }
}
