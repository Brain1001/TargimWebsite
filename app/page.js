import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import SectionHeading from '@/components/ui/SectionHeading'

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-dark p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <SectionHeading>Тестовая страница проекта ИК ТЭС</SectionHeading>

        <Card>
          <h3 className="text-xl font-semibold mb-4">Проект готов к разработке!</h3>
          <p className="text-text-gray mb-6">
            Базовая структура Next.js настроена. Tailwind CSS работает.
            UI компоненты созданы и готовы к использованию.
          </p>

          <div className="flex gap-4 flex-wrap">
            <Button variant="primary">Основная кнопка</Button>
            <Button variant="secondary">Вторичная кнопка</Button>
            <Button variant="link">Ссылка →</Button>
          </div>
        </Card>

        <div className="text-text-gray">
          <h4 className="font-semibold text-white mb-2">Готово:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Next.js 14 установлен</li>
            <li>Tailwind CSS настроен с кастомными цветами</li>
            <li>Базовые UI компоненты созданы</li>
            <li>Структура папок подготовлена</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
