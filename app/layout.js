import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata = {
  title: 'ИК ТЭС - Земляные работы любой сложности',
  description: 'Профессиональное выполнение земляных работ: котлованы под фундамент, планировка участка, траншеи под коммуникации. Современная техника, опытные специалисты.',
  keywords: 'земляные работы, котлованы, экскаваторные работы, планировка участка, траншеи, фундамент',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
