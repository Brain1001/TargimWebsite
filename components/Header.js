'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, X, Phone, Mail } from 'lucide-react'
import Button from './ui/Button'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Услуги', href: '#services' },
    { name: 'Процесс', href: '#process' },
    { name: 'Проекты', href: '#portfolio' },
    { name: 'Контакты', href: '#contact' }
  ]

  const scrollToSection = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3" onClick={(e) => scrollToSection(e, '#hero')}>
            <div className="relative w-16 h-16 sm:w-20 sm:h-20">
              <Image
                src="/images/logo.png"
                alt="ИК ТЭС логотип"
                fill
                className="object-contain"
                priority
                sizes="80px"
              />
            </div>
            <span className="text-white text-xl font-bold hidden sm:block">ИК ТЭС</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="text-text-gray hover:text-accent-orange transition-colors duration-300 text-sm font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Contact Info - Desktop */}
          <div className="hidden xl:flex items-center gap-6">
            <a href="tel:+79991234567" className="flex items-center gap-2 text-text-gray hover:text-accent-orange transition-colors">
              <Phone size={18} />
              <span className="text-sm">+7 (999) 123-45-67</span>
            </a>
            <a href="mailto:info@ik-tes.ru" className="flex items-center gap-2 text-text-gray hover:text-accent-orange transition-colors">
              <Mail size={18} />
              <span className="text-sm">info@ik-tes.ru</span>
            </a>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <Button variant="secondary" className="text-sm">
              Заказать звонок
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Открыть меню"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-primary-gray border-t border-primary-dark">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {/* Navigation Links */}
            <nav className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-text-gray hover:text-accent-orange transition-colors duration-300 text-base font-medium py-2"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Contact Info - Mobile */}
            <div className="flex flex-col gap-3 pt-4 border-t border-primary-dark">
              <a href="tel:+79991234567" className="flex items-center gap-2 text-text-gray hover:text-accent-orange transition-colors">
                <Phone size={18} />
                <span className="text-sm">+7 (999) 123-45-67</span>
              </a>
              <a href="mailto:info@ik-tes.ru" className="flex items-center gap-2 text-text-gray hover:text-accent-orange transition-colors">
                <Mail size={18} />
                <span className="text-sm">info@ik-tes.ru</span>
              </a>
            </div>

            {/* CTA Button - Mobile */}
            <div className="pt-4">
              <Button variant="primary" className="w-full">
                Заказать звонок
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
