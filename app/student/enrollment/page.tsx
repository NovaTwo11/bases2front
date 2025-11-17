import Enrollment from '../../../src/modules/student/Enrollment';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function EnrollmentPage() {
    return (
        <ProtectedLayout requiredRoles={['student']}>
            <Enrollment />
        </ProtectedLayout>
    );
}