# Components · wechsler

Markup per component to insert: take classes and attributes as they are, content from your own brief. Never override the style.

## Switchers · Quote, carousel, steps

Every change glides: the old state leaves faster, the new one arrives overlapping. Slots keep their size. One DOM copy per switcher (never a separate phone copy); all panels share one grid cell, the tallest sets the height; every panel shows its own scene. Steps (T11): the stage stays centred, the step at stage centre is active, same beat.

### Quote switcher · brands as the selector (active 80%, others 20% ink)

```html
<div class="k-zitat">
 <div class="k-zitat__buehne">
 <figure class="k-zitat__eintrag" data-aktiv aria-hidden="false">
 <blockquote>“Since we switched, our year-end accounts arrive two weeks earlier, and the follow-up questions have almost disappeared.”</blockquote>
 <figcaption class="k-zitat__name">
 Miriam Kolb
 <span>Managing director, Mirelo</span>
 </figcaption>
 </figure>
 <figure class="k-zitat__eintrag" aria-hidden="true">
 <blockquote>“Every month we see where we stand – without maintaining a spreadsheet ourselves.”</blockquote>
 <figcaption class="k-zitat__name">
 Jonas Brandt
 <span>Owner, Selvana</span>
 </figcaption>
 </figure>
 <figure class="k-zitat__eintrag" aria-hidden="true">
 <blockquote>“Succession was settled within a year. No detours, with fixed dates.”</blockquote>
 <figcaption class="k-zitat__name">
 Helga Sommer
 <span>Senior owner, Brasswick</span>
 </figcaption>
 </figure>
 </div>
 <div class="k-zitat__logos" role="group" aria-label="Choose a quote"> 
 <button class="k-zitat__logo" type="button" aria-current="true" aria-label="Quote from Mirelo"><span class="k-demo-logo t-b2" data-k-mark="m5" role="img" aria-label="Mirelo (placeholder logo)"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" aria-hidden="true"><g><g><path fill="currentColor" d="M0 33C0 36.8653 3.13384 39.9987 6.99958 39.9987L14 39.9999C13.2133 39.9999 12.4947 39.5522 12.1486 38.8458L11.0002 36.5006C9.95114 34.359 7.77413 33.0014 5.38922 33.0012L0 33ZM6.27879e-08 22.0075C6.27879e-08 25.8693 3.13386 29 6.99963 29L19 28.9925C18.2133 28.9925 17.4947 28.5453 17.1485 27.8395L16.0002 25.4963C14.9511 23.3566 12.7741 22.0002 10.3892 22L6.27879e-08 22.0075ZM17.417 0C19.8022 0 21.9791 1.35633 23.0283 3.49577L24.1777 5.83863C24.5198 6.53564 25.2245 6.97988 26 6.99056L7 7C3.13401 7 6.27879e-08 3.86978 6.27879e-08 0.00846622L17.417 0ZM13.417 11C15.8022 11 17.9791 12.3563 19.0283 14.4956L20.1777 16.8384C20.5198 17.5353 21.2245 17.9796 22 17.9902L7 18C3.13401 18 6.27879e-08 14.8699 6.27879e-08 11.0088L13.417 11Z"/></g><path fill="currentColor" opacity=".55" d="M40 0C40 3.86525 36.8662 6.99866 33.0004 6.99866L26 6.9999C26.7867 6.9999 27.5053 6.55222 27.8514 5.84583L28.9998 3.50057C30.0489 1.35903 32.2259 0.00140065 34.6108 0.0012436L40 0ZM40 11.0076C40 14.8694 36.8661 18 33.0004 18L22 17.9925C22.7868 17.9925 23.5053 17.5453 23.8515 16.8395L24.9998 14.4963C26.0489 12.3567 28.2259 11.0003 30.6108 11.0001L40 11.0076ZM22.583 33C20.1978 33 18.0209 34.3563 16.9717 36.4958L15.8223 38.8386C15.4803 39.5356 14.7755 39.9799 14 39.9906L33 40C36.866 40 40 36.8698 40 33.0085L22.583 33ZM27.583 22C25.1978 22 23.0209 23.3563 21.9717 25.4956L20.8223 27.8384C20.4802 28.5353 19.7755 28.9796 19 28.9902L33 29C36.866 29 40 25.8699 40 22.0088L27.583 22Z"/></g></svg><b>Mirelo</b></span></button>
 <button class="k-zitat__logo" type="button" aria-label="Quote from Selvana"><span class="k-demo-logo t-b2" data-k-mark="m14" role="img" aria-label="Selvana (placeholder logo)"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 35" fill="none" aria-hidden="true"><g><path fill-rule="evenodd" clip-rule="evenodd" d="M25 30C26.3132 30 27.6136 29.7413 28.8268 29.2388C30.0401 28.7362 31.1425 27.9997 32.0711 27.0711C32.9997 26.1425 33.7362 25.0401 34.2388 23.8268C34.7413 22.6136 35 21.3132 35 20C35 16.0218 33.4196 12.2064 30.6066 9.3934C27.7936 6.58035 23.9782 5 20 5C16.0218 5 12.2064 6.58035 9.3934 9.3934C6.58035 12.2064 5 16.0218 5 20C5 21.3132 5.25866 22.6136 5.7612 23.8268C6.26375 25.0401 7.00035 26.1425 7.92893 27.0711C8.85752 27.9997 9.95991 28.7362 11.1732 29.2388C12.3864 29.7413 13.6868 30 15 30H25ZM20 9C17.0826 9 14.2847 10.1589 12.2218 12.2218C10.1589 14.2847 9 17.0826 9 20C9 20.7879 9.15519 21.5681 9.45672 22.2961C9.75825 23.0241 10.2002 23.6855 10.7574 24.2426C11.3145 24.7998 11.9759 25.2417 12.7039 25.5433C13.4319 25.8448 14.2121 26 15 26H25C25.7879 26 26.5681 25.8448 27.2961 25.5433C28.0241 25.2417 28.6855 24.7998 29.2426 24.2426C29.7998 23.6855 30.2417 23.0241 30.5433 22.2961C30.8448 21.5681 31 20.7879 31 20C31 17.0826 29.8411 14.2847 27.7782 12.2218C25.7153 10.1589 22.9174 9 20 9Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M13 35C11.2928 35 9.60238 34.612 8.02512 33.8582C6.44792 33.1044 5.0148 31.9995 3.80761 30.6066C2.60047 29.2137 1.64289 27.5602 0.989566 25.7403C0.336257 23.9204 0 21.9698 0 20C0 14.6957 2.10714 9.60859 5.85787 5.85786C9.60859 2.10714 14.6957 0 20 0C25.3043 0 30.3914 2.10714 34.1421 5.85786C37.8929 9.60859 40 14.6957 40 20C40 21.9698 39.6637 23.9204 39.0104 25.7403C38.3571 27.5602 37.3995 29.2137 36.1924 30.6066C34.9852 31.9995 33.5521 33.1044 31.9749 33.8582C30.3976 34.612 28.7072 35 27 35H13ZM8.68629 8.68629C11.6869 5.68571 15.7565 4 20 4C24.2435 4 28.3131 5.68571 31.3137 8.68629C34.3143 11.6869 36 15.7565 36 20C36 21.5179 35.7404 23.0107 35.2457 24.3888C34.751 25.7668 34.0376 26.9854 33.1696 27.9869C32.3026 28.9873 31.3045 29.7452 30.25 30.2492C29.1981 30.752 28.0957 31 27 31H13C11.9043 31 10.8019 30.752 9.74999 30.2492C8.69549 29.7452 7.6974 28.9873 6.83037 27.9869C5.96242 26.9854 5.24903 25.7668 4.75433 24.3888C4.25961 23.0107 4 21.5179 4 20C4 15.7565 5.68571 11.6869 8.68629 8.68629Z" fill="currentColor"/><path d="M25 25H19.9956C19.6596 24.9997 19.3261 24.9655 19 24.899C18.368 24.77 17.7637 24.5192 17.2222 24.1573C16.3999 23.6079 15.759 22.8271 15.3806 21.9134C15.2579 21.6171 15.1645 21.3112 15.101 21C14.9686 20.3515 14.9657 19.6799 15.0961 19.0245C15.289 18.0546 15.7652 17.1637 16.4645 16.4645C17.1637 15.7652 18.0546 15.289 19.0245 15.0961C19.0549 15.09 19.0852 15.0843 19.1156 15.0788C19.4087 15.0262 19.7047 15 20 15C20.6535 15 21.3038 15.1281 21.9134 15.3806C22.827 15.759 23.6079 16.3999 24.1573 17.2221C24.7068 18.0444 25 19.0111 25 20H21C21 19.8022 20.9414 19.6089 20.8315 19.4444C20.7216 19.28 20.5654 19.1518 20.3827 19.0761C20.2 19.0004 19.9989 18.9806 19.8049 19.0192C19.6109 19.0578 19.4327 19.153 19.2929 19.2929C19.153 19.4327 19.0578 19.6109 19.0192 19.8049C18.9806 19.9989 19.0004 20.2 19.0761 20.3827C19.1518 20.5654 19.28 20.7216 19.4444 20.8315C19.6089 20.9414 19.8022 21 20 21H25C25.1313 21 25.2614 20.9741 25.3827 20.9239C25.504 20.8736 25.6142 20.8 25.7071 20.7071C25.8 20.6142 25.8736 20.504 25.9239 20.3827C25.9741 20.2614 26 20.1313 26 20C26 18.4087 25.3679 16.8826 24.2426 15.7574C23.1174 14.6321 21.5913 14 20 14C19.8274 14 19.6556 14.0074 19.485 14.0221C19.0657 14.0582 18.6535 14.1382 18.255 14.2594C17.8629 14.3785 17.484 14.5376 17.1243 14.734C16.7123 14.959 16.3255 15.233 15.973 15.5522C15.8996 15.6186 15.8277 15.687 15.7574 15.7574C15.2651 16.2496 14.8672 16.8187 14.5753 17.4363C14.4294 17.7451 14.3099 18.066 14.2185 18.3956C14.1139 18.7724 14.0459 19.1604 14.0166 19.5544C14.0056 19.7022 14 19.8508 14 20C14 20.7841 14.1537 21.5646 14.4567 22.2961C14.9109 23.3925 15.6799 24.3295 16.6666 24.9888C16.6722 24.9926 16.6778 24.9963 16.6834 25H15C14.3434 25 13.6932 24.8707 13.0866 24.6194C12.48 24.3681 11.9288 23.9998 11.4645 23.5355C11.0002 23.0712 10.6319 22.52 10.3806 21.9134C10.1293 21.3068 10 20.6566 10 20C10 17.3478 11.0536 14.8043 12.9289 12.9289C14.8043 11.0536 17.3478 10 20 10C22.6522 10 25.1957 11.0536 27.0711 12.9289C28.9464 14.8043 30 17.3478 30 20C30 20.6566 29.8707 21.3068 29.6194 21.9134C29.3681 22.52 28.9998 23.0712 28.5355 23.5355C28.0712 23.9998 27.52 24.3681 26.9134 24.6194C26.3068 24.8707 25.6566 25 25 25Z" fill="currentColor"/></g></svg><b>Selvana</b></span></button>
 <button class="k-zitat__logo" type="button" aria-label="Quote from Brasswick"><span class="k-demo-logo t-d" data-k-mark="m11" role="img" aria-label="brasswick (placeholder logo)"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 39" fill="none" aria-hidden="true"><g><path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" fill="currentColor" opacity=".55"/><g><path d="M17.4231 27.1022L11.4199 36.0002H33.5015L49.0007 13.0273H32.7031L23.2071 27.1022H17.4231Z" fill="currentColor"/></g></g></svg><b>brasswick</b></span></button>
 </div>
</div>
```

