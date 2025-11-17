import AdminDashboard from '../../../src/modules/admin/AdminDashboard';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function AdminDashboardPage() {
    return (
        <ProtectedLayout requiredRoles={['admin']}>
            <AdminDashboard />
        </ProtectedLayout>
    );
}