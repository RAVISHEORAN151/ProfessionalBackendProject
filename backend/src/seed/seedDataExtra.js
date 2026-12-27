// Keep this file next to seedData.js. It exports your original data plus extra data,
// so in your seeder just change the import path to "./seedDataExtra.js".
import * as base from "./seedData.js";

const sampleVideoUrl =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

// [username, fullName]
const people = [
  ["priya_ui", "Priya Sharma"],
  ["rahul_stack", "Rahul Verma"],
  ["nina_data", "Nina Patel"],
  ["arjun_cloud", "Arjun Mehta"],
  ["lisa_cooks", "Lisa Carter"],
  ["david_fit", "David Miller"],
  ["sana_music", "Sana Khan"],
  ["leo_films", "Leo Martin"],
  ["kavya_learns", "Kavya Singh"],
  ["omar_science", "Omar Ali"],
];

const extraUsers = people.map(([username, fullName], i) => {
  const first = fullName.split(" ")[0];
  return {
    username,
    email: `${first.toLowerCase()}@videotube.local`,
    fullName,
    password: `${first}@12345`,
    avatar: `https://i.pravatar.cc/150?img=${20 + i}`,
    coverImage: `https://picsum.photos/seed/${username}cover/1200/300`,
  };
});

// [title, description, duration in seconds, views]
const videos = [
  ["Figma to React: Full Walkthrough", "Turn a design file into responsive components.", 1340, 48200],
  ["UI Design Mistakes to Avoid", "Common spacing, color and typography problems.", 540, 33900],
  ["Designing a Dark Mode That Works", "Choose readable colors for dark interfaces.", 610, 21800],
  ["React Hooks Deep Dive", "useState, useEffect, useRef and custom hooks.", 1520, 92400],
  ["JWT Authentication Explained", "Access tokens, refresh tokens and protected routes.", 880, 61200],
  ["Redux Toolkit in Practice", "Manage app state with slices and async thunks.", 1130, 37500],
  ["SQL Joins Made Simple", "Inner, left, right and full joins with examples.", 720, 44100],
  ["Pandas for Data Analysis", "Clean, filter and group real datasets.", 1210, 29800],
  ["Data Visualization Basics", "Pick the right chart for your data.", 660, 17300],
  ["Docker for Beginners", "Containers, images and Dockerfiles from zero.", 1450, 73600],
  ["Deploy a Node App to the Cloud", "Take your backend from laptop to production.", 930, 40700],
  ["Linux Commands Every Developer Needs", "Files, permissions and processes.", 780, 55400],
  ["15-Minute Paneer Tikka Wrap", "A quick and tasty weeknight recipe.", 900, 84300],
  ["Meal Prep for Busy Students", "Cook once and eat well for days.", 750, 26100],
  ["Homemade Pizza From Scratch", "Dough, sauce and baking tips.", 1080, 67800],
  ["20-Minute Home Workout", "A full-body routine with no equipment.", 1200, 112000],
  ["Stretches for Desk Workers", "Ease stiffness after long coding sessions.", 480, 39200],
  ["Beginner Running Guide", "Build stamina at a comfortable pace.", 640, 18900],
  ["Lo-fi Beats for Studying", "Calm background music for focus.", 1800, 156000],
  ["Guitar Chords for Beginners", "Learn your first five chords.", 820, 47500],
  ["Acoustic Evening Session", "A relaxed set of instrumental pieces.", 1100, 22600],
  ["Short Film Editing Tips", "Pacing, cuts and sound design.", 690, 14800],
  ["Phone Cinematography Guide", "Shoot better video with your phone.", 760, 58700],
  ["Lighting on a Low Budget", "Simple setups for creators.", 520, 19400],
  ["My College Study Routine", "How I plan lectures, practice and breaks.", 590, 71500],
  ["How to Make Revision Notes", "Summaries and active recall techniques.", 470, 34800],
  ["DBMS Normalization Explained", "1NF to BCNF with examples.", 1010, 63200],
  ["Why the Sky Is Blue", "Light scattering in simple terms.", 390, 88100],
  ["How Vaccines Train the Body", "A simple look at the immune response.", 560, 27900],
  ["A Tour of the Solar System", "Planets, moons and more.", 940, 95300],
];

