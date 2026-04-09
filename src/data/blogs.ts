export type Blog = {
  slug: string
  title: string
  desc: string
}

export const blogs: Blog[] = [
  {
    slug: 'learn-nextjs',
    title: 'Learn Next.js',
    desc: 'Beginner guide to Next.js',
  },
  {
    slug: 'react-basics',
    title: 'React Basics',
    desc: 'Core concepts of React',
  },
]
