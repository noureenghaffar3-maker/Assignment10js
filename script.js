let savedPin = localStorage.getItem('atmPin') || '';
let savedUser = localStorage.getItem('atmUser') || '';
let balance = 0;
let currentPin = '';
let changePinInput = { current: '', new: '', confirm: '' };
let createPin = '';
let createConfirm = '';
let depositAmount = '';
let withdrawAmount = '';
let transactions = [];
let pinVisible = false;
let createPinVisible = false;
let createConfirmVisible = false;

function switchState(stateId) {
  document.querySelectorAll('.screen-state').forEach(s => s.classList.remove('active'));
  document.getElementById(stateId).classList.add('active');
}

function setUsername() {
  const input = document.getElementById('usernameInput');
  const name = input.value.trim();
  if (!name) return;
  savedUser = name;
  localStorage.setItem('atmUser', savedUser);
  updateWelcomeUI();
}

function updateWelcomeUI() {
  const section = document.getElementById('usernameSection');
  const greeting = document.getElementById('welcomeGreeting');
  const input = document.getElementById('usernameInput');
  if (savedUser) {
    section.classList.add('hidden');
    greeting.textContent = 'Welcome back, ' + savedUser + '!';
    document.getElementById('welcomeSub').textContent = savedPin ? 'Insert your card or create a new PIN' : 'Set up your PIN to get started';
  } else {
    section.classList.remove('hidden');
    greeting.textContent = '';
    document.getElementById('welcomeSub').textContent = 'Enter your name to begin';
  }
  if (savedPin) {
    document.getElementById('menuUserDisplay').textContent = 'Welcome, ' + savedUser;
  }
}

function goToWelcome() {
  updateWelcomeUI();
  switchState('stateWelcome');
}

function insertCard() {
  if (!savedPin) {
    showCreatePin();
    return;
  }
  switchState('statePin');
  currentPin = '';
  pinVisible = false;
  document.getElementById('pinToggleBtn').querySelector('span').textContent = 'Show';
  updatePinDisplay();
  document.getElementById('pinError').textContent = '';
}

function insertCard() {
  if (!savedPin) {
    showCreatePin();
    return;
  }
  switchState('statePin');
  currentPin = '';
  pinVisible = false;
  document.getElementById('pinToggleBtn').querySelector('span').textContent = 'Show';
  updatePinDisplay();
  document.getElementById('pinError').textContent = '';
}

function showCreatePin() {
  createPin = '';
  createConfirm = '';
  createPinVisible = false;
  createConfirmVisible = false;
  document.getElementById('createPinToggleBtn').querySelector('span').textContent = 'Show';
  document.getElementById('createPinText').textContent = '';
  document.getElementById('createPinText').classList.remove('visible');
  document.getElementById('createPinError').textContent = '';
  updateCreateDots();
  switchState('stateCreatePin');
}

// --- PIN Login ---

function pressKey(digit) {
  if (currentPin.length < 4) {
    currentPin += digit;
    updatePinDisplay();
  }
}

function updatePinDisplay() {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById('dot' + i);
    dot.classList.toggle('filled', i < currentPin.length);
  }
  document.getElementById('pinText').textContent = currentPin;
}

function clearPin() {
  currentPin = '';
  updatePinDisplay();
  document.getElementById('pinError').textContent = '';
}

function togglePinVisibility() {
  pinVisible = !pinVisible;
  const btn = document.getElementById('pinToggleBtn');
  const text = document.getElementById('pinText');
  const dots = document.getElementById('pinDots');
  btn.querySelector('span').textContent = pinVisible ? 'Hide' : 'Show';
  text.classList.toggle('visible', pinVisible);
  dots.style.display = pinVisible ? 'none' : 'flex';
}

function verifyPin() {
  const errorEl = document.getElementById('pinError');
  if (currentPin.length < 4) {
    errorEl.textContent = 'Please enter a 4-digit PIN';
    return;
  }
  if (currentPin === savedPin) {
    document.getElementById('menuUserDisplay').textContent = 'Welcome, ' + savedUser;
    switchState('stateMenu');
    errorEl.textContent = '';
  } else {
    errorEl.textContent = 'Incorrect PIN. Try again.';
    currentPin = '';
    updatePinDisplay();
  }
}

// --- Create PIN ---

function pressCreateKey(digit) {
  if (createPin.length < 4) {
    createPin += digit;
    updateCreateDots();
    document.getElementById('createPinError').textContent = '';
  }
}

function updateCreateDots() {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById('crtDot' + i);
    if (dot) dot.classList.toggle('filled', i < createPin.length);
  }
  document.getElementById('createPinText').textContent = createPin;
}

function clearCreatePin() {
  createPin = '';
  updateCreateDots();
  document.getElementById('createPinError').textContent = '';
}

function toggleCreatePinVisibility() {
  createPinVisible = !createPinVisible;
  const btn = document.getElementById('createPinToggleBtn');
  const text = document.getElementById('createPinText');
  const dots = document.getElementById('createPinDots');
  btn.querySelector('span').textContent = createPinVisible ? 'Hide' : 'Show';
  text.classList.toggle('visible', createPinVisible);
  dots.style.display = createPinVisible ? 'none' : 'flex';
}

