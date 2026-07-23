/* Isopack — shared front-end logic.
   No build step: plain fetch() against the JSON files the admin panel edits. */

async function loadSite() {
  const res = await fetch('data/site.json');
  const site = await res.json();
  document.querySelectorAll('[data-site]').forEach(el => {
    const key = el.getAttribute('data-site');
    if (!site[key]) return;
    if (el.tagName === 'A' && el.hasAttribute('data-site-href')) {
      const type = el.getAttribute('data-site-href');
      if (type === 'tel') el.href = 'tel:' + site[key].replace(/\s+/g, '');
      else if (type === 'mailto') el.href = 'mailto:' + site[key];
      else if (type === 'whatsapp') el.href = 'https://wa.me/' + site[key];
      else el.href = site[key];
    }
    el.textContent = site[key];
  });
  return site;
}

async function loadProducts() {
  const res = await fetch('data/products.json');
  const data = await res.json();
  return data.items || [];
}

function iconSvg() {
  return `<svg class="placeholder-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M4 8h16l-1.5 11a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8L4 8Z"/>
    <path d="M8 8V6a4 4 0 0 1 8 0v2"/>
  </svg>`;
}

function productCard(p) {
  const img = (p.images && p.images[0])
    ? `<img src="${p.images[0]}" alt="${p.name}">`
    : iconSvg();
  return `
  <a class="card" href="product.html?slug=${encodeURIComponent(p.slug)}">
    <div class="thumb">${img}</div>
    <div class="mono cat-tag">${p.category}</div>
    <h3>${p.name}</h3>
    <p class="desc">${p.short_description || ''}</p>
    <div class="card-foot">
      <span class="mono view-link">View &amp; get quote</span>
      <div class="color-bar"><span class="c1"></span><span class="c2"></span><span class="c3"></span><span class="c4"></span></div>
    </div>
  </a>`;
}

async function initHome() {
  const products = await loadProducts();
  const grid = document.getElementById('featured-grid');
  if (grid) grid.innerHTML = products.map(productCard).join('');
}

async function initProductsPage() {
  const products = await loadProducts();
  const grid = document.getElementById('products-grid');
  const filterBar = document.getElementById('filters');
  const categories = ['All', ...new Set(products.map(p => p.category))];

  function render(list) {
    grid.innerHTML = list.length
      ? list.map(productCard).join('')
      : `<p class="mono" style="padding:32px;">No products in this category yet.</p>`;
  }

  filterBar.innerHTML = categories.map((c, i) =>
    `<button class="filter-btn${i === 0 ? ' active' : ''}" data-cat="${c}">${c}</button>`
  ).join('');

  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    render(cat === 'All' ? products : products.filter(p => p.category === cat));
  });

  render(products);
}

async function initProductDetail() {
  const params = new URLSearchParams(location.search);
  const slug = params.get('slug');
  const products = await loadProducts();
  const product = products.find(p => p.slug === slug) || products[0];
  if (!product) return;

  document.title = product.name + ' — Isopack';
  document.getElementById('pd-category').textContent = product.category;
  document.getElementById('pd-name').textContent = product.name;
  document.getElementById('pd-desc').textContent = product.description || product.short_description || '';

  const images = (product.images && product.images.length) ? product.images : [null];
  const mainImg = document.getElementById('gallery-main');
  const thumbs = document.getElementById('gallery-thumbs');

  function showImage(src) {
    mainImg.innerHTML = src ? `<img src="${src}" alt="${product.name}">` : iconSvg();
  }
  showImage(images[0]);

  if (images.length > 1) {
    thumbs.innerHTML = images.map((src, i) =>
      `<button class="${i === 0 ? 'active' : ''}" data-i="${i}"><img src="${src}" alt=""></button>`
    ).join('');
    thumbs.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      thumbs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showImage(images[btn.dataset.i]);
    });
  } else {
    thumbs.innerHTML = '';
  }

  const specSheet = document.getElementById('spec-sheet');
  if (product.specs && product.specs.length) {
    specSheet.innerHTML = product.specs.map(s =>
      `<div class="row"><span class="k">${s.label}</span><span>${s.value}</span></div>`
    ).join('');
  } else {
    specSheet.innerHTML = '';
  }

  const productField = document.getElementById('quote-product-field');
  if (productField) productField.value = product.name;
  const quoteHeading = document.getElementById('quote-heading-product');
  if (quoteHeading) quoteHeading.textContent = product.name;
}

/* Netlify Forms progressive-enhancement submit:
   keeps the page from reloading and shows an inline success message. */
function encodeForm(data) {
  return Object.keys(data)
    .map(k => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&');
}

function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodeForm(data)
    }).then(() => {
      form.style.display = 'none';
      document.getElementById('quote-success').classList.add('show');
    }).catch(() => {
      alert('Something went wrong sending your request — please try again or reach us on WhatsApp.');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadSite();
  initQuoteForm();
});
