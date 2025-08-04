import React from 'react'
import { useDispatch } from 'react-redux';
import { searchJobs } from '../redux/jobSlice';

const SearchBar = () => {

    const dispatch=useDispatch();

    const handleSearch=(e)=>{
        dispatch(searchJobs(e.target.value))
    }

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search job titles..."
        className="w-full px-4 py-2 border rounded"
        onChange={handleSearch}
      />
    </div>
  )
}

export default SearchBar
