import { useState } from 'react';
import NavList from './NavList.jsx';
import UserModal from '../common/UserModal.jsx';
import useAuth from '../../hooks/useAuth.js';

function Header({ activePage, onPageChange }) {
  const { user, logout } = useAuth();
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#d6c6aa] bg-[#fff9ee]/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <button
              type="button"
              className="focus-ring group flex w-fit items-center gap-3 rounded-2xl border border-transparent px-2 py-1.5 text-left transition hover:border-[#d6c6aa] hover:bg-white/65"
              onClick={() => onPageChange('home')}
              aria-label="Go to home page"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-xs font-bold text-white shadow-md shadow-teal-900/30">
                SC
              </span>
              <span className="min-w-0">
                <p className="text-[0.67rem] font-semibold uppercase tracking-[0.17em] text-teal-800/85">
                  Curated Storefront
                </p>
                <p className="text-[15px] font-bold tracking-tight text-slate-900 transition group-hover:text-teal-800">
                  Sudo Ecommerce
                </p>
              </span>
            </button>

            <div className="flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
              <NavList activePage={activePage} onPageChange={onPageChange} />

              {user && (
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(true)}
                  className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-teal-700 bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-teal-900/20 transition hover:bg-teal-800"
                  aria-label={`User profile: ${user.name || 'User'}`}
                >
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-white/40" />
                  <span className="max-w-[8rem] truncate">{user.name || 'Account'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <UserModal
        user={user}
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSignUp={() => {
          onPageChange('signup');
          setIsUserModalOpen(false);
        }}
        onLogout={() => {
          logout();
          setIsUserModalOpen(false);
        }}
      />
    </>
  );
}

export default Header;
