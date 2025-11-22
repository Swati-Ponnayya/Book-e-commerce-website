import React from 'react';

export default function SidebarMenu({ isOpen }) {
  const menuItems = [
    { label: 'Home', icon: 'pi pi-home' },
    { label: 'Browse Books', icon: 'pi pi-book' },
    { label: 'Featured', icon: 'pi pi-star' },
    { label: 'My Library', icon: 'pi pi-archive' },
    { label: 'Reviews', icon: 'pi pi-comments' },
    { label: 'Profile', icon: 'pi pi-user' },
    { label: 'Settings', icon: 'pi pi-cog' },
  ];

  return (
    <div
      className={`fixed top-[60px] left-0 h-[calc(100vh-60px)] w-64 bg-[var(--color-secondary-dark)] transform transition-transform duration-300 ease-in-out z-40 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="px-6 py-4">
        <ul className="space-y-2">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              <button
                className="flex items-center w-full text-left p-2 rounded hover:bg-[var(--color-tertiary)] hover:text-[var(--color-primary)] text-[var(--color-tertiary)] transition-colors"
              >
                <i className={`${item.icon} mr-3`} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
