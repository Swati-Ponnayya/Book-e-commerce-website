import React from 'react';
import { Button } from 'primereact/button';

export default function Navbar({ sidebarOpen, toggleSidebar }) {
  return (
    <nav className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-4 bg-[var(--color-secondary-dark)] text-[var(--color-primary-light)] shadow-md z-50">
      <div className="flex items-center gap-x-4">
        <Button
          icon={sidebarOpen ? 'pi pi-times' : 'pi pi-bars'}
          className="text-xl bg-transparent border-none text-[var(--color-tertiary)]"
          onClick={toggleSidebar}
        />
        <h1 className="text-xl font-semibold" style={{ color: 'var(--color-tertiary)' }}>
          📚 Book 
        </h1>
      </div>

      <div className="flex items-center gap-x-4 px-2">
        <Button
          icon="pi pi-search"
          className="bg-transparent border-none text-[var(--color-tertiary)]"
        />
        <Button
          icon="pi pi-user"
          className="bg-transparent border-none text-[var(--color-tertiary)]"
        />
      </div>
    </nav>
  );
}
