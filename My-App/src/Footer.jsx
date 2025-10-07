
import React, { useState } from 'react';

const Footer = () => {
  const [activeTab, setActiveTab] = useState('problem');
  const [solutionTab, setSolutionTab] = useState('semaphore');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-50">
          <main className="container mx-auto max-w-5xl py-8 px-4">






<section className="mb-12">
  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-800">Solutions Using Synchronization Techniques</h2>
  <div className="mb-4">
    <div className="flex border-b border-gray-200 dark:border-gray-700">
      <button
        onClick={() => setSolutionTab('semaphore')}
        className={`py-3 px-6 font-medium text-sm focus:outline-none ${
          solutionTab === 'semaphore'
            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-black-300'
        }`}
      >
        Basic Semaphore
      </button>
      <button
        onClick={() => setSolutionTab('counter')}
        className={`py-3 px-6 font-medium text-sm focus:outline-none ${
          solutionTab === 'counter'
            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-black-300'
        }`}
      >
        Counter-Based
      </button>
      <button
        onClick={() => setSolutionTab('fifo')}
        className={`py-3 px-6 font-medium text-sm focus:outline-none ${
          solutionTab === 'fifo'
            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-black-300'
        }`}
      >
        FIFO Queue
      </button>
      <button
        onClick={() => setSolutionTab('monitor')}
        className={`py-3 px-6 font-medium text-sm focus:outline-none ${
          solutionTab === 'monitor'
            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-black-300'
        }`}
      >
        Monitor
      </button>
    </div>
  </div>

  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
    {solutionTab === 'semaphore' && (
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">1. Semaphore-Based Solution</h3>
        <p className="mb-6 text-gray-700 dark:text-gray-300">
          A semaphore-based approach can ensure that only vehicles from one direction are allowed at a time.
        </p>

        <div className="mb-4">
          <h4 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Implementation Steps:</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
            <li>Use a binary semaphore (bridgeSemaphore) to represent access to the bridge.</li>
            <li>Vehicles request access before crossing.</li>
            <li>When a vehicle enters, it locks the bridge (bridgeSemaphore.wait()).</li>
            <li>After crossing, it releases the bridge (bridgeSemaphore.signal()).</li>
          </ul>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 overflow-auto mb-6">
          <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">
            <code>{`semaphore bridgeSemaphore = 1; // Only 1 direction at a time

void vehicleCrossBridge(int direction) {
wait(bridgeSemaphore);  // Request access to the bridge
// Vehicle is crossing...
signal(bridgeSemaphore);  // Release the bridge after crossing
}`}</code>
          </pre>
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900 border-l-4 border-yellow-400 p-4 rounded">
          <p className="font-medium text-yellow-800 dark:text-yellow-200">⚠️ Problem:</p>
          <p className="text-yellow-800 dark:text-yellow-200">This does not ensure fairness; one direction might dominate.</p>
        </div>
      </div>
    )}

    {solutionTab === 'counter' && (
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">2. Improved Solution Using Counters</h3>
        <p className="mb-6 text-gray-700 dark:text-gray-300">
          A better approach involves keeping track of vehicles in each direction using counters.
        </p>

        <div className="mb-4">
          <h4 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Implementation Steps:</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
            <li>Maintain northBoundCount and southBoundCount to track vehicles.</li>
            <li>Use a mutex to ensure only one direction can pass at a time.</li>
            <li>Vehicles check if the bridge is in use and wait if the opposite direction is crossing.</li>
          </ul>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 overflow-auto mb-6">
          <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">
            <code>{`semaphore mutex = 1;
semaphore bridgeSemaphore = 1;
int northBoundCount = 0, southBoundCount = 0;

void vehicleArrives(int direction) {
wait(mutex);
if (direction == NORTH) {
northBoundCount++;
if (northBoundCount == 1) wait(bridgeSemaphore);
} else {
southBoundCount++;
if (southBoundCount == 1) wait(bridgeSemaphore);
}
signal(mutex);
}

void vehicleLeaves(int direction) {
wait(mutex);
if (direction == NORTH) {
northBoundCount--;
if (northBoundCount == 0) signal(bridgeSemaphore);
} else {
southBoundCount--;
if (southBoundCount == 0) signal(bridgeSemaphore);
}
signal(mutex);
}`}</code>
          </pre>
        </div>

        <div className="bg-green-50 dark:bg-green-900 border-l-4 border-green-400 p-4 rounded">
          <p className="font-medium text-green-800 dark:text-green-200">✔ Advantages:</p>
          <ul className="list-disc pl-5 text-green-800 dark:text-green-200">
            <li>Ensures fairness by allowing batches of vehicles to pass.</li>
            <li>Prevents deadlock by only allowing one direction at a time.</li>
          </ul>
        </div>
      </div>
    )}

    {solutionTab === 'fifo' && (
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">3. Starvation-Free Solution Using FIFO Queues</h3>
        <p className="mb-6 text-gray-700 dark:text-gray-300">
          To avoid starvation, a FIFO (First-In-First-Out) queue can be used to manage vehicle order.
        </p>

        <div className="mb-4">
          <h4 className="font-medium mb-2 text-gray-800 dark:text-gray-200">Key Mechanisms:</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
            <li>Vehicles enter a queue when waiting.</li>
            <li>A traffic controller thread selects vehicles in FIFO order.</li>
            <li>Direction switches when all vehicles from one side finish crossing.</li>
          </ul>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 overflow-auto mb-6">
          <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">
            <code>{`mutex queueLock;
condition northQueue, southQueue;
int currentDirection = NONE;
queue<Vehicle> northVehicles, southVehicles;

void vehicleArrives(Vehicle v) {
lock(queueLock);

if (v.direction == NORTH) {
northVehicles.push(v);
if (currentDirection == SOUTH || (currentDirection == NONE && !southVehicles.empty())) {
    wait(northQueue, queueLock);
}
} else {
southVehicles.push(v);
if (currentDirection == NORTH || (currentDirection == NONE && !northVehicles.empty())) {
    wait(southQueue, queueLock);
}
}

currentDirection = v.direction;
unlock(queueLock);

// Cross bridge

lock(queueLock);
if (v.direction == NORTH) {
northVehicles.pop();
if (northVehicles.empty()) {
    currentDirection = NONE;
    signalAll(southQueue);
}
} else {
southVehicles.pop();
if (southVehicles.empty()) {
    currentDirection = NONE;
    signalAll(northQueue);
}
}
unlock(queueLock);
}`}</code>
          </pre>
        </div>

        <div className="bg-green-50 dark:bg-green-900 border-l-4 border-green-400 p-4 rounded">
          <p className="font-medium text-green-800 dark:text-green-200">✔ Advantages:</p>
          <ul className="list-disc pl-5 text-green-800 dark:text-green-200">
            <li>Guarantees fairness by processing vehicles in arrival order.</li>
            <li>Prevents starvation by ensuring all vehicles eventually cross.</li>
            <li>Efficiently manages traffic flow by batching vehicles in the same direction.</li>
          </ul>
        </div>
      </div>
    )}

    {solutionTab === 'monitor' && (
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">4. Monitor Solution</h3>
        <p className="mb-6 text-gray-700 dark:text-gray-300">
          Monitors provide a higher-level abstraction for synchronization. A monitor can encapsulate the bridge
          state and provide methods for vehicles to request and release access.
        </p>

        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 overflow-auto mb-6">
          <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">
            <code>{`monitor BridgeMonitor {
enum Direction { NONE, NORTH, SOUTH } currentDirection = NONE;
int northCount = 0, southCount = 0;
condition northQueue, southQueue;

void requestNorthAccess() {
if (currentDirection == SOUTH && southCount > 0) {
wait(northQueue);
}

currentDirection = NORTH;
northCount++;
}

void releaseNorthAccess() {
northCount--;

if (northCount == 0) {
currentDirection = NONE;
signal_all(southQueue);
}
}

void requestSouthAccess() {
if (currentDirection == NORTH && northCount > 0) {
wait(southQueue);
}

currentDirection = SOUTH;
southCount++;
}

void releaseSouthAccess() {
southCount--;

if (southCount == 0) {
currentDirection = NONE;
signal_all(northQueue);
}
}
}`}</code>
          </pre>
        </div>

        <div className="bg-green-50 dark:bg-green-900 border-l-4 border-green-400 p-4 rounded">
          <p className="font-medium text-green-800 dark:text-green-200">✔ Advantages:</p>
          <ul className="list-disc pl-5 text-green-800 dark:text-green-200">
            <li>Provides a clean, encapsulated solution.</li>
            <li>Handles synchronization details internally.</li>
            <li>Easier to reason about correctness.</li>
          </ul>
        </div>
      </div>
    )}
  </div>
</section>

{/* Implementation Considerations Section */}
<section className="mb-12">
  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-800">Implementation Considerations</h2>
  <div className="grid md:grid-cols-2 gap-6">
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Performance Optimization</h3>
      <div className="space-y-2 text-gray-700 dark:text-gray-300">
        <p>Several strategies can improve traffic flow:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Batch processing: Allow multiple vehicles from the same direction to cross consecutively.</li>
          <li>
            Direction switching threshold: Switch directions after a certain number of vehicles have crossed.
          </li>
          <li>Timeout-based switching: Switch directions after a time limit to prevent starvation.</li>
        </ul>
      </div>
    </div>
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Deadlock Detection and Recovery</h3>
      <div className="space-y-2 text-gray-700 dark:text-gray-300">
        <p>Mechanisms to handle potential deadlocks:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Timeout-based detection: If no vehicle crosses for a certain period, assume deadlock.</li>
          <li>Priority-based resolution: Give priority to one direction to break deadlock.</li>
          <li>Global state monitoring: A supervisor thread that detects and resolves deadlocks.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

{/* Real-world Applications Section */}
<section className="mb-12">
  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-800">Real-world Applications</h2>
  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Operating Systems</h3>
      <p className="text-gray-700 dark:text-gray-300">
        Process scheduling and resource allocation in operating systems face similar challenges of fairness
        and deadlock prevention.
      </p>
    </div>
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Database Systems</h3>
      <p className="text-gray-700 dark:text-gray-300">
        Transaction processing in databases requires similar concurrency control mechanisms to prevent
        conflicts.
      </p>
    </div>
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">Network Protocols</h3>
      <p className="text-gray-700 dark:text-gray-300">
        Network traffic management and routing algorithms deal with similar problems of resource contention.
      </p>
    </div>
  </div>
</section>

{/* Conclusion Section */}
<section className="mb-12">
  <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-800">Conclusion</h2>
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
    <p className="mb-4 text-gray-700 dark:text-gray-300">
      The Traffic Bridge Problem is a real-world synchronization challenge often solved using semaphores,
      mutexes, and condition variables. The solution must ensure:
    </p>
    <ul className="list-disc pl-5 space-y-2 mb-4 text-gray-700 dark:text-gray-300">
      <li>
        <span className="font-medium">Mutual exclusion</span> (one direction at a time)
      </li>
      <li>
        <span className="font-medium">Fairness</span> (no starvation)
      </li>
      <li>
        <span className="font-medium">Deadlock prevention</span> (avoiding gridlock)
      </li>
      <li>
        <span className="font-medium">Efficient traffic flow</span> (minimizing wait times)
      </li>
    </ul>
    <p className="text-gray-700 dark:text-gray-300">
      This problem serves as an excellent educational example for understanding concurrency control mechanisms
      in computer science and has practical applications in various domains including operating systems,
      databases, and network protocols.
    </p>
  </div>
</section>
    </main>
</div>
  );
};
export default Footer;