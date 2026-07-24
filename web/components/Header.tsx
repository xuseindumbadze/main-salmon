'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { MenuIcon, CloseIcon } from './Icons';

const NAV = [
  { href: '/', label: 'მთავარი' },
  { href: '/menu', label: 'მენიუ' },
  { href: '/gallery', label: 'გალერეა' },
  { href: '/about', label: 'ჩვენ შესახებ' },
  { href: '/contact', label: 'კონტაქტი' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" href="/" aria-label="Salmon — მთავარი გვერდი">
            <Image
              className="brand-logo"
              src="/logo-on-dark.png"
              alt="Salmon"
              width={1133}
              height={525}
              priority
            />
            <span className="brand-sub">ბათუმი</span>
          </Link>

          <nav className="nav-desktop" aria-label="ძირითადი">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button className="nav-toggle" onClick={() => setOpen(true)} aria-label="მენიუს გახსნა">
            <MenuIcon />
          </button>
        </div>
      </header>

      <div className="nav-drawer" data-open={open} role="dialog" aria-modal="true" aria-label="ნავიგაცია">
        <div className="nav-drawer-top">
          <button className="nav-toggle" onClick={() => setOpen(false)} aria-label="დახურვა">
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="მობილური ნავიგაცია">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
