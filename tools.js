const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(Number.isFinite(value) ? value : 0);

const amountInput = document.querySelector('#base-amount');
const rateInput = document.querySelector('#gst-rate');
const gstAmount = document.querySelector('#gst-amount');
const gstTotal = document.querySelector('#gst-total');

function calculateGST() {
  const amount = Math.max(0, Number(amountInput.value) || 0);
  const rate = Number(rateInput.value) || 0;
  const tax = amount * rate / 100;
  gstAmount.textContent = money(tax);
  gstTotal.textContent = money(amount + tax);
}
amountInput.addEventListener('input', calculateGST);
rateInput.addEventListener('change', calculateGST);

const costInput = document.querySelector('#cost-price');
const sellingInput = document.querySelector('#selling-price');
const profitOutput = document.querySelector('#profit-value');
const marginOutput = document.querySelector('#margin-value');

function calculateMargin() {
  const cost = Math.max(0, Number(costInput.value) || 0);
  const selling = Math.max(0, Number(sellingInput.value) || 0);
  const profit = selling - cost;
  const margin = selling > 0 ? profit / selling * 100 : 0;
  profitOutput.textContent = money(profit);
  profitOutput.style.color = profit < 0 ? '#b54747' : '#126b5a';
  marginOutput.textContent = margin.toFixed(1) + '%';
}
costInput.addEventListener('input', calculateMargin);
sellingInput.addEventListener('input', calculateMargin);
calculateGST();
calculateMargin();
