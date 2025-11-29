'use client';

import { motion } from 'framer-motion';
import { Zap, Mail, Phone, Twitter, Linkedin, Youtube, Instagram, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    {
      title: t.footer.categories.moneyMaking.title,
      links: t.footer.categories.moneyMaking.items,
    },
    {
      title: t.footer.categories.socialMedia.title,
      links: t.footer.categories.socialMedia.items,
    },
    {
      title: t.footer.categories.business.title,
      links: t.footer.categories.business.items,
    },
    {
      title: t.footer.categories.support.title,
      links: t.footer.categories.support.items,
    },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-gray-900">
                Skill<span className="text-primary-500">Forge</span>
              </span>
            </a>
            <p className="text-gray-600 mb-6 max-w-sm">
              {t.footer.description}
            </p>
            <div className="space-y-3">
              <a href="mailto:hello@skillforge.in" className="flex items-center gap-3 text-gray-600 hover:text-primary-600 transition-colors">
                <Mail className="w-5 h-5" />
                hello@skillforge.in
              </a>
              <a href="tel:+918000000000" className="flex items-center gap-3 text-gray-600 hover:text-primary-600 transition-colors">
                <Phone className="w-5 h-5" />
                +91 800 000 0000
              </a>
            </div>
            <div className="flex gap-4 mt-6">
              {[
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Youtube, href: '#', label: 'YouTube' },
                { icon: Instagram, href: '#', label: 'Instagram' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-primary-600 hover:border-primary-300 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="font-display font-bold text-gray-900 mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-600 hover:text-primary-600 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
              {t.footer.newsletter.title}
            </h3>
            <p className="text-gray-600 mb-6">
              {t.footer.newsletter.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t.footer.newsletter.placeholder}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
              />
              <button className="btn-primary px-6 py-3 flex items-center justify-center gap-2">
                {t.footer.newsletter.button}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            {t.footer.copyright}
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              {t.footer.categories.support.items[2]}
            </a>
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              {t.footer.categories.support.items[3]}
            </a>
            <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors">
              {t.footer.categories.support.items[4]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
