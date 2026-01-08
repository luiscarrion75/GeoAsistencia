import UserDetailView from '@/components/UserDetailView';

export default async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const userId = decodeURIComponent(id);

    return <UserDetailView userId={userId} />;
}
