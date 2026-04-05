(function() {
  const defaults = {
    company: "Cynix Inc",
    phone: "0725582444",
    email: "info.cynixinc@gmail.com",
    address: "237, Jampettah Street, Colombo 13"
  };

  function getParam(key) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(key) || defaults[key];
  }

  const data = {
    company: getParam('company'),
    name: getParam('name'),
    phone: getParam('phone'),
    email: getParam('email'),
    address: getParam('address')
  };

  document.querySelectorAll('img[alt="Rotal"]').forEach(function(el) {
    el.alt = data.company;
  });

  document.querySelectorAll('.copyright-text a').forEach(function(el) {
    if (el.textContent === 'Rotal') el.textContent = data.company;
  });
  document.querySelectorAll('.copyright-text').forEach(function(el) {
    var html = el.innerHTML;
    if (html.includes('Rotal')) {
      el.innerHTML = html.replace(/Rotal/g, data.company);
    }
  });

  document.querySelectorAll('a[href^="tel:"]').forEach(function(el) {
    el.textContent = data.phone;
    el.href = 'tel:' + data.phone;
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach(function(el) {
    el.textContent = data.email;
    el.href = 'mailto:' + data.email;
  });

  document.querySelectorAll('.box-text').forEach(function(el) {
    var text = el.textContent || '';
    if (text.includes('Lane') || text.includes('Holy park') || text.includes('California')) {
      el.textContent = data.address;
    }
  });

  document.querySelectorAll('.header-links li').forEach(function(el) {
    var text = el.textContent || '';
    if (text.includes('Eskaton') || text.includes('Austria') || text.includes('45')) {
      el.innerHTML = el.innerHTML.replace(/45 New Eskaton Road, Austria/g, data.address);
    }
  });

  document.querySelectorAll('.header-logo a').forEach(function(el) {
    el.setAttribute('aria-label', data.company);
    // Update text logo with company name
    el.textContent = data.company;
  });
})();
