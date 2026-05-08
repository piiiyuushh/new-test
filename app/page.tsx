// export default function DevOpsBirthdayPage() {
//   const memories = [
//     {
//       title: "My Favorite Human ❤️",
//       image: "/images/khushi1.jpeg",
//       message: "The day my heart entered production successfully 🚀"
//     },
//     {
//       title: "Pretty in Pink 🌸",
//       image: "/images/khushi2-pink.jpeg",
//       message: "Zero downtime happiness whenever I see you ❤️"
//     },
//     {
//       title: "Our Beautiful Memory ✨",
//       image: "/images/khushi-gyanotsav.jpeg",
//       message: "Every memory with you deserves infinite backups 💖"
//     },
//     {
//       title: "Mirror of My Heart 🪞",
//       image: "/images/khushi-mirror.jpeg",
//       message: "You reflect happiness into every part of my life ❤️"
//     },
//     {
//       title: "My Forever Deployment 🚀",
//       image: "/images/khushi-piyush-vneck.jpeg",
//       message: "Highly available, fault tolerant, forever scalable love 💕"
//     },
//     {
//       title: "CI/CD of Our Hearts ❤️",
//       image: "/images/khushi-piyus.jpeg",
//       message: "Continuous Integration. Continuous Love Deployment 🚀"
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-black text-white overflow-hidden relative">

//       {/* Animated Background */}
//       <div className="fixed inset-0 bg-gradient-to-br from-pink-950 via-black to-rose-950"></div>

//       {/* Glow Effects */}
//       <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

//       <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-500/20 rounded-full blur-3xl animate-pulse"></div>

//       {/* Floating Hearts */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">

//         <div className="absolute top-10 left-10 text-pink-500 text-3xl animate-bounce">
//           ❤️
//         </div>

//         <div className="absolute top-40 right-20 text-rose-400 text-4xl animate-pulse">
//           💖
//         </div>

//         <div className="absolute bottom-20 left-20 text-pink-300 text-5xl animate-bounce">
//           💕
//         </div>

//         <div className="absolute bottom-40 right-10 text-rose-300 text-4xl animate-pulse">
//           ❤️
//         </div>

//       </div>

//       {/* Hero Section */}
//       <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">

//         <div className="mb-6 px-6 py-3 rounded-full border border-pink-500/30 bg-pink-500/10 backdrop-blur-md animate-pulse">
//           ❤️ Kubernetes of My Heart ❤️
//         </div>

//         <h1 className="text-6xl md:text-8xl font-extrabold leading-tight mb-8 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-500 bg-clip-text text-transparent">
//           Happy Birthday
//           <br />
//           My DevOps Queen 👑
//         </h1>

//         <p className="max-w-3xl text-xl text-gray-300 leading-relaxed">
//           In the infrastructure of my life,
//           you are the most stable deployment.
//           <br />
//           No crashes. No rollbacks.
//           Only infinite uptime and love ❤️
//         </p>

//         <div className="mt-12 text-6xl animate-bounce">
//           🚀
//         </div>

//       </section>

//       {/* Photo Gallery */}
//       <section className="relative z-10 py-24 px-6">

//         <h2 className="text-5xl font-bold text-center mb-16 text-pink-400">
//           Our Beautiful Deployments 📸
//         </h2>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

//           {memories.map((memory, index) => (

//             <div
//               key={index}
//               className="group bg-white/5 backdrop-blur-md border border-pink-500/20 rounded-[30px] overflow-hidden shadow-2xl hover:scale-105 transition-all duration-500"
//             >

//               <div className="overflow-hidden">

//                 <img
//                   src={memory.image}
//                   alt={memory.title}
//                   className="h-[500px] w-full object-cover group-hover:scale-110 transition duration-700"
//                 />

//               </div>

//               <div className="p-6">

//                 <h2 className="text-2xl font-bold text-pink-300 mb-4">
//                   {memory.title}
//                 </h2>

//                 <p className="text-gray-300 leading-relaxed">
//                   {memory.message}
//                 </p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </section>

//       {/* Love Letter */}
//       <section className="relative z-10 py-24 px-6">

