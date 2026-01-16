import React from 'react'
import Header from '../components/Header'

const SermonPageGen = () => {
  return (
    <>
    <Header/>
        <div className="p-6">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Sermons</h1>
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">Walking in Faith Through Uncertainty</h2>
                                <div className="flex gap-3 text-sm text-gray-600">
                                    <span>👤 Pastor John Williams</span>
                                    <span>•</span>
                                    <span>📅 January 7, 2026</span>
                                    <span>•</span>
                                    <span>⏱️ 45 min</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4">
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">Series: Faith Foundations</span>
                        </div>
                        <p className="text-gray-700 mb-3">
                            In this powerful message, Pastor John explores how we can trust God even
                            when the path ahead seems unclear. Drawing from the story of Abraham and
                            other biblical heroes of faith, we learn practical ways to maintain our
                            trust in God's plan.
                        </p>
                        <p className="text-gray-700 mb-4">
                            <strong>Key Scripture:</strong> Hebrews 11:1 - "Now faith is confidence in
                            what we hope for and assurance about what we do not see."
                        </p>
                        <div className="bg-gray-50 p-4 rounded mb-4">
                            <p className="font-semibold text-gray-800 mb-2">Key Takeaways:</p>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li>Faith is not the absence of doubt, but trust despite uncertainty</li>
                                <li>God's timing is perfect, even when we don't understand it</li>
                                <li>Prayer and Scripture are essential anchors during difficult times</li>
                            </ul>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">▶️ Watch</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">🎧 Listen</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">📄 Notes</button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">Love One Another: The Heart of the Gospel</h2>
                                <div className="flex gap-3 text-sm text-gray-600">
                                    <span>👤 Pastor Sarah Chen</span>
                                    <span>•</span>
                                    <span>📅 December 31, 2025</span>
                                    <span>•</span>
                                    <span>⏱️ 38 min</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4">
                            <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">Series: Living Like Jesus</span>
                        </div>
                        <p className="text-gray-700 mb-3">
                            As we close out the year, Pastor Sarah reminds us of Jesus' greatest
                            commandment: to love God and love one another. This sermon challenges us
                            to examine how we show love in our daily lives and relationships.
                        </p>
                        <p className="text-gray-700 mb-4">
                            <strong>Key Scripture:</strong> John 13:34-35 - "A new command I give you:
                            Love one another. As I have loved you, so you must love one another."
                        </p>
                        <div className="bg-gray-50 p-4 rounded mb-4">
                            <p className="font-semibold text-gray-800 mb-2">Key Takeaways:</p>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li>Love is an action, not just a feeling</li>
                                <li>We love others best when we understand God's love for us</li>
                                <li>Practical ways to show love: listening, serving, forgiving</li>
                            </ul>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">▶️ Watch</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">🎧 Listen</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">📄 Notes</button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">The Power of Gratitude</h2>
                                <div className="flex gap-3 text-sm text-gray-600">
                                    <span>👤 Guest Speaker: Dr. Michael Roberts</span>
                                    <span>•</span>
                                    <span>📅 December 24, 2025</span>
                                    <span>•</span>
                                    <span>⏱️ 42 min</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4">
                            <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Christmas Special</span>
                        </div>
                        <p className="text-gray-700 mb-3">
                            Dr. Roberts shares a transformative message about cultivating a heart of
                            gratitude, especially during the Christmas season. Learn how thanksgiving
                            changes our perspective and draws us closer to God.
                        </p>
                        <p className="text-gray-700 mb-4">
                            <strong>Key Scripture:</strong> 1 Thessalonians 5:16-18 - "Rejoice always,
                            pray continually, give thanks in all circumstances."
                        </p>
                        <div className="bg-gray-50 p-4 rounded mb-4">
                            <p className="font-semibold text-gray-800 mb-2">Key Takeaways:</p>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li>Gratitude shifts our focus from what we lack to what we have</li>
                                <li>Thankfulness is a spiritual discipline that requires practice</li>
                                <li>Expressing gratitude strengthens our relationships and faith</li>
                            </ul>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">▶️ Watch</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">🎧 Listen</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">📄 Notes</button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">Overcoming Fear with God's Promises</h2>
                                <div className="flex gap-3 text-sm text-gray-600">
                                    <span>👤 Pastor John Williams</span>
                                    <span>•</span>
                                    <span>📅 December 17, 2025</span>
                                    <span>•</span>
                                    <span>⏱️ 50 min</span>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4">
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">Series: Faith Foundations</span>
                        </div>
                        <p className="text-gray-700 mb-3">
                            Fear is one of the enemy's greatest weapons, but God has given us His
                            promises to stand against it. This sermon explores biblical strategies
                            for overcoming fear and living in courage.
                        </p>
                        <p className="text-gray-700 mb-4">
                            <strong>Key Scripture:</strong> 2 Timothy 1:7 - "For God has not given us
                            a spirit of fear, but of power and of love and of a sound mind."
                        </p>
                        <div className="bg-gray-50 p-4 rounded mb-4">
                            <p className="font-semibold text-gray-800 mb-2">Key Takeaways:</p>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li>Fear is often rooted in lies we believe about God or ourselves</li>
                                <li>God's perfect love casts out fear</li>
                                <li>Memorizing Scripture helps us fight anxious thoughts</li>
                            </ul>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">▶️ Watch</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">🎧 Listen</button>
                            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">📄 Notes</button>
                        </div>
                    </div>
                </div>
            </div>
    </>
  )
}

export default SermonPageGen