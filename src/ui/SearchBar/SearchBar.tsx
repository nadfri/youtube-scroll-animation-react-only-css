'use client';
import { Calendar, Search } from 'lucide-react';
import './SearchBar.css';
import { useState, useEffect } from 'react';

export function SearchBar() {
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
    <div className={isTop ? 'SearchBar reduced' : 'SearchBar'}>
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