//         <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-md border border-pink-500/20 rounded-[40px] p-12 shadow-2xl">

//           <h2 className="text-5xl font-bold text-center text-pink-400 mb-12">
//             Production Ready Love Letter 💌
//           </h2>

//           <div className="space-y-8 text-xl text-gray-300 leading-relaxed">

//             <p>
//               Dear Love ❤️
//             </p>

//             <p>
//               If our relationship were infrastructure,
//               it would definitely be highly available,
//               auto scalable,
//               fault tolerant,
//               and protected by infinite love policies 🚀
//             </p>

//             <p>
//               Thank you for being my favorite notification,
//               my safest deployment,
//               and the only person who fixes every issue in my life
//               without even checking the logs ❤️
//             </p>

//             <p>
//               Every moment with you feels like
//               a successful production release.
//               No downtime.
//               No incidents.
//               Just happiness continuously deployed 💖
//             </p>

//             <p>
//               I promise to stay with you through every outage,
//               every migration,
//               every debugging session,
//               and every beautiful moment of life ❤️
//             </p>

//             <div className="text-center text-3xl font-bold text-pink-400 pt-10 animate-pulse">
//               Happy Birthday My Forever DevOps Partner 🚀❤️
//             </div>

//           </div>

//         </div>

//       </section>

//       {/* Footer */}
//       <footer className="relative z-10 text-center py-20">

//         <div className="text-3xl text-pink-400 mb-4 animate-pulse">
//           Built with ❤️ by Your DevOps Boyfriend
//         </div>

//         <div className="text-gray-500">
//           uptime: infinite ❤️
//         </div>

//       </footer>

//     </div>
//   );
// }
export default function DevOpsBirthdayPage() {
  const memories = [
    {
      title: "My Favorite Human ❤️",
      image: "/images/khushi1.jpeg",
      message: "The day my heart entered production successfully 🚀"
    },
    {
      title: "Pretty in Pink 🌸",
      image: "/images/khushi2-pink.jpeg",
      message: "Zero downtime happiness whenever I see you ❤️"
    },
    {
      title: "Our Beautiful Memory ✨",
      image: "/images/khushi-gyanotsav.jpeg",
      message: "Every memory with you deserves infinite backups 💖"
    },
    {
      title: "Mirror of My Heart 🪞",
      image: "/images/khushi-mirror.jpeg",
      message: "You reflect happiness into every part of my life ❤️"
    },
    {
      title: "My Forever Deployment 🚀",
      image: "/images/khushi-piyush-vneck.jpeg",
      message: "Highly available, fault tolerant, forever scalable love 💕"
    },
    {
      title: "CI/CD of Our Hearts ❤️",
      image: "/images/khushi-piyus.jpeg",
      message: "Continuous Integration. Continuous Love Deployment 🚀"
    }
  ];

  const promises = [
    "I promise to stay beside you through every deployment of life ❤️",
    "Your smile fixes every production issue in my world ✨",
    "You are the only notification I always want to receive 💌",
    "Even infinite cloud storage cannot store all my love for you ☁️❤️"
  ];

  return (
    <div className="min-h-screen overflow-hidden text-white relative bg-[#060816]">

      {/* Aurora Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e1b4b]"></div>

      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-violet-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute top-40 right-40 w-[300px] h-[300px] bg-blue-400/10 rounded-full blur-3xl"></div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute top-10 left-10 text-cyan-300 text-3xl animate-bounce">
          ✨
        </div>

        <div className="absolute top-40 right-20 text-violet-300 text-4xl animate-pulse">
          💖
        </div>

        <div className="absolute bottom-20 left-20 text-blue-300 text-5xl animate-bounce">
          🚀
        </div>

        <div className="absolute bottom-40 right-10 text-cyan-300 text-4xl animate-pulse">
          ❤️
        </div>

      </div>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">

        <div className="mb-6 px-6 py-3 rounded-full border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-md animate-pulse text-cyan-200">
          🚀 Built with Love & DevOps Magic ❤️
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold leading-tight mb-8 bg-gradient-to-r from-cyan-200 via-violet-300 to-blue-400 bg-clip-text text-transparent">
          Happy Birthday
          <br />
          My Beautiful Khushi ❤️
        </h1>

        <p className="max-w-4xl text-2xl text-gray-300 leading-relaxed">
          In the infrastructure of my life,
          you are the most stable deployment.
          <br />
          No crashes. No rollbacks.
          Just infinite uptime, happiness and love ❤️
        </p>

        <div className="mt-12 text-6xl animate-bounce">
          💫
        </div>

      </section>

      {/* Photo Gallery */}
      <section className="relative z-10 py-24 px-6">

        <h2 className="text-5xl font-bold text-center mb-16 text-cyan-300">
          Our Beautiful Memories 📸
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

          {memories.map((memory, index) => (

            <div
              key={index}
              className="group bg-white/5 backdrop-blur-md border border-cyan-400/20 rounded-[30px] overflow-hidden shadow-2xl hover:scale-105 transition-all duration-500"
            >

              <div className="overflow-hidden">

                <img
                  src={memory.image}
                  alt={memory.title}
                  className="h-[500px] w-full object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-6">

                <h2 className="text-2xl font-bold text-cyan-200 mb-4">
                  {memory.title}
                </h2>

                <p className="text-gray-300 leading-relaxed">
                  {memory.message}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Love Letter */}
      <section className="relative z-10 py-24 px-6">

        <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-md border border-cyan-400/20 rounded-[40px] p-12 shadow-2xl">

          <h2 className="text-5xl font-bold text-center text-cyan-300 mb-12">
            A Letter From My Heart 💌
          </h2>

          <div className="space-y-8 text-xl text-gray-300 leading-relaxed">

            <p>
              Dear Khushi ❤️
            </p>

            <p>
              Meeting you was the best deployment my life has ever received.
              Every moment with you feels like a successful production release,
              peaceful, exciting and unforgettable.
            </p>

            <p>
              You are the calm in my chaos,
              the smile after every stressful day,
              and the reason my heart keeps scaling infinitely with happiness ❤️
            </p>

            <p>
              Thank you for understanding me,
              supporting me,
              and loving me in the purest way possible.
            </p>

            <p>
              I don’t know what the future holds,
              but I know I want every version of my life deployed with you beside me 💫
            </p>

            <div className="text-center text-3xl font-bold text-cyan-300 pt-10 animate-pulse">
              Happy Birthday My Forever Person ❤️
            </div>

          </div>

        </div>

      </section>

      {/* Promise Cards */}
      <section className="relative z-10 py-20 px-6">

        <h2 className="text-5xl font-bold text-center text-violet-300 mb-16">
          Promises For Forever 💖
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {promises.map((promise, index) => (
            <div
              key={index}
              className="bg-white/5 border border-violet-400/20 backdrop-blur-md rounded-3xl p-8 hover:scale-105 transition duration-500"
            >
              <div className="text-4xl mb-4">✨</div>

              <p className="text-xl text-gray-300 leading-relaxed">
                {promise}
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* Ending Section */}
      <section className="relative z-10 py-32 px-6 text-center">

        <div className="max-w-4xl mx-auto bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-400/20 rounded-[40px] p-16 backdrop-blur-md shadow-2xl">

          <div className="text-6xl mb-8 animate-bounce">
            ❤️
          </div>

          <h2 className="text-5xl font-bold text-cyan-300 mb-8">
            Thank You For Existing 🌍
          </h2>

          <p className="text-2xl text-gray-300 leading-relaxed">
            Out of billions of people,
            my heart found you.
            And honestly,
            that feels like the luckiest deployment ever ❤️
          </p>

          <div className="mt-12 text-3xl text-violet-300 font-bold animate-pulse">
            Forever Yours ❤️
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-20">

        <div className="text-3xl text-cyan-300 mb-4 animate-pulse">
          Built with ❤️ by Piyush
        </div>

        <div className="text-gray-500 text-lg">
          uptime: infinite ❤️
        </div>

      </footer>

    </div>
  );
}
