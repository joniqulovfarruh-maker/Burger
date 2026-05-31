// Reusable menu card component definition.
// This starter module can be expanded for a component-based frontend.

export const menuCardTemplate = (item) => `
  <article class="menu-card">
    <div class="card-img"><i class="fa-solid fa-burger"></i></div>
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <div class="price">${item.price} so'm</div>
  </article>
`;