### Carousel · arrows right in the head, the track glides

```html
<div class="k-karussell" role="region" aria-roledescription="Carousel" aria-label="Client stories">
 <div class="k-karussell__kopf">
 <h2 class="k-d1">How clients work with us</h2>
 <div class="k-karussell__pfeile">
 <button class="k-iconbtn" type="button" data-richtung="zurueck" aria-label="Previous">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </button>
 <button class="k-iconbtn" type="button" data-richtung="vor" aria-label="Next">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M5 12h13M13 6l6 6-6 6" />
 </svg>
 </button>
 </div>
 </div>
 <div class="k-karussell__fenster">
 <div class="k-karussell__spur">
 <a class="k-story" data-objekt href="#" role="group" aria-roledescription="Slide">
 <div class="k-kunstflaeche" aria-hidden="true"></div>
 <span class="k-story__eyebrow">Family business · Succession</span>
 <span class="k-story__title">Handover planned across two generations</span>
 </a>
 <a class="k-story" data-objekt href="#" role="group" aria-roledescription="Slide">
 <div class="k-kunstflaeche" aria-hidden="true"></div>
 <span class="k-story__eyebrow">Practice · Tax</span>
 <span class="k-story__title">Three locations, one set of books</span>
 </a>
 <a class="k-story" data-objekt href="#" role="group" aria-roledescription="Slide">
 <div class="k-kunstflaeche" aria-hidden="true"></div>
 <span class="k-story__eyebrow">Trades · Year-end</span>
 <span class="k-story__title">Year-end in March, not autumn</span>
 </a>
 </div>
 </div>
</div>
```

