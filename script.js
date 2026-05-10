let money = 0;
let totalEarned = 0;
let totalClicks = 0;

let moneyPerClick = 1;
let moneyPerSecond = 0;

let prestige = 0;

const upgrades = [

{
  name:"Auto Clicker",
  desc:"Automatically clicks money.",
  cost:15,
  cps:0.2,
  owned:0
},

{
  name:"Crypto Farm",
  desc:"Generates digital profits.",
  cost:100,
  cps:1,
  owned:0
},

{
  name:"AI Investor",
  desc:"AI stock market profits.",
  cost:500,
  cps:6,
  owned:0
},

{
  name:"Money Factory",
  desc:"Mass produces cash.",
  cost:3000,
  cps:25,
  owned:0
},

{
  name:"Cyber Bank",
  desc:"Passive income empire.",
  cost:12000,
  cps:90,
  owned:0
},

{
  name:"Quantum Reactor",
  desc:"Infinite futuristic wealth.",
  cost:70000,
  cps:450,
  owned:0
},

{
  name:"Galactic Corporation",
  desc:"Controls universe economy.",
  cost:500000,
  cps:2500,
  owned:0
}

];

const moneyText = document.getElementById("money");
const mpsText = document.getElementById("mps");
const shop = document.getElementById("shop");

function format(num){

  if(num >= 1e12) return (num/1e12).toFixed(2)+"T";
  if(num >= 1e9) return (num/1e9).toFixed(2)+"B";
  if(num >= 1e6) return (num/1e6).toFixed(2)+"M";
  if(num >= 1e3) return (num/1e3).toFixed(1)+"K";

  return Math.floor(num);
}

function updateUI(){

  moneyText.innerText = "$" + format(money);

  mpsText.innerText = format(moneyPerSecond) + "/sec";

  document.getElementById("clicks").innerText = totalClicks;

  document.getElementById("mpc").innerText = format(moneyPerClick);

  document.getElementById("earned").innerText = format(totalEarned);

  document.getElementById("prestige").innerText = prestige;

  renderShop();

  saveGame();

}

function renderShop(){

  shop.innerHTML = "";

  upgrades.forEach((u,index)=>{

    const currentCost =
    Math.floor(u.cost * Math.pow(1.15,u.owned));

    const div = document.createElement("div");

    div.className = "upgrade";

    div.innerHTML = `

    <div class="owned">
      Owned: ${u.owned}
    </div>

    <h3>${u.name}</h3>

    <p>${u.desc}</p>

    <div class="cost">
      $${format(currentCost)}
      | +${u.cps}/sec
    </div>

    `;

    div.onclick = ()=>buyUpgrade(index);

    shop.appendChild(div);

  });

}

function buyUpgrade(index){

  const u = upgrades[index];

  const currentCost =
  Math.floor(u.cost * Math.pow(1.15,u.owned));

  if(money >= currentCost){

    money -= currentCost;

    u.owned++;

    moneyPerSecond += u.cps;

    updateUI();

  }

}

function clickMoney(event){

  const gain =
  moneyPerClick * (1 + prestige * 0.5);

  money += gain;

  totalEarned += gain;

  totalClicks++;

  createFloatingText(event,gain);

  updateUI();

}

function createFloatingText(event,amount){

  const div = document.createElement("div");

  div.className = "floating";

  div.innerText = "+" + format(amount);

  div.style.left = event.pageX + "px";

  div.style.top = event.pageY + "px";

  document.body.appendChild(div);

  setTimeout(()=>{
    div.remove();
  },1000);

}

function passiveIncome(){

  const gain =
  (moneyPerSecond / 10) *
  (1 + prestige * 0.5);

  money += gain;

  totalEarned += gain;

  updateUI();

}

function prestigeReset(){

  if(totalEarned >= 1000000){

    prestige++;

    money = 0;
    moneyPerSecond = 0;
    moneyPerClick = 1;
    totalEarned = 0;
    totalClicks = 0;

    upgrades.forEach(u=>{
      u.owned = 0;
    });

    alert("Prestige Activated! Income Boost Increased!");

    updateUI();

  } else {

    alert("Need $1M total earned to prestige!");

  }

}

function saveGame(){

  localStorage.setItem("neonEmpireSave",JSON.stringify({

    money,
    totalEarned,
    totalClicks,
    moneyPerClick,
    moneyPerSecond,
    prestige,
    upgrades

  }));

}

function loadGame(){

  const save =
  JSON.parse(localStorage.getItem("neonEmpireSave"));

  if(save){

    money = save.money || 0;
    totalEarned = save.totalEarned || 0;
    totalClicks = save.totalClicks || 0;

    moneyPerClick = save.moneyPerClick || 1;
    moneyPerSecond = save.moneyPerSecond || 0;

    prestige = save.prestige || 0;

    if(save.upgrades){

      save.upgrades.forEach((u,i)=>{

        upgrades[i].owned = u.owned;

      });

    }

  }

}

document
.getElementById("moneyButton")
.addEventListener("click",clickMoney);

document
.getElementById("prestigeBtn")
.addEventListener("click",prestigeReset);

loadGame();

updateUI();

setInterval(passiveIncome,100);
