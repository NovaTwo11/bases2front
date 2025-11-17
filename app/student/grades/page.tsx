import MyGrades from '../../../src/modules/student/MyGrades';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function MyGradesPage() {
    return (
        <ProtectedLayout requiredRoles={['student']}>
            <MyGrades />
        </ProtectedLayout>
    );
}