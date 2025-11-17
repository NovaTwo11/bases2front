import AuditLog from '../../../src/modules/admin/AuditLog';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function AuditLogPage() {
    return (
        <ProtectedLayout requiredRoles={['admin']}>
            <AuditLog />
        </ProtectedLayout>
    );
}