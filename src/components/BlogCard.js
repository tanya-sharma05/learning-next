import Link from 'next/link'

export default function BlogCard({ blog }) {
  return (
    <div className="p-4 border rounded mb-2 hover:bg-gray-100 cursor-pointer">
      <Link href={`/blog/${blog.slug}`}>
        <h2 className="text-lg font-semibold">{blog.title}</h2>
      </Link>
    </div>
  )
}