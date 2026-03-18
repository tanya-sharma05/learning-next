import { blogs } from '@/data/blogs'
import { notFound } from 'next/navigation'

export default async function Page({ params }) {
    await new Promise((res) => setTimeout(res, 2000))
    const data = await params

    const blog = blogs.find((b) => b.slug === data.slug)

    if (!blog) {
      notFound()
    }
    
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">{blog.title}</h1>
        <p className="mt-2 text-gray-600">{blog.desc}</p>
      </div>
    )
}