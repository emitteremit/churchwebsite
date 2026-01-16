import React from 'react'

const AnnouncementsPage = () => {
    return (
        <>
            <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Announcements</h1>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">URGENT</span>
                  <h2 className="text-2xl font-bold text-gray-800">Service Time Change - This Sunday</h2>
                </div>
                <p className="text-gray-700 mb-2">
                  <strong>Important Notice:</strong> Due to a special guest speaker, this Sunday's
                  service time will be changed to <strong>11:00 AM</strong> instead of the regular 10:30 AM.
                </p>
                <p className="text-gray-700 mb-3">
                  We will be hosting Dr. Michael Thompson, renowned author and theologian, who
                  will be sharing a powerful message on "Living with Purpose in Modern Times."
                </p>
                <p className="text-sm text-gray-500">Posted: January 10, 2026</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">EVENT</span>
                  <h2 className="text-2xl font-bold text-gray-800">Marriage Enrichment Retreat</h2>
                </div>
                <p className="text-gray-700 mb-3">
                  Join us for a weekend marriage enrichment retreat on February 14-16 at the
                  Mountain View Conference Center. This is a wonderful opportunity for couples
                  to strengthen their relationship and grow together in faith.
                </p>
                <div className="bg-blue-50 p-4 rounded mb-3">
                  <p className="text-sm text-gray-700 mb-1"><strong>📅 Date:</strong> February 14-16, 2026</p>
                  <p className="text-sm text-gray-700 mb-1"><strong>📍 Location:</strong> Mountain View Conference Center</p>
                  <p className="text-sm text-gray-700 mb-1"><strong>💰 Cost:</strong> $250 per couple (includes meals and lodging)</p>
                  <p className="text-sm text-gray-700"><strong>📝 Registration Deadline:</strong> January 31, 2026</p>
                </div>
                <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Register Now</button>
                <p className="text-sm text-gray-500 mt-3">Posted: January 9, 2026</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">VOLUNTEER</span>
                  <h2 className="text-2xl font-bold text-gray-800">Children's Ministry Volunteers Needed</h2>
                </div>
                <p className="text-gray-700 mb-3">
                  We are looking for dedicated volunteers to serve in our Children's Ministry!
                  If you have a heart for children and want to make a difference in their
                  spiritual growth, we would love to have you on our team.
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>Available positions:</strong>
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-3 space-y-1">
                  <li>Sunday School Teachers (ages 5-12)</li>
                  <li>Nursery Helpers (ages 0-3)</li>
                  <li>Children's Worship Leaders</li>
                  <li>Special Events Coordinators</li>
                </ul>
                <p className="text-gray-700 mb-3">
                  All volunteers will receive training and background checks will be conducted.
                  Contact Sarah Mitchell at sarah@church.com for more information.
                </p>
                <p className="text-sm text-gray-500">Posted: January 8, 2026</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">MEETING</span>
                  <h2 className="text-2xl font-bold text-gray-800">Monthly Church Board Meeting</h2>
                </div>
                <p className="text-gray-700 mb-3">
                  The monthly church board meeting will be held on January 20th at 7:00 PM
                  in the conference room. All board members are required to attend.
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>Agenda items include:</strong>
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-3 space-y-1">
                  <li>Budget review for Q1 2026</li>
                  <li>Building renovation progress update</li>
                  <li>Easter service planning</li>
                  <li>New ministry proposals</li>
                </ul>
                <p className="text-gray-700">
                  If you have any items you'd like added to the agenda, please contact
                  Pastor David by January 18th.
                </p>
                <p className="text-sm text-gray-500 mt-3">Posted: January 7, 2026</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">REMINDER</span>
                  <h2 className="text-2xl font-bold text-gray-800">Church Directory Photos</h2>
                </div>
                <p className="text-gray-700 mb-3">
                  Don't forget to schedule your family photo session for the new church
                  directory! Photography sessions are available January 25-28 in the
                  fellowship hall.
                </p>
                <p className="text-gray-700 mb-3">
                  Sessions are free and take only 15 minutes. Each family will receive a
                  complimentary 8x10 portrait and a copy of the new directory.
                </p>
                <button className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">Schedule Your Session</button>
                <p className="text-sm text-gray-500 mt-3">Posted: January 5, 2026</p>
              </div>
            </div>
          </div>
        </>
    )
}

export default AnnouncementsPage