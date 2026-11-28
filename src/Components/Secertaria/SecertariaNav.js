"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  {
    "path": "/secertaria",
    "label": "Appointments"
  },
  {
    "path": "/secertariatabel",
    "label": "Patients"
  },
  {
    "path": "/patientcreate",
    "label": "Create Patient"
  }
];

const SecertariaNav = () => {
  const pathname = usePathname();
  if (!links.some(link => link.path === pathname)) return null;

  return (
    <nav className="clinic-nav" aria-label="Reception navigation">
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

export default SecertariaNav;
