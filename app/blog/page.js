// 'use client'
// import { useState } from 'react'
// import { Search, Calendar, User, ChevronRight, Tag, TrendingUp } from 'lucide-react'

// export default function BlogPage() {
//   const [selectedCategory, setSelectedCategory] = useState('All')
//   const [searchQuery, setSearchQuery] = useState('')

//   const categories = ['All', 'Research', 'Career Advice', 'Innovation', 'Health Science', 'Technology']

//   const blogPosts = [
//     {
//       id: 1,
//       title: "HR and payroll administrator course",
//       excerpt: "In every organization, the role of Human Resources (HR) and Payroll administration is crucial to maintaining smooth operations...",
//       category: "Career Advice",
//       author: "Admin",
//       date: "Sept. 4, 2024",
//       image: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=800",
//       readTime: "5 min read",
//       featured: true
//     },
//     {
//       id: 2,
//       title: "Determining the true goal of a good education is difficult",
//       excerpt: "Education is often regarded as the cornerstone of personal and societal development. However, the true goal of a good education...",
//       category: "Research",
//       author: "Admin",
//       date: "Sept. 4, 2024",
//       image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
//       readTime: "7 min read",
//       featured: true
//     },
//     {
//       id: 3,
//       title: "Breakthrough in Biomedicine Research",
//       excerpt: "Recent advances in biomedicine are opening new doors for treatment options and disease prevention strategies...",
//       category: "Health Science",
//       author: "Dr. Sarah Chen",
//       date: "Aug. 28, 2024",
//       image: "https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800",
//       readTime: "6 min read",
//       featured: false
//     },
//     {
//       id: 4,
//       title: "AI in Laboratory Research: The Future is Now",
//       excerpt: "Artificial intelligence is revolutionizing how we conduct research, analyze data, and make breakthrough discoveries...",
//       category: "Technology",
//       author: "Tech Team",
//       date: "Aug. 25, 2024",
//       image: "https://images.pexels.com/photos/8376295/pexels-photo-8376295.jpeg?auto=compress&cs=tinysrgb&w=800",
//       readTime: "8 min read",
//       featured: false
//     },
//     {
//       id: 5,
//       title: "Innovation in Sustainable Science",
//       excerpt: "Exploring eco-friendly practices in laboratory settings and their impact on environmental conservation...",
//       category: "Innovation",
//       author: "Green Lab Initiative",
//       date: "Aug. 20, 2024",
//       image: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800",
//       readTime: "5 min read",
//       featured: false
//     },
//     {
//       id: 6,
//       title: "Career Pathways in Bioscience",
//       excerpt: "Navigate your career in the rapidly evolving field of bioscience with expert guidance and insights...",
//       category: "Career Advice",
//       author: "Career Counselor",
//       date: "Aug. 15, 2024",
//       image: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800",
//       readTime: "6 min read",
//       featured: false
//     }
//   ]

//   const filteredPosts = blogPosts.filter(post => {
//     const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
//     const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
//     return matchesCategory && matchesSearch
//   })

//   const featuredPosts = blogPosts.filter(post => post.featured)

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       {/* Hero Section */}
//       <section className="relative h-[500px] bg-gradient-to-r from-teal-700 to-green-600 overflow-hidden">
//         <div className="absolute inset-0 bg-black opacity-20"></div>
//         <div className="absolute inset-0" style={{
//           backgroundImage: 'url(https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1260)',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           opacity: 0.15
//         }}></div>
        
//         <div className="relative h-full flex items-center">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
//             <div className="max-w-3xl">
//               <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
//                 Our <span className="text-yellow-300">Blog</span>
//               </h1>
//               <p className="text-xl text-white/90 mb-8">
//                 Insights, research breakthroughs, and expert perspectives from the world of bioscience
//               </p>
              
//               {/* Search Bar */}
//               <div className="relative max-w-2xl">
//                 <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="text"
//                   placeholder="Search articles..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-yellow-300 focus:outline-none shadow-xl"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Category Filter */}
//       <section className="py-8 bg-white shadow-sm sticky top-0 z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center gap-3 overflow-x-auto pb-2">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setSelectedCategory(category)}
//                 className={`px-6 py-2.5 rounded-full font-medium whitespace-nowrap transition-all duration-300 ${
//                   selectedCategory === category
//                     ? 'bg-gradient-to-r from-teal-600 to-green-600 text-white shadow-lg scale-105'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Featured Posts */}
//       {selectedCategory === 'All' && (
//         <section className="py-16">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex items-center gap-3 mb-10">
//               <TrendingUp className="w-6 h-6 text-green-600" />
//               <h2 className="text-3xl font-bold text-gray-900">Featured Articles</h2>
//             </div>

