// Approved phone routing; reapply after exported HTML or quote-modal regeneration.
export function applyContactDetails(html, route) {
  const contacts = [
    { name: 'Prajesh Patel', tel: '+919227288225', display: '+91 92272 88225' },
    { name: 'Ronak Patel', tel: '+919979588225', display: '+91 99795 88225' },
    { name: 'Renu', tel: '+919924788225', display: '+91 99247 88225' },
  ];
  const contact = route.startsWith('/bars/') ? contacts[1] : route.startsWith('/ss-products/') ? contacts[2] : null;
  if (contact) {
    return html
      .replace(/href="tel:\+91(?:9924788225|9979588225|9227288225)"/g, `href="tel:${contact.tel}"`)
      .replace(/https:\/\/wa\.me\/\+?91(?:9924788225|9979588225|9227288225)/g, `https://wa.me/${contact.tel.slice(1)}`)
      .replace(/\+91\s+(?:99247\s?88225|99795\s?88225|92272\s?88225)/g, contact.display);
  }
  const rows = (cls, textCls, showName = true) => contacts.map(({ name, tel, display }) =>
    `<a href="tel:${tel}" class="${cls}" aria-label="Call ${name} at ${display}"><div class="${textCls}">${showName ? name + '<br/>' : ''}${display}</div></a>`).join('');
  // Each shared footer and general call card lists all three approved contacts.
  html = html.replace(/(?:<a\b(?=[^>]*href="tel:[^"]+")(?=[^>]*class="uui-footer01_link w-inline-block")[^>]*><div class="text-block-3">[\s\S]*?<\/div><\/a>\s*)+/g,
    rows('uui-footer01_link w-inline-block', 'text-block-3'));
  const hero = `<div class="codex-contact-links--hero">${rows('link-block-2 w-inline-block', 'text-6', false)}</div>`;
  html = html.replace(/<div class="codex-contact-links--hero">(?:<a\b[^>]*><div class="text-6">[\s\S]*?<\/div><\/a>)+<\/div>|<a\b(?=[^>]*href="tel:[^"]+")(?=[^>]*class="link-block-2 w-inline-block")[^>]*><div class="text-6">[\s\S]*?<\/div><\/a>/g, hero);
  if (route === '/contact') {
    const mainRows = rows('link-block-3 w-inline-block', 'list-item-text');
    // The existing cards end with email links; replace their phone rows only.
    html = html.replace(/(<div class="text-8">(?:Contact Us|For Sales Enquiries )<\/div><\/div>)(?:\s*<a\b(?=[^>]*href="(?:tel:[^"]+|#)")(?=[^>]*class="link-block-3 w-inline-block")[^>]*><div class="list-item-text">[\s\S]*?<\/div><\/a>)+(?=\s*<a href="mailto:)/g, (_, heading) => heading + mainRows);
  }
  const inline = contacts.map(({ name, tel, display }) => `<a href="tel:${tel}" aria-label="Call ${name} at ${display}">${display}</a>`).join(' / ');
  html = html.replace(/(For anything urgent, call )[\s\S]*?(?=\.<\/p><\/div><div class="codex-quote__state codex-quote__state--error")/g, `$1${inline}`);
  // General WhatsApp remains on the established primary number (Renu).
  return html.replace(/https:\/\/wa\.me\/\+919924788225/g, 'https://wa.me/919924788225');
}
