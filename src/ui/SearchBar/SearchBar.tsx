import { Calendar, Search } from 'lucide-react';
import './SearchBar.css';

export function SearchBar() {
  return (
    <div className='SearchBar'>
      <div className='container-input'>
        <Search className='input-icon'/>
        <input
          className='destination'
          type='text'
          placeholder='Destination (continent, pays, région, ville)'
        />
      </div>

      <div className='container-input'>
        <Calendar className='input-icon'/>
        <input className='date' type='text' placeholder='Date de départ' />
      </div>
    </div>
  );
}
