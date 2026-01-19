'use client';
import './Header.css';
import Link from 'next/link';
import Logo from './logo.svg';
import { NavBar } from '../NavBar/NavBar';
import { useEffect, useState } from 'react';

export function Header() {
  const [isTop, setIsTop] = useState(false);
  
    useEffect(() => {
      const handleScroll = () => {
        setIsTop(window.scrollY > 385);
      };
  
      window.addEventListener('scroll', handleScroll);
  
      handleScroll();
  
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, []);

  return (
    <header className={isTop ? 'Header black' : 'Header'}>
      <Link href='/'>
        <Logo className='Logo' width='210' />
      </Link>

      <NavBar />
    </header>
  );
}
