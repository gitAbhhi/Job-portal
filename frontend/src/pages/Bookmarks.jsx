import React from 'react'
import Layout from './Layout'
import { useSelector } from 'react-redux'
import Jobcard from '../component/jobcard'

const Bookmarks = () => {
    const bookmarkJob = useSelector(state => state.jobs.bookmarks)
    return (
        <Layout>
            <div className="App max-w-4xl mx-auto p-4 min-h-screen">
                {bookmarkJob.length === 0 ? (
                    <p className='text-2xl text-center'>No job bookmarked</p>
                ) : (
                    bookmarkJob.map(job => (
                        <div className="job-card border p-4 rounded mb-4 shadow-md">
                            <h3 className="text-xl font-bold">{job.title}</h3>
                            <p>{job.company} - {job.location}</p>
                            <p>Salary: ₹{job.salary.toLocaleString()}</p>
                            <p>Posted on: {job.datePosted}</p>
                        </div>
                    ))
                )}
            </div>
        </Layout>
    )
}

export default Bookmarks
