// Load the third-party widget only when a visitor asks to try the demo.
const checkout = document.querySelector('#checkout');
function showCheckout() {
  if (!checkout || location.hash !== '#donate') return;
  document.querySelector('#donate').focus();
  if (checkout.querySelector('script')) return;

  const status = document.querySelector('#status');
  status.textContent = 'Loading Razorpay…';
  const script = document.createElement('script');
  script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
  script.dataset.payment_button_id = 'pl_GaIl3k4bWxETSQ';

  function unavailable() {
    status.textContent = 'Checkout could not load. Check your connection and refresh this page to try again.';
  }
  const timeout = setTimeout(unavailable, 12000);
  const observer = new MutationObserver(() => {
    if (!checkout.querySelector('.PaymentButton')) return;
    clearTimeout(timeout);
    status.textContent = '';
    observer.disconnect();
  });
  observer.observe(checkout, {childList:true, subtree:true});
  script.onerror = () => {
    clearTimeout(timeout);
    observer.disconnect();
    unavailable();
  };
  checkout.append(script);
}
window.addEventListener('hashchange', showCheckout);
showCheckout();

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
