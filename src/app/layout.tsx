import './globals.css'
export const metadata = { title: 'Crontab - Cron Schedule Decoder', description: 'Decode cron schedules' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="antialiased">{children}</body></html>)
}
