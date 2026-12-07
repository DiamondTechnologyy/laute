(() => {
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  function closeMenu() {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
    mobileNav.hidden = true;
    document.body.classList.remove('menu-open');
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
      mobileNav.hidden = open;
      document.body.classList.toggle('menu-open', !open);
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 980) closeMenu(); });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.agenda-item')];
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    const chosen = button.dataset.filter;
    cards.forEach(card => { card.hidden = chosen !== 'todos' && card.dataset.category !== chosen; });
  }));

  // Painel interativo da página inicial: Ensino, Pesquisa e Extensão.
  const explorer = document.getElementById('laute-explorer');
  if (explorer) {
    const tabs = Array.from(explorer.querySelectorAll('[data-explorer-tab]'));
    const panels = Array.from(explorer.querySelectorAll('[data-explorer-panel]'));
    const counter = explorer.querySelector('#explorer-count');
    const marks = Array.from(explorer.querySelectorAll('.explorer-progress i'));

    function activatePillar(index, focusTab = false) {
      if (!Number.isInteger(index) || index < 0 || index >= tabs.length) return;
      const selected = tabs[index];
      const key = selected.dataset.explorerTab;
      explorer.dataset.active = key;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => {
        panel.hidden = panel.dataset.explorerPanel !== key;
      });
      marks.forEach((mark, i) => mark.classList.toggle('is-active', i === index));
      if (counter) counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(tabs.length).padStart(2, '0');
      if (focusTab) selected.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activatePillar(index));
      tab.addEventListener('keydown', event => {
        let next = null;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          activatePillar(next, true);
        }
      });
    });
    activatePillar(0);
  }

  const form = document.getElementById('contact-form');
  if (form) {
    const feedback = document.getElementById('form-feedback');
    const assuntoField = form.querySelector('#assunto');
    if (assuntoField && new URLSearchParams(location.search).get('assunto') === 'patrocinio') assuntoField.value = 'Patrocínio e divulgação';
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const nome = form.querySelector('#nome').value.trim();
      const email = form.querySelector('#email').value.trim();
      const telefone = form.querySelector('#telefone').value.trim();
      const assunto = assuntoField.value;
      const mensagem = form.querySelector('#mensagem').value.trim();
      if (!nome || !email || !assunto || !mensagem) {
        if (feedback) feedback.textContent = 'Preencha os campos obrigatórios.';
        return;
      }
      const body = 'Olá, diretoria da LAUTE!\n\n' + mensagem +
       '\n\n---\nNome: ' + nome + '\nE-mail: ' + email +
       (telefone ? '\nTelefone: ' + telefone : '') +
       '\nAssunto: ' + assunto;
      const url = 'mailto:diretoria.laute@gmail.com?subject=' +
        encodeURIComponent('[Site LAUTE] ' + assunto) + '&body=' + encodeURIComponent(body);
      if (feedback) feedback.textContent = 'Abrindo seu aplicativo de e-mail. Confirme o envio na mensagem preparada; nenhuma mensagem foi enviada automaticamente pelo site.';
      window.location.href = url;
    });
  }
})();