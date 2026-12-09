import { getAdminPosts } from '@/lib/blog/admin'
import PostsTable from './_components/PostsTable'

export const metadata = { title: 'Blog Posts' }

export default async function BlogAdminPage() {
  const posts = await getAdminPosts()
  return <PostsTable posts={posts} />
}
