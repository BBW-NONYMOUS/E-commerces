function UserModal({ user, isOpen, onClose, onLogout, onSignUp }) {
  if (!isOpen || !user) {
    return null;
  }

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
      />

      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 px-4">
        <div className="card-surface relative rounded-2xl bg-[#fff9ef]/95 p-6 shadow-2xl shadow-slate-900/35">
          <button
            type="button"
            onClick={onClose}
            className="focus-ring absolute right-7 top-7 rounded-md p-1 text-slate-400 transition hover:text-slate-600"
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-700">Profile</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Welcome</h2>
            <div className="mt-4 space-y-2 text-sm">
              {user.name && (
                <p className="text-slate-700">
                  <span className="font-semibold text-slate-900">Name:</span> {user.name}
                </p>
              )}
              {user.email && (
                <p className="text-slate-700">
                  <span className="font-semibold text-slate-900">Email:</span> {user.email}
                </p>
              )}
              {user.id && (
                <p className="text-slate-500">
                  <span className="font-semibold text-slate-700">ID:</span> {user.id}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onSignUp}
              className="focus-ring w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Sign Up for Updates
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onClose}
                className="focus-ring rounded-xl border border-[#d6c6aa] bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Close
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="focus-ring rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserModal;
