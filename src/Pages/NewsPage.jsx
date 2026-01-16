import React from 'react'
import AllNews from '../components/AllNews'

const NewsPage = () => {
    
    return (
        <>
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">All News</h1>
                <AllNews/>
            </div>
        </>
    ) 
}

export default NewsPage