### Step list · the stage stays put, the step at screen centre is active (phone: one image per step)

```html
<div class="k-schritte">
 <div class="k-schritte__buehne">
 <div class="k-kachel k-kachel--boden k-kachel--feed" data-k-szene data-k-leben="feed" data-k-crop role="img" aria-label="Product view: Savings bank statement, 48 entries">
 <div class="k-feed" role="img" aria-label="Savings bank statement, 48 entries, Brandt Timber invoice, cash report week 48, fuel receipt of 24 November, November phone bill, donation receipt Food Bank">
 <div aria-hidden="true">
 <div class="k-feed__karte" style="--i:0">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 20h18M12 3l8 5H4z" />
 </svg>
 </span>
 <span>Savings bank statement, 48 entries</span>
 </div>
 <div class="k-feed__karte" style="--i:1">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M7 3h7l4 4v14H7z" />
 <path d="M14 3v4h4M10 12h5M10 16h5" />
 </svg>
 </span>
 <span>Brandt Timber invoice</span>
 </div>
 <div class="k-feed__karte" style="--i:2">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <rect x="4" y="6" width="16" height="13" rx="2" />
 <path d="M4 11h16M9 15h2" />
 </svg>
 </span>
 <span>Cash report week 48</span>
 </div>
 <div class="k-feed__karte" style="--i:3">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M5 20V5h9v15M3 20h13M14 9h3l2 3v6" />
 </svg>
 </span>
 <span>Fuel receipt, 24 November</span>
 </div>
 <div class="k-feed__karte" style="--i:4">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <rect x="3" y="5" width="18" height="14" rx="2" />
 <path d="m4 7 8 6 8-6" />
 </svg>
 </span>
 <span>November phone bill</span>
 </div>
 <div class="k-feed__karte" style="--i:5">
 <span class="k-feed__icon">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
 <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
 </svg>
 </span>
 <span>Donation receipt, Food Bank</span>
 </div>
 </div>
 </div>
 </div>
 <div class="k-kachel" data-k-szene data-k-leben="wechsel" role="img" aria-label="Product view: Monthly report · Revenue">
 <div class="k-fenster k-fenster--diagramm">
 <div class="k-fenster__kopf">
 <span class="k-fenster__titel">
 Monthly report ·
 <span class="k-wechsel">
 <span>Revenue</span>
 <span>Costs</span>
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
 <i class="k-balken__b k-c1" style="--h:52%;--h2:38%;max-width:44px"></i>
 </div>
 <div class="k-balken__gruppe">
 <i class="k-balken__b k-c1" style="--h:58%;--h2:41%;max-width:44px"></i>
 </div>
 <div class="k-balken__gruppe">
 <i class="k-balken__b k-c1" style="--h:49%;--h2:44%;max-width:44px"></i>
 </div>
 <div class="k-balken__gruppe">
 <i class="k-balken__b k-c1" style="--h:66%;--h2:40%;max-width:44px"></i>
 </div>
 <div class="k-balken__gruppe">
 <i class="k-balken__b k-c1" style="--h:61%;--h2:46%;max-width:44px"></i>
 </div>
 <div class="k-balken__gruppe">
 <i class="k-balken__b k-c1" style="--h:74%;--h2:43%;max-width:44px"></i>
 </div>
 <i class="k-ziel" style="--y:55%;--y2:42%" aria-hidden="true"></i>
 </div>
 <div class="k-balken__achse">
 <span>Jun</span>
 <span>Jul</span>
 <span>Aug</span>
 <span>Sep</span>
 <span>Oct</span>
 <span>Nov</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 <div class="k-kachel k-kachel--anschnitt" data-k-szene data-k-leben="schimmer" data-k-crop role="img" aria-label="Product view: Deadlines">
 <div class="k-fenster k-kachel__haupt" data-rolle="kontext" aria-hidden="true">
 <div class="k-fenster__reiter">
 <span class="is-on">Deadlines</span>
 <span>Payments</span>
 <span>Filings</span>
 </div>
 <div class="k-mtab k-mtab--weit" style="--spalten:3">
 <span class="k-mtab__kopf">Deadline</span>
 <span class="k-mtab__kopf">Type</span>
 <span class="k-mtab__kopf">Due</span>
 <span class="k-mtab__kopf k-mtab__zahl">Amount</span>
 <span>
 <i class="k-marke">U</i>
 VAT Nov
 </span>
 <span>Advance return</span>
 <span>10 Dec</span>
 <span class="k-mtab__zahl">€4,812</span>
 <span>
 <i class="k-marke">L</i>
 Payroll tax Nov
 </span>
 <span>Return</span>
 <span>10 Dec</span>
 <span class="k-mtab__zahl">€2,140</span>
 <span>
 <i class="k-marke">S</i>
 Social security
 </span>
 <span>Contribution statement</span>
 <span>22 Dec</span>
 <span class="k-mtab__zahl">€6,930</span>
 <span>
 <i class="k-marke">E</i>
 Income tax
 </span>
 <span>Prepayment</span>
 <span>10 Dec</span>
 <span class="k-mtab__zahl">€1,500</span>
 <span>
 <i class="k-marke">G</i>
 Trade tax
 </span>
 <span>Prepayment</span>
 <span>15 Feb</span>
 <span class="k-mtab__zahl">€880</span>
 <span>
 <i class="k-marke">J</i>
 Year-end accounts
 </span>
 <span>Disclosure</span>
 <span>31 Dec</span>
 <span class="k-mtab__zahl">–</span>
 <span>
 <i class="k-marke">U</i>
 VAT Dec
 </span>
 <span>Advance return</span>
 <span>10 Jan</span>
 <span class="k-mtab__zahl">–</span>
 </div>
 </div>
 <div class="k-schwebe">
 <span class="k-schimmer">
 <svg class="k-schimmer__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
 <path d="M12 4a8 8 0 0 1 7.4 5" />
 <path d="M12 20a8 8 0 0 1-7.4-5" />
 <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
 </svg>
 <span class="k-schimmer__text">Filing payroll tax</span>
 </span>
 </div>
 </div>
 </div>
 <ol class="k-schritte__liste">
 <li class="k-schritt">
 <div class="k-schritt__bild"></div>
 <h3 class="k-schritt__titel">Receipts arrive on their own</h3>
 <p class="k-schritt__text">Bank, invoices and till come in every day – you only photograph what arrives on pa.</p>
 </li>
 <li class="k-schritt">
 <div class="k-schritt__bild"></div>
 <h3 class="k-schritt__titel">A clear picture every month</h3>
 <p class="k-schritt__text">A short report with three figures and one sentence on what changed.</p>
 </li>
 <li class="k-schritt">
 <div class="k-schritt__bild"></div>
 <h3 class="k-schritt__titel">No deadline gets lost</h3>
 <p class="k-schritt__text">We file on time and tell you in advance what to pay.</p>
 </li>
 </ol>
</div>
```

## Steps on the phone
`.k-schritt__bild` that is a `.k-kachel` keeps the tile's paper + floor gradient; only non-tile step images get `--surface-subtle` (craft n: one stage surface per page).
