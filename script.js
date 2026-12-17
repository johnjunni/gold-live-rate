// GoldPrice PK - Live API + Calculator
let GOLD_TOLA = 385000;
let DOLLAR_RATE = 278.5;
let RATES = { SAR: 74.20, AED: 75.85, EUR: 301.20 };

async function loadLiveRates() {
  try {
    let r1 = await fetch('https://open.er-api.com/v6/latest/USD');
    let d1 = await r1.json();
    if (d1.rates && d1.rates.PKR) {
      DOLLAR_RATE = d1.rates.PKR;
      RATES.SAR = d1.rates.PKR / d1.rates.SAR;
      RATES.AED = d1.rates.PKR / d1.rates.AED;
      RATES.EUR = d1.rates.PKR / d1.rates.EUR;
    }
    let r2 = await fetch('https://data-asg.goldprice.org/dbXRates/USD');
    let d2 = await r2.json();
    let goldOunceUSD = d2.items[0].curr;
    let goldTolaUSD = (goldOunceUSD / 31.1035) * 11.6638;
    GOLD_TOLA = Math.round(goldTolaUSD * DOLLAR_RATE);
    document.getElementById('liveStatus').innerText = '✓ Live Rate Updated - ' + new Date().toLocaleTimeString('en-PK');
    updateUI();
  } catch (e) {
    document.getElementById('liveStatus').innerText = 'Showing last saved rate - Could not connect to API';
    updateUI();
  }
}
function updateUI() {
  document.querySelectorAll('[data-gold-tola]').forEach(el => el.innerText = 'Rs ' + GOLD_TOLA.toLocaleString('en-PK'));
  document.querySelectorAll('[data-gold-22k]').forEach(el => el.innerText = 'Rs ' + Math.round(GOLD_TOLA * 0.916).toLocaleString('en-PK'));
  document.querySelectorAll('[data-gold-10g]').forEach(el => el.innerText = 'Rs ' + Math.round(GOLD_TOLA / 11.6638 * 10).toLocaleString('en-PK'));
  document.querySelectorAll('[data-gold-1g]').forEach(el => el.innerText = 'Rs ' + Math.round(GOLD_TOLA / 11.6638).toLocaleString('en-PK'));
  document.querySelectorAll('[data-dollar]').forEach(el => el.innerText = DOLLAR_RATE.toFixed(2));
  document.querySelectorAll('[data-riyal]').forEach(el => el.innerText = RATES.SAR.toFixed(2));
  document.querySelectorAll('[data-dirham]').forEach(el => el.innerText = RATES.AED.toFixed(2));
  document.querySelectorAll('[data-euro]').forEach(el => el.innerText = RATES.EUR.toFixed(2));
  calcGold(); calcDollar();
}
function calcGold() { let t = document.getElementById('tolaInput').value || 0; document.getElementById('goldResult').innerText = 'Rs ' + (t * GOLD_TOLA).toLocaleString('en-PK'); }
function setTola(v) { document.getElementById('tolaInput').value = v; calcGold(); }
function calcDollar() { let d = document.getElementById('dollarInput').value || 0; document.getElementById('dollarResult').innerText = 'Rs ' + Math.round(d * DOLLAR_RATE).toLocaleString('en-PK'); }
function setDollar(v) { document.getElementById('dollarInput').value = v; calcDollar(); }
document.getElementById('todayDate').innerText = new Date().toLocaleDateString('en-PK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
document.getElementById('disclaimerDate').innerText = new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' });
loadLiveRates();
setInterval(loadLiveRates, 600000);