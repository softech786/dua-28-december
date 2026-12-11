const openButton = document.querySelector('#open');
openButton.addEventListener('click', () => {
  document.body.classList.add('opened');
  document.querySelector('#cover').setAttribute('aria-hidden', 'true');
  document.querySelector('#invitation').setAttribute('tabindex', '-1');
  document.querySelector('#invitation').focus({preventScroll:true});
});
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
  const language = button.dataset.language;
  document.querySelectorAll('[data-language]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('.english').hidden = language !== 'en';
  document.querySelector('.urdu').hidden = language !== 'ur';
  openButton.textContent = language === 'ur' ? 'دعوت نامہ کھولیں' : 'Open invitation';
}));
