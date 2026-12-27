
const sampleVideoUrl =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

export const seedVideos = [
  {
    title: "Learn React JS From Scratch",
    description: "A beginner-friendly introduction to React, components, props and state.",
    thumbnail: "https://picsum.photos/seed/react01/640/360",
    videoFile: `${sampleVideoUrl}?demo=01`,
    duration: 596,
    views: 12500,
  },
  {
    title: "JavaScript Complete Course",
    description: "Learn JavaScript fundamentals, functions, arrays and objects.",
    thumbnail: "https://picsum.photos/seed/javascript02/640/360",
    videoFile: `${sampleVideoUrl}?demo=02`,
    duration: 840,
    views: 28400,
  },
  {
    title: "Build Your First MERN Stack App",
    description: "A practical introduction to MongoDB, Express, React and Node.js.",
    thumbnail: "https://picsum.photos/seed/mern03/640/360",
    videoFile: `${sampleVideoUrl}?demo=03`,
    duration: 1250,
    views: 45200,
  },
  {
    title: "Top 10 VS Code Extensions",
    description: "Useful extensions that can improve your coding workflow.",
    thumbnail: "https://picsum.photos/seed/vscode04/640/360",
    videoFile: `${sampleVideoUrl}?demo=04`,
    duration: 420,
    views: 8700,
  },
  {
    title: "Python Programming for Beginners",
    description: "Understand Python syntax, variables, loops and functions.",
    thumbnail: "https://picsum.photos/seed/python05/640/360",
    videoFile: `${sampleVideoUrl}?demo=05`,
    duration: 720,
    views: 19500,
  },
  {
    title: "How the Internet Actually Works",
    description: "Explore servers, browsers, DNS and HTTP in simple terms.",
    thumbnail: "https://picsum.photos/seed/internet06/640/360",
    videoFile: `${sampleVideoUrl}?demo=06`,
    duration: 650,
    views: 31000,
  },
  {
    title: "My Ultimate Desk Setup",
    description: "A look at a clean and productive developer workspace.",
    thumbnail: "https://picsum.photos/seed/setup07/640/360",
    videoFile: `${sampleVideoUrl}?demo=07`,
    duration: 510,
    views: 15600,
  },
  {
    title: "Understanding Data Structures",
    description: "Learn arrays, linked lists, stacks and queues.",
    thumbnail: "https://picsum.photos/seed/dsa08/640/360",
    videoFile: `${sampleVideoUrl}?demo=08`,
    duration: 980,
    views: 52000,
  },
  {
    title: "CSS Flexbox and Grid Explained",
    description: "Create responsive layouts using modern CSS techniques.",
    thumbnail: "https://picsum.photos/seed/css09/640/360",
    videoFile: `${sampleVideoUrl}?demo=09`,
    duration: 460,
    views: 22100,
  },
  {
    title: "Introduction to Artificial Intelligence",
    description: "Understand AI, machine learning and real-world applications.",
    thumbnail: "https://picsum.photos/seed/ai10/640/360",
    videoFile: `${sampleVideoUrl}?demo=10`,
    duration: 790,
    views: 67400,
  },
  {
    title: "Gaming Setup Tour 2026",
    description: "Check out a modern gaming setup and its accessories.",
    thumbnail: "https://picsum.photos/seed/gaming11/640/360",
    videoFile: `${sampleVideoUrl}?demo=11`,
    duration: 380,
    views: 9200,
  },
  {
    title: "MongoDB Tutorial for Beginners",
    description: "Learn collections, documents, queries and basic aggregation.",
    thumbnail: "https://picsum.photos/seed/mongodb12/640/360",
    videoFile: `${sampleVideoUrl}?demo=12`,
    duration: 890,
    views: 36500,
  },
  {
    title: "Node.js and Express REST API",
    description: "Build your first REST API with Node.js and Express.",
    thumbnail: "https://picsum.photos/seed/node13/640/360",
    videoFile: `${sampleVideoUrl}?demo=13`,
    duration: 1050,
    views: 41800,
  },
  {
    title: "Travel Vlog: Exploring the Mountains",
    description: "A relaxing journey through beautiful mountain landscapes.",
    thumbnail: "https://picsum.photos/seed/travel14/640/360",
    videoFile: `${sampleVideoUrl}?demo=14`,
    duration: 650,
    views: 78000,
  },
  {
    title: "Master Git and GitHub",
    description: "Learn commits, branches, merges and collaboration.",
    thumbnail: "https://picsum.photos/seed/github15/640/360",
    videoFile: `${sampleVideoUrl}?demo=15`,
    duration: 580,
    views: 24700,
  },
  {
    title: "How to Prepare for Coding Interviews",
    description: "Practical tips for DSA practice and technical interviews.",
    thumbnail: "https://picsum.photos/seed/interview16/640/360",
    videoFile: `${sampleVideoUrl}?demo=16`,
    duration: 730,
    views: 89000,
  },
  {
    title: "Tailwind CSS Crash Course",
    description: "Build beautiful interfaces using utility-first CSS.",
    thumbnail: "https://picsum.photos/seed/tailwind17/640/360",
    videoFile: `${sampleVideoUrl}?demo=17`,
    duration: 620,
    views: 18300,
  },
  {
    title: "Inside a Modern Web Browser",
    description: "Discover how browsers render HTML, CSS and JavaScript.",
    thumbnail: "https://picsum.photos/seed/browser18/640/360",
    videoFile: `${sampleVideoUrl}?demo=18`,
    duration: 550,
    views: 14200,
  },
  {
    title: "Build Projects to Improve Your Skills",
    description: "Five practical project ideas for beginner developers.",
    thumbnail: "https://picsum.photos/seed/projects19/640/360",
    videoFile: `${sampleVideoUrl}?demo=19`,
    duration: 680,
    views: 39400,
  },
  {
    title: "The Future of Web Development",
    description: "Explore modern web development tools and technologies.",
   thumbnail: "https://picsum.photos/seed/future20/640/360",
    videoFile: `${sampleVideoUrl}?demo=20`,
    duration: 760,
    views: 56000,
  },
];

