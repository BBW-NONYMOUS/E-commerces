import NavButton from './NavButton.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'faq', label: 'FAQ' },
  { id: 'community', label: 'Community' },
  { id: 'contact', label: 'Contact' },
  { id: 'signup', label: 'Sign Up' },
];

function NavList({ activePage, onPageChange }) {
  return (
    <nav
      className="card-surface rounded-2xl px-2 py-1.5"
      aria-label="Primary navigation"
    >
      <ul className="flex flex-wrap items-center gap-1.5">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <NavButton
              item={item}
              isActive={activePage === item.id}
              onClick={() => onPageChange(item.id)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavList;
export { NAV_ITEMS };