//             <div className="grid lg:grid-cols-2 gap-8">
//               {featuredPosts.map((post) => (
//                 <div key={post.id} className="group cursor-pointer">
//                   <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
//                     <img
//                       src={post.image}
//                       alt={post.title}
//                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    
//                     <div className="absolute bottom-0 left-0 right-0 p-8">
//                       <span className="inline-block px-4 py-1.5 bg-yellow-400 text-gray-900 rounded-full text-sm font-semibold mb-4">
//                         {post.category}
//                       </span>
//                       <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-300 transition-colors">
//                         {post.title}
//                       </h3>
//                       <p className="text-white/80 mb-4 line-clamp-2">{post.excerpt}</p>
                      
//                       <div className="flex items-center justify-between text-sm text-white/70">
//                         <div className="flex items-center gap-4">
//                           <span className="flex items-center gap-1">
//                             <User className="w-4 h-4" />
//                             {post.author}
//                           </span>
//                           <span className="flex items-center gap-1">
//                             <Calendar className="w-4 h-4" />
//                             {post.date}
//                           </span>
//                         </div>
//                         <span>{post.readTime}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* All Posts Grid */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-gray-900 mb-10">
//             {selectedCategory === 'All' ? 'Latest Articles' : `${selectedCategory} Articles`}
//           </h2>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {filteredPosts.map((post) => (
//               <article key={post.id} className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
//                 <div className="relative h-56 overflow-hidden">
//                   <img
//                     src={post.image}
//                     alt={post.title}
//                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                   />
//                   <div className="absolute top-4 left-4">
//                     <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-800">
//                       <Tag className="w-3 h-3" />
//                       {post.category}
//                     </span>
//                   </div>
//                 </div>

//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2">
//                     {post.title}
//                   </h3>
//                   <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

//                   <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
//                     <span className="flex items-center gap-1">
//                       <User className="w-4 h-4" />
//                       {post.author}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <Calendar className="w-4 h-4" />
//                       {post.date}
//                     </span>
//                   </div>

//                   <div className="flex items-center justify-between pt-4 border-t border-gray-100">
//                     <span className="text-sm text-gray-500">{post.readTime}</span>
//                     <button className="flex items-center gap-1 text-green-600 font-semibold hover:gap-2 transition-all">
//                       Read More
//                       <ChevronRight className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {filteredPosts.length === 0 && (
//             <div className="text-center py-16">
//               <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Newsletter Section */}
//       <section className="py-20 bg-gradient-to-r from-teal-600 to-green-600">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-4xl font-bold text-white mb-4">Stay Updated</h2>
//           <p className="text-xl text-white/90 mb-8">
//             Subscribe to our newsletter for the latest research insights and updates
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-300"
//             />
//             <button className="px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-xl hover:bg-yellow-300 transition-colors whitespace-nowrap">
//               Subscribe Now
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


