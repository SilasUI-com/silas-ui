# Components · graphic

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Graphics · Product window

Scenes on the paper tile: one focus, the context dimmed, one floating hint, exactly one living loop. Green only for page-head images and bands. Scene centred with outer spacing ≥ the tile token, crop only on purpose (≥ 24 px). Initials (only in app mocks; people elsewhere = photo or silhouette) ≈ 3/8 of the circle (at least label size), tracking 0; a glyph in a disc ≈ 46%; sizes.

### Scene: table cropped and dimmed, one floating hint with a shimmer (life “schimmer”)

```html
<div class="k-kachel k-kachel--anschnitt" data-k-szene data-k-leben="zaehler" data-k-crop role="img" aria-label="Product view: Clients">
 <div class="k-fenster k-kachel__haupt" data-rolle="kontext" aria-hidden="true">
 <div class="k-fenster__reiter">
 <span class="is-on">Clients</span>
 <span>Receipts</span>
 <span>Accounts</span>
 <span>Deadlines</span>
 </div>
 <div class="k-mtab k-mtab--weit" style="--spalten:4">
 <span class="k-mtab__kopf">Client</span>
 <span class="k-mtab__kopf">Sector</span>
 <span class="k-mtab__kopf">Adviser</span>
 <span class="k-mtab__kopf k-mtab__zahl">Open receipts</span>
 <span class="k-mtab__kopf k-mtab__zahl">Balance</span>
 <span>
 <i class="k-marke">B</i>
 Lenz Bakery
 </span>
 <span>Trades</span>
 <span>A. Kern</span>
 <span class="k-mtab__zahl k-leben">14</span>
 <span class="k-mtab__zahl">€8,420</span>
 <span>
 <i class="k-marke">P</i>
 Dr White Practice
 </span>
 <span>Health</span>
 <span>M. Ohm</span>
 <span class="k-mtab__zahl">3</span>
 <span class="k-mtab__zahl">€21,900</span>
 <span>
 <i class="k-marke">H</i>
 Sander Timber
 </span>
 <span>Trades</span>
 <span>A. Kern</span>
 <span class="k-mtab__zahl">22</span>
 <span class="k-mtab__zahl">€4,180</span>
 <span>
 <i class="k-marke">K</i>
 Ortmann Law
 </span>
 <span>Advisory</span>
 <span>J. Brandt</span>
 <span class="k-mtab__zahl">0</span>
 <span class="k-mtab__zahl">€12,050</span>
 <span>
 <i class="k-marke">F</i>
 Roth Deli
 </span>
 <span>Retail</span>
 <span>M. Ohm</span>
 <span class="k-mtab__zahl">9</span>
 <span class="k-mtab__zahl">€6,730</span>
 <span>
 <i class="k-marke">S</i>
 Studio Tamm
 </span>
 <span>Media</span>
 <span>J. Brandt</span>
 <span class="k-mtab__zahl">5</span>
 <span class="k-mtab__zahl">€3,310</span>
 <span>
 <i class="k-marke">G</i>
 Vogt Nursery
 </span>
 <span>Retail</span>
 <span>A. Kern</span>
 <span class="k-mtab__zahl">11</span>
 <span class="k-mtab__zahl">€9,640</span>
 <span>
 <i class="k-marke">E</i>
 Maas Electrical
 </span>
 <span>Trades</span>
 <span>M. Ohm</span>
 <span class="k-mtab__zahl">7</span>
 <span class="k-mtab__zahl">€5,870</span>
 </div>
 </div>
 <div class="k-schwebe">
 <span class="k-schimmer">
 <svg class="k-schimmer__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M12 4a8 8 0 0 1 7.4 5" />
 <path d="M12 20a8 8 0 0 1-7.4-5" />
 <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
 </svg>
 <span class="k-schimmer__text">Matching receipts</span>
 </span>
 </div>
</div>
```

### Scene: stacked bars with a tonal gradient, dashed grid and target line; title and data swap (life “wechsel”)

