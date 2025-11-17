import MyGroups from '../../../src/modules/teacher/MyGroups';
import ProtectedLayout from '../../../src/layouts/ProtectedLayout';

export default function MyGroupsPage() {
    return (
        <ProtectedLayout requiredRoles={['teacher']}>
            <MyGroups />
        </ProtectedLayout>
    );
}