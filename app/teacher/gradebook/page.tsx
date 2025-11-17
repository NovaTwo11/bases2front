import Gradebook from '../../../src/modules/teacher/Gradebook';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function GradebookPage() {
    return (
        <ProtectedLayout requiredRoles={['teacher']}>
            <Gradebook />
        </ProtectedLayout>
    );
}