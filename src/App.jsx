/* TopBS — Single-file React + Tailwind template (App.jsx) */

/* Translations and sample products included. Contact form posts to FormSubmit using your email. */

import React, { useState } from 'react';

const translations = {
  en: {
    brand: 'TopBS',
    tagline: 'Casual summer clothing — men & women',
    products: 'Products',
    contact: 'Contact',
    inquire: 'Inquire',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send Message',
    language: 'Language',
  },
  es: { brand: 'TopBS', tagline: 'Ropa casual de verano — hombres y mujeres', products: 'Productos', contact: 'Contacto', inquire: 'Consultar', name: 'Nombre', email: 'Correo', message: 'Mensaje', send: 'Enviar mensaje', language: 'Idioma' },
  fr: { brand: 'TopBS', tagline: 'Vêtements décontractés d\\'été — hommes & femmes', products: 'Produits', contact: 'Contact', inquire: 'Demander', name: 'Nom', email: 'E-mail', message: 'Message', send: 'Envoyer', language: 'Langue' },
  de: { brand: 'TopBS', tagline: 'Lässige Sommerkleidung — Herren & Damen', products: 'Produkte', contact: 'Kontakt', inquire: 'Anfragen', name: 'Name', email: 'E-Mail', message: 'Nachricht', send: 'Senden', language: 'Sprache' },
  it: { brand: 'TopBS', tagline: 'Abbigliamento casual estivo — uomo & donna', products: 'Prodotti', contact: 'Contatti', inquire: 'Richiedi', name: 'Nome', email: 'Email', message: 'Messaggio', send: 'Invia', language: 'Lingua' },
  nl: { brand: 'TopBS', tagline: 'Casual zomer kleding — heren & dames', products: 'Producten', contact: 'Contact', inquire: 'Informeren', name: 'Naam', email: 'E-mail', message: 'Bericht', send: 'Verstuur', language: 'Taal' },
  pt: { brand: 'TopBS', tagline: 'Roupas casuais de verão — homens & mulheres', products: 'Produtos', contact: 'Contato', inquire: 'Consultar', name: 'Nome', email: 'Email', message: 'Mensagem', send: 'Enviar', language: 'Idioma' },
  pl: { brand: 'TopBS', tagline: 'Letnie ubrania casual — męskie & damskie', products: 'Produkty', contact: 'Kontakt', inquire: 'Zapytaj', name: 'Imię', email: 'E-mail', message: 'Wiadomość', send: 'Wyślij', language: 'Język' },
};

const sampleProducts = [
  { id:1, name:'Breeze Linen Shirt', price:'€29.99', gender:'unisex', tags:['shirt','linen','summer'], image:'https://via.placeholder.com/600x600?text=Breeze+Linen+Shirt' },
  { id:2, name:'Coast Relaxed Tee', price:'€14.99', gender:'unisex', tags:['t-shirt','cotton','basic'], image:'https://via.placeholder.com/600x600?text=Coast+Relaxed+Tee' },
  { id:3, name:'Harbor Chino Shorts', price:'€24.99', gender:'men', tags:['shorts','chino'], image:'https://via.placeholder.com/600x600?text=Harbor+Chino+Shorts' },
  { id:4, name:'Sunny Slip Dress', price:'€34.99', gender:'women', tags:['dress','summer'], image:'https://via.placeholder.com/600x600?text=Sunny+Slip+Dress' },
  { id:5, name:'Wave Lightweight Jacket', price:'€49.99', gender:'unisex', tags:['jacket','lightweight'], image:'https://via.placeholder.com/600x600?text=Wave+Lightweight+Jacket' },
];

export default function App(){
  const [lang, setLang] = useState('en');
  const t = translations[lang] || translations.en;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const filtered = sampleProducts.filter(p => {
    if (filter !== 'all' && p.gender !== filter) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (p.name + ' ' + p.tags.join(' ')).toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="text-2xl font-extrabold tracking-tight">{t.brand}</div>
              <div className="hidden sm:block text-sm text-gray-600">{t.tagline}</div>
            </div>
            <div className="flex items-center gap-3">
              <nav className="hidden md:flex gap-4">
                <a href="#products" className="text-sm hover:underline">{t.products}</a>
                <a href="#contact" className="text-sm hover:underline">{t.contact}</a>
              </nav>
              <div className="flex items-center gap-2">
                <select aria-label={t.language} value={lang} onChange={e=>setLang(e.target.value)} className="border rounded px-2 py-1 text-sm">
                  <option value="en">EN</option><option value="es">ES</option><option value="fr">FR</option><option value="de">DE</option><option value="it">IT</option><option value="nl">NL</option><option value="pt">PT</option><option value="pl">PL</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">{t.brand}</h1>
            <p className="mt-4 text-lg text-gray-700">{t.tagline}</p>
            <div className="mt-6 flex gap-3">
              <a href="#products" className="inline-block px-5 py-3 bg-black text-white rounded shadow">{t.products}</a>
              <a href="#contact" className="inline-block px-5 py-3 border rounded">{t.contact}</a>
            </div>
          </div>
          <div className="bg-gradient-to-tr from-yellow-50 to-pink-50 rounded-lg p-6">
            <img src="https://via.placeholder.com/800x500?text=TopBS+Summer+Collection" alt="hero" className="w-full h-64 object-cover rounded" />
          </div>
        </section>

        <section id="products" className="mt-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <input placeholder="Search styles, tags..." value={query} onChange={e=>setQuery(e.target.value)} className="border rounded px-3 py-2 w-64 text-sm" />
              <select value={filter} onChange={e=>setFilter(e.target.value)} className="border rounded px-3 py-2 text-sm">
                <option value="all">All</option><option value="men">Men</option><option value="women">Women</option><option value="unisex">Unisex</option>
              </select>
            </div>
            <div className="text-sm text-gray-600">{filtered.length} items</div>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map(p => <ProductCard key={p.id} product={p} t={t} />)}
          </div>
        </section>

        <section id="contact" className="mt-16 bg-white rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold">{t.contact}</h2>
          <p className="mt-2 text-gray-600">{t.brand} — {t.tagline}</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium">{t.inquire}</h3>
              <p className="mt-2 text-sm text-gray-600">Please fill the form and we will respond within 1-2 business days. For bulk or trade inquiries, include order quantity and target delivery date.</p>
              <div className="mt-4 text-sm text-gray-700">
                <div><strong>Wholesale:</strong> odin_bi@163.com</div>
                <div className="mt-1"><strong>Headquarters:</strong> Shanghai, China</div>
              </div>
            </div>
            <div>
              <form action="https://formsubmit.co/odin_bi@163.com" method="POST" className="space-y-3">
                <input type="hidden" name="_subject" value="New inquiry from TopBS site" />
                <input type="text" name="_honey" style={{display:'none'}} />
                <div>
                  <label className="block text-sm">{t.name}</label>
                  <input name="name" required className="mt-1 w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm">{t.email}</label>
                  <input name="email" type="email" required className="mt-1 w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm">{t.message}</label>
                  <textarea name="message" rows={4} required className="mt-1 w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <button type="submit" className="px-4 py-2 bg-black text-white rounded">{t.send}</button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-500">© {new Date().getFullYear()} TopBS — Designed for Europe & Americas</footer>
      </main>
    </div>
  );
}

function ProductCard({ product, t }){
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
      <div className="p-4">
        <div className="font-semibold">{product.name}</div>
        <div className="text-sm text-gray-600">{product.tags.join(' · ')}</div>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-bold">{product.price}</div>
          <a href="#contact" className="text-sm border px-3 py-1 rounded hover:bg-gray-100">{t.inquire}</a>
        </div>
      </div>
    </div>
  );
}
