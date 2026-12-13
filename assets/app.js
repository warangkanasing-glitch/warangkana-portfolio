(() => {
 const $ = (id) => document.getElementById(id);
 let language = localStorage.getItem("portfolio-language") || "en";
 function applyLanguage(){
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-th]").forEach(el => {el.textContent = el.dataset[language];});
  const toggle = $("languageToggle"); if(toggle) toggle.textContent = language === "en" ? "TH" : "EN";
  document.querySelectorAll(".work-card").forEach(card => {
   const title = card.querySelector(".work-title"), desc = card.querySelector(".work-desc");
   if(title) title.textContent = language === "th" ? title.dataset.th : title.dataset.en;
   if(desc) desc.textContent = language === "th" ? desc.dataset.th : desc.dataset.en;
   const open=card.querySelector(".work-open"); if(open) open.textContent=language==="th"?"อ่านบทความ ↗":"Read article ↗";
  });
 }
 function renderCard(item){
  const card=document.createElement("a");card.className="work-card";card.href=item.url;card.target="_blank";card.rel="noopener noreferrer";
  const cat=document.createElement("p");cat.className="work-category";cat.textContent=item.category==="SEO & Shopping"?"SEO ARTICLE":item.category.toUpperCase();
  const title=document.createElement("h3");title.className="work-title";title.dataset.en=item.title;title.dataset.th=item.titleTh||item.title;title.textContent=language==="th"?title.dataset.th:title.dataset.en;
  const desc=document.createElement("p");desc.className="work-desc";desc.dataset.en=item.description;desc.dataset.th=item.descriptionTh||item.description;desc.textContent=language==="th"?desc.dataset.th:desc.dataset.en;
  const open=document.createElement("span");open.className="work-open";open.textContent=language==="th"?"อ่านบทความ ↗":"Read article ↗";
  card.append(cat,title,desc,open);return card;
 }
 function fill(id,items){const el=$(id);if(!el)return;items.forEach(item=>el.appendChild(renderCard(item)));}
 if(typeof works!=="undefined"){
  fill("featuredWorks",works.slice(0,4));
  fill("seoWorks",works.filter(w=>w.category==="SEO & Shopping"));
  fill("lifestyleWorks",works.filter(w=>w.category==="Lifestyle"));
 }
 const toggle=$("languageToggle");if(toggle)toggle.addEventListener("click",()=>{language=language==="en"?"th":"en";localStorage.setItem("portfolio-language",language);applyLanguage();});
 const year=$("year");if(year)year.textContent=new Date().getFullYear();
 applyLanguage();
})();