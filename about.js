const designerData = {
  name: "Andreea Cojocari",
  college: "SETU Waterford",
  course: "Creative Computing",
  hobbies: ["Music", "Web Design", "Gaming", "Coding"]
};

document.getElementById('designerName').textContent = `About ${designerData.name}`;
document.getElementById('designerBio').textContent = `I am currently studying ${designerData.course} at ${designerData.college}.`;

const hobbiesString = designerData.hobbies.join(", ").toUpperCase(); //makes it a string n capitals 
document.getElementById('designerMeta').textContent = `My Interests: ${hobbiesString}`;

const today = new Date(); 
const options = { year: 'numeric', month: 'long', day: 'numeric' }; //mongth name
document.getElementById('dataInfo').textContent = `Website last updated on: ${today.toLocaleDateString('en-IE', options)}`;

// apple replay
const replayData = {
  title: "My 2026 Apple Music Replay 🎧",
  description: "    Apple Music Replay, like Spotify Wrapped, is a summary of your listening habits over the past year. It lists your top songs, artists, and genres. This year, my top artist was Childish Gambino, and my most played song was 'Bonfire'.",
  topGenre: "Top Genre: Hip-Hop/Rap"
};

const replayTitleEl = document.getElementById('appleReplayTitle');
const replayTextEl = document.getElementById('appleReplayText');
const replayStatsEl = document.getElementById('appleReplayStats');

// do they exist? update em
if (replayTitleEl && replayTextEl && replayStatsEl) {
  replayTitleEl.textContent = replayData.title;
  replayTextEl.textContent = replayData.description;
  replayStatsEl.textContent = replayData.topGenre;
}












//const features = ["Flexbox Layout", "JavaScript DOM Manipulation", "JSON Objects", "Search & Filter", "Dynamic Dates & Math"];
//const featuresList = document.getElementById('featuresList');

//features.forEach(feature => {
   // const li = document.createElement('li');
    //li.textContent = feature.padStart(feature.length + 2, '🎵 ');
    featuresList.appendChild(li);
//});