'use client'
import { useState } from 'react'
import { Search, Calendar, User, ChevronRight, Tag, TrendingUp, Clock, BookOpen, Zap, ArrowUpRight, Filter } from 'lucide-react'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All', 'Research', 'Career Advice', 'Innovation', 'Health Science', 'Technology']

  const blogPosts = [
    {
      id: 1,
      title: "HR and payroll administrator course",
      excerpt: "In every organization, the role of Human Resources (HR) and Payroll administration is crucial to maintaining smooth operations...",
      category: "Career Advice",
      author: "Admin",
      date: "Sept. 4, 2024",
      image: "https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "5 min read",
      featured: true
    },
    {
      id: 2,
      title: "Determining the true goal of a good education is difficult",
      excerpt: "Education is often regarded as the cornerstone of personal and societal development. However, the true goal of a good education...",
      category: "Research",
      author: "Admin",
      date: "Sept. 4, 2024",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "7 min read",
      featured: true
    },
    {
      id: 3,
      title: "Breakthrough in Biomedicine Research",
      excerpt: "Recent advances in biomedicine are opening new doors for treatment options and disease prevention strategies...",
      category: "Health Science",
      author: "Dr. Sarah Chen",
      date: "Aug. 28, 2024",
      image: "https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "6 min read",
      featured: false
    },
    {
      id: 4,
      title: "AI in Laboratory Research: The Future is Now",
      excerpt: "Artificial intelligence is revolutionizing how we conduct research, analyze data, and make breakthrough discoveries...",
      category: "Technology",
      author: "Tech Team",
      date: "Aug. 25, 2024",
      image: "https://images.pexels.com/photos/8376295/pexels-photo-8376295.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "8 min read",
      featured: false
    },
    {
      id: 5,
      title: "Innovation in Sustainable Science",
      excerpt: "Exploring eco-friendly practices in laboratory settings and their impact on environmental conservation...",
      category: "Innovation",
      author: "Green Lab Initiative",
      date: "Aug. 20, 2024",
      image: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "5 min read",
      featured: false
    },
    {
      id: 6,
      title: "Career Pathways in Bioscience",
      excerpt: "Navigate your career in the rapidly evolving field of bioscience with expert guidance and insights...",
      category: "Career Advice",
      author: "Career Counselor",
      date: "Aug. 15, 2024",
      image: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800",
      readTime: "6 min read",
      featured: false
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredPosts = blogPosts.filter(post => post.featured)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-20">
      {/* Modern Hero with Gradient Mesh */}
      <section className="relative py-24 overflow-hidden">
        {/* Gradient Mesh Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              <span>Explore Latest Insights</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-emerald-600">Powerful Ideas</span> That Matter
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Dive deep into research, innovation, and expert perspectives that shape the future of science
            </p>

            {/* Advanced Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative flex items-center bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                <Search className="absolute left-6 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for topics, keywords, or authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 pl-14 pr-6 py-5 text-gray-900 placeholder-gray-400 focus:outline-none"
                />
                <button className="mr-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="sticky top-16 bg-white/80 backdrop-blur-xl border-y border-gray-200 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-2 text-gray-600 mr-2">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-cyan-600 to-emerald-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured - Hero Grid */}
      {selectedCategory === 'All' && featuredPosts.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-white to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Stories</h2>
            </div>

            {/* Large Featured Post */}
            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              <div className="lg:col-span-2 group cursor-pointer">
                <div className="relative h-96 rounded-3xl overflow-hidden bg-gray-900 shadow-2xl">
                  <img
                    src={featuredPosts[0].image}
                    alt={featuredPosts[0].title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-75 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-10">
                    <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-full mb-4">
                      {featuredPosts[0].category}
                    </span>
                    <h3 className="text-4xl font-bold text-white mb-4 leading-tight">
                      {featuredPosts[0].title}
                    </h3>
                    <p className="text-white/90 text-lg mb-6 line-clamp-2">{featuredPosts[0].excerpt}</p>
                    
                    <div className="flex items-center gap-6 text-white/80 text-sm">
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {featuredPosts[0].author}
                      </span>
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {featuredPosts[0].date}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {featuredPosts[0].readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side Featured Posts */}
              <div className="space-y-6">
                {featuredPosts.slice(1).map((post) => (
                  <div key={post.id} className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex gap-4 p-5">
                      <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1">
                        <span className="inline-block px-3 py-1 bg-cyan-100 text-cyan-700 text-xs font-semibold rounded-full mb-2">
                          {post.category}
                        </span>
                        <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-cyan-600 transition-colors">
                          {post.title}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Posts - Card Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-gray-900">
              {selectedCategory === 'All' ? 'All Articles' : `${selectedCategory} Articles`}
            </h2>
            <span className="text-gray-500">{filteredPosts.length} articles</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative h-52 overflow-hidden bg-gray-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-gray-900 text-xs font-bold rounded-full shadow-lg">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-cyan-600 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-5 line-clamp-3 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {post.author.charAt(0)}
                        </div>
                        <div className="text-sm">
                          <p className="font-medium text-gray-900">{post.author}</p>
                          <p className="text-gray-500 text-xs">{post.date}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 text-cyan-600 font-semibold text-sm group-hover:gap-2 transition-all">
                        <span>Read</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 via-emerald-600 to-teal-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-semibold mb-6">
            <BookOpen className="w-4 h-4" />
            <span>Join Our Community</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Never Miss an Update
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Subscribe to get the latest articles and insights delivered to your inbox weekly
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-lg"
            />
            <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-lg whitespace-nowrap">
              Subscribe Now
            </button>
          </div>

          <p className="text-white/70 text-sm mt-6">
            Join 10,000+ subscribers. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -20px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(20px, 20px) scale(1.05); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}