import React from 'react'

const PrayersPage = () => {
  return (
    <>
    <div className="p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Prayers</h1>

            {/* Prayer Request Form */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg shadow-md mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Submit a Prayer Request</h2>
              <p className="text-gray-700 mb-4">
                We believe in the power of prayer. Share your prayer requests with us and our
                prayer team will lift you up in prayer.
              </p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <textarea
                  placeholder="Share your prayer request..."
                  rows="4"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="anonymous" className="w-4 h-4" />
                  <label htmlFor="anonymous" className="text-sm text-gray-600">Keep my request anonymous</label>
                </div>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold">
                  Submit Prayer Request
                </button>
              </div>
            </div>

            {/* Weekly Prayer Focus */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🙏</span>
                <h2 className="text-2xl font-bold text-gray-800">This Week's Prayer Focus</h2>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="font-semibold text-blue-900 mb-2">January 11-17, 2026</p>
                <p className="text-lg font-semibold text-gray-800 mb-3">
                  Healing and Comfort for the Sick
                </p>
                <p className="text-gray-700 mb-3">
                  This week, let us unite in prayer for all those who are battling illness,
                  whether physical, mental, or emotional. We pray for God's healing touch,
                  comfort for their families, and wisdom for medical professionals.
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>Scripture to meditate on:</strong><br />
                  "He heals the brokenhearted and binds up their wounds." - Psalm 147:3
                </p>
                <div className="bg-white p-3 rounded">
                  <p className="font-semibold text-gray-800 mb-2">Prayer Points:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Physical healing for those battling chronic illnesses</li>
                    <li>Mental and emotional strength for those struggling</li>
                    <li>Comfort and peace for families of the sick</li>
                    <li>Wisdom and compassion for healthcare workers</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Recent Prayer Requests */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Prayer Requests</h2>
              <p className="text-gray-600 mb-4">Join us in praying for these needs:</p>

              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <p className="text-gray-700 mb-1">
                    <strong>Sarah M.</strong> - Please pray for my mother who is recovering from surgery.
                    Pray for quick healing and no complications.
                  </p>
                  <p className="text-sm text-gray-500">Posted 2 hours ago • 12 people praying</p>
                </div>

                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <p className="text-gray-700 mb-1">
                    <strong>Anonymous</strong> - Seeking employment. Please pray that God opens doors
                    for the right job opportunity and provides for my family's needs.
                  </p>
                  <p className="text-sm text-gray-500">Posted 5 hours ago • 24 people praying</p>
                </div>

                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <p className="text-gray-700 mb-1">
                    <strong>James T.</strong> - Pray for my teenage son who is struggling with depression.
                    Pray for wisdom as we navigate this season and for healing in his heart.
                  </p>
                  <p className="text-sm text-gray-500">Posted 1 day ago • 45 people praying</p>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <p className="text-gray-700 mb-1">
                    <strong>The Johnson Family</strong> - Our home was damaged in the recent storm.
                    Praying for provision for repairs and peace during this difficult time.
                  </p>
                  <p className="text-sm text-gray-500">Posted 2 days ago • 67 people praying</p>
                </div>

                <div className="border-l-4 border-red-500 pl-4 py-2">
                  <p className="text-gray-700 mb-1">
                    <strong>Maria G.</strong> - Please pray for my marriage. We're going through a
                    difficult season and need God's guidance and restoration.
                  </p>
                  <p className="text-sm text-gray-500">Posted 3 days ago • 89 people praying</p>
                </div>
              </div>
            </div>

            {/* Answered Prayers */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">✨</span>
                <h2 className="text-2xl font-bold text-gray-800">Answered Prayers - Praise Reports</h2>
              </div>
              <p className="text-gray-600 mb-4">Celebrate with us the prayers God has answered!</p>

              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="font-semibold text-gray-800 mb-2">🎉 Job Secured!</p>
                  <p className="text-gray-700 mb-2">
                    <strong>David R.</strong> - Thank you all for praying! After 6 months of searching,
                    I received a job offer that exceeds what I hoped for. God is faithful!
                  </p>
                  <p className="text-sm text-gray-500">Updated yesterday</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="font-semibold text-gray-800 mb-2">🏥 Healed from Cancer!</p>
                  <p className="text-gray-700 mb-2">
                    <strong>Anonymous</strong> - Praise God! My latest scan came back clear. The doctors
                    are amazed at my recovery. Thank you for your faithful prayers!
                  </p>
                  <p className="text-sm text-gray-500">Updated 3 days ago</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="font-semibold text-gray-800 mb-2">👶 Healthy Baby Born!</p>
                  <p className="text-gray-700 mb-2">
                    <strong>The Martinez Family</strong> - Our baby girl arrived healthy and strong!
                    Thank you for praying throughout the pregnancy complications. God answered!
                  </p>
                  <p className="text-sm text-gray-500">Updated 1 week ago</p>
                </div>
              </div>
            </div>

            {/* Prayer Resources */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Prayer Resources</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-gray-800 mb-2">📖 Prayer Guide</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Download our comprehensive prayer guide with scripture-based prayers for various situations.
                  </p>
                  <button className="text-blue-600 font-semibold hover:text-blue-800">Download PDF →</button>
                </div>

                <div className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-gray-800 mb-2">⏰ Prayer Times</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Join our corporate prayer meetings every Wednesday at 6:30 PM in the prayer room.
                  </p>
                  <button className="text-blue-600 font-semibold hover:text-blue-800">Learn More →</button>
                </div>

                <div className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-gray-800 mb-2">📱 Prayer App</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Stay connected with our prayer community through our mobile app.
                  </p>
                  <button className="text-blue-600 font-semibold hover:text-blue-800">Get the App →</button>
                </div>

                <div className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
                  <h3 className="font-bold text-gray-800 mb-2">💬 Prayer Partners</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Connect with a prayer partner for ongoing support and accountability.
                  </p>
                  <button className="text-blue-600 font-semibold hover:text-blue-800">Find a Partner →</button>
                </div>
              </div>
            </div>
          </div>
    </>
  )
}

export default PrayersPage