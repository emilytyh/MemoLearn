'use strict';
const $=id=>document.getElementById(id);
const key='memolearn.v1';
const sample=[{"id": "tech1", "subject": "資訊安全導論", "question": "CIA 三要素是什麼？", "answer": "機密性（Confidentiality）、完整性（Integrity）與可用性（Availability）。"}, {"id": "tech2", "subject": "資訊安全導論", "question": "什麼是網路釣魚（Phishing）？", "answer": "透過偽冒可信身分或訊息，誘騙使用者提供敏感資訊或執行不安全操作。"}, {"id": "tech3", "subject": "資訊安全導論", "question": "防火牆的主要功能是什麼？", "answer": "依照安全規則控管進出網路的流量。"}, {"id": "tech4", "subject": "資訊安全導論", "question": "什麼是多因素驗證（MFA）？", "answer": "使用兩種或以上不同類別的驗證因素確認身分。"}, {"id": "tech5", "subject": "資訊安全導論", "question": "什麼是最小權限原則？", "answer": "只授予完成工作所需的最低限度權限。"}, {"id": "tech6", "subject": "密碼學", "question": "AES 屬於哪一類加密演算法？", "answer": "對稱式區塊加密演算法。"}, {"id": "tech7", "subject": "密碼學", "question": "RSA 屬於哪一類密碼演算法？", "answer": "非對稱式密碼演算法，使用公鑰與私鑰。"}, {"id": "tech8", "subject": "密碼學", "question": "雜湊函數（Hash Function）的用途是什麼？", "answer": "將輸入映射為固定長度的摘要，可用於完整性驗證等用途。"}, {"id": "tech9", "subject": "密碼學", "question": "數位簽章的主要用途是什麼？", "answer": "驗證訊息來源與完整性，並提供不可否認性的技術基礎。"}, {"id": "tech10", "subject": "密碼學", "question": "對稱式與非對稱式加密有何差異？", "answer": "對稱式加密使用共享密鑰；非對稱式加密使用公鑰與私鑰配對。"}, {"id": "tech11", "subject": "人工智慧與機器學習", "question": "什麼是監督式學習？", "answer": "使用具有標籤的訓練資料學習輸入與目標輸出之間的關係。"}, {"id": "tech12", "subject": "人工智慧與機器學習", "question": "什麼是非監督式學習？", "answer": "從沒有目標標籤的資料中探索結構或模式。"}, {"id": "tech13", "subject": "人工智慧與機器學習", "question": "什麼是過度擬合（Overfitting）？", "answer": "模型過度貼合訓練資料，導致對未見資料的泛化能力下降。"}, {"id": "tech14", "subject": "人工智慧與機器學習", "question": "分類與迴歸有何差異？", "answer": "分類預測類別，迴歸通常預測連續數值。"}, {"id": "tech15", "subject": "人工智慧與機器學習", "question": "KNN 的基本原理是什麼？", "answer": "根據距離最近的 K 個訓練樣本進行分類或迴歸預測。"}, {"id": "tech16", "subject": "Web 基本原理與技術", "question": "HTML 的主要用途是什麼？", "answer": "定義網頁內容與結構。"}, {"id": "tech17", "subject": "Web 基本原理與技術", "question": "CSS 的主要用途是什麼？", "answer": "控制網頁外觀、樣式與版面配置。"}, {"id": "tech18", "subject": "Web 基本原理與技術", "question": "JavaScript 在網頁中的用途是什麼？", "answer": "實現互動行為、動態內容與資料處理。"}, {"id": "tech19", "subject": "Web 基本原理與技術", "question": "LocalStorage 的用途是什麼？", "answer": "在瀏覽器本機保存字串資料，使資料在重新開啟網頁後仍可讀取。"}, {"id": "tech20", "subject": "Web 基本原理與技術", "question": "什麼是響應式網頁設計（RWD）？", "answer": "讓網頁版面能依不同螢幕尺寸調整。"}];
let state={cards:sample,flips:{},sampleVersion:2};
try{const stored=localStorage.getItem(key);if(stored){const parsed=JSON.parse(stored);if(Array.isArray(parsed.cards)&&parsed.flips)state=parsed;}}catch(e){console.warn(e);}
// Upgrade only unchanged built-in examples; preserve user-created cards and deletions.
if(state.sampleVersion!==2){
 const hadDemo=state.cards.some(c=>['demo1','demo2','demo3'].includes(c.id));
 if(hadDemo){state.cards=state.cards.filter(c=>!['demo1','demo2','demo3'].includes(c.id));state.cards.push(...sample.filter(c=>!state.cards.some(x=>x.id===c.id)));}
 state.sampleVersion=2;save();
}
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch(e){alert('本機儲存失敗，資料可能無法保留。');}}
const date=()=>localDay();
const subjects=()=>[...new Set(state.cards.map(c=>c.subject))];
function element(tag,content,cls){const n=document.createElement(tag);n.textContent=content;if(cls)n.className=cls;return n;}
function options(id){const s=$(id),old=s.value;s.replaceChildren(new Option('全部科目',''),...subjects().map(x=>new Option(x,x)));if(subjects().includes(old))s.value=old;}
let editId=null;
function list(){const q=$('search').value.toLowerCase(),s=$('filter').value;const filtered=state.cards.filter(c=>(!s||c.subject===s)&&(`${c.question} ${c.answer}`).toLowerCase().includes(q));$('list').replaceChildren();if(!filtered.length)$('list').append(element('p','沒有符合條件的記憶卡。','muted'));for(const c of filtered){const a=element('article','');const b=element('button','刪除','delete');b.addEventListener('click',()=>{if(confirm('確定刪除這張記憶卡？')){state.cards=state.cards.filter(x=>x.id!==c.id);delete state.errors[c.id];delete state.reviews[c.id];if(editId===c.id)cancelEdit();save();refresh();}});const edit=element('button','編輯','edit');edit.onclick=()=>{editId=c.id;for(const k of ['subject','question','answer'])$('add').elements[k].value=c[k];$('submitCard').textContent='儲存修改';$('cancelEdit').hidden=false;$('add').scrollIntoView({behavior:'smooth'});};a.append(element('span',c.subject,'tag'),element('h3',c.question),element('p',c.answer,'muted'),edit,b);$('list').append(a);}}
let deck=[],index=0,flipped=false;
function resetDeck(){deck=state.cards.filter(c=>!$('studyFilter').value||c.subject===$('studyFilter').value);index=0;flipped=false;showCard();}
function showCard(){const c=deck[index];$('progress').textContent=c?`第 ${index+1} / ${deck.length} 張 · ${c.subject}`:'尚無記憶卡，請先建立卡片。';$('face').textContent=c?(flipped?c.answer:c.question):'沒有可練習的卡片';$('side').textContent=flipped?'答案 ANSWER':'問題 QUESTION';$('flash').disabled=!c;$('prev').disabled=index===0;$('next').disabled=index>=deck.length-1;$('shuffle').disabled=deck.length<2;}
function refresh(){options('reviewFilter');renderReview();$('total').textContent=state.cards.length;$('subjects').textContent=subjects().length;$('today').textContent=state.flips[date()]||0;options('filter');options('studyFilter');options('quizFilter');renderErrors();$('overview').replaceChildren();for(const s of subjects()){const a=element('article','');a.append(element('h3',s),element('p',`${state.cards.filter(c=>c.subject===s).length} 張記憶卡`,'muted'));$('overview').append(a);}if(!subjects().length)$('overview').append(element('p','尚未建立科目。','muted'));list();resetDeck();renderGoal();}
function page(name){if(name==='review')renderReview();for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==name;for(const b of document.querySelectorAll('[data-page]'))b.classList.toggle('active',b.dataset.page===name);if(name==='analytics')renderAnalytics();if(name==='home')renderGoal();}
document.querySelectorAll('[data-page],[data-go]').forEach(b=>b.addEventListener('click',()=>page(b.dataset.page||b.dataset.go)));
$('add').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const subject=f.get('subject').trim(),question=f.get('question').trim(),answer=f.get('answer').trim();if(!subject||!question||!answer){alert('請完整填寫科目、問題與答案。');return;}if(editId){const c=state.cards.find(x=>x.id===editId);if(c)Object.assign(c,{subject,question,answer});}else state.cards.push({id:globalThis.crypto?.randomUUID?.()||Date.now().toString()+Math.random(),subject,question,answer});save();cancelEdit();refresh();});
$('filter').addEventListener('change',list);$('search').addEventListener('input',list);$('studyFilter').addEventListener('change',resetDeck);
$('flash').addEventListener('click',()=>{if(!deck.length)return;flipped=!flipped;if(flipped){state.flips[date()]=(state.flips[date()]||0)+1;save();$('today').textContent=state.flips[date()];renderGoal();}showCard();});
$('prev').addEventListener('click',()=>{if(index>0)index--;flipped=false;showCard();});$('next').addEventListener('click',()=>{if(index<deck.length-1)index++;flipped=false;showCard();});$('shuffle').addEventListener('click',()=>{for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}index=0;flipped=false;showCard();});
state.errors=state.errors||{};state.quizHistory=Array.isArray(state.quizHistory)?state.quizHistory:[];
function cancelEdit(){editId=null;$('add').reset();$('submitCard').textContent='新增記憶卡';$('cancelEdit').hidden=true;}
$('cancelEdit').onclick=cancelEdit;
function shuffled(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
let quiz=[],qi=0,correct=0,answered=false;
function startQuiz(cards){const unique=[...new Set(state.cards.map(c=>c.answer))];if(!cards.length||unique.length<2){alert('需要至少兩種不同答案的記憶卡才能開始測驗。');return;}quiz=shuffled(cards).slice(0,10).map(c=>{const same=shuffled([...new Set(state.cards.filter(x=>x.subject===c.subject&&x.answer!==c.answer).map(x=>x.answer))]);const other=shuffled(unique.filter(a=>a!==c.answer&&!same.includes(a)));return {...c,choices:shuffled([c.answer,...same.concat(other).slice(0,3)])};});qi=0;correct=0;$('quizResult').hidden=true;$('quizPanel').hidden=false;page('quiz');showQuiz();}
function showQuiz(){const q=quiz[qi];answered=false;$('quizProgress').textContent=`第 ${qi+1} / ${quiz.length} 題 · ${q.subject}`;$('quizQuestion').textContent=q.question;$('quizFeedback').textContent='';$('quizNext').hidden=true;$('quizChoices').replaceChildren();for(const a of q.choices){const b=element('button',a,'choice');b.onclick=()=>answerQuiz(a,b);$('quizChoices').append(b);}}
function answerQuiz(a,b){if(answered)return;answered=true;const q=quiz[qi],ok=a===q.answer;if(ok){correct++;delete state.errors[q.id];}else if(state.cards.some(c=>c.id===q.id)){state.errors[q.id]=(state.errors[q.id]||0)+1;}for(const btn of $('quizChoices').children){btn.disabled=true;if(btn.textContent===q.answer)btn.classList.add('right');}if(!ok)b.classList.add('wrong');$('quizFeedback').textContent=ok?'答對了！':'答錯了。正確答案：'+q.answer;$('quizNext').textContent=qi===quiz.length-1?'查看結果':'下一題';$('quizNext').hidden=false;save();renderErrors();}
$('quizNext').onclick=()=>{if(!answered)return;qi++;if(qi<quiz.length){showQuiz();return;}$('quizPanel').hidden=true;$('quizResult').hidden=false;$('quizScore').textContent=Math.round(correct/quiz.length*100)+'%';$('quizSummary').textContent=`共 ${quiz.length} 題，答對 ${correct} 題，答錯 ${quiz.length-correct} 題。`;state.quizHistory.push({date:date(),total:quiz.length,correct});save();};
$('startQuiz').onclick=()=>startQuiz(state.cards.filter(c=>!$('quizFilter').value||c.subject===$('quizFilter').value));
function errorCards(){return state.cards.filter(c=>state.errors[c.id]>0);}
function renderErrors(){const cards=errorCards();$('errorList').replaceChildren();$('retryErrors').disabled=!cards.length;if(!cards.length)$('errorList').append(element('p','目前沒有錯題。','muted'));for(const c of cards){const a=element('article','');const b=element('button','移除錯題');b.onclick=()=>{delete state.errors[c.id];save();renderErrors();};a.append(element('span',c.subject,'tag'),element('h3',c.question),element('p',c.answer),element('p',`累計答錯 ${state.errors[c.id]} 次`,'muted'),b);$('errorList').append(a);}}
$('retryErrors').onclick=()=>startQuiz(errorCards());
// v0.3: fixed-interval self-assessment, stored separately from quiz history.
state.reviews=state.reviews||{};
state.reviewHistory=Array.isArray(state.reviewHistory)?state.reviewHistory:[];
const intervals=[1,10,1440,10080];
const ratingNames=['忘記了','不熟悉','普通','很熟悉'];
function localDay(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
// Preserve old schedules: date-only values mean midnight in local time.
function dueTime(c){const d=state.reviews[c.id]?.due;if(!d)return 0;const t=typeof d==='number'?d:new Date(d.length===10?d+'T00:00:00':d).getTime();return Number.isFinite(t)?t:0;}
function isDue(c){return dueTime(c)<=Date.now();}
function formatDue(t){return new Date(t).toLocaleString('zh-TW',{hour12:false});}
function countdown(t){let n=Math.max(0,Math.ceil((t-Date.now())/1000));const d=Math.floor(n/86400),h=Math.floor(n%86400/3600),m=Math.floor(n%3600/60),sec=n%60;return `${d?d+' 天 ':''}${h?h+' 小時 ':''}${m} 分 ${sec} 秒`;}
let dueSignature='';
let currentReview=null,reviewFlipped=false;
function renderReview(){
 const filtered=state.cards.filter(c=>!$('reviewFilter').value||c.subject===$('reviewFilter').value);
 const due=filtered.filter(isDue);dueSignature=state.cards.filter(isDue).map(c=>c.id).join('|');currentReview=due[0]||null;reviewFlipped=false;
 $('dueCount').textContent=state.cards.filter(isDue).length;
 $('reviewStatus').textContent=`此科目待複習 ${due.length} 張`;
 $('reviewSide').textContent='問題 QUESTION';$('reviewFace').textContent=currentReview?currentReview.question:'目前沒有待複習的記憶卡';
 $('reviewCard').disabled=!currentReview;$('reviewRatings').hidden=true;
 $('reviewSchedule').replaceChildren();
 if(!filtered.length)$('reviewSchedule').append(element('p','尚無記憶卡。','muted'));
 for(const c of [...filtered].sort((a,b)=>dueTime(a)-dueTime(b))){
  const r=state.reviews[c.id],a=element('article','');
  a.append(element('span',c.subject,'tag'),element('h3',c.question),element('p',isDue(c)?'現在可複習':`下次複習：${formatDue(dueTime(c))}`),element('p',r?`上次評估：${ratingNames[r.rating]} · 累計 ${r.count} 次`:'尚未進行間隔複習','muted'));if(!isDue(c)){const timer=element('p','剩餘 '+countdown(dueTime(c)),'muted');timer.dataset.dueTime=dueTime(c);a.append(timer);}$('reviewSchedule').append(a);
 }
}
$('reviewFilter').onchange=()=>{$('reviewFeedback').textContent='';renderReview();};
$('reviewCard').onclick=()=>{if(!currentReview)return;reviewFlipped=!reviewFlipped;$('reviewSide').textContent=reviewFlipped?'答案 ANSWER':'問題 QUESTION';$('reviewFace').textContent=reviewFlipped?currentReview.answer:currentReview.question;$('reviewRatings').hidden=!reviewFlipped;};
document.querySelectorAll('[data-rating]').forEach(b=>b.onclick=()=>{
 if(!currentReview||!reviewFlipped)return;
 const id=currentReview.id,rating=Number(b.dataset.rating),due=Date.now()+intervals[rating]*60000;
 state.reviews[id]={due,rating,count:(state.reviews[id]?.count||0)+1};
 state.reviewHistory.push({id,date:localDay(),rating,due});save();
 $('reviewFeedback').textContent=`已記錄「${ratingNames[rating]}」，下次複習：${formatDue(due)}。`;renderReview();renderGoal();
});
initAnalytics();refresh();

// Refresh due cards automatically without interrupting an active flipped card.
function tickReview(){renderGoal();const due=state.cards.filter(isDue);$('dueCount').textContent=due.length;const signature=due.map(c=>c.id).join('|');if(signature!==dueSignature){const old=currentReview?.id,wasFlipped=reviewFlipped;renderReview();if(old&&wasFlipped&&currentReview?.id===old){reviewFlipped=true;$('reviewSide').textContent='答案 ANSWER';$('reviewFace').textContent=currentReview.answer;$('reviewRatings').hidden=false;}}for(const timer of document.querySelectorAll('[data-due-time]'))timer.textContent='剩餘 '+countdown(Number(timer.dataset.dueTime));}
setInterval(tickReview,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tickReview();});

// v0.4: learning analytics and a configurable daily activity goal.
function activity(day){return {flips:Number(state.flips[day]||0),reviews:state.reviewHistory.filter(r=>r.date===day).length};}
function initAnalytics(){
 if(!Number.isInteger(state.goal)||state.goal<1||state.goal>1000)state.goal=10;
 $('goalInput').value=state.goal;
 $('goalForm').onsubmit=e=>{e.preventDefault();const n=Number($('goalInput').value);if(!Number.isInteger(n)||n<1||n>1000)return;state.goal=n;save();renderGoal();};
}
function renderGoal(){const a=activity(localDay()),n=a.flips+a.reviews,g=state.goal||10; $('goalText').textContent=`今日 ${n} / ${g} 次 · ${Math.round(n/g*100)}%${n>=g?' · 已達成！':` · 尚需 ${g-n} 次`}`;$('goalProgress').max=g;$('goalProgress').value=Math.min(n,g);$('today').textContent=a.flips;}
let charts={};
function drawChart(id,config){if(charts[id])charts[id].destroy();charts[id]=new Chart($(id),config);}
function renderAnalytics(){
 const history=state.quizHistory.filter(r=>r.total>0),recent=history.slice(-10),total=history.reduce((n,r)=>n+r.total,0),correct=history.reduce((n,r)=>n+r.correct,0);
 $('quizTotal').textContent=history.length;$('overallAccuracy').textContent=total?Math.round(correct/total*100)+'%':'—';$('reviewTotal').textContent=state.reviewHistory.length;
 const labels=subjects(),counts=labels.map(s=>state.cards.filter(c=>c.subject===s).length),days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return localDay(d);}),acts=days.map(activity);
 $('accuracySummary').textContent=recent.length?recent.map(r=>`${r.date}：${Math.round(r.correct/r.total*100)}%`).join(' ｜ '):'尚無測驗紀錄，完成測驗後即可查看。';
 $('subjectSummary').textContent=labels.length?labels.map((s,i)=>`${s}：${counts[i]} 張`).join(' ｜ '):'尚無記憶卡。';
 $('activitySummary').textContent=days.map((d,i)=>`${d.slice(5)}：${acts[i].flips+acts[i].reviews} 次`).join(' ｜ ');
 if(typeof Chart==='undefined'){$('chartStatus').textContent='圖表元件未載入（可能未連網），仍可查看下方文字統計。';return;}
 $('chartStatus').textContent='依本機實際學習紀錄統計，不含模擬成績。';
 const common={responsive:true,maintainAspectRatio:false};
 drawChart('accuracyChart',{type:'line',data:{labels:recent.map((r,i)=>r.date.slice(5)+' #'+(i+1)),datasets:[{label:'正確率 (%)',data:recent.map(r=>Math.round(r.correct/r.total*100)),borderColor:'#7655be',backgroundColor:'#7655be',tension:0.25}]},options:{...common,scales:{y:{min:0,max:100}}}});
 drawChart('subjectChart',{type:'doughnut',data:{labels,datasets:[{data:counts,backgroundColor:labels.map((_,i)=>`hsl(${(260+i*137.5)%360} 48% 65%)`)}]},options:{...common,plugins:{legend:{position:'bottom'}}}});
 drawChart('activityChart',{type:'bar',data:{labels:days.map(d=>d.slice(5)),datasets:[{label:'翻卡',data:acts.map(a=>a.flips),backgroundColor:'#a798d7'},{label:'間隔複習',data:acts.map(a=>a.reviews),backgroundColor:'#56a98e'}]},options:{...common,scales:{x:{stacked:true},y:{stacked:true,beginAtZero:true,ticks:{precision:0}}}}});
}

