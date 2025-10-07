import React, { useState } from 'react';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('problem');
  const [solutionTab, setSolutionTab] = useState('semaphore');

  return (
    <div className="h-auto bg-gray-50 dark:bg-gray-50">
      {/* Main Content */}
      <main className="container mx-auto max-w-5xl py-8 px-4">
        {/* Understanding the Bridge Problem Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-800">Understanding the Bridge Problem</h2>
          <div className="rounded-lg overflow-hidden">
            <div className="flex border-b border-gray-700 dark:border-gray-700 bg-gray-800 dark:bg-gray-800">
              <button
                onClick={() => setActiveTab('problem')}
                className={`py-3 px-6 font-medium text-sm focus:outline-none ${
                  activeTab === 'problem'
                    ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                The Problem
              </button>
              <button
                onClick={() => setActiveTab('deadlocks')}
                className={`py-3 px-6 font-medium text-sm focus:outline-none ${
                  activeTab === 'deadlocks'
                    ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Deadlocks
              </button>
              <button
                onClick={() => setActiveTab('starvation')}
                className={`py-3 px-6 font-medium text-sm focus:outline-none ${
                  activeTab === 'starvation'
                    ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Starvation
              </button>
              <button
                onClick={() => setActiveTab('mutual-exclusion')}
                className={`py-3 px-6 font-medium text-sm focus:outline-none ${
                  activeTab === 'mutual-exclusion'
                    ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Mutual Exclusion
              </button>
            </div>

            <div className="bg-gray-800 text-gray-800 p-8 rounded-b-lg">
              {activeTab === 'problem' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-gray-200">What is the Bridge Problem?</h3>
                    <p className="mb-4 text-gray-300">
                      The Bridge Problem is a classic concurrency problem in operating systems. It involves a
                      single-lane bridge that can only accommodate traffic in one direction at a time. Cars can approach
                      the bridge from either direction, but they must coordinate to avoid collisions.
                    </p>
                    <p className="mb-4 text-gray-300">This problem illustrates key concepts in concurrent programming:</p>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Mutual exclusion (only one direction of traffic at a time)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Synchronization between processes</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Deadlock prevention</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Starvation avoidance</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-center">
                <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <div className="absolute w-full h-3 bg-gray-400 top-1/2 transform -translate-y-1/2"></div>
                  <div className="absolute w-1/3 h-8 bg-gray-600 left-1/3 top-1/2 transform -translate-y-1/2"></div>
                  <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 -translate-x-full">
                    <div className="w-10 h-5 bg-red-500 rounded animate-pulse"></div>
                  </div>
                  <div className="absolute right-1/4 top-1/2 transform -translate-y-1/2 translate-x-full">
                    <div className="w-10 h-5 bg-blue-500 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
                </div>
              )}

              {activeTab === 'deadlocks' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-gray-200">Deadlock Challenges</h3>
                    <p className="mb-4 text-gray-300">
                      A deadlock occurs when vehicles from both directions attempt to enter the bridge simultaneously,
                      resulting in a situation where no vehicle can proceed.
                    </p>
                    <p className="mb-4 text-gray-300">Deadlock conditions in the Bridge Problem:</p>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Mutual exclusion: The bridge can only be used by one direction at a time</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Hold and wait: Vehicles hold their position while waiting to cross</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>
                          No preemption: A vehicle cannot be forced to leave the bridge once it starts crossing
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Circular wait: Vehicles from both directions are waiting for each other</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="relative w-full h-48 bg-gray-700 rounded-lg p-4">
                      <div className="absolute w-full h-2 bg-gray-600 top-1/2 transform -translate-y-1/2"></div>
                      <div className="absolute left-1/3 top-1/2 transform -translate-y-1/2 w-12 h-6 bg-red-500 rounded"></div>
                      <div className="absolute right-1/3 top-1/2 transform -translate-y-1/2 w-12 h-6 bg-blue-500 rounded"></div>
                      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-red-500 text-4xl">
                        ⚠️
                      </div>
                      <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 text-white text-sm">
                        DEADLOCK
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'starvation' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-gray-200">Starvation Challenges</h3>
                    <p className="mb-4 text-gray-300">
                      Starvation occurs when vehicles from one direction are indefinitely prevented from crossing the
                      bridge because the other direction continuously has traffic.
                    </p>
                    <p className="mb-4 text-gray-300">Causes of starvation in the Bridge Problem:</p>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Unfair scheduling: Always giving priority to one direction</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Continuous traffic flow from one direction</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Lack of fairness mechanisms in the solution</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>No timeout or maximum crossing limit for one direction</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="relative w-full h-48 bg-gray-700 rounded-lg p-4">
                      <div className="absolute w-full h-2 bg-gray-600 top-1/2 transform -translate-y-1/2"></div>
                      <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 w-12 h-6 bg-red-500 rounded"></div>
                      <div className="absolute left-1/2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-12 h-6 bg-red-500 rounded"></div>
                      <div className="absolute right-1/4 top-1/2 transform -translate-y-1/2 w-12 h-6 bg-blue-500 rounded opacity-50"></div>
                      <div className="absolute bottom-1/4 right-1/4 transform text-white text-sm">WAITING...</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'mutual-exclusion' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-gray-200">Mutual Exclusion Challenges</h3>
                    <p className="mb-4 text-gray-300">
                      Mutual exclusion ensures that only vehicles from one direction can use the bridge at any given
                      time, preventing collisions.
                    </p>
                    <p className="mb-4 text-gray-300">Implementing mutual exclusion in the Bridge Problem:</p>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Using semaphores to control bridge access</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Implementing locks to ensure exclusive access</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Maintaining direction state to track current flow</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Coordinating entry and exit from the bridge</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="relative w-full h-48 bg-gray-700 rounded-lg p-4">
                      <div className="absolute w-full h-2 bg-gray-600 top-1/2 transform -translate-y-1/2"></div>
                      <div className="absolute left-1/2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-12 h-6 bg-red-500 rounded"></div>
                      <div className="absolute right-1/4 top-1/3 transform -translate-y-1/2 w-12 h-6 bg-blue-500 rounded opacity-50"></div>
                      <div className="absolute right-1/4 top-2/3 transform -translate-y-1/2 w-12 h-6 bg-blue-500 rounded opacity-50"></div>
                      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-green-500 text-sm">
                        ACTIVE DIRECTION
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        

      
      </main>

    
    </div>
  );
};

export default Hero;