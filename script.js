let board=[]
let size=4
let score=0
let highScore = localStorage.getItem("highScore") || 0

const boardDiv=document.getElementById("board")
const scoreSpan=document.getElementById("score")

function startGame(){

board=[]

for(let i=0;i<size;i++){
board[i]=[]
for(let j=0;j<size;j++){
board[i][j]=0
}
}

addTile()
addTile()

dailyChallenge()
drawBoard()

}

function drawBoard(){

boardDiv.innerHTML=""

for(let i=0;i<size;i++){
for(let j=0;j<size;j++){

let tile=document.createElement("div")

tile.className="tile tile-"+board[i][j]

tile.innerText=board[i][j]==0?"":board[i][j]

boardDiv.appendChild(tile)

}
}

scoreSpan.innerText=score
document.getElementById("highScore").innerText=highScore

checkAchievements()

}

function addTile(){

let empty=[]

for(let i=0;i<size;i++){
for(let j=0;j<size;j++){

if(board[i][j]==0){
empty.push({x:i,y:j})
}

}
}

if(empty.length==0) return

let spot=empty[Math.floor(Math.random()*empty.length)]

board[spot.x][spot.y]=Math.random()<0.9?2:4

}

function slide(row){

row=row.filter(v=>v)

for(let i=0;i<row.length-1;i++){

if(row[i]==row[i+1]){

row[i]*=2
score+=row[i]

document.getElementById("mergeSound").play()

row[i+1]=0

}

}

row=row.filter(v=>v)

while(row.length<size){
row.push(0)
}

return row

}

function moveLeft(){
for(let i=0;i<size;i++){
board[i]=slide(board[i])
}
}

function reverse(){
for(let i=0;i<size;i++){
board[i].reverse()
}
}

function rotate(){

let newBoard=[]

for(let i=0;i<size;i++){
newBoard[i]=[]
for(let j=0;j<size;j++){
newBoard[i][j]=board[j][i]
}
}

board=newBoard

}

function move(dir){

let old=JSON.stringify(board)

if(dir=="left") moveLeft()

if(dir=="right"){
reverse()
moveLeft()
reverse()
}

if(dir=="up"){
rotate()
moveLeft()
rotate()
}

if(dir=="down"){
rotate()
reverse()
moveLeft()
reverse()
rotate()
}

if(old!=JSON.stringify(board)){

addTile()
drawBoard()

if(score>highScore){
highScore=score
localStorage.setItem("highScore",highScore)
}

checkGame()

}

}

document.addEventListener("keydown",(e)=>{

if(e.key=="ArrowLeft") move("left")
if(e.key=="ArrowRight") move("right")
if(e.key=="ArrowUp") move("up")
if(e.key=="ArrowDown") move("down")

})

let startX,startY

boardDiv.addEventListener("touchstart",(e)=>{
startX=e.touches[0].clientX
startY=e.touches[0].clientY
})

boardDiv.addEventListener("touchend",(e)=>{

let dx=e.changedTouches[0].clientX-startX
let dy=e.changedTouches[0].clientY-startY

if(Math.abs(dx)>Math.abs(dy)){

if(dx>0) move("right")
else move("left")

}else{

if(dy>0) move("down")
else move("up")

}

})

function checkGame(){

for(let i=0;i<size;i++){
for(let j=0;j<size;j++){

if(board[i][j]==0) return

if(j<3 && board[i][j]==board[i][j+1]) return
if(i<3 && board[i][j]==board[i+1][j]) return

}
}

document.getElementById("game-over").classList.remove("hidden")
document.getElementById("loseSound").play()

saveLeaderboard()

}

function restartGame(){

score=0
document.getElementById("game-over").classList.add("hidden")

startGame()

}

function toggleTheme(){
document.body.classList.toggle("dark")
}

function shareScore(){

let text="I scored "+score+" in 2048!"

if(navigator.share){

navigator.share({
title:"2048 Challenge",
text:text,
url:window.location.href
})

}else{

alert(text)

}

}

function dailyChallenge(){

let today=new Date().toDateString()
let last=localStorage.getItem("lastPlay")

if(today!=last){

alert("🔥 Daily Challenge: Reach 1024 today!")

localStorage.setItem("lastPlay",today)

}

}

function checkAchievements(){

let a=document.getElementById("achievements")

if(score>=512){
a.innerHTML="🏅 Achievement: 512 Master"
}

if(score>=2048){
document.getElementById("winSound").play()
a.innerHTML="👑 Achievement: 2048 Champion"
}

}

function saveLeaderboard(){

let scores=JSON.parse(localStorage.getItem("leaderboard")||"[]")

scores.push(score)

scores.sort((a,b)=>b-a)

scores=scores.slice(0,5)

localStorage.setItem("leaderboard",JSON.stringify(scores))

}

function showLeaderboard(){

let scores=JSON.parse(localStorage.getItem("leaderboard")||"[]")

let html="<h3>Leaderboard</h3>"

scores.forEach((s,i)=>{
html+="<p>"+(i+1)+". "+s+"</p>"
})

let lb=document.getElementById("leaderboard")

lb.innerHTML=html
lb.classList.toggle("hidden")

}

startGame()