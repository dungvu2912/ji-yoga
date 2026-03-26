import PostEditorForm from '@/components/content/post-editor-form'

interface EditPageProps {
  params: Promise<{ id: string }>
}

export default async function EditContentPage({ params }: EditPageProps) {
  const { id } = await params
  return <PostEditorForm mode="edit" postId={id} />
}
