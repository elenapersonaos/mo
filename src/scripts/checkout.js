// Preview only. No payment or account activation happens in this dialog.
(() => {
  'use strict';
  const cart = document.getElementById('moCart');
  const find = selector => cart.querySelector(selector);
  const panels = {
    checkout: find('#mcCheckout'),
    upsell: find('#mcUpsell'),
    receipt: find('#mcReceipt')
  };
  const primary = find('.mc-primary');
  const label = find('.mc-primary span');
  const skip = find('.mc-skip');
  const choices = [...cart.querySelectorAll('.mc-option input')];
  const passPrice = 27;
  const researchPrice = 17;
  let researchAccepted = false;
  const selected = () => choices.filter(choice => choice.checked);
  const subtotal = extras => extras.reduce((sum, choice) => sum + Number(choice.value), 0);

  function updateUpsell() {
    const amount = subtotal(selected());
    primary.disabled = amount === 0;
    label.textContent = amount ? 'Add to my order · $' + amount : 'Add to my order';
  }

  function show(step) {
    cart.dataset.step = step;
    for (const [name, panel] of Object.entries(panels)) panel.hidden = name !== step;
    const heading = panels[step].querySelector('h2');
    cart.setAttribute('aria-labelledby', heading.id);
    cart.setAttribute('aria-describedby', step === 'upsell' ? 'mcPreview mcPassConfirmed' : 'mcPreview');
    skip.hidden = step !== 'upsell';
    primary.disabled = false;
    if (step === 'upsell') updateUpsell();
    else label.textContent = step === 'checkout' ? 'Complete purchase · $' + passPrice : 'Done';

    if (!cart.open) cart.showModal();
    cart.scrollTop = find('.mc-scroll').scrollTop = 0;
    heading.focus({preventScroll: true});
  }

  function receipt(extras) {
    const lines = extras.map(input => input.nextElementSibling.cloneNode(true));
    find('.mc-lines').replaceChildren(...lines);
    find('#mcResearchLine').hidden = !researchAccepted;
    find('.mc-price').textContent = '$' + (passPrice + (researchAccepted ? researchPrice : 0) + subtotal(extras));
    show('receipt');
  }

  function decideResearch(accepted) {
    researchAccepted = accepted;
    window.moResearch.close();
    for (const input of choices) input.checked = false;
    find('#mcPassConfirmed').textContent = accepted ? 'Pass and research confirmed · $' + (passPrice + researchPrice) : 'Your $27 pass is confirmed';
    show('upsell');
  }
  document.getElementById('research-yes').addEventListener('click', () => decideResearch(true));
  document.getElementById('research-no').addEventListener('click', () => decideResearch(false));

  find('.mc-options').addEventListener('change', updateUpsell);
  skip.addEventListener('click', () => receipt([]));
  primary.addEventListener('click', () => {
    switch (cart.dataset.step) {
      case 'checkout':
        // Simulate confirmation of the $27 pass before presenting any extras.
        // In production this step must wait for a successful base payment.
        cart.close();
        window.moResearch.open();
        break;
      case 'upsell':
        // Charge only the remaining extras, never the pass or research again.
        if (!primary.disabled) receipt(selected());
        break;
      case 'receipt':
        cart.close();
    }
  });

  find('.mc-close').addEventListener('click', () => cart.close());
  cart.addEventListener('click', event => {
    if (event.target !== cart) return;
    const r = cart.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) cart.close();
  });
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-buy]');
    if (!trigger || cart.contains(trigger) || cart.open) return;
    event.preventDefault();
    for (const input of choices) input.checked = false;
    researchAccepted = false;
    show('checkout');
  });
})();
