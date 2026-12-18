// Use the original public Payment Button ID. Never load a live or unverified button.
const checkout = document.querySelector('#checkout');
if (checkout) {
  const buttonId = 'pl_GaIl3k4bWxETSQ';
  const preferences = 'https://api.razorpay.com/v1/payment_buttons/' + buttonId + '/button_preferences';
  const status = document.querySelector('#status');
  let started = false;

  checkout.addEventListener('submit', event => event.preventDefault());

  async function showCheckout() {
    if (location.hash !== '#donate' || started) return;
    started = true;
    status.textContent = 'Checking Razorpay Test Mode…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(preferences, {
        credentials: 'omit', cache: 'no-store', redirect: 'error', signal: controller.signal
      });
      if (!response.ok || (await response.json()).is_test_mode !== true) {
        throw new Error('Test mode unavailable');
      }
    } catch {
      status.textContent = 'Could not verify Razorpay Test Mode. Checkout is disabled. Refresh to retry.';
      return;
    } finally {
      clearTimeout(timeout);
    }

    status.textContent = 'Loading the Razorpay test button…';
    const widget = document.createElement('script');
    widget.src = 'https://checkout.razorpay.com/v1/payment-button.js';
    widget.dataset.payment_button_id = buttonId;
    const observer = new MutationObserver(() => {
      // The widget makes its own preferences request. Require its test badge too.
      const badge = document.querySelector('.test-mode-badge');
      if (!checkout.querySelector('.PaymentButton') || badge?.style.opacity !== '1') return;
      clearTimeout(deadline);
      checkout.hidden = false;
      status.textContent = '';
      observer.disconnect();
    });
    function unavailable() {
      observer.disconnect();
      clearTimeout(deadline);
      checkout.hidden = true;
      status.textContent = 'The test button is unavailable. Refresh to try again.';
    }
    const deadline = setTimeout(unavailable, 15000);
    widget.onerror = unavailable;
    observer.observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['style']});
    checkout.append(widget);
  }
  window.addEventListener('hashchange', showCheckout);
  showCheckout();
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