export const seedUsers = [
  {
    username: "alex_dev",
    email: "alex@videotube.local",
    fullName: "Alex Johnson",
    password: "Alex@12345",
    avatar: "https://i.pravatar.cc/150?img=12",
    coverImage: "https://picsum.photos/seed/alexcover/1200/300",
  },
  {
    username: "sarah_codes",
    email: "sarah@videotube.local",
    fullName: "Sarah Williams",
    password: "Sarah@12345",
    avatar: "https://i.pravatar.cc/150?img=47",
    coverImage: "https://picsum.photos/seed/sarahcover/1200/300",
  },
  {
    username: "john_creator",
    email: "john@videotube.local",
    fullName: "John Smith",
    password: "John@12345",
    avatar: "https://i.pravatar.cc/150?img=11",
    coverImage: "https://picsum.photos/seed/johncover/1200/300",
  },
  {
    username: "emma_vlogs",
    email: "emma@videotube.local",
    fullName: "Emma Brown",
    password: "Emma@12345",
    avatar: "https://i.pravatar.cc/150?img=44",
    coverImage: "https://picsum.photos/seed/emmacover/1200/300",
  },
  {
    username: "mike_gaming",
    email: "mike@videotube.local",
    fullName: "Mike Davis",
    password: "Mike@12345",
    avatar: "https://i.pravatar.cc/150?img=13",
    coverImage: "https://picsum.photos/seed/mikecover/1200/300",
  },
];

export const seedTweets = [
  {
    content: "Just completed my first MERN stack project! Learning something new every day. 🚀",
    ownerUsername: "alex_dev",
  },
  {
    content: "Consistency is the key to becoming a better programmer. Keep coding! 💻",
    ownerUsername: "sarah_codes",
  },
  {
    content: "What is your favourite JavaScript framework? React is my choice!",
    ownerUsername: "john_creator",
  },
  {
    content: "New travel vlog is coming soon! Stay tuned. 🌍",
    ownerUsername: "emma_vlogs",
  },
  {
    content: "Finally reached a new gaming milestone. Thanks for the support! 🎮",
    ownerUsername: "mike_gaming",
  },
  {
    content: "Today I learned how MongoDB aggregation pipelines work. Pretty powerful!",
    ownerUsername: "alex_dev",
  },
  {
    content: "Don't compare your coding journey with someone else's. Keep improving.",
    ownerUsername: "sarah_codes",
  },
  {
    content: "Planning a new video about backend development. What topics should I cover?",
    ownerUsername: "john_creator",
  },
  {
    content: "Exploring beautiful places and capturing amazing memories. ❤️",
    ownerUsername: "emma_vlogs",
  },
  {
    content: "Which game should I play next? Drop your suggestions below!",
    ownerUsername: "mike_gaming",
  },
];
export const seedPlaylists = [
  {
    name: "Web Development Tutorials",
    description: "Learn frontend and backend web development.",
    ownerUsername: "alex_dev",
  },
  {
    name: "JavaScript Mastery",
    description: "A collection of useful JavaScript tutorials.",
    ownerUsername: "sarah_codes",
  },
  {
    name: "Backend Development",
    description: "Learn Node.js, Express and MongoDB.",
    ownerUsername: "john_creator",
  },
  {
    name: "Travel Adventures",
    description: "My favourite travel videos and experiences.",
    ownerUsername: "emma_vlogs",
  },
  {
    name: "Gaming Collection",
    description: "Gaming videos, walkthroughs and highlights.",
    ownerUsername: "mike_gaming",
  },
];

