import { cols, rws } from './constants.js';


export class Board {
 constructor() {
  this.grid = Array(rws).fill().map(() => Array(cols).fill(0));
  this.score = 0;
 }

  
 reset() {

   
  this.grid = Array(rws).fill().map(() => Array(cols).fill(0));
  this.score = 0;
 }

 colide(peice) {
   
  for (let r = 0; r < peice.shape.length; r++) {
    for (let c = 0; c < peice.shape[r].length; c++) {
     if (peice.shape[r][c]) {
      let newX = peice.x + c;
   let newY = peice.y + r;

       
      if (newX < 0 || newX >= cols || newY >= rws) return true;
    if (newY >= 0 && this.grid[newY][newX]) return true;
     }


//---------//
      
    }
  }
  return false;
 }


  
 merge(peice) {
  for (let r = 0; r < peice.shape.length; r++) {
  for (let c = 0; c < peice.shape[r].length; c++) {
   if (peice.shape[r][c]) {
    this.grid[peice.y + r][peice.x + c] = peice.color;
   }
  }
  }
 }


  
 clearlines() {
   
   for (let r = rws - 1; r >= 0; r--) {
    if (this.grid[r].every(val => val !== 0)) {
      
     this.grid.splice(r, 1);
     this.grid.unshift(Array(cols).fill(0));
     this.score += 100;
     r++;
    }
   }
 }
}
