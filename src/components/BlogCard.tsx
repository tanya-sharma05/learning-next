import Link from 'next/link'

import type { Blog } from '@/data/blogs'

type BlogCardProps = {
  blog: Blog
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <div className="p-4 border rounded mb-2 hover:bg-gray-100 cursor-pointer">
      <Link href={`/blog/${blog.slug}`}>
        <h2 className="text-lg font-semibold">{blog.title}</h2>
      </Link>
    </div>
  )
}
