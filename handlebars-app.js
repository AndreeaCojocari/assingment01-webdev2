
Handlebars.registerHelper('times', function(n, block) { //4stars
  let accum = '';
  for(let i = 0; i < n; ++i) {
    accum += block.fn(this);
  }
  return accum;
});

function renderHandlebarsSongs(list) {
  const source = document.getElementById("song-template").innerHTML;
  const template = Handlebars.compile(source);
  
  const html = template({ songs: list });
  document.getElementById("songBody").innerHTML = html;
}

// search n delete
document.addEventListener("DOMContentLoaded", () => {
// 1st render
  renderHandlebarsSongs(songs);

  
  const searchInput = document.querySelector("#searchInput");// search 
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase();
      const filtered = songs.filter(s => 
        s.title.toLowerCase().includes(q) || 
        s.artist.toLowerCase().includes(q) || 
        s.genre.toLowerCase().includes(q)
      );
      renderHandlebarsSongs(filtered);
    });
  }

  // reset button
  const resetBtn = document.querySelector(".button");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      document.querySelector("#searchInput").value = "";
      renderHandlebarsSongs(songs);
    });
  }
});

// 'global' delete function 4 inline onclick
window.deleteSong = function(id) {
  if (!confirm("Delete this song?")) return;

  // finds index n deletes song from array then rerenders
  const index = songs.findIndex(s => s.id === id);
  if (index > -1) {
    songs.splice(index, 1);
    renderHandlebarsSongs(songs);
  }
};