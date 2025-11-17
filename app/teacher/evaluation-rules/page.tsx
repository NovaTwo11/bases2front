import EvaluationRules from '../../../src/modules/teacher/EvaluationRules';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function EvaluationRulesPage() {
    return (
        <ProtectedLayout requiredRoles={['teacher']}>
            <EvaluationRules />
        </ProtectedLayout>
    );
}