// start comments ar
let comments = [
  { name: "MusicLover99", message: "Great collection! Love the R&B picks.", date: new Date(Date.now() - 86400000).toLocaleString() },
  { name: "Andreea", message: "Welcome to my log! Feel free to leave a comment.", date: new Date().toLocaleString() }
];

// template 4 comments
const commentTemplateSource = `
  {{#if comments.length}}
    {{#each comments}}
      <div class="comment-item">
        <div class="comment-head">
          <strong>{{this.name}}</strong>
          <span class="comment-date">{{this.date}}</span>
        </div>
        <p>{{this.message}}</p>
      </div>
    {{/each}}
  {{else}}
    <p class="no-comments">No comments yet. Be the first!</p>
  {{/if}}
`;

function renderComments() {
  const template = Handlebars.compile(commentTemplateSource);
  // Sort comments newest first
  const sortedComments = [...comments].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  const html = template({ comments: sortedComments });
  document.getElementById("commentsList").innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("commentForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("commentName").value.trim();
      const message = document.getElementById("commentMessage").value.trim();
      
      if (name && message) {
        comments.push({
          name: name,
          message: message,
          date: new Date().toLocaleString()
        });
        
        form.reset();
        renderComments();
      }
    });
  }
  
  // 1st render
  renderComments();
});
//link to index breh dont forget!!!!