import jobsData from '../data/jobs.json'
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    allJobs: jobsData,
    filteredJobs: jobsData,
    bookmarks: [],
    searchKeyword: "",
    filter: {
        location: '',
        company: '',
    },
    sortBy: '',  //for date and 'salary'
}
// Add this helper function
const applyFilters = (state) => {
    const { searchKeyword, filter } = state;

    let filtered = state.allJobs.filter(job => {
        const matchKeyword = job.title.toLowerCase().includes(searchKeyword);
        const matchLocation = filter.location ? job.location === filter.location : true;
        const matchCompany = filter.company ? job.company === filter.company : true;
        return matchKeyword && matchLocation && matchCompany;
    })

    state.filteredJobs=filtered;
    

}
const jobSlice = createSlice({
    name: "jobs",
    initialState,
    reducers: {

        // searchJobs
        searchJobs: (state, action) => {
            state.searchKeyword = action.payload.toLowerCase();
            applyFilters(state);
        },

        //filterByLocation
        filterByLocation: (state, action) => {
            state.filter.location = action.payload;
            applyFilters(state);
        },

        // filterByCompany
        filterByCompany: (state, action) => {
            state.filter.company = action.payload;
            applyFilters(state);
        },

        // addBookmark
        addBookmark: (state, action) => {
            const job = action.payload;
            if (!state.bookmarks.find(j => j.id === job.id)) {
                state.bookmarks.push(job)
            }
        },

        // removeBookmark
        removeBookmark: (state, action) => {
            state.bookmarks = state.bookmarks.filter(job => job.id !== action.payload)
        },

        // sortJobs
        sortJobs: (state, action) => {
            const type = action.payload;
            state.sortBy = type;
            if (type === "date") {
                state.filteredJobs.sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted));
            } else if (type === "salary") {
                state.filteredJobs.sort((a, b) => b.salary - a.salary)
            }
        },

        //resetFilters
        resetFilters: (state) => {
            state.searchKeyword = '';
            state.filter = { location: '', company: '' };
            state.sortBy = '';
            state.filteredJobs = state.allJobs;
          }
    }
})
export const {
    searchJobs,
    filterByLocation,
    filterByCompany,
    addBookmark,
    removeBookmark,
    sortJobs ,
    resetFilters} = jobSlice.actions;
export default jobSlice.reducer;