```html
<div class="k-kachel" data-k-szene data-k-leben="wechsel" role="img" aria-label="Product view: Fees by service">
 <div class="k-fenster k-fenster--diagramm">
 <div class="k-fenster__kopf">
 <span class="k-fenster__titel">
 Fees by
 <span class="k-wechsel">
 <span>service</span>
 <span>Sector</span>
 </span>
 </span>
 </div>
 <div class="k-fenster__inhalt">
 <div class="k-balken">
 <div class="k-balken__feld">
 <span class="k-balken__skala" aria-hidden="true">
 <span>40k</span>
 <span>30k</span>
 <span>20k</span>
 <span>10k</span>
 <span>0</span>
 </span>
 <div class="k-balken__gruppe">
 <span class="k-balken__stapel" style="--h:46%;--h2:52%">
 <i class="k-c1" style="--a:60;--a2:42"></i>
 <i class="k-c3" style="--a:28;--a2:36"></i>
 <i class="k-c4" style="--a:12;--a2:22"></i>
 </span>
 </div>
 <div class="k-balken__gruppe">
 <span class="k-balken__stapel" style="--h:64%;--h2:58%">
 <i class="k-c1" style="--a:58;--a2:40"></i>
 <i class="k-c3" style="--a:30;--a2:38"></i>
 <i class="k-c4" style="--a:12;--a2:22"></i>
 </span>
 </div>
 <div class="k-balken__gruppe">
 <span class="k-balken__stapel" style="--h:76%;--h2:70%">
 <i class="k-c1" style="--a:56;--a2:44"></i>
 <i class="k-c3" style="--a:30;--a2:34"></i>
 <i class="k-c4" style="--a:14;--a2:22"></i>
 </span>
 </div>
 <div class="k-balken__gruppe">
 <span class="k-balken__stapel" style="--h:58%;--h2:74%">
 <i class="k-c1" style="--a:60;--a2:38"></i>
 <i class="k-c3" style="--a:28;--a2:40"></i>
 <i class="k-c4" style="--a:12;--a2:22"></i>
 </span>
 </div>
 <div class="k-balken__gruppe">
 <span class="k-balken__stapel" style="--h:68%;--h2:84%">
 <i class="k-c1" style="--a:58;--a2:40"></i>
 <i class="k-c3" style="--a:28;--a2:38"></i>
 <i class="k-c4" style="--a:14;--a2:22"></i>
 </span>
 </div>
 <i class="k-ziel" style="--y:52%;--y2:60%" aria-hidden="true"></i>
 </div>
 <div class="k-balken__achse">
 <span>Jul</span>
 <span>Aug</span>
 <span>Sep</span>
 <span>Oct</span>
 <span>Nov</span>
 </div>
 <div class="k-legende">
 <span class="k-c1">
 <span class="k-wechsel">
 <span>Bookkeeping</span>
 <span>Trades</span>
 </span>
 </span>
 <span class="k-c3">
 <span class="k-wechsel">
 <span>Year-end</span>
 <span>Health</span>
 </span>
 </span>
 <span class="k-c4">
 <span class="k-wechsel">
 <span>Advisory</span>
 <span>Retail</span>
 </span>
 </span>
 </div>
 </div>
 </div>
 </div>
</div>
```

### Scene: task feed with depth – centre sharp, neighbours dimmed and smaller (life “feed”)

```html
<div class="k-kachel k-kachel--boden k-kachel--feed" data-k-szene data-k-leben="feed" data-k-crop role="img" aria-label="Product view: Reconcile the March statement">
 <div class="k-feed" role="img" aria-label="Tasks being done right now: reconcile the March statement, match this week&#x27;s receipts, enter May deadlines, follow up with Lenz Bakery, recalculate depreciation, check the VAT return">
 <div aria-hidden="true">
 <div class="k-feed__karte" style="--i:0">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M4 7h16M4 12h10M4 17h7" />
 </svg>
 </span>
 <span>Reconcile the March statement</span>
 </div>
 <div class="k-feed__karte" style="--i:1">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M20 6 9 17l-5-5" />
 </svg>
 </span>
 <span>Match this week&#x27;s receipts</span>
 </div>
 <div class="k-feed__karte" style="--i:2">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <rect x="4" y="5" width="16" height="15" rx="2" />
 <path d="M4 10h16M9 3v4M15 3v4" />
 </svg>
 </span>
 <span>Enter May deadlines</span>
 </div>
 <div class="k-feed__karte" style="--i:3">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M5 5h14v10H9l-4 4z" />
 </svg>
 </span>
 <span>Follow up with Lenz Bakery</span>
 </div>
 <div class="k-feed__karte" style="--i:4">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M4 19V9M10 19V5M16 19v-7M21 19H3" />
 </svg>
 </span>
 <span>Recalculate depreciation</span>
 </div>
 <div class="k-feed__karte" style="--i:5">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <circle cx="12" cy="12" r="8" />
 <path d="M12 8v4l3 2" />
 </svg>
 </span>
 <span>Check the VAT return</span>
 </div>
 </div>
 </div>
</div>
```

### Task card on the tile, the open item shimmers (life “schimmer”)

