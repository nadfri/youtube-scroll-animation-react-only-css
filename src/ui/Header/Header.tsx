'use client';
import './Header.css';
import Link from 'next/link';
import Logo from './logo.svg';
import { Heart, Briefcase, MessageSquare, UserRound } from 'lucide-react';

export function Header() {
  return (
    <header className='Header'>
      <Link href='/'>
        <Logo className='logo' />
      </Link>

      <ul className='menu'>
        <li>
          <Link href='/favoris' className='menu-link'>
            <Heart className='menu-icon' />
            <span>Favoris</span>
          </Link>
        </li>
        <li>
          <Link href='/invoices' className='menu-link'>
            <Briefcase className='menu-icon' />
            <span>Commandes</span>
          </Link>
        </li>
        <li>
          <Link href='/help' className='menu-link'>
            <MessageSquare className='menu-icon' />
            <span>Aide</span>
          </Link>
        </li>
        <li>
          <Link href='/account' className='menu-link'>
            <UserRound className='menu-icon' />
            <span>Compte</span>
          </Link>
        </li>
      </ul>
    </header>
  );
}
