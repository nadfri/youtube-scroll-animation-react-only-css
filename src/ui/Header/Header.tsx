import './Header.css';
import Link from 'next/link';
import Logo from './logo.svg';
import { NavBar } from './NavBar/NavBar';

export function Header() {
  return (
    <header className='Header'>
      <Link href='/'>
        <Logo className='logo' />
      </Link>

      <NavBar />
    </header>
  );
}
