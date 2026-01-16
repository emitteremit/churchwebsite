import React from 'react'
import img1 from '../assets/img2.png'
import SubHeader from './SubHeader'

const Body = () => {
    return (
        <>
            <section>
                <div className='px-5 md:px-12 lg:px-16 mt-12 md:mt-16'>

                    {/* Header Section */}
                    <div className='mb-8 md:mb-12'>
                        <h1 className='capitalize text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-800 mb-2'>
                            Latest News and Updates
                        </h1>
                        <p className='text-base md:text-lg lg:text-xl text-gray-600'>
                            Stay up to date with latest events in the diocese
                        </p>
                    </div>

                    {/* Content Section */}
                    <div className='flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 items-start'>
                        {/* Image */}
                        <div className='w-full md:w-1/2 lg:w-2/5'>
                            <img
                                src={img1}
                                alt="Diocese welcome"
                                className='w-full h-auto object-cover rounded-lg shadow-md'
                            />
                        </div>

                        {/* Text Content */}
                        <div className='w-full md:w-1/2 lg:w-3/5 flex flex-col justify-center'>
                            <h2 className='font-bold text-xl md:text-2xl lg:text-3xl text-gray-800 mb-4'>
                                Welcome to the Official News Page
                            </h2>
                            <p className='text-base md:text-lg text-gray-700 leading-relaxed'>
                                You are welcome here. Our diocese is a community of faith
                                committed to love, service, and unity. We invite you to join us
                                as we support one another, deepen our relationship with God,
                                and serve our community with passion.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <div className='mt-[30px]'>
                <SubHeader />
            </div>
        </>
    )
}

export default Body
