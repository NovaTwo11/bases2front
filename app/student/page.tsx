import StudentDashboard from '../../src/modules/student/StudentDashboard';
import ProtectedLayout from '../../src/layouts/ProtectedLayout';

export default function StudentDashboardPage() {
    return (
        <ProtectedLayout requiredRoles={['student']}>
            <StudentDashboard />
        </ProtectedLayout>
    );
}