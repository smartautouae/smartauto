import { notFound } from 'next/navigation'
import { getAdminPostById } from '@/lib/blog/admin'
import PostEditor from '@/components/admin/PostEditor'

type Props = { params: Promise<{ id: string }> }

export default async function EditPostPage({ params }: Props) {
  const { id } = await params
  const post = await getAdminPostById(id)

  if (!post) notFound()

  return <PostEditor mode="edit" post={post} />
}
