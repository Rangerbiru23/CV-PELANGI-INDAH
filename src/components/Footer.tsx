'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Tentang Kami', href: '/about' },
    { name: 'Layanan', href: '/services' },
    { name: 'Kontak', href: '/contact' }
  ]

  const services = [
    'Sistem Irigasi Tetes',
    'Irigasi Sprinkler',
    'Drainase Perkotaan',
    'Drainase Pertanian',
    'Bendungan Kecil',
    'Saluran Irigasi'
  ]

  const legalLinks = [
    { name: 'Kebijakan Privasi', href: '/privacy' },
    { name: 'Syarat & Ketentuan', href: '/terms' }
  ]

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/logo.png" 
                alt="CV PELANGI INDAH" 
                className="w-12 h-12 rounded-lg bg-white p-1"
              />
              <div>
                <h3 className="text-xl font-bold">CV PELANGI INDAH</h3>
                <p className="text-slate-400 text-sm">Konstruksi Irigasi & Drainase</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Perusahaan konstruksi terpercaya yang berdedikasi untuk menyediakan 
              solusi infrastruktur air berkualitas tinggi untuk mendukung ketahanan pangan 
              dan pengelolaan sumber daya air yang berkelanjutan.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-teal-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-slate-300 hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-teal-400">Layanan Kami</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-slate-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-teal-400">Kontak Kami</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">082382466172</p>
                  <p className="text-slate-400 text-sm">Senin - Sabtu, 08:00 - 17:00</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">info@cvpelangiindah.co.id</p>
                  <p className="text-slate-400 text-sm">admin@cvpelangiindah.co.id</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                <div className="text-slate-300 text-sm">
                  <p>JALAN DADARAMO SUGONDO</p>
                  <p>Baturaja Lama, Baturaja Timur</p>
                  <p>Ogan Komering Ulu, Sumatera Selatan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © {currentYear} CV PELANGI INDAH. All rights reserved.
            </div>
            <div className="flex space-x-6">
              {legalLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-teal-400 text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Contact Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <a 
          href="tel:082382466172"
          className="w-14 h-14 bg-teal-600 hover:bg-teal-700 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </footer>
  )
}