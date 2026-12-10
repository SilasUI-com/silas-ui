# Components · navigation

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Navigation

Header 68 px, menu items as pills. “Services” opens the mega menu as a green band with serif links, “Log in” a small menu (click).

### Header on the page · mega menu opened by click

```html
<header class="k-header">
 <div class="k-header__inner">
 <a class="k-logo" href="#">Nordwert</a>
 <nav class="k-nav" aria-label="Main">
 <button class="k-nav__item" type="button" aria-expanded="false" data-k-mega="mega-demo">
 Services
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 <a class="k-nav__item" href="#">Clients</a>
 <a class="k-nav__item" href="#">Security</a>
 <button class="k-nav__item" type="button" aria-expanded="false">
 Insights
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 </nav>
 <div class="k-header__actions">
 <div class="k-drop">
 <button class="k-nav__item" type="button" aria-expanded="false" data-k-drop>
 Log 
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 <div class="k-drop__menu">
 <a href="#">
 Client portal
 <small>Receipts and reports</small>
 </a>
 <a href="#">
 Payroll portal
 <small>Payslips</small>
 </a>
 </div>
 </div>
 <a class="k-btn k-btn--primary" href="#">Book a meeting</a>
 <button class="k-header__burger" type="button" aria-label="Open menu" aria-expanded="false" data-k-menue="sheet-demo" aria-controls="sheet-demo">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M4 7h16" />
 <path d="M4 12h16" />
 <path d="M4 17h16" />
 </svg>
 </button>
 </div>
 </div>
 <div class="k-mega">
 <div class="k-mega__inner">
 <div class="k-mega__links">
 <a class="k-mega__link" href="#">Tax advice</a>
 <a class="k-mega__link" href="#">Bookkeeping</a>
 <a class="k-mega__link" href="#">Year-end accounts</a>
 </div>
 <div class="k-mega__links">
 <a class="k-mega__link" href="#">Succession</a>
 <a class="k-mega__link" href="#">Wealth</a>
 </div>
 <a class="k-mega__feature" href="#">
 <div class="k-stage"></div>
 <span>What changes in inheritance tax in 2027</span>
 <span class="k-meta">
 <span>Insights</span>
 <span>4 Dec</span>
 </span>
 </a>
 </div>
 </div>
</header>
<div class="k-scrim"></div> 
```

### Header over the band (transparent, light items, white pill)

```html
<header class="k-header" data-ueber="band">
 <div class="k-header__inner">
 <a class="k-logo" href="#">Nordwert</a>
 <nav class="k-nav" aria-label="Main 2">
 <button class="k-nav__item" type="button">
 Services
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 <a class="k-nav__item" href="#">Clients</a>
 <a class="k-nav__item" href="#">Security</a>
 <button class="k-nav__item" type="button">
 Insights
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 </nav>
 <div class="k-header__actions">
 <button class="k-nav__item" type="button">
 Log 
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 <a class="k-btn k-btn--primary" href="#">Book a meeting</a>
 <button class="k-header__burger" type="button" aria-label="Open menu" aria-expanded="false" data-k-menue="sheet-demo" aria-controls="sheet-demo">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M4 7h16" />
 <path d="M4 12h16" />
 <path d="M4 17h16" />
 </svg>
 </button>
 </div>
 </div>
</header>
```

### Phone menu (390) · rows with hairlines, the submenu expands

```html
<div class="k-sheet">
 <button class="k-sheet__row" type="button" aria-expanded="true" data-k-sub="sub-demo">
 Services
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 <div class="k-sheet__sub" data-offen>
 <div>
 <a href="#">Tax advice</a>
 <a href="#">Bookkeeping</a>
 <a href="#">Succession</a>
 </div>
 </div>
 <a class="k-sheet__row" href="#">Clients</a>
 <a class="k-sheet__row" href="#">Security</a>
 <button class="k-sheet__row" type="button" aria-expanded="false" data-k-sub="sub-demo2">
 Insights
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="m6 9 6 6 6-6" />
 </svg>
 </button>
 <div class="k-sheet__sub">
 <div>
 <a href="#">Articles</a>
 <a href="#">Appointments</a>
 </div>
 </div>
 <div class="k-sheet__actions">
 <a class="k-btn k-btn--outline" href="#">Log in</a>
 <a class="k-btn k-btn--band" href="#">Book a meeting</a>
 </div>
</div>
```

### Footer · 5 columns + wordmark as a watermark (the customer brand's name)

```html
<footer class="k-footer">
 <div class="k-footer__cols">
 <div class="k-footer__col">
 <p class="k-footer__head">Services</p>
 <a class="k-link" href="#">Tax</a>
 <a class="k-link" href="#">Bookkeeping</a>
 <a class="k-link" href="#">Succession</a>
 </div>
 <div class="k-footer__col">
 <p class="k-footer__head">Firm</p>
 <a class="k-link" href="#">About us</a>
 <a class="k-link" href="#">Team</a>
 <a class="k-link" href="#">Careers</a>
 </div>
 <div class="k-footer__col">
 <p class="k-footer__head">Insights</p>
 <a class="k-link" href="#">Articles</a>
 <a class="k-link" href="#">Deadlines</a>
 </div>
 <div class="k-footer__col">
 <p class="k-footer__head">Legal</p>
 <a class="k-link" href="#">Imprint</a>
 <a class="k-link" href="#">Privacy</a>
 </div>
 <div class="k-footer__col">
 <p class="k-footer__head">Contact</p>
 <a class="k-link" href="#">Appointment</a>
 <a class="k-link" href="#">Directions</a>
 </div>
 </div>
 <svg class="k-footer__mark" viewBox="0 0 1000 200" aria-hidden="true">
 <text x="500" y="165" text-anchor="middle">Nordwert</text>
 </svg>
</footer>
```
