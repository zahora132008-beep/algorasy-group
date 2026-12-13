ALGORASY GROUP — static store (GitHub Pages)
============================================
Pages
  index.html    home (hero, trust strip, 3 featured pieces, story, contact)
  shop.html     the collection: category filters + search box
  product.html  one piece — open as product.html?id=1 (ids 1-6)
  search.html   search results — search.html?q=watch
  contact.html  WhatsApp, delivery/payment/returns, message form
Files
  style.css     all styling (same palette and type as v1)
  script.js     product data + page logic (top of file: WHATSAPP_NUMBER)

To change the WhatsApp number
  Edit WHATSAPP_NUMBER at the top of script.js (international format, no +, no spaces,
  e.g. 201012345678). Also update the two wa.me links in index.html and contact.html.

To change products
  Edit the `products` array in script.js: name, category, price, tag, description,
  specs, keywords (extra search words), image.

Notes
  Product photos are Unsplash placeholders and the prices are samples.
  Every internal link plays a short page transition before the next page opens.