function confirmCreatePin() {
  const err = document.getElementById('createPinError');
  if (createPin.length < 4) {
    err.textContent = 'Enter a 4-digit PIN';
    return;
  }
  err.textContent = '';
  switchState('stateCreatePinConfirm');
  createConfirm = '';
  createConfirmVisible = false;
  document.getElementById('createConfirmToggleBtn').querySelector('span').textContent = 'Show';
  updateCreateConfirmDots();
}

function pressCreateConfirmKey(digit) {
  if (createConfirm.length < 4) {
    createConfirm += digit;
    updateCreateConfirmDots();
    document.getElementById('createConfirmError').textContent = '';
  }
}

function updateCreateConfirmDots() {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById('ccrDot' + i);
    if (dot) dot.classList.toggle('filled', i < createConfirm.length);
  }
}

function clearCreateConfirm() {
  createConfirm = '';
  updateCreateConfirmDots();
  document.getElementById('createConfirmError').textContent = '';
}

function toggleCreateConfirmVisibility() {
  createConfirmVisible = !createConfirmVisible;
  const btn = document.getElementById('createConfirmToggleBtn');
  const dots = document.getElementById('createConfirmDots');
  btn.querySelector('span').textContent = createConfirmVisible ? 'Hide' : 'Show';
  dots.style.display = createConfirmVisible ? 'none' : 'flex';
}

function finalizeCreatePin() {
  const err = document.getElementById('createConfirmError');
  if (createConfirm.length < 4) {
    err.textContent = 'Confirm your PIN';
    return;
  }
  if (createPin !== createConfirm) {
    err.textContent = 'PINs do not match. Try again.';
    createPin = '';
    createConfirm = '';
    showCreatePin();
    return;
  }
  savedPin = createPin;
  localStorage.setItem('atmPin', savedPin);
  document.getElementById('menuUserDisplay').textContent = 'Welcome, ' + savedUser;
  document.getElementById('welcomeSub').textContent = 'PIN created successfully!';
  switchState('stateWelcome');
}

// --- Balance ---

function showBalance() {
  document.getElementById('balanceAmount').textContent = '$' + balance.toFixed(2);
  switchState('stateBalance');
}

// --- Deposit ---

function showDeposit() {
  depositAmount = '';
  document.getElementById('depositInput').value = '';
  document.getElementById('depositError').textContent = '';
  switchState('stateDeposit');
}

function pressDepositKey(digit) {
  if (digit === '.' && depositAmount.includes('.')) return;
  if (digit === '.' && depositAmount === '') depositAmount = '0';
  depositAmount += digit;
  document.getElementById('depositInput').value = depositAmount;
  document.getElementById('depositError').textContent = '';
}

function clearDeposit() {
  depositAmount = '';
  document.getElementById('depositInput').value = '';
  document.getElementById('depositError').textContent = '';
}

function confirmDeposit() {
  const errorEl = document.getElementById('depositError');
  const amount = parseFloat(depositAmount);
  if (!depositAmount || isNaN(amount) || amount <= 0) {
    errorEl.textContent = 'Enter a valid amount';
    return;
  }
  balance += amount;
  const date = new Date().toLocaleString();
  transactions.unshift({ type: 'deposit', amount: amount, date: date });
  errorEl.textContent = '';
  document.getElementById('balanceAmount').textContent = '$' + balance.toFixed(2);
  switchState('stateBalance');
}

// --- Withdraw ---

function showWithdraw() {
  withdrawAmount = '';
  document.getElementById('withdrawInput').value = '';
  document.getElementById('withdrawError').textContent = '';
  switchState('stateWithdraw');
}

function setWithdraw(amount) {
  withdrawAmount = amount;
  document.getElementById('withdrawInput').value = amount;
  document.getElementById('withdrawError').textContent = '';
}

function pressWithdrawKey(digit) {
  withdrawAmount += digit;
  document.getElementById('withdrawInput').value = withdrawAmount;
  document.getElementById('withdrawError').textContent = '';
}

function clearWithdraw() {
  withdrawAmount = '';
  document.getElementById('withdrawInput').value = '';
  document.getElementById('withdrawError').textContent = '';
}

function confirmWithdraw() {
  const errorEl = document.getElementById('withdrawError');
  const amount = parseFloat(withdrawAmount);
  if (!withdrawAmount || isNaN(amount) || amount <= 0) {
    errorEl.textContent = 'Enter a valid amount';
    return;
  }
  if (amount % 5 !== 0) {
    errorEl.textContent = 'Amount must be in multiples of $5';
    return;
  }
  if (amount > balance) {
    errorEl.textContent = 'Insufficient balance';
    return;
  }
  balance -= amount;
  const date = new Date().toLocaleString();
  transactions.unshift({ type: 'withdraw', amount: amount, date: date });
  errorEl.textContent = '';
  document.getElementById('balanceAmount').textContent = '$' + balance.toFixed(2);
  switchState('stateBalance');
}

