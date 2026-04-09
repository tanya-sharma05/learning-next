import Link from 'next/link'

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Home Page</h1>

      <Link href="/blog" className="text-blue-500 underline">
        Go to Blog
      </Link>
    </div>
  )
}