// videos are listed three per creator, in the same order as `people`
const extraVideos = videos.map(([title, description, duration, views], i) => ({
  title,
  description,
  thumbnail: `https://picsum.photos/seed/extra${i + 21}/640/360`,
  videoFile: `${sampleVideoUrl}?demo=${i + 21}`,
  duration,
  views,
  ownerUsername: people[Math.floor(i / 3)][0],
}));

const tweets = [
  "New design breakdown is live. Tell me which screen to rebuild next!",
  "Spent three hours on one bug. It was a missing return. 😅",
  "Clean your data before you trust your chart. 📊",
  "Containers finally make sense to me. Video coming soon!",
  "Trying a new recipe tonight. Wish me luck! 🍕",
  "Small workouts still count. Show up today. 💪",
  "Uploading a fresh study playlist this weekend. 🎵",
  "Good sound matters as much as good video. 🎬",
  "Active recall beats rereading for me every time.",
  "Which science question should I answer next? 🔭",
];

const extraTweets = tweets.map((content, i) => ({
  content,
  ownerUsername: people[i][0],
}));

const playlistNames = [
  "Design to Code", "Modern React", "Data Skills", "Cloud and DevOps", "Easy Recipes",
  "Stay Active", "Focus Music", "Filmmaking Basics", "Exam Prep", "Everyday Science",
];

const extraPlaylists = playlistNames.map((name, i) => ({
  name,
  description: `${name}: handpicked videos by ${people[i][1]}.`,
  ownerUsername: people[i][0],
}));

// each new user follows the next three, plus one original channel
const extraSubscriptions = people.flatMap(([subscriberUsername], i) => [
  ...[1, 2, 3].map((step) => ({
    subscriberUsername,
    channelUsername: people[(i + step) % people.length][0],
  })),
  {
    subscriberUsername,
    channelUsername: base.seedUsers[i % base.seedUsers.length].username,
  },
]);

const comments = [
  "Super clear, thank you!",
  "Bookmarked this for later.",
  "The examples made it click for me.",
  "Please make a part two!",
  "Exactly what I was looking for.",
];

// two comments on every new video
const extraComments = extraVideos.flatMap((video, i) =>
  [1, 4].map((step, j) => ({
    content: `${comments[(i + j) % comments.length]} (${video.title})`,
    ownerUsername: people[(Math.floor(i / 3) + step) % people.length][0],
    videoTitle: video.title,
  }))
);

const extraLikes = [
  ...extraVideos.flatMap((video, i) =>
    [2, 5, 7].map((step) => ({
      likedByUsername: people[(Math.floor(i / 3) + step) % people.length][0],
      videoTitle: video.title,
      type: "video",
    }))
  ),
  ...extraComments.map((comment, i) => ({
    likedByUsername: people[i % people.length][0],
    commentContent: comment.content,
    type: "comment",
  })),
  ...extraTweets.map((tweet, i) => ({
    likedByUsername: people[(i + 1) % people.length][0],
    tweetContent: tweet.content,
    type: "tweet",
  })),
];

export const seedUsers = [...base.seedUsers, ...extraUsers];
export const seedVideos = [...base.seedVideos, ...extraVideos];
export const seedTweets = [...base.seedTweets, ...extraTweets];
export const seedPlaylists = [...base.seedPlaylists, ...extraPlaylists];
export const seedSubscriptions = [...base.seedSubscriptions, ...extraSubscriptions];
export const seedComments = [...base.seedComments, ...extraComments];
export const seedLikes = [...base.seedLikes, ...extraLikes];