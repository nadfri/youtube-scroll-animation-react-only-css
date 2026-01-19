'use client';
import './Header.css';
import Link from 'next/link';
import Logo from './logo.svg';
import { NavBar } from '../NavBar/NavBar';
import { useEffect, useRef } from 'react';

export function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current) return;

      if (window.scrollY > 380) {
        headerRef.current.classList.add('black');
      } else {
        headerRef.current.classList.remove('black');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className='Header' ref={headerRef}>
      <Link href='/'>
        <Logo className='Logo' width='210' />
      </Link>

      <NavBar />
    </header>
  );
}
