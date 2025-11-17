import ManageTeachers from '../../../src/modules/admin/ManageTeachers';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function ManageTeachersPage() {
    return (
        <ProtectedLayout requiredRoles={['admin']}>
            <ManageTeachers />
        </ProtectedLayout>
    );
}