import { blogs } from '@/data/blogs'
import BlogCard from '@/components/BlogCard'

export default function Blog() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Blog Page</h1>

      {blogs.map((blog) => (
        <BlogCard key={blog.slug} blog={blog} />
      ))}
    </div>
  )
}