// v0.5 backup / restore and installable app support.
$('exportData').onclick=()=>{const blob=new Blob([JSON.stringify({format:'MemoLearn',version:1,data:state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`MemoLearn-backup-${localDay()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('backupStatus').textContent='備份已產生。';};
function validateBackup(x){
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v), n=v=>Number.isSafeInteger(v)&&v>=0, day=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v), str=v=>typeof v==='string'&&v.trim().length>0;
 if(!obj(x)||!Array.isArray(x.cards)||!obj(x.flips)||!x.cards.every(c=>obj(c)&&['id','subject','question','answer'].every(k=>str(c[k]))&&!['__proto__','constructor','prototype'].includes(c.id))||new Set(x.cards.map(c=>c.id)).size!==x.cards.length||!Object.entries(x.flips).every(([k,v])=>day(k)&&n(v)))throw Error('記憶卡或學習量格式不正確');
 const errors=x.errors??{},reviews=x.reviews??{},quizHistory=x.quizHistory??[],reviewHistory=x.reviewHistory??[],goal=x.goal??10;
 if(!obj(errors)||!Object.values(errors).every(n)||!obj(reviews)||!Object.values(reviews).every(r=>obj(r)&&n(r.rating)&&r.rating<=3&&n(r.count)&&((typeof r.due==='number'&&Number.isFinite(r.due))||(typeof r.due==='string'&&Number.isFinite(Date.parse(r.due)))))||!Array.isArray(quizHistory)||!quizHistory.every(r=>obj(r)&&day(r.date)&&n(r.total)&&n(r.correct)&&r.correct<=r.total)||!Array.isArray(reviewHistory)||!reviewHistory.every(r=>obj(r)&&day(r.date))||!n(goal)||goal<1||goal>1000)throw Error('測驗、複習或目標格式不正確');
 const ids=new Set(x.cards.map(c=>c.id));return {cards:x.cards.map(({id,subject,question,answer})=>({id,subject,question,answer})),flips:x.flips,errors:Object.fromEntries(Object.entries(errors).filter(([k])=>ids.has(k))),reviews:Object.fromEntries(Object.entries(reviews).filter(([k])=>ids.has(k))),quizHistory,reviewHistory,goal,sampleVersion:2};
}
$('restoreData').onclick=async()=>{const f=$('importData').files[0];if(!f){$('backupStatus').textContent='請先選擇備份檔。';return;}try{if(f.size>10*1024*1024)throw Error('檔案過大');const raw=JSON.parse(await f.text());if(raw.format!=='MemoLearn'||raw.version!==1)throw Error('不是支援的 MemoLearn 備份');const restored=validateBackup(raw.data);if(!confirm('確定以備份取代目前所有學習資料？'))return;localStorage.setItem(key,JSON.stringify(restored));state=restored;cancelEdit();quiz=[];qi=0;answered=false;$('quizPanel').hidden=true;$('quizResult').hidden=true;initAnalytics();refresh();$('importData').value='';$('backupStatus').textContent='資料還原成功。';}catch(e){$('backupStatus').textContent='還原失敗：'+e.message;}};
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('installApp').hidden=false;});
$('installApp').onclick=async()=>{if(!installPrompt)return;const p=installPrompt;installPrompt=null;$('installApp').hidden=true;await p.prompt();};
window.addEventListener('appinstalled',()=>{$('installApp').hidden=true;installPrompt=null;});
if('serviceWorker' in navigator && location.protocol!=='file:'){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('pwaStatus').textContent='離線核心資源已就緒。若首次開啟，請重新整理一次後再測試離線。';}).catch(()=>{$('pwaStatus').textContent='離線快取啟用失敗，仍可正常線上學習。';});}