```html
<div class="k-kachel" data-k-szene data-k-leben="schimmer" role="img" aria-label="Product view: Year-end accounts 2026">
 <div class="k-fenster k-pop">
 <div class="k-fenster__kopf">
 <span class="k-fenster__titel">Year-end accounts 2026</span>
 <span class="k-fenster__sub">3 of 4</span>
 </div>
 <div class="k-fenster__inhalt">
 <div class="k-pop__eintrag">
 <span class="k-pop__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M20 6 9 17l-5-5" />
 </svg>
 </span>
 <span>
 <b>Receipts checked</b>
 <small>214 entries</small>
 </span>
 <span class="k-status k-status--ok">Done</span>
 </div>
 <div class="k-pop__eintrag">
 <span class="k-pop__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M20 6 9 17l-5-5" />
 </svg>
 </span>
 <span>
 <b>Assets valued</b>
 <small>12 items</small>
 </span>
 <span class="k-status k-status--ok">Done</span>
 </div>
 <div class="k-pop__eintrag">
 <span class="k-pop__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <circle cx="12" cy="12" r="9" />
 <path d="M12 7v5l3 2" />
 </svg>
 </span>
 <span>
 <b>Provisions</b>
 <small class="k-schimmer">
 <span class="k-schimmer__text">being checked now</span>
 </small>
 </span>
 <span class="k-status k-status--info">Open</span>
 </div>
 <span class="k-pop__aktion">Approve</span>
 </div>
 </div>
</div>
```

### Control window on the band: trust as a real control (access, data location, audit trail)

```html
<div>
 <div class="k-fenster" data-k-obj>
 <div class="k-fenster__kopf">
 <span class="k-live" data-k-obj></span>
 <span class="k-fenster__titel" data-k-obj>Access and audit trail</span>
 <span class="k-fenster__sub" data-k-obj>Stored in Frankfurt</span>
 </div>
 <div class="k-fenster__inhalt">
 <div class="k-pop__eintrag" data-k-obj>
 <span>
 <b>Firm team</b>
 <small>Read and post</small>
 </span>
 <span class="k-status k-status--ok">Active</span>
 </div>
 <div class="k-pop__eintrag" data-k-obj>
 <span>
 <b>External tax audit</b>
 <small>Read only, until 31 Jan</small>
 </span>
 <span class="k-status k-status--neutral">Time-limited</span>
 </div>
 <div class="k-mtab" style="--spalten:1">
 <span class="k-mtab__kopf" data-k-obj>Audit trail today</span>
 <span class="k-mtab__kopf k-mtab__zahl" data-k-obj>Time</span>
 <span data-k-obj>Login with 2FA</span>
 <span class="k-mtab__zahl" data-k-obj>08:45</span>
 <span data-k-obj>Receipt approved</span>
 <span class="k-mtab__zahl" data-k-obj>08:47</span>
 <span data-k-obj>Report opened</span>
 <span class="k-mtab__zahl" data-k-obj data-k-akzent>09:12</span>
 </div>
 </div>
 </div>
</div>
```

### Wheel of sources (T15): turns step by step, the source at the seat stands upright and is named (desktop right, phone below)

```html
<div class="k-rad">
 <div class="k-rad__scheibe">
 <ul class="k-rad__ring" data-grafik aria-label="Connected sources">
 <li class="k-rad__kachel" aria-label="Business account">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M4 10h16M12 4l8 5H4zM6 10v8M10 10v8M14 10v8M18 10v8M4 20h16" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Credit card">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <rect x="3" y="6" width="18" height="12" />
 <path d="M3 10h18M7 15h4" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Till">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <rect x="4" y="11" width="16" height="9" />
 <path d="M7 11V5h10v6M8 15h8" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Online shop">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M3 5h3l2 10h10l2-7H7" />
 <path d="M9 19h1M16 19h1" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Invoices by email">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <rect x="3" y="6" width="18" height="12" />
 <path d="m3 7 9 6 9-6" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Receipt app">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <rect x="7" y="3" width="10" height="18" />
 <path d="M10 7h4M10 11h4M10 15h2" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Cloud folder">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11 1 3.5 3.5 0 0 0 1 7z" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Payroll software">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <circle cx="9" cy="8" r="3" />
 <path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Time tracking">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <circle cx="12" cy="12" r="8" />
 <path d="M12 7v5l3 3" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Mileage log">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M3 16h18M5 16v-4l2-5h10l2 5v4M7 19v-3M17 19v-3" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Inventory">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="m4 8 8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Payment service">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M4 8h14l-3-3M20 16H6l3 3" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Calendar">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <rect x="4" y="5" width="16" height="15" />
 <path d="M4 10h16M8 3v4M16 3v4" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Portfolio">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M4 20h16M7 16v-4M12 16V8M17 16v-6" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Contracts">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6" />
 </svg>
 </li>
 <li class="k-rad__kachel" aria-label="Tax account">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
 <path d="M6 18 18 6" />
 <circle cx="7.5" cy="7.5" r="2" />
 <circle cx="16.5" cy="16.5" r="2" />
 </svg>
 </li>
 </ul>
 <div class="k-rad__mitte">
 <p class="k-d0">Your sources, connected</p>
 </div>
 </div>
</div>
```

