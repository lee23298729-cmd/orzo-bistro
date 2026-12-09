(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hd=$(".hd"),fab=$(".fab");let ly=scrollY;
const onS=()=>{const y=scrollY;hd.classList.toggle("sc",y>10);hd.classList.toggle("hide",y>ly&&y>300&&!hd.classList.contains("open"));ly=y;if(fab)fab.classList.toggle("on",y>600)};
addEventListener("scroll",onS,{passive:true});onS();
const bg=$(".burger");bg.addEventListener("click",()=>{const o=hd.classList.toggle("open");bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
$$(".rv,.clip").forEach(el=>io.observe(el));
const par=$$("[data-par]");
if(par.length){const f=()=>par.forEach(el=>{const r=el.parentElement.getBoundingClientRect();const p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform=`translateY(${(-6-p*8).toFixed(2)}%)`});addEventListener("scroll",f,{passive:true});f()}

/* menu */
const tabs=$("#tabs");
if(tabs&&window.MENU){const list=$("#list"),dimg=$("#dimg"),dcap=$("#dcap");
const setDish=it=>{dimg.style.opacity=0;setTimeout(()=>{dimg.src="images/"+it[3];dimg.alt=it[0];dcap.textContent=it[0]+" · "+it[2]+"원";dimg.style.opacity=1},160)};
const show=k=>{tabs.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.k===k));
list.innerHTML=MENU[k].map(([n,it,p,img,d,b],i)=>`<li tabindex="0" data-i="${i}" class="${i?"":"on"}"><h3>${n}${b?` <span class="bdg${b.includes("추천")?" ol":""}">${b}</span>`:""}</h3><span class="p">${p}</span><span class="it">${it}</span><p>${d}</p></li>`).join("");
list.dataset.k=k;setDish(MENU[k][0])};
tabs.innerHTML=Object.keys(MENU).map(k=>`<button class="tab" role="tab" data-k="${k}">${k}</button>`).join("");
tabs.addEventListener("click",e=>{const b=e.target.closest(".tab");if(b)show(b.dataset.k)});
const pick=li=>{if(!li||li.classList.contains("on"))return;list.querySelectorAll("li").forEach(x=>x.classList.remove("on"));li.classList.add("on");setDish(MENU[list.dataset.k][li.dataset.i])};
["mouseover","click","focusin"].forEach(ev=>list.addEventListener(ev,e=>pick(e.target.closest("li"))));
show("Pasta")}

/* wine filter */
const wf=$(".wfilter");
if(wf){wf.addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;wf.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t===b));const k=b.dataset.k;$$(".wtable tbody tr").forEach(r=>r.hidden=k!=="all"&&r.dataset.k!==k)})}

/* gallery */
const gf=$(".gfilter"),gb=$$(".masonry button");
if(gf){gf.addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;gf.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-selected",t===b));const k=b.dataset.k;gb.forEach(x=>x.classList.toggle("off",k!=="all"&&x.dataset.k!==k))})}
if(gb.length){const lb=$(".lb"),im=lb.querySelector("img"),cp=lb.querySelector("p");let i=0;
const vis=()=>gb.filter(b=>!b.classList.contains("off"));
const show=k=>{const v=vis();i=(k+v.length)%v.length;const g=v[i].querySelector("img");im.src=g.src;im.alt=g.alt;cp.textContent=g.alt;lb.classList.add("on")};
gb.forEach(b=>b.addEventListener("click",()=>show(vis().indexOf(b))));
const close=()=>lb.classList.remove("on");
lb.querySelector(".x").onclick=close;
lb.querySelector(".pv").onclick=e=>{e.stopPropagation();show(i-1)};
lb.querySelector(".nx").onclick=e=>{e.stopPropagation();show(i+1)};
lb.addEventListener("click",e=>{if(e.target===lb)close()});
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)})}

/* hours highlight (0=Sun) */
const hrs=$("#hrs");
if(hrs){const d=new Date().getDay();const li=hrs.querySelector(`[data-d~="${d}"]`);if(li)li.classList.add("now")}

/* booking */
const bk=$("#book");
if(bk){
const wk=["일","월","화","수","목","금","토"];
const t0=new Date();t0.setHours(0,0,0,0);
const days=[...Array(10)].map((_,i)=>{const d=new Date(t0);d.setDate(d.getDate()+i);return d});
const L=["11:30","12:00","12:30","13:00","13:30","14:00"],D=["17:30","18:00","18:30","19:00","19:30","20:00"];
const full=(d,t)=>((d.getDate()*7+[...L,...D].indexOf(t)*3)%5===0);
const st={d:days.find(d=>d.getDay()!==1),t:null,p:2};
const fmt=d=>`${d.getMonth()+1}월 ${d.getDate()}일 (${wk[d.getDay()]})`;
const sm=$("#sum"),go=$("#go");
const render=()=>{
 $("#days").innerHTML=days.map((d,i)=>`<button type="button" data-i="${i}" aria-pressed="${+d===+st.d}" ${d.getDay()===1?'disabled title="월요일 휴무"':""}><small>${i===0?"오늘":wk[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join("");
 const now=new Date();
 const btn=t=>{const[h,m]=t.split(":");const past=+st.d===+t0&&(h*60+ +m)<=now.getHours()*60+now.getMinutes();const dis=past||full(st.d,t);return `<button type="button" data-t="${t}" aria-pressed="${st.t===t}" ${dis?"disabled":""}>${t}</button>`};
 if(st.t&&(full(st.d,st.t)))st.t=null;
 $("#slots").innerHTML=`<span class="lbl">점심</span>${L.map(btn).join("")}<span class="lbl">저녁</span>${D.map(btn).join("")}`;
 $("#pp").textContent=st.p+"명";
 sm.textContent=st.t?`${fmt(st.d)} ${st.t} · ${st.p}명`:`${fmt(st.d)} · 시간을 선택해 주세요`;
 go.disabled=!st.t;go.style.opacity=st.t?1:.5;
};
$("#days").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;st.d=days[b.dataset.i];st.t=null;render()});
$("#slots").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;st.t=b.dataset.t;render()});
$("#minus").onclick=()=>{if(st.p>1){st.p--;render()}};
$("#plus").onclick=()=>{if(st.p<6){st.p++;render()}};
bk.addEventListener("submit",e=>{e.preventDefault();if(!st.t)return;const n=bk.querySelector("[name=name]").value;$("#dmsg").textContent=`${n}님, ${fmt(st.d)} ${st.t}에 ${st.p}명 자리를 요청하셨습니다. 확인 후 문자로 확정 안내를 드립니다.`;bk.hidden=true;$(".done").classList.add("on")});
render()}
})();
