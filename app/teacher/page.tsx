import TeacherDashboard from '../../src/modules/teacher/TeacherDashboard';
import ProtectedLayout from '../../src/layouts/ProtectedLayout';

export default function TeacherDashboardPage() {
    return (
        <ProtectedLayout requiredRoles={['teacher']}>
            <TeacherDashboard />
        </ProtectedLayout>
    );
}