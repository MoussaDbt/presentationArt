let w=1000
let h=800
let cnv
function setup() {
  cnv = createCanvas(w, h)
  centerCanvas();
  angleMode(DEGREES);
}






function centerCanvas() {
    var x = (windowWidth - w) * 0.5;
    var y = (windowHeight - h) * 0.5;
    cnv.position(x, y);
}

// detection de chevauchements entre les cercles et definition des limites de l'emboitement
function overlap (x,y,r) {
  if(x-r < 3 || x+r > width || y-r < height-(height/3) || y+r > height-3) return true;
  return circles.find(c => dist(c.x, c.y, x, y) <= c.r+r)
}

const minRadius = 13;
const maxRadius = 35;
const stepRadius = 1;
const steps = 1000000;
const circles = [];

// https://editor.p5js.org/thibpat/sketches/ZxZYBdaAU
// empilement de cercles en evitant les chevauchements mais en minimisant aussi la distance entre les perimetres des cercles 
function drawingCircles(){
  strokeWeight(3);
    for(let i=0; i<steps; i++) {
    const x = random(0,width);
    const y = random(0,height);
    for(let r=minRadius; r<=maxRadius; r+=stepRadius) {
      const col = overlap(x, y, r);
      if(col && r == minRadius) break;
      if(col) {
        r -= stepRadius;
        strokeWeight(3.4)
        fill(125,125,125)
        circle(x, y, r*2);
        circles.push({x, y, r});
        break;
      }
      
      }
  }
}

// genere un motif s'apparentant a un mur de brique avec alternance de carres et de rectangles
function SquareRec(){
  rec = false
  black= false
  
  i=0
  j=0
  h=random(25,35)
  w=random(60,70)
  while(j<=height){
    while(i<=width){
      if(rec==false){
        (black)?fill(0,0,0):fill(255,255,255);
        square(i,j,h)
        black=!black
        i=i+h
      }else{
        (black)?fill(0,0,0):fill(255,255,255);
        rect(i,j,w,h)
        black=!black
        i=i+w
      } 
    }
    i=0
    rec=!rec
    j=j+h
  }
  
}

// genere des grilles remplies de carres recursifs 
function recursiveSquare(){
  j=0
  while(j<width -35){
    espacement = random(50,100)
 
    NbrSquareX=Math.floor(random(0,4))
    i=0
    while (i<height){
      for(let k =0; k<NbrSquareX;k=k+1){
        square(j+(35*k),i,35)
        push()
        translate(j+(35*k),i)
        o=0
        p=0
        while(o<35){        // j=o
          while(p<35){    //i=p
            fill(0)

            stroke(255,255,255)
            strokeWeight(1.5)
            square(p,o, 35/3)
            p=p+35/3
          }
          p=0
          o=o+35/3
        }
        pop()
        push()
        strokeWeight(4)
        stroke(211,211,211) 
        noFill()
        square(j+(35*k),i,35)
        pop()

        
      }
      i=i+35
    }
     j=j+(NbrSquareX*35)+espacement
  
  }
  
}

// dessine des lignes horizontales avec une hauteur bien determine
function lines(){
  push()
  i=0
  j=0
  while (i<=height){
    strokeWeight(1);
    line(0,i,width,i)
    i+=20
  }
  pop()
}



function draw() {
  noLoop()
  background(255);
  lines()
  strokeWeight(1.5)
  drawingCircles()
  
  recursiveSquare()

  push()
  circle(200+random(400),250,350)
  canvas.getContext("2d").clip()
  push()
  translate(width/4,height/4)
  rotate(-45)
  translate(-width/4,-height/4)
  SquareRec()
  pop()
  pop()
  
}
