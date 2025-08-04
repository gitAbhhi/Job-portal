import React from 'react'
import { useDispatch } from 'react-redux'
import { addBookmark } from '../redux/jobSlice'
import { toast } from 'react-toastify';

const Jobcard = ({job}) => {

    const dispatch=useDispatch();

    const handleBookmark=()=>{
        dispatch(addBookmark(job))
        toast.success("Job Bookmarked", {
            autoClose: 1000,
            className: "custom-toast",
        })
    }
  return (
    <div className="job-card border p-4 rounded mb-4 shadow-md">
    <h3 className="text-xl font-bold">{job.title}</h3>
    <p>{job.company} - {job.location}</p>
    <p>Salary: ₹{job.salary.toLocaleString()}</p>
    <p>Posted on: {new Date(job.datePosted).toLocaleDateString('en-GB')}</p>
    <button onClick={handleBookmark} className="mt-2 px-3 py-1 bg-yellow-400  text-black rounded hover:bg-yellow-600 active:scale-95 transition duration-200">
      Bookmark
    </button>
  </div>
  )
}

export default Jobcard
