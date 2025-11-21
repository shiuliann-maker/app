
const STORAGE = "biblioteca_presentaciones_v1";

const initialData = [
  { title:"Danza Japón", grade:"5to A", year:2025, type:"danza", url:"https://youtu.be/IWjYYpwhGwU" },
  { title:"Ritmo Tribal / Mix Africano", grade:"4to A", year:2025, type:"danza", url:"https://youtu.be/bfgV9_bFyBY" },
  { title:"Danza Turca", grade:"3ro A", year:2025, type:"danza", url:"https://youtu.be/N6MBbDm8B_8" },
  { title:"Mapalé", grade:"2do A", year:2025, type:"danza", url:"https://youtu.be/0uzUYWg20x4" },
  { title:"La Gran Noche", grade:"1ro A", year:2025, type:"danza", url:"https://youtu.be/998-NsPEK9s" },

  { title:"Fonomímica Wonka", grade:"2do B", year:2024, type:"fonomimica", url:"https://youtu.be/kiry5fc7qxg" },
  { title:"El Gran Showman", grade:"5to B", year:2024, type:"fonomimica", url:"https://youtu.be/1hHvH1wGRl8" },
  { title:"Fonomímica Avatar", grade:"3ro B", year:2024, type:"fonomimica", url:"https://youtu.be/4EjTnDN-5HY" },
  { title:"Fonomímica Piratas del Caribe", grade:"4to B", year:2024, type:"fonomimica", url:"https://youtu.be/CK-SHb1tc3s" }
];

function load(){
  let d = localStorage.getItem(STORAGE);
  if(!d){ localStorage.setItem(STORAGE, JSON.stringify(initialData)); return initialData.slice(); }
  return JSON.parse(d);
}

function save(d){ localStorage.setItem(STORAGE, JSON.stringify(d)); }

function getThumbnail(url){
  const id = url.split("v=")[1]?.split("&")[0] || url.split("/").pop();
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

let data = load();

const cards = document.getElementById("cards");
const search = document.getElementById("search");
const filterY = document.getElementById("filter-year");
const filterT = document.getElementById("filter-type");
const clear = document.getElementById("clear");

function fillYears(){
  const years = [...new Set(data.map(x=>x.year))].sort((a,b)=>b-a);
  filterY.innerHTML = '<option value="all">Todos los años</option>' + years.map(y=>`<option>${y}</option>`).join("");
}

function render(){
  cards.innerHTML="";
  const q = search.value.toLowerCase();
  const fy = filterY.value;
  const ft = filterT.value;

  data.filter(item=>{
    if(q && !(item.title+" "+item.grade+" "+item.year).toLowerCase().includes(q)) return false;
    if(fy!=="all" && item.year!=fy) return false;
    if(ft!=="all" && item.type!=ft) return false;
    return true;
  }).forEach(item=>{
    const div = document.createElement("div");
    div.className="book";
    div.innerHTML=`
      <div class="book-title">${item.title}</div>
      <img class="thumb" src="${getThumbnail(item.url)}">
      <p><b>Año:</b> ${item.year}</p>
      <p><b>Curso:</b> ${item.grade}</p>
      <p><b>Tipo:</b> ${item.type}</p>
      <a class="btn" href="${item.url}" target="_blank">Ver presentación</a>
    `;
    cards.appendChild(div);
  });
}

search.oninput = render;
filterY.onchange = render;
filterT.onchange = render;
clear.onclick = ()=>{ search.value=""; filterY.value="all"; filterT.value="all"; render(); };

document.getElementById("addForm").onsubmit = e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const item = {
    title:fd.get("title"),
    year:Number(fd.get("year")),
    grade:fd.get("grade"),
    type:fd.get("type"),
    url:fd.get("url")
  };
  data.push(item);
  save(data);
  fillYears();
  render();
  e.target.reset();
};

fillYears();
render();