export const seedSubscriptions = [
  {
    subscriberUsername: "alex_dev",
    channelUsername: "sarah_codes",
  },
  {
    subscriberUsername: "alex_dev",
    channelUsername: "john_creator",
  },
  {
    subscriberUsername: "sarah_codes",
    channelUsername: "alex_dev",
  },
  {
    subscriberUsername: "sarah_codes",
    channelUsername: "emma_vlogs",
  },
  {
    subscriberUsername: "john_creator",
    channelUsername: "mike_gaming",
  },
  {
    subscriberUsername: "emma_vlogs",
    channelUsername: "alex_dev",
  },
  {
    subscriberUsername: "mike_gaming",
    channelUsername: "john_creator",
  },
  {
    subscriberUsername: "mike_gaming",
    channelUsername: "sarah_codes",
  },
];

export const seedComments = [
  {
    content: "Amazing explanation! This helped me understand React much better.",
    ownerUsername: "alex_dev",
    videoTitle: "Learn React JS From Scratch",
  },
  {
    content: "Very useful tutorial. Keep uploading more videos!",
    ownerUsername: "sarah_codes",
    videoTitle: "JavaScript Complete Course",
  },
  {
    content: "Finally understood how the MERN stack works. Thank you!",
    ownerUsername: "john_creator",
    videoTitle: "Build Your First MERN Stack App",
  },
  {
    content: "These VS Code extensions are really helpful.",
    ownerUsername: "emma_vlogs",
    videoTitle: "Top 10 VS Code Extensions",
  },
  {
    content: "Python is much easier to learn with explanations like this.",
    ownerUsername: "mike_gaming",
    videoTitle: "Python Programming for Beginners",
  },
  {
    content: "Great explanation of DNS and HTTP!",
    ownerUsername: "alex_dev",
    videoTitle: "How the Internet Actually Works",
  },
  {
    content: "Your desk setup looks clean and productive!",
    ownerUsername: "sarah_codes",
    videoTitle: "My Ultimate Desk Setup",
  },
  {
    content: "Please make a detailed video about trees and graphs next.",
    ownerUsername: "john_creator",
    videoTitle: "Understanding Data Structures",
  },
  {
    content: "The Flexbox and Grid examples are excellent.",
    ownerUsername: "emma_vlogs",
    videoTitle: "CSS Flexbox and Grid Explained",
  },
  {
    content: "Looking forward to more AI tutorials!",
    ownerUsername: "mike_gaming",
    videoTitle: "Introduction to Artificial Intelligence",
  },
];

export const seedLikes = [
  // Video likes
  {
    likedByUsername: "alex_dev",
    videoTitle: "JavaScript Complete Course",
    type: "video",
  },
  {
    likedByUsername: "sarah_codes",
    videoTitle: "Build Your First MERN Stack App",
    type: "video",
  },
  {
    likedByUsername: "john_creator",
    videoTitle: "Python Programming for Beginners",
    type: "video",
  },
  {
    likedByUsername: "emma_vlogs",
    videoTitle: "Understanding Data Structures",
    type: "video",
  },
  {
    likedByUsername: "mike_gaming",
    videoTitle: "Introduction to Artificial Intelligence",
    type: "video",
  },

  // Comment likes
  {
    likedByUsername: "alex_dev",
    commentContent: "Amazing explanation! This helped me understand React much better.",
    type: "comment",
  },
  {
    likedByUsername: "sarah_codes",
    commentContent: "Very useful tutorial. Keep uploading more videos!",
    type: "comment",
  },
  {
    likedByUsername: "john_creator",
    commentContent: "Finally understood how the MERN stack works. Thank you!",
    type: "comment",
  },
  {
    likedByUsername: "emma_vlogs",
    commentContent: "These VS Code extensions are really helpful.",
    type: "comment",
  },
  {
    likedByUsername: "mike_gaming",
    commentContent: "Python is much easier to learn with explanations like this.",
    type: "comment",
  },

  // Tweet likes
  {
    likedByUsername: "alex_dev",
    tweetContent: "Consistency is the key to becoming a better programmer. Keep coding! 💻",
    type: "tweet",
  },
  {
    likedByUsername: "sarah_codes",
    tweetContent: "Just completed my first MERN stack project! Learning something new every day. 🚀",
    type: "tweet",
  },
  {
    likedByUsername: "john_creator",
    tweetContent: "New travel vlog is coming soon! Stay tuned. 🌍",
    type: "tweet",
  },
  {
    likedByUsername: "emma_vlogs",
    tweetContent: "Which game should I play next? Drop your suggestions below!",
    type: "tweet",
  },
  {
    likedByUsername: "mike_gaming",
    tweetContent: "Today I learned how MongoDB aggregation pipelines work. Pretty powerful!",
    type: "tweet",
  },
];