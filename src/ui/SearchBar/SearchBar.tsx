'use client';
import { Calendar, Search } from 'lucide-react';
import './SearchBar.css';
import { useRef, useEffect } from 'react';

export function SearchBar() {
  const searchBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!searchBarRef.current) return;

      if (window.scrollY > 380) {
        searchBarRef.current.classList.add('reduced');
      } else {
        searchBarRef.current.classList.remove('reduced');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className='SearchBar' ref={searchBarRef}>
      <div className='container-input'>
        <Search className='input-icon' />
        <input
          className='destination'
          type='text'
          placeholder='Destination (continent, pays, région, ville)'
        />
      </div>

      <div className='container-input'>
        <Calendar className='input-icon' />
        <input className='date' type='text' placeholder='Date de départ' />
      </div>
    </div>
  );
}
