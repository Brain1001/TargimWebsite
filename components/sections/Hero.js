'use client'

import Image from 'next/image'
import Button from '../ui/Button'
import { FileText, Calculator, Wrench, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-primary-dark">
      {/* Background Image - extends to top of viewport to cover header */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/hero/excavator-hero.png"
          alt="Экскаватор на строительной площадке"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-primary-dark/60 to-primary-dark/80"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
            Земляные работы
            <br />
            <span className="text-accent-orange">любой сложности</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl lg:text-2xl text-text-gray max-w-2xl mx-auto">
            От разметки до вывоза грунта. Современная техника, опытные специалисты, соблюдение сроков.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button variant="primary" className="text-base px-10 py-4 w-full sm:w-auto">
              Получить консультацию
            </Button>
            <Button variant="secondary" className="text-base px-10 py-4 w-full sm:w-auto">
              Наши проекты
            </Button>
          </div>

          {/* Stats Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
            {/* Stat 1 */}
            <div className="bg-primary-gray/50 backdrop-blur-sm border border-accent-orange/20 rounded-lg p-6 hover:border-accent-orange/50 transition-all duration-300">
              <div className="text-4xl font-bold text-accent-orange mb-2">200+</div>
              <div className="text-text-gray">Завершенных объектов</div>
            </div>

            {/* Stat 2 */}
            <div className="bg-primary-gray/50 backdrop-blur-sm border border-accent-orange/20 rounded-lg p-6 hover:border-accent-orange/50 transition-all duration-300">
              <div className="text-4xl font-bold text-accent-orange mb-2">15+</div>
              <div className="text-text-gray">Лет опыта</div>
            </div>

            {/* Stat 3 */}
            <div className="bg-primary-gray/50 backdrop-blur-sm border border-accent-orange/20 rounded-lg p-6 hover:border-accent-orange/50 transition-all duration-300 sm:col-span-2 lg:col-span-1">
              <div className="text-4xl font-bold text-accent-orange mb-2">24/7</div>
              <div className="text-text-gray">Готовы выехать на объект</div>
            </div>
          </div>

          {/* Info Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
            {/* Info Block 1 */}
            <button className="flex items-center gap-3 p-4 bg-primary-gray/30 border border-primary-gray rounded-lg hover:border-accent-orange hover:bg-primary-gray/50 transition-all duration-300 group">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent-orange/10 rounded-lg group-hover:bg-accent-orange/20 transition-colors">
                <FileText className="text-accent-orange" size={24} />
              </div>
              <span className="text-white text-sm font-medium">Скачать прайс</span>
            </button>

            {/* Info Block 2 */}
            <button className="flex items-center gap-3 p-4 bg-primary-gray/30 border border-primary-gray rounded-lg hover:border-accent-orange hover:bg-primary-gray/50 transition-all duration-300 group">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent-orange/10 rounded-lg group-hover:bg-accent-orange/20 transition-colors">
                <Calculator className="text-accent-orange" size={24} />
              </div>
              <span className="text-white text-sm font-medium">Рассчитать стоимость</span>
            </button>

            {/* Info Block 3 */}
            <button className="flex items-center gap-3 p-4 bg-primary-gray/30 border border-primary-gray rounded-lg hover:border-accent-orange hover:bg-primary-gray/50 transition-all duration-300 group">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent-orange/10 rounded-lg group-hover:bg-accent-orange/20 transition-colors">
                <Wrench className="text-accent-orange" size={24} />
              </div>
              <span className="text-white text-sm font-medium">Наш парк техники</span>
            </button>

            {/* Info Block 4 */}
            <div className="flex items-center gap-3 p-4 bg-accent-orange/10 border border-accent-orange/30 rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent-orange/20 rounded-lg">
                <Zap className="text-accent-orange" size={24} />
              </div>
              <span className="text-white text-sm font-medium">Срок работ от 1 дня</span>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent-orange rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-accent-orange rounded-full"></div>
        </div>
      </div>
    </section>
  )
}
