import React from 'react'
import img1 from '../assets/img2.png'
import img2 from '../assets/img3.jpg'
import { Link } from 'react-router-dom' // Changed from lucide-react

const AllNews = () => {
    const allNews = [
        {
            id: 1,
            image: img2,
            title: 'join our weekly prayer gathering',
            subtitle: 'experience the power of community gathering every 5pm at Cathedral. all are welcome to join us',
            link: '/news1' // Added proper link
        },
        {
            id: 2,
            image: img1,
            title: 'dnndnnfm',
            subtitle: '',
            link: '/news/2'
        },
        {
            id: 3,
            image: img1,
            title: 'dnndnnfm',
            subtitle: '',
            link: '/news/3'
        },
        // ... add link property to all other news items
    ]

    return (
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
            {allNews.map((news) => (
                <Link 
                    to={news.link} 
                    key={news.id}
                    className='flex-shrink-0 w-80 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full'
                >
                    <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                        <p className="text-[20px] capitalize line-clamp-3 font-semibold">
                            {news.title}
                        </p>
                        <p className='text-gray-700'>
                            {news.subtitle}
                        </p>
                        <hr className='bg-black' />
                    </div>
                </Link>
            ))
            }
        </div >
    )
}

export default AllNews