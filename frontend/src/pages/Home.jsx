import React, { useEffect } from 'react'
import SearchBar from '../component/SearchBar'
import Filters from '../component/Filters'
import Joblist from '../component/joblist'
import Layout from './Layout'
import { useDispatch } from 'react-redux'
import { resetFilters } from '../redux/jobSlice'

const Home = () => {

    const dispatch=useDispatch();

    //for reset filters
    useEffect(()=>{
        dispatch(resetFilters())
    },[dispatch])

    return (
        <Layout>
            <div className="App max-w-4xl mx-auto min-h-screen">
                <SearchBar />
                <Filters />
                <Joblist />
            </div>
        </Layout>
    )
}

export default Home
