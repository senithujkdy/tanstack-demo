import UsersList from './components/UsersList';
import AddUserForm from './components/AddUserForm';
import PostsList from './components/PostsList';
import DependentData from './components/DependentData';
import useOnlineStatus from './hooks/useOnlineStatus';
import ErrorBoundary from './context/ErrorBoundary';

export default function App() {
  const online = useOnlineStatus();

  return (
    <ErrorBoundary>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-4">
          <strong>Network:</strong> {online ? 'Online' : 'Offline'}
        </div>

        <section className="mb-6">
          <AddUserForm />
          <UsersList />
        </section>

        <section className="mb-6">
          <PostsList />
        </section>

        <section>
          <DependentData />
        </section>
      </div>
    </ErrorBoundary>
  );
}
