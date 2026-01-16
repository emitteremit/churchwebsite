import React, { useState } from 'react'
import NewsPage from '../Pages/NewsPage'
import AnnouncementsPage from '../Pages/AnnouncementsPage'
import SermonsPage from '../Pages/SermonsPage'
import PrayersPage from '../Pages/PrayersPage'

const SubHeader = () => {
  const [activeTab, setActiveTab] = useState('news')

  const navItems = [
    { id: 'news', label: 'all news' },
    { id: 'announcement', label: 'announcement' },
    { id: 'sermons', label: 'sermons' },
    { id: 'prayers', label: 'prayers' }
  ]

  // Content for each tab
  const renderContent = () => {
    switch (activeTab) {
      case 'news':
        return (
          <>
            <NewsPage />
          </>
        )

      case 'announcement':
        return (
          <AnnouncementsPage/>
        )

      case 'sermons':
        return (
          <SermonsPage/>
        )

      case 'prayers':
        return (
          <PrayersPage/>
        )

      default:
        return null
    }
  }

  return (
    <>
      {/* Navigation Tabs */}
      <div className="overflow-x-auto bg-white shadow-sm mx-[30px] hide-scrollbar">
        <div className="flex gap-4 p-4 min-w-max">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-6 py-2 rounded-lg transition-colors font-medium whitespace-nowrap ${activeTab === item.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-gray-100 min-h-screen">
        <div className=''>
        {renderContent()}
        </div>
      </div>
    </>
  )
}

export default SubHeader