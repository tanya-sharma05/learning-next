import { notFound } from 'next/navigation'

import { blogs } from '@/data/blogs'

type BlogPostPageProps = {
  params: Promise<{
    slug: string
  }>
}

export default async function Page({ params }: BlogPostPageProps) {
  await new Promise((res) => setTimeout(res, 2000))
  const { slug } = await params

  const blog = blogs.find((b) => b.slug === slug)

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
