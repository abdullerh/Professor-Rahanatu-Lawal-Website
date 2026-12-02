/* Shared menu + footer for every page. Add or rename pages here once. */
const NAV = [
  ['Home', 'home.html', 'home'],
  ['About', 'About.html', 'about'],
  ['Research Interest', 'Research Interest.html', 'interest'],
  ['Community Service', 'Public Service.html', 'service'],
  ['Research', 'Research.html', 'research'],
  ['Publications', 'Publications.html', 'publications'],
  ['Achievements', 'Achievements.html', 'achievements'],
  ['News', 'News.html', 'news'],
  ['Contact', 'Contact.html', 'contact']
];

/* Her years at ABU, counted from February 2002 so the number stays correct every year */
function yearsAtABU() {
  const start = new Date(2002, 1, 1), now = new Date();
  let y = now.getFullYear() - start.getFullYear();
  if (now < new Date(now.getFullYear(), 1, 1)) y--;
  return y;
}

function navHTML() {
  const active = document.body.dataset.page || '';
  const items = NAV.map(([label, href, key]) => {
    const on = key === active;
    return `
    <li class="nav-item">
      <a href="${href}" ${on ? 'aria-current="page"' : ''}
         class="tw-relative tw-block tw-whitespace-nowrap tw-px-4 xl:tw-px-2 2xl:tw-px-3 tw-py-3 tw-font-display tw-text-[15px] tw-uppercase tw-tracking-[.08em] tw-no-underline tw-transition-colors
         ${on ? 'tw-text-amber' : 'tw-text-ink'} hover:tw-text-amber
         xl:after:tw-absolute xl:after:tw-inset-x-2 2xl:after:tw-inset-x-3 xl:after:tw-bottom-1 xl:after:tw-h-0.5 xl:after:tw-bg-amber xl:after:tw-content-[''] xl:after:tw-transition-transform ${on ? 'xl:after:tw-scale-x-100' : 'xl:after:tw-scale-x-0'} hover:after:tw-scale-x-100">${label}</a>
    </li>`;
  }).join('');
  /* Menu button: amber outline + white icon so it stands out on the dark bar */
  return `
  <nav class="navbar navbar-expand-xl tw-sticky tw-top-0 tw-z-[1030] tw-bg-char/95 tw-backdrop-blur tw-border-b tw-border-char-line tw-py-3" aria-label="Main">
    <div class="container-fluid tw-max-w-page tw-mx-auto tw-px-4 sm:tw-px-6">
      <a class="navbar-brand tw-m-0 tw-mr-4 tw-flex tw-items-center tw-gap-3 tw-no-underline" href="home.html">
        <img src="assets/icons/favicon.svg" alt="" width="36" height="36" class="tw-h-9 tw-w-9 tw-rounded-md">
        <span class="tw-hidden min-[300px]:tw-inline tw-font-display tw-text-base xs:tw-text-lg tw-font-semibold tw-uppercase tw-leading-tight tw-tracking-wide tw-text-ink">Prof. Rahanatu Lawal</span>
      </a>
      <button class="navbar-toggler tw-rounded-md tw-border-2 tw-border-amber tw-bg-transparent tw-px-3 tw-py-2 hover:tw-bg-amber/15 focus:tw-shadow-[0_0_0_3px_rgba(245,183,49,.4)]"
              type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Open menu">
        <i class="fa-solid fa-bars tw-text-xl tw-text-white" aria-hidden="true"></i>
      </button>
      <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul class="navbar-nav tw-pt-3 xl:tw-pt-0">${items}</ul>
      </div>
    </div>
  </nav>`;
}

function footerHTML() {
  return `
  <footer class="tw-bg-char-deep tw-border-t tw-border-char-line">
    <div class="tw-max-w-page tw-mx-auto tw-px-4 sm:tw-px-6 tw-py-10 tw-grid tw-gap-8 md:tw-grid-cols-3">
      <div>
        <p class="tw-mb-2 tw-font-display tw-text-lg tw-uppercase tw-tracking-wide tw-text-ink">Prof. Rahanatu Lawal</p>
        <p class="tw-mb-0 tw-font-serif tw-text-ink-muted">Department of Political Science and International Studies, Ahmadu Bello University, Zaria, Nigeria.</p>
      </div>
      <div>
        <p class="tw-mb-2 tw-font-display tw-text-sm tw-uppercase tw-tracking-[.12em] tw-text-amber">Get in touch</p>
        <p class="tw-mb-1 tw-font-serif"><a href="mailto:rlawal@abu.edu.ng" class="tw-text-ink tw-no-underline hover:tw-text-amber">rlawal@abu.edu.ng</a></p>
        <p class="tw-mb-0 tw-font-serif"><a href="Contact.html" class="tw-text-ink tw-no-underline hover:tw-text-amber">All contact details &rarr;</a></p>
      </div>
      <div class="md:tw-text-right">
        <a href="Professor Rahanatu Lawal's CV 2026.docx" class="tw-inline-block tw-rounded-sm tw-bg-amber tw-px-5 tw-py-2.5 tw-font-display tw-uppercase tw-tracking-wider tw-text-char tw-no-underline hover:tw-bg-amber-soft">Download CV</a>
      </div>
    </div>
    <p class="tw-m-0 tw-border-t tw-border-char-line tw-px-4 tw-py-4 tw-text-center tw-font-serif tw-text-sm tw-text-ink-muted">&copy; ${new Date().getFullYear()} Professor Rahanatu Lawal</p>
  </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.body.insertAdjacentHTML('afterbegin', navHTML());
  document.body.insertAdjacentHTML('beforeend', footerHTML());
  document.querySelectorAll('[data-years]').forEach((el) => (el.textContent = yearsAtABU()));
});
