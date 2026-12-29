// Distinguish existing action effects from the decorative background ripple.
// Keep form controls, disabled actions and custom interactive targets ripple-free.
const ACTION = 'button, a[href]';
const CONTROL = [
  'input', 'textarea', 'select', 'label', 'summary', 'audio[controls]',
  'video[controls]', '[contenteditable]:not([contenteditable="false"])',
  '[role="button"]', '[role="link"]', '[role="tab"]', '[role="checkbox"]',
  '[role="radio"]', '[role="switch"]', '[role="slider"]', '[role="menuitem"]',
  '[role="textbox"]', '[role="combobox"]', '[tabindex]:not([tabindex="-1"])',
  '[data-no-heart-ripple]',
].join(', ');

export function feedbackTarget(target, {detail=0, button=0}={}, backgroundEnabled=true) {
  if (!target?.closest || button !== 0) return {kind:'none'};
  const action=target.closest(ACTION);
  if (action) {
    if (action.matches(':disabled,[aria-disabled="true"],.love-button') ||
        action.closest('[aria-disabled="true"],[inert]')) return {kind:'none'};
    return {kind:'action',element:action};
  }
  // Keyboard/programmatic clicks should not create arbitrary viewport ripples.
  // The lightbox backdrop itself closes the gallery, so it is not empty space.
  if (!backgroundEnabled || detail <= 0 || target.closest(CONTROL) ||
      target.closest('[aria-disabled="true"],[inert]') || target.matches('.lightbox')) {
    return {kind:'none'};
  }
  return {kind:'background'};
}
