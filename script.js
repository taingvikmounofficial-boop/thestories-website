// Edit this list to publish your own stories. Keep each story's fields in the same format.
let stories = [];

const grid=document.getElementById("storyGrid");
const filters=document.getElementById("filters");
const search=document.getElementById("searchInput");
const empty=document.getElementById("emptyState");
const dialog=document.getElementById("storyDialog");
let activeCategory="All";

function renderStories(){
  const query=search.value.trim().toLowerCase();
  const visible=stories.filter(s=>(activeCategory==="All"||s.category===activeCategory)&&`${s.title} ${s.excerpt} ${s.category}`.toLowerCase().includes(query));
  grid.innerHTML=visible.map((s,i)=>`<article class="story-card" data-id="${s.id}" tabindex="0" role="button" aria-label="Read ${s.title}">
    <div class="story-image"><img loading="lazy" src="${s.image}" alt="${s.title}"><span class="story-number">${String(s.id).padStart(2,"0")} / 06</span></div>
    <div class="story-info"><div class="story-meta"><span>${s.category}</span><span>${s.read}</span></div><h3>${s.title}</h3><p>${s.excerpt}</p><span class="read-more">Read story ↗</span></div>
  </article>`).join("");
  empty.hidden=visible.length!==0;
  grid.querySelectorAll(".story-card").forEach(card=>{
    const open=()=>openStory(Number(card.dataset.id));
    card.addEventListener("click",open);
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
}
function openStory(id){
  const s=stories.find(item=>item.id===id); if(!s)return;
  document.getElementById("dialogImage").src=s.image;
  document.getElementById("dialogImage").alt=s.title;
  document.getElementById("dialogMeta").textContent=`${s.category}  ·  ${s.date}  ·  ${s.read}`;
  document.getElementById("dialogTitle").textContent=s.title;
  document.getElementById("dialogBody").textContent=s.body;
  dialog.showModal();
}
filters.addEventListener("click",e=>{
  const btn=e.target.closest(".filter");if(!btn)return;
  activeCategory=btn.dataset.category;
  filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
  renderStories();
});
search.addEventListener("input",renderStories);
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.getElementById("themeToggle").addEventListener("click",()=>document.body.classList.toggle("dark"));
document.getElementById("menuToggle").addEventListener("click",()=>{
  const nav=document.getElementById("mainNav"),btn=document.getElementById("menuToggle");
  nav.classList.toggle("open");btn.setAttribute("aria-expanded",nav.classList.contains("open"));
});
document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{
  activeCategory=card.dataset.jump;
  filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));
  renderStories();
}));
async function loadStories(){
  try {
    const response = await fetch('stories.json');
    if (!response.ok) throw new Error('Could not load stories.json');
    stories = await response.json();
    renderStories();
  } catch (error) {
    console.error(error);
    grid.innerHTML = '<p class="empty-state">Stories could not be loaded. Please refresh the page.</p>';
  }
}
loadStories();
