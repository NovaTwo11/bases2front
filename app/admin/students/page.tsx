import ManageStudents from '../../../src/modules/admin/ManageStudents';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function ManageStudentsPage() {
    return (
        <ProtectedLayout requiredRoles={['admin']}>
            <ManageStudents />
        </ProtectedLayout>
    );
}