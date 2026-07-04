function revealCard(){
  document.getElementById('card1').classList.add('show');
}
function showNext(n){
  document.querySelectorAll('.card').forEach(c=>c.classList.remove('show'));
  document.getElementById('card'+n).classList.add('show');
}
function popConfetti(){
  for(let i=0;i<40;i++){
    let s=document.createElement('span');
    s.textContent = ['🎉','🎈','💖','✨'][Math.floor(Math.random()*4)];
    s.style.left = Math.random()*100+'vw';
    s.style.animationDuration = (2+Math.random()*3)+'s';
    s.style.fontSize = (1+Math.random())+'em';
    document.getElementById('hearts').appendChild(s);
    setTimeout(()=>s.remove(), 5000);
  }
}
setInterval(()=>{
  let s=document.createElement('span');
  s.textContent = '💗';
  s.style.left = Math.random()*100+'vw';
  s.style.animationDuration = (4+Math.random()*3)+'s';
  document.getElementById('hearts').appendChild(s);
  setTimeout(()=>s.remove(), 8000);
}, 800);

function dodge(){
  const noBtn = document.getElementById('noBtn');
  const box = document.querySelector('.qbtns');
  const maxX = box.clientWidth - 70;
  const maxY = box.clientHeight - 40;
  const newX = Math.random()*maxX - maxX/2;
  const newY = Math.random()*maxY;
  noBtn.style.left = 'calc(50% + ' + newX + 'px)';
  noBtn.style.top = newY + 'px';
  document.getElementById('yesBtn').classList.add('grow');
}

function sayYes(){
  document.getElementById('finalOverlay').classList.add('show');
  setTimeout(()=>{
    document.querySelector('.bunny.left').style.transform = 'translateX(18px) rotate(-8deg)';
    document.querySelector('.bunny.right').style.transform = 'translateX(-18px) rotate(8deg) scaleX(-1)';
    popConfetti();
  }, 400);
  setTimeout(()=>{
    document.getElementById('armLeft').style.opacity = '1';
    document.getElementById('armRight').style.opacity = '1';
  }, 900);
  setTimeout(popConfetti, 1300);
}