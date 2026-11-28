"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  {
    "path": "/patients",
    "label": "Patients"
  },
  {
    "path": "/usercreate",
    "label": "Create User"
  },
  {
    "path": "/full-search",
    "label": "Full Search"
  }
];

const Nav = () => {
  const pathname = usePathname();
  if (!links.some(link => link.path === pathname)) return null;

  return (
    <nav className="clinic-nav" aria-label="Doctor navigation">
      <ul>
        {links.map(link => (
          <li key={link.path}>
            <Link href={link.path} aria-current={pathname === link.path ? 'page' : undefined}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
