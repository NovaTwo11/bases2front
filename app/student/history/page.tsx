import AcademicHistory from '../../../src/modules/student/AcademicHistory';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function AcademicHistoryPage() {
    return (
        <ProtectedLayout requiredRoles={['student']}>
            <AcademicHistory />
        </ProtectedLayout>
    );
}