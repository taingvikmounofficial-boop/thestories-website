// Edit this list to publish your own stories. Keep each story's fields in the same format.
const stories = [
  {id:1,category:"Life & Struggle",date:"MAY 18, 2026",read:"5 MIN READ",title:"The courage to begin again",excerpt:"After losing almost everything, one woman discovers that starting over can be its own kind of strength.",image:"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=85",body:"There are moments in life when the road we planned disappears beneath our feet. For some, that moment feels like an ending. For others, it becomes the first page of a different story.\\n\\nThis is a story about choosing to begin again — slowly, imperfectly, and with courage. It is about the small decisions that rebuild a life: getting out of bed, asking for help, learning something new, and believing that tomorrow can hold something better.\\n\\nStarting over does not mean forgetting what happened. It means carrying the lessons forward without letting yesterday decide every page of tomorrow."},
  {id:2,category:"Inspiration",date:"MAY 12, 2026",read:"4 MIN READ",title:"A thousand small steps",excerpt:"A quiet reminder that meaningful change is rarely one big moment. More often, it is a collection of little choices.",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",body:"We often wait for the perfect moment to change our lives. We wait for confidence, for certainty, for the right opportunity. But progress rarely arrives all at once.\\n\\nIt appears in small steps: a new habit, an honest conversation, a decision to try one more time. These steps may look ordinary from the outside, but together they can take us somewhere extraordinary.\\n\\nYou do not have to see the whole staircase. You only have to take the next step."},
  {id:3,category:"People",date:"MAY 06, 2026",read:"6 MIN READ",title:"The people who hold us together",excerpt:"An exploration of kindness, community, and the unseen connections that make a place feel like home.",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",body:"A community is not only made of streets, buildings, or shared history. It is made of people who notice when someone is missing, who offer a hand without being asked, and who make room at the table.\\n\\nTheir kindness is often quiet. It may be a meal left at a doorstep, a ride offered on a difficult day, or a few minutes spent listening. Yet these small gestures can change the shape of someone's week — sometimes their life.\\n\\nPerhaps belonging begins when we decide to care for one another."},
  {id:4,category:"Success",date:"APRIL 29, 2026",read:"7 MIN READ",title:"Success, on your own terms",excerpt:"What happens when we stop measuring our lives against someone else's definition of achievement?",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",body:"For a long time, success can look like a checklist written by someone else. A title, a number, a house, a milestone reached by a certain age. But a life is too personal to be measured by a single scale.\\n\\nFor one person, success may be building a business. For another, it may be having the courage to leave one that no longer fits. It may be caring for family, creating something meaningful, or finding peace in an ordinary day.\\n\\nThe most honest definition of success is the one that allows you to recognise your own life as worthwhile."},
  {id:5,category:"Life & Struggle",date:"APRIL 21, 2026",read:"5 MIN READ",title:"When the road gets difficult",excerpt:"A story about resilience, patience, and finding light in seasons that seem to have no end.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",body:"Some seasons ask more of us than we think we have to give. The days feel long, answers are slow to arrive, and even simple tasks can require courage.\\n\\nResilience is not pretending that everything is fine. It is allowing yourself to feel the difficulty while still looking for one thing you can do next. Rest when you need to. Reach out when you can. Keep the people who care about you close.\\n\\nA difficult chapter is real, but it is not the whole book."},
  {id:6,category:"Inspiration",date:"APRIL 14, 2026",read:"3 MIN READ",title:"The beauty of being ordinary",excerpt:"Maybe a meaningful life is not always extraordinary. Maybe it is found in the everyday moments we almost overlook.",image:"https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=85",body:"Not every day needs to be remarkable. There is beauty in familiar routines, in a conversation that makes you laugh, in the first light through a window, and in the comfort of being understood.\\n\\nWe can spend so much time waiting for life to become something bigger that we miss the life already happening around us.\\n\\nToday, pause long enough to notice one ordinary thing that makes you glad you are here."}
];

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
renderStories();
