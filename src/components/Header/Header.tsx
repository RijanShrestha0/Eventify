import { Link } from 'react-router-dom';
import type { User as FirebaseUser } from 'firebase/auth';
import { User as UserIcon } from 'lucide-react';
// import NotificationCenter from '../NotificationCenter/NotificationCenter';
import './Header.css';

export default function Header({ user }: { user: FirebaseUser }) {
  return (
    <header className="app-header">
      <h2 className="workspace-label">
        {user.displayName?.split(' ')[0]} / workspace
      </h2>
      <div className="header-actions">
        {/* <NotificationCenter user={user} /> */}
        <Link to="/profile" className="profile-link">
          {user.photoURL ? (
            <img src={user.photoURL} alt="" className="avatar-img" />
          ) : (
            <div className="avatar-fallback">
              <UserIcon size={16} className="avatar-icon" />
            </div>
          )}
        </Link>
      </div>
    </header>
  );
}