// --- History ---

function showHistory() {
  const container = document.getElementById('historyList');
  if (transactions.length === 0) {
    container.innerHTML = '<div class="history-empty">No transactions yet</div>';
  } else {
    let html = '';
    for (const t of transactions) {
      const isDeposit = t.type === 'deposit';
      html += '<div class="history-item">' +
        '<div>' +
          '<div class="history-type ' + t.type + '">' + (isDeposit ? 'Deposit' : 'Withdrawal') + '</div>' +
          '<div class="history-date">' + t.date + '</div>' +
        '</div>' +
        '<div class="history-amount ' + (isDeposit ? 'positive' : 'negative') + '">' +
          (isDeposit ? '+' : '-') + '$' + t.amount.toFixed(2) +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  }
  switchState('stateHistory');
}

// --- Navigation ---

function goToMenu() {
  switchState('stateMenu');
}

// --- Change PIN (from menu) ---

function showChangePin() {
  changePinInput = { current: '', new: '', confirm: '' };
  document.getElementById('changePinError').textContent = '';
  document.getElementById('changePinSuccess').textContent = '';
  document.querySelectorAll('.change-pin-step').forEach(s => s.classList.remove('active'));
  document.getElementById('pinStepCurrent').classList.add('active');
  updateChangeDots('current');
  switchState('stateChangePin');
}

function pressChangeKey(digit, step) {
  if (changePinInput[step].length < 4) {
    changePinInput[step] += digit;
    updateChangeDots(step);
    document.getElementById('changePinError').textContent = '';
  }
}

function updateChangeDots(step) {
  const prefix = { current: 'cur', new: 'new', confirm: 'con' }[step];
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById(prefix + 'Dot' + i);
    if (dot) dot.classList.toggle('filled', i < changePinInput[step].length);
  }
}

function clearChangePin(step) {
  changePinInput[step] = '';
  updateChangeDots(step);
  document.getElementById('changePinError').textContent = '';
}

function verifyCurrentPin() {
  const err = document.getElementById('changePinError');
  if (changePinInput.current.length < 4) {
    err.textContent = 'Enter your current PIN';
    return;
  }
  if (changePinInput.current !== savedPin) {
    err.textContent = 'Current PIN is incorrect';
    changePinInput.current = '';
    updateChangeDots('current');
    return;
  }
  err.textContent = '';
  document.querySelectorAll('.change-pin-step').forEach(s => s.classList.remove('active'));
  document.getElementById('pinStepNew').classList.add('active');
  updateChangeDots('new');
}

function confirmNewPin() {
  const err = document.getElementById('changePinError');
  if (changePinInput.new.length < 4) {
    err.textContent = 'Enter a 4-digit new PIN';
    return;
  }
  if (changePinInput.new === savedPin) {
    err.textContent = 'New PIN must differ from current PIN';
    changePinInput.new = '';
    updateChangeDots('new');
    return;
  }
  err.textContent = '';
  document.querySelectorAll('.change-pin-step').forEach(s => s.classList.remove('active'));
  document.getElementById('pinStepConfirm').classList.add('active');
  updateChangeDots('confirm');
}

function finalizePinChange() {
  const err = document.getElementById('changePinError');
  const success = document.getElementById('changePinSuccess');
  if (changePinInput.confirm.length < 4) {
    err.textContent = 'Confirm your new PIN';
    return;
  }
  if (changePinInput.new !== changePinInput.confirm) {
    err.textContent = 'PINs do not match. Try again.';
    changePinInput.new = '';
    changePinInput.confirm = '';
    document.querySelectorAll('.change-pin-step').forEach(s => s.classList.remove('active'));
    document.getElementById('pinStepNew').classList.add('active');
    updateChangeDots('new');
    return;
  }
  savedPin = changePinInput.new;
  localStorage.setItem('atmPin', savedPin);
  err.textContent = '';
  success.textContent = 'PIN changed successfully!';
  document.querySelectorAll('.change-pin-step').forEach(s => s.classList.remove('active'));
  document.getElementById('pinStepCurrent').classList.add('active');
  changePinInput = { current: '', new: '', confirm: '' };
  updateChangeDots('current');
}

// --- Exit ---

function exitATM() {
  const last5 = transactions.slice(0, 5);
  let receiptHtml = '';
  if (last5.length === 0) {
    receiptHtml = 'No transactions this session';
  } else {
    receiptHtml = 'Recent Transactions:<br>';
    for (const t of last5) {
      const sign = t.type === 'deposit' ? '+' : '-';
      receiptHtml += sign + '$' + t.amount.toFixed(2) + ' (' + t.date + ')<br>';
    }
    receiptHtml += '<br>Final Balance: $' + balance.toFixed(2);
  }
  document.getElementById('exitReceipt').innerHTML = receiptHtml;
  switchState('stateExit');
}

function resetATM() {
  goToWelcome();
}

// --- Init ---
goToWelcome();