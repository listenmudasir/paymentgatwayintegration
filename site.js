// Presentation only. Sample amounts stay in this page and are never submitted.
const demo = document.querySelector('#donate');
if (demo) {
  const steps = demo.querySelector('#steps');
  const again = demo.querySelector('#again');
  const status = demo.querySelector('#status');
  const simulate = demo.querySelector('#simulate');

  function resetDemo() {
    status.textContent = '';
    again.hidden = true;
    steps.hidden = false;
    demo.querySelector('input').checked = true;
  }

  simulate.addEventListener('click', () => {
    const amount = demo.querySelector('input:checked').value;
    steps.hidden = true;
    status.textContent = 'Simulation complete. Sample amount ₹' + amount + '. Actual charge ₹0. No money was transferred.';
    again.hidden = false;
    again.focus();
  });
  again.addEventListener('click', () => {
    resetDemo();
    demo.querySelector('input').focus();
  });
  window.addEventListener('hashchange', resetDemo);
  resetDemo();
}

const share = document.querySelector('#share');
if (share) {
  const modal = document.querySelector('dialog');
  const address = document.querySelector('#address');
  const message = document.querySelector('#copy-status');
  share.addEventListener('click', () => {
    address.value = location.href.split(/[?#]/)[0];
    message.textContent = '';
    modal.showModal();
  });
  document.querySelector('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.value);
      message.textContent = 'Link copied.';
    } catch {
      address.select();
      message.textContent = 'Copy the selected link using your device’s copy command.';
    }
  });
}

const contact = document.querySelector('.contact');
contact?.addEventListener('submit', event => {
  event.preventDefault();
  const subject = encodeURIComponent(contact.elements.subject.value);
  const body = encodeURIComponent(contact.elements.message.value);
  document.querySelector('#mail-status').textContent =
    'If your email app didn’t open, copy your draft and use the email address on this page.';
  location.href = contact.action + '?subject=' + subject + '&body=' + body;
});
