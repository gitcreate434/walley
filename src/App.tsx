/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Smartphone, DollarSign, ShieldCheck, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <header className="bg-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8 shadow-inner">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Få pengar för att ändra bakgrunden på telefonen!
          </h1>
          <h2 className="text-xl sm:text-2xl font-medium text-blue-100 mb-10">
            Gör pengar medan du ändrar bakgrunden på telefonen!
          </h2>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300">
              Ladda ner appen
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        {/* About App */}
        <section className="mb-20">
          <div className="flex items-center mb-6">
            <Smartphone className="w-8 h-8 text-blue-600 mr-3" />
            <h3 className="text-3xl font-bold">Om appen:</h3>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-lg leading-relaxed text-gray-700">
            <p className="mb-4">
              Vi gör det enkelt för dig att tjäna pengar genom att låta dig ändra bakgrunden på telefonen.
            </p>
            <p className="flex items-center text-green-600 font-semibold">
              <DollarSign className="w-6 h-6 mr-2" />
              Vi erbjuder en låg månadsavgift på $5 och du kan ladda ner appen från Google Play Store.
            </p>
          </div>
        </section>

        {/* Contact Us */}
        <section className="mb-20">
          <div className="flex items-center mb-6">
            <Mail className="w-8 h-8 text-blue-600 mr-3" />
            <h4 className="text-3xl font-bold">Kontakta oss:</h4>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-lg text-gray-700">
            <p>
              Kontakta oss om du har några frågor eller feedback.
            </p>
            <button className="mt-6 bg-blue-100 text-blue-700 font-semibold py-2 px-6 rounded-lg hover:bg-blue-200 transition duration-300">
              Kontakta support
            </button>
          </div>
        </section>

        {/* Privacy Policy */}
        <section>
          <div className="flex items-center mb-6">
            <ShieldCheck className="w-8 h-8 text-blue-600 mr-3" />
            <h3 className="text-3xl font-bold">Integritetspolicy:</h3>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-gray-600 space-y-4">
            <p>
              Vi samlar in och lagrar endast den information som är nödvändig för att tillhandahålla våra tjänster. Vi kommer inte att sälja eller dela din information med tredje parter.
            </p>
            <p>
              Vi kommer endast att använda din information för att förbättra våra tjänster och för att hålla dig uppdaterad om nya erbjudanden och produkter.
            </p>
            <p>
              Vi kommer inte att använda din information för att skicka oönskad e-post.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>&copy; {new Date().getFullYear()} WallPay. Alla rättigheter förbehållna.</p>
      </footer>
    </div>
  );
}
