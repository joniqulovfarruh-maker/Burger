// DOM helpers for the static frontend.

export const qs = (selector, scope = document) => scope.querySelector(selector);

export const on = (element, event, handler) => {
  element.addEventListener(event, handler);
};
