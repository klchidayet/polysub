import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-8">PolySub</h1>
        <p className="text-xl mb-4">Gelişmiş Video Altyazı ve Çeviri Platformu</p>
        <div className="flex gap-4">
          <Link 
            href="/dashboard" 
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Başla
          </Link>
        </div>
      </div>
    </main>
  )
}