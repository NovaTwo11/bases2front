import AssignCourses from '../../../src/modules/admin/AssignCourses';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function AssignCoursesPage() {
    return (
        <ProtectedLayout requiredRoles={['admin']}>
            <AssignCourses />
        </ProtectedLayout>
    );
}