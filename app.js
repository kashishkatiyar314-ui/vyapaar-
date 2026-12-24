const today = document.querySelector('#today');
const message = document.querySelector('#action-message');

if (today) {
  today.textContent = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(new Date());
}

const actionMessages = {
  invoice: 'Invoice workspace selected. Invoice creation can be connected in a future version.',
  inventory: 'Inventory workspace selected. Stock records can be managed here in a future version.',
  customer: 'Customer workspace selected. A customer directory can be added here next.',
  report: 'Reports workspace selected. Sales and activity reports can be added here next.'
};

document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    message.textContent = actionMessages[action] || 'This action is not available yet.';
  });
});
