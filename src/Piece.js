import { shapes, colors, cols } from './constants.js';



export class Piece {
 constructor() {
   
  let id = Math.floor(Math.random() * shapes.length);
  this.shape = shapes[id];
   
  this.color = colors[Math.floor(Math.random() * colors.length)];
  this.x = Math.floor((cols - this.shape[0].length) / 2);
  this.y = 0;
 }



  
 rotate() {
  let s = this.shape;
  return s[0].map((_, i) => s.map(row => row[i]).reverse());
 }
}
