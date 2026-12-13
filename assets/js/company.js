/* GiGi Ventures — company.js
   Role counts, team filters and deep links (#role-…) for the careers list.
   Roles live in company.html so they render (and index) without JavaScript. */
(() => {
  'use strict';

  const roles = Array.from(document.querySelectorAll('[data-role]'));
  document.querySelectorAll('[data-role-count]').forEach((el) => {
    el.textContent = String(roles.length);
  });

  // The "Intern / working student" filter is not a team: it picks the roles marked data-student.
  const STUDENT = 'Intern / working student';
  const isMatch = (role, team) => team === 'all' || (team === STUDENT ? role.hasAttribute('data-student') : role.dataset.team === team);

  const filters = document.querySelector('[data-filters]');
  const empty = document.querySelector('[data-roles-empty]');
  if (filters) {
    const buttons = Array.from(filters.querySelectorAll('button[data-filter]'));
    buttons.forEach((btn) => {
      const team = btn.dataset.filter;
      const n = roles.filter((r) => isMatch(r, team)).length;
      const label = document.createElement('span'); // the label sits in its own element, so it is translated whatever the count is
      label.textContent = btn.textContent;
      btn.textContent = '';
      const badge = document.createElement('span');
      badge.className = 'c-filters__n';
      badge.textContent = String(n);
      btn.append(label, ' ', badge); // the space keeps the accessible name "All 8", not "All8"
      if (team !== 'all' && n === 0) btn.hidden = true;
    });

    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      const team = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      roles.forEach((role) => {
        const match = isMatch(role, team);
        role.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  // Deep link straight into a role: company.html#role-food-ops
  const openFromHash = () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (target && target.matches('details[data-role]')) {
      target.hidden = false;
      target.open = true;
    }
  };
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
