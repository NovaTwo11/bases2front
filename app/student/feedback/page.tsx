import FeedbackForm from '../../../src/modules/student/FeedbackForm';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function FeedbackFormPage() {
    return (
        <ProtectedLayout requiredRoles={['student']}>
            <FeedbackForm />
        </ProtectedLayout>
    );
}