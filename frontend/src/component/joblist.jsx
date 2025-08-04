import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import JobCard from './jobcard';

const Joblist = () => {
    const jobs=useSelector(state=>state.jobs.filteredJobs)
    useEffect(()=>{

    },[])
  return (
    <div className="job-list p-4">
      {
        jobs.length===0 ?(
            <p>No jobs Found.</p>
        ):(
            jobs.map(job=><JobCard key={job.id} job={job}/>)
        )
      }
    </div>
  )
}

export default Joblist
