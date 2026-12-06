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
  const form = document.getElementById('contact-form');
  if (form) {
    const feedback = document.getElementById('form-feedback');
    const assuntoField = form.querySelector('#assunto');
    if (assuntoField && new URLSearchParams(location.search).get('assunto') === 'doacao') assuntoField.value = 'Apoio e doações';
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
      const url = 'mailto:laute.anhanguera@gmail.com?subject=' +
        encodeURIComponent('[Site LAUTE] ' + assunto) + '&body=' + encodeURIComponent(body);
      if (feedback) feedback.textContent = 'Abrindo seu aplicativo de e-mail. Confirme o envio na mensagem preparada; nenhuma mensagem foi enviada automaticamente pelo site.';
      window.location.href = url;
    });
  }
})();