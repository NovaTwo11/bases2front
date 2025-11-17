import ReportsDashboard from '../../src/modules/reports/ReportsDashboard';
import ProtectedLayout from '../../src/layouts/ProtectedLayout';

export default function ReportsDashboardPage() {
    return (
        <ProtectedLayout requiredRoles={['admin']}>
            <ReportsDashboard />
        </ProtectedLayout>
    );
}