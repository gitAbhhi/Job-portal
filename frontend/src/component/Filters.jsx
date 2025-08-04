import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { filterByCompany, filterByLocation, sortJobs } from '../redux/jobSlice'

const Filters = () => {
    const dispatch = useDispatch();
    const jobs = useSelector(state => state.jobs.allJobs);

    const uniqueCompanies = [...new Set(jobs.map(job => job.company))];
    const uniqueLocations = [...new Set(jobs.map(job => job.location))];

    return (
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Company Filter */}
            <select
                className="border px-4 p-2 rounded"
                onChange={(e) => dispatch(filterByCompany(e.target.value))}>
                <option value="">All Companies</option>
                {
                    uniqueCompanies.map(company => (
                        <option key={company} value={company} >{company}</option>
                    ))
                }
            </select>

            {/* Location Filter */}
            <select
                className="border px-4 py-2 rounded"
                onChange={(e) => dispatch(filterByLocation(e.target.value))}>
                <option value="">All Locations</option>
                {
                    uniqueLocations.map(location => (
                        <option key={location} value={location} >{location}</option>
                    ))
                }
            </select>

            {/* Sort By */}
            <select className='border px-4 py-2 rounded'
                onChange={e => dispatch(sortJobs(e.target.value))}>
                <option value="">Sort By</option>
                <option value="date">Date Posted (Newest)</option>
                <option value="salary">Salary (High to Low)</option>
            </select>

        </div>
    )
}

export default Filters
