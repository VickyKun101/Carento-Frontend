'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Clock, CheckCircle2 } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function HooksDemo() {
  const [count, setCount] = useState<number>(0);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [seconds, setSeconds] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);


  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
       
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            React Hooks Demo
          </h1>
          <p className="text-slate-400">
            Demonstrating <code className="text-amber-400">useState</code> and{' '}
            <code className="text-amber-400">useEffect</code> in Next.js
          </p>
        </div>

        {/* Card 1: Timer & Counter (useState + useEffect cleanup) */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-slate-200 border-b border-slate-700 pb-2">
            Interactive State & Timer
          </h2>
         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Timer */}
            <div className="flex items-center space-x-3 bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
              <Clock className="w-6 h-6 text-indigo-400 animate-spin" />
              <div>
                <p className="text-xs text-slate-400">Active Time</p>
                <p className="text-lg font-mono font-bold text-indigo-300">{seconds}s</p>
              </div>
            </div>

            {/* Counter Button */}
            <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
              <div>
                <p className="text-xs text-slate-400">Click Counter</p>
                <p className="text-lg font-mono font-bold text-emerald-400">{count}</p>
              </div>
              <button
                onClick={() => setCount((prev) => prev + 1)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400"
              >
                Increment
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Async Data Fetching (useEffect dependency) */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-2">
            <h2 className="text-xl font-semibold text-slate-200">
              Fetched Data
            </h2>
            <button
              onClick={fetchPosts}
              disabled={loading}
              className="flex items-center space-x-1 text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-md transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-8 text-slate-400">
              <RefreshCw className="w-6 h-6 animate-spin mr-2" />
              Loading posts...
            </div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="p-4 bg-slate-900/60 rounded-lg border border-slate-700/50 space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <h3 className="font-semibold text-slate-200 capitalize truncate">
                      {post.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-400 line-clamp-2 pl-6">
                    {post.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}






































// import React, { useState, useEffect } from 'react';

// export default function FleetFilter() {
//     const [vehicles, setVehicles] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetch('/api/vehicles')
//             .then(res => res.json())
//             .then(data => {
//                 setVehicles(data);
//                 setLoading(false);
//             });
//     }, []);

//     if (loading) return <p>Loading Fleet...</p>;

//     return (
//         <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
//             {vehicles.map(car => (
//                 <div key={car.id} className="p-4 border rounded shadow">
//                     <h4 className="font-bold">{car.model}</h4>
//                     <p>${car.rate}/day</p>
//                 </div>
//             ))}
//         </div>
//     );
// }