### Scene: player cropped and dimmed, calendar as a floating card (for any subject)

```html
<div class="k-kachel k-kachel--anschnitt" data-k-szene data-k-leben="zeile" data-k-crop role="img" aria-label="Product view: Annual review">
 <div class="k-fenster k-kachel__haupt" data-rolle="kontext" aria-hidden="true">
 <div class="k-fenster__kopf">
 <span class="k-fenster__titel">Annual review</span>
 <span class="k-fenster__sub">Recording</span>
 </div>
 <div class="k-fenster__inhalt">
 <div class="k-player">
 <div class="k-player__bild">
 <img data-poster class="k-player__poster k-foto" src="../../sections/images/1600/moments-before-the-supplier-agreement.webp" srcset="../../sections/images/800/moments-before-the-supplier-agreement.webp 800w,../../sections/images/1600/moments-before-the-supplier-agreement.webp 1672w" sizes="(max-width: 767px) 90vw, 420px" width="1672" height="941" alt="" loading="lazy" decoding="async" style="--fokus: 50% 50%">
 <span class="k-player__play">
 <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
 <path d="M4 2.5v11l9-5.5z" />
 </svg>
 </span>
 <span class="k-player__zeit">12:40</span>
 </div>
 <div class="k-player__spur" style="--p:38%">
 <i></i>
 </div>
 </div>
 </div>
 </div>
 <div class="k-schwebe k-schwebe--klein" style="--schwebe-w:340px">
 <div class="k-fenster__kopf">
 <span class="k-fenster__titel">This week</span>
 <span class="k-fenster__sub k-schimmer">
 <span class="k-schimmer__text">Writing the notes</span>
 </span>
 </div>
 <div>
 <div class="k-termine">
 <div class="k-termin">
 <span class="k-termin__zeit">09:00</span>
 <span class="k-termin__titel">
 <b>Receipt review</b>
 <small>Bookkeeping team</small>
 </span>
 <span class="k-status k-status--ok">Done</span>
 </div>
 <div class="k-termin k-c2 k-leben">
 <span class="k-termin__zeit">14:30</span>
 <span class="k-termin__titel">
 <b>Annual review</b>
 <small>with you, 45 min</small>
 </span>
 <span class="k-status k-status--info">Today</span>
 </div>
 </div>
 </div>
 </div>
</div>
```

### Thread (chat/transcript) and settings rows with a switch

```html
<div class="k-kachel" data-k-szene data-k-leben="schalter" role="img" aria-label="Product view: Follow-up questions">
 <div class="k-fenster">
 <div class="k-fenster__kopf">
 <span class="k-fenster__titel">Follow-up questions</span>
 <span class="k-fenster__sub">Receipt 0418</span>
 </div>
 <div class="k-fenster__inhalt">
 <div class="k-verlauf">
 <div class="k-nachricht k-nachricht--blase">
 <span class="k-nachricht__ava">AK</span>
 <div>
 <p class="k-nachricht__kopf">
 <b>Anna Kern</b>
 <small>09:12</small>
 </p>
 <p class="k-nachricht__text">Is the October invoice private or business?</p>
 </div>
 </div>
 <div class="k-nachricht k-nachricht--blase k-nachricht--ich">
 <p class="k-nachricht__text">Business – that was the new workbench.</p>
 </div>
 </div>
 </div>
 </div>
 <div class="k-schwebe k-schwebe--unten k-schwebe--klein">
 <div class="k-einstellung">
 <span>
 <b>Match receipts automatically</b>
 <small>Bank and invoices</small>
 </span>
 <button tabindex="-1" class="k-schalter k-leben" type="button" role="switch" aria-checked="true" aria-label="Match receipts automatically"></button>
 </div>
 </div>
</div>
```

### Bar chart: long y labels
The y scale column fits labels of up to 3 characters (400, 80 %). For 4–5 characters (1,000 · 12.5k) add `.k-balken--skala-lang`: the column widens to three times the axis size and the field, the x axis and the target line move with it. Never write the scale with tabular figures (the comma widens: "1, 000").

## Dark rings, float side room
- Dark mode: recessed fills inside a scene (`.k-pop__eintrag`, others' chat bubbles) carry an opaque ring `--line-raised` (mixed from the lighter neighbour) so their contour stays like light (craft m); initials discs one step softer. SR1 counts a ring within 24 RGB steps of the window ring as the same scene border; avatars are identity marks, not boxes.
- A float (`.k-schwebe--unten/--oben`) at a tile's end edge keeps its shadow inside the stage: `--schwebe-luft-x` (36 px × `--g-schatten` + 16 px) minus `--kachel-x` becomes its end margin when the tile padding is too narrow (4 tiles in a row).
