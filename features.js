/* VYBE experience layer — additive enhancements; preserves the original catalogue and player. */
(() => {
  "use strict";
  const KEY = "vybe_profiles_v1";
  const ACTIVE = "vybe_active_profile_v1";
  const SEEN = "vybe_notifications_seen_v1";
  const safe = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const profiles = () => {
    let list = read(KEY, null);
    if (!Array.isArray(list) || !list.length) {
      list = [{id:"main",name:"Who's watching?",avatar:"✦",kids:false}];
      write(KEY, list);
    }
    return list;
  };
  const active = () => profiles().find(p => p.id === localStorage.getItem(ACTIVE)) || profiles()[0];
  const toast = message => {
    let node = document.querySelector(".vybe-toast");
    if (!node) { node=document.createElement("div"); node.className="vybe-toast"; node.setAttribute("role","status"); document.body.appendChild(node); }
    node.textContent=message; node.classList.add("visible");
    clearTimeout(node._timer); node._timer=setTimeout(()=>node.classList.remove("visible"),2600);
  };
  const cardMarkup = (title, eyebrow, description, href, image) => `
    <a class="show-card vybe-feature-card" href="${safe(href)}">
      <div class="episode-thumbnail">${image ? `<img loading="lazy" src="${safe(image)}" alt="">` : `<div class="thumbnail-placeholder">${safe(title)}</div>`}</div>
      <div class="card-info"><p class="eyebrow">${safe(eyebrow)}</p><h3>${safe(title)}</h3><p>${safe(description)}</p></div>
    </a>`;
  function shelf(title, eyebrow, cards, description="") {
    if (!cards.length) return "";
    return `<section class="show-shelf vybe-added-shelf"><div class="shelf-heading"><div><p class="eyebrow">${safe(eyebrow)}</p><h2>${safe(title)}</h2>${description ? `<p class="shelf-description">${safe(description)}</p>` : ""}</div></div><div class="episode-row">${cards.join("")}</div></section>`;
  }
  function addHomeShelves() {
    if (!location.hash || location.hash==="#" || location.hash==="#/" || location.hash==="#") {
      const hero=document.querySelector("#app .hero");
      if (!hero || hero.dataset.vybeEnhanced) return;
      hero.dataset.vybeEnhanced="true";
      const allEpisodes=getAllEpisodes();
      const allLibrary=typeof getAllLibraryItems==="function" ? getAllLibraryItems() : [];
      const newest=[...allEpisodes.slice().reverse().map(x=>cardMarkup(x.title, x.episode?.youtube || x.youtube ? "EPISODE" : "COMING SOON", x.show.title+" · "+x.season.name, x.youtube ? "#/watch/"+x.show.id+"/"+x.id : "#/show/"+x.show.id, x.thumbnail)),
        ...allLibrary.slice().reverse().map(x=>cardMarkup(x.title,x.type,x.creator,"#/watch-content/"+x.id,x.thumbnail))];
      const originals=SHOWS.map(show=>cardMarkup(show.title,"VYBE SERIES",show.description,"#/show/"+show.id,show.banner||show.logo));
      const root=document.createElement("div"); root.className="vybe-home-additions";
      root.innerHTML=shelf("Recently Added","FRESH ON VYBE",newest,"Every show and episode currently in the VYBE catalogue.")+
        shelf("VYBE Series","EXPLORE THE COLLECTION",originals,"Discover every series in the current catalogue.");
      hero.insertAdjacentElement("afterend",root);
    }
  }
  function profileControl() {
    const nav=document.querySelector("#app .site-header");
    if (!nav || nav.querySelector(".vybe-profile-button")) return;
    const p=active();
    const button=document.createElement("button");
    button.className="vybe-profile-button"; button.type="button";
    button.innerHTML=`<span class="vybe-avatar">${safe(p.avatar)}</span><span>${safe(p.name)}</span><span aria-hidden="true">⌄</span>`;
    button.addEventListener("click",openProfiles);
    nav.appendChild(button);
  }
  function openProfiles() {
    document.querySelector(".vybe-modal-backdrop")?.remove();
    const list=profiles();
    const backdrop=document.createElement("div"); backdrop.className="vybe-modal-backdrop";
    backdrop.innerHTML=`<section class="vybe-modal" role="dialog" aria-modal="true" aria-labelledby="vybe-profile-title"><button class="vybe-modal-close" aria-label="Close">×</button><p class="eyebrow">VYBE ACCOUNT</p><h2 id="vybe-profile-title">Who's watching?</h2><div class="vybe-profile-grid">${list.map(p=>`<button class="vybe-profile-choice" data-profile="${safe(p.id)}"><span class="vybe-avatar">${safe(p.avatar)}</span><strong>${safe(p.name)}</strong><small>${p.kids?"Kids profile":"Standard profile"}</small></button>`).join("")}</div><form class="vybe-profile-form"><h3>Add a profile</h3><input name="name" maxlength="22" placeholder="Profile name" required><select name="avatar" aria-label="Choose avatar"><option>✦</option><option>★</option><option>🎮</option><option>🚀</option><option>🌟</option></select><label><input type="checkbox" name="kids"> Kids profile (local preference)</label><button class="primary-button" type="submit">Create profile</button></form><p class="vybe-local-note">Profiles and preferences are saved in this browser only. They are not separate secure accounts.</p></section>`;
    document.body.appendChild(backdrop);
    backdrop.querySelector(".vybe-modal-close").onclick=()=>backdrop.remove();
    backdrop.addEventListener("click",e=>{if(e.target===backdrop)backdrop.remove();});
    backdrop.querySelectorAll("[data-profile]").forEach(b=>b.onclick=()=>{localStorage.setItem(ACTIVE,b.dataset.profile);backdrop.remove();document.querySelector(".vybe-profile-button")?.remove();profileControl();toast("Profile switched");});
    backdrop.querySelector("form").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.currentTarget);const name=String(fd.get("name")||"").trim();if(!name)return;const next=profiles();if(next.length>=6){toast("You can create up to 6 local profiles.");return;}const item={id:"p-"+Date.now(),name,avatar:String(fd.get("avatar")||"✦"),kids:fd.get("kids")==="on"};next.push(item);write(KEY,next);localStorage.setItem(ACTIVE,item.id);backdrop.remove();document.querySelector(".vybe-profile-button")?.remove();profileControl();toast("Profile created on this device");};
  }
  function addUtilityButtons() {
    const header=document.querySelector("#app .site-header");
    if(!header || header.querySelector(".vybe-tools"))return;
    const tools=document.createElement("div");tools.className="vybe-tools";
    tools.innerHTML='<button type="button" class="vybe-icon-button" aria-label="VYBE updates" title="VYBE updates">♧<span class="vybe-notice-dot"></span></button>';
    tools.querySelector("button").onclick=()=>{
      const items=SHOWS.map(s=>s.title+" is available in the VYBE catalogue.");
      const panel=document.createElement("div");panel.className="vybe-notice-panel";
      panel.innerHTML='<strong>VYBE updates</strong><p>New additions are shown in Recently Added.</p>'+items.map(x=>'<p>'+safe(x)+'</p>').join("")+'<small>Updates are based on the current catalogue.</small>';
      document.querySelector(".vybe-notice-panel")?.remove();header.appendChild(panel);
    };
    header.appendChild(tools);
  }
  function enhance() {
    addHomeShelves(); profileControl(); addUtilityButtons();
    document.querySelectorAll("a,button").forEach(el=>{if(!el.getAttribute("aria-label") && el.textContent.trim()==="")el.setAttribute("aria-label","VYBE control");});
  }
  let queued=false;
  const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;enhance();});};
  const observer=new MutationObserver(schedule);
  observer.observe(document.getElementById("app")||document.body,{childList:true,subtree:true});
  window.addEventListener("hashchange",()=>setTimeout(schedule,0));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelector(".vybe-modal-backdrop,.vybe-notice-panel")?.remove();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();location.hash="#/search";setTimeout(()=>document.getElementById("search-input")?.focus(),80);}});
  enhance();
})();
