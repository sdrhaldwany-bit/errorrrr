const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const now=()=>Date.now();
const APP_HTML = "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#09070d\"><title>الشبح | مجتمع الظلال</title>\n<style>\n@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Orbitron:wght@500;700;800&display=swap');\n:root{--bg:#08070c;--panel:#100e17;--panel2:#171320;--line:#30233a;--red:#ff294f;--purple:#9b5cff;--muted:#a79bad;--white:#f8f4ff;--green:#61e6ad}\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 12% 0%,#321020 0,transparent 38%),radial-gradient(ellipse at 88% 20%,#251342 0,transparent 34%),var(--bg);color:var(--white);font-family:'IBM Plex Sans Arabic',sans-serif;min-height:100vh}button,input,textarea,select{font:inherit}button{cursor:pointer;border:1px solid var(--line);color:var(--white);background:linear-gradient(135deg,#251322,#191328);border-radius:13px;padding:11px 16px;transition:.2s}button:hover{border-color:var(--red);transform:translateY(-1px);box-shadow:0 8px 30px #ff294f20}.primary{background:linear-gradient(110deg,#c5163d,#7024b9);border:0;font-weight:700}.danger{background:#451323;border-color:#9c2345}.muted{color:var(--muted)}.hidden{display:none!important}.wrap{max-width:1200px;margin:auto;padding:22px}.top{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:15px 0 22px;border-bottom:1px solid #ffffff14}.brand{display:flex;align-items:center;gap:12px}.sigil{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(140deg,#ff294f,#812aff);font:800 23px Orbitron;box-shadow:0 0 32px #a12aff50}.brand h1{font:800 22px Orbitron;margin:0;letter-spacing:2px}.brand small{color:var(--muted)}.userpill{border:1px solid var(--line);padding:8px 13px;border-radius:30px;background:#ffffff08}.hero{padding:45px 10px 30px;text-align:center}.eyebrow{color:#ff7590;letter-spacing:3px;font:700 11px Orbitron}.hero h2{font-size:clamp(38px,7vw,76px);margin:12px 0;background:linear-gradient(100deg,#fff,#ff5473 45%,#b68cff);-webkit-background-clip:text;color:transparent;text-shadow:0 0 45px #bd32ff24}.hero p{max-width:650px;margin:0 auto;color:#c5b8ce;font-size:16px;line-height:1.9}.nav{display:flex;gap:9px;flex-wrap:wrap;margin:15px 0 22px}.nav button.active{background:linear-gradient(110deg,#9f183d,#5922a0);border-color:transparent}.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:15px}.card{background:linear-gradient(145deg,#15111d,#0e0c14);border:1px solid var(--line);border-radius:20px;padding:19px;box-shadow:0 18px 50px #0004}.stat{grid-column:span 3}.stat strong{display:block;font:800 30px Orbitron;color:#ff6485;margin-top:7px}.wide{grid-column:span 8}.side{grid-column:span 4}.full{grid-column:1/-1}.card h3{margin:0 0 13px;font-size:18px}.pill{display:inline-flex;padding:4px 9px;border-radius:20px;background:#8d37ff20;color:#caa9ff;font-size:12px}.member{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px solid #ffffff0d}.member:last-child{border:0}.member .name{font-weight:700}.member button{padding:7px 11px}.list{max-height:none;overflow:visible}.input{width:100%;padding:13px 14px;background:#09070d;border:1px solid #3a2c45;border-radius:12px;color:white;outline:none}.input:focus{border-color:var(--purple);box-shadow:0 0 0 3px #9b5cff20}.formrow{display:flex;gap:9px}.formrow>*{min-width:0}.chatbox{height:430px;overflow:auto;background:#09070d;border:1px solid #30233a;border-radius:15px;padding:14px}.msg{max-width:82%;margin:10px 0;padding:10px 13px;border-radius:14px;background:#1a1424;border:1px solid #30233a}.msg.mine{margin-right:auto;background:#30152a;border-color:#76304e}.msg small{display:block;color:#c48cff;margin-bottom:4px}.msg p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.chatbar{display:flex;gap:8px;margin-top:10px}.chatbar input{flex:1}.rule{padding:12px 0;border-bottom:1px solid #ffffff12;line-height:1.8}.rule b{color:#ff718b}.role-owner{color:#ffd46b}.role-crown_prince{color:#f1a4ff}.role-admin,.role-owner_staff,.role-deputy_owner{color:#c7a0ff}.role-moderator{color:#79d9ff}.role-vip{color:#65e6ad}.overlay{position:fixed;inset:0;background:#05040adf;display:grid;place-items:center;padding:18px;z-index:20;backdrop-filter:blur(12px)}.modal{width:min(440px,100%);padding:25px;background:linear-gradient(150deg,#1d1224,#0d0b13);border:1px solid #663354;border-radius:22px;box-shadow:0 30px 100px #000b}.modal h2{margin:0 0 8px;font:800 25px Orbitron}.modal .input{margin:9px 0}.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#201629;border:1px solid #78415f;border-radius:13px;padding:12px 18px;z-index:50;box-shadow:0 12px 40px #0009}.section-title{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:15px}.tagline{color:#c3b1ca;font-size:13px}.actions{display:flex;gap:7px;flex-wrap:wrap}.actions button{font-size:12px;padding:7px 10px}.ownerpanel{border-color:#a0446c;background:linear-gradient(145deg,#25111e,#100d18)}footer{text-align:center;color:#756a7d;padding:28px 0 8px;font-size:12px}\n@media(max-width:760px){.wrap{padding:13px}.stat{grid-column:span 6}.wide,.side{grid-column:1/-1}.hero{padding:30px 5px 22px}.top{align-items:flex-start}.brand h1{font-size:18px}.userpill{font-size:12px}.chatbox{height:55vh}.nav button{flex:1}.msg{max-width:94%}}\n</style></head>\n<body>\n<div id=\"gate\" class=\"overlay\"><div class=\"modal\"><div class=\"eyebrow\">SHADOW COMMUNITY</div><h2>الشبح</h2><p class=\"muted\">اكتب لقبك للدخول إلى مجتمع الظلال.</p><input id=\"nickname\" class=\"input\" maxlength=\"24\" placeholder=\"اكتب لقبك هنا\"><button id=\"join\" class=\"primary\" style=\"width:100%;margin-top:8px\">دخول إلى الشبح ←</button><button id=\"retrySession\" style=\"width:100%;margin-top:8px;display:none\" onclick=\"boot()\">إعادة الاتصال بحسابي</button><p class=\"muted\" style=\"font-size:12px;margin-bottom:0\">لقبك يرتبط بعضويتك على هذا الجهاز. لا تستخدم معلومات شخصية.</p></div></div>\n<div id=\"app\" class=\"hidden\"><div class=\"wrap\">\n<header class=\"top\"><div class=\"brand\"><div class=\"sigil\">ش</div><div><h1>AL SHABAH</h1><small>مجتمع الظلال • إصدار المجتمع</small></div></div><div class=\"userpill\">◉ <span id=\"myname\"></span> <span id=\"myrole\" class=\"pill\"></span></div></header>\n<section class=\"hero\"><div class=\"eyebrow\">ENTER THE SHADOW</div><h2>هنا يبدأ عالم الشبح</h2><p>مجتمع يجمع الأعضاء في مكان واحد. تواصل، تعرّف على الأعضاء، واصنع حضورك بين الظلال.</p></section>\n<nav class=\"nav\" id=\"nav\"><button data-tab=\"home\" class=\"active\">الرئيسية</button><button data-tab=\"members\">الأعضاء</button><button data-tab=\"chat\">المحادثة العامة</button><button data-tab=\"rules\">القواعد</button><button data-tab=\"staff\" id=\"staffTab\" class=\"hidden\">الإدارة</button><button id=\"becomeOwnerBtn\" onclick=\"openOwner()\">دخول الملك 👑</button><button data-tab=\"king\" id=\"kingTab\" class=\"hidden\">مركز الملك</button></nav>\n<main>\n<section id=\"home\" class=\"tab grid\">\n<div class=\"card stat\"><span class=\"muted\">إجمالي الأعضاء</span><strong id=\"count\">0</strong></div><div class=\"card stat\"><span class=\"muted\">رتبتك</span><strong id=\"rankStat\" style=\"font-size:20px\">عضو</strong></div><div class=\"card stat\"><span class=\"muted\">المحادثة</span><strong style=\"font-size:19px\">مباشرة</strong></div><div class=\"card stat\"><span class=\"muted\">حالة الحساب</span><strong style=\"font-size:19px;color:var(--green)\">نشط</strong></div>\n<div class=\"card wide\"><h3>✦ نورت الشبح</h3><p id=\"welcome\" class=\"tagline\">أهلاً بك في مجتمع الشبح.</p><p class=\"muted\">تقدر تشوف الأعضاء وتتواصل معهم برسائل خاصة أو تشارك الجميع في المحادثة العامة.</p></div>\n<div class=\"card side\"><h3>⚡ وصول سريع</h3><div class=\"actions\"><button onclick=\"tab('members')\">استعراض الأعضاء</button><button onclick=\"tab('chat')\">افتح المحادثة</button></div><p class=\"muted\">احترم الأعضاء والقواعد، وخلي وجودك إيجابي.</p></div>\n<div class=\"card full\"><div class=\"section-title\"><h3>آخر الأعضاء</h3><button onclick=\"tab('members')\">عرض الكل</button></div><div id=\"recent\"></div></div></section>\n<section id=\"members\" class=\"tab hidden\"><div class=\"card\"><div class=\"section-title\"><div><h3>الأعضاء</h3><span class=\"muted\">كل أعضاء مجتمع الشبح</span></div><strong id=\"memberCount\" class=\"pill\">0 عضو</strong></div><div id=\"memberList\" class=\"list\"></div></div></section>\n<section id=\"chat\" class=\"tab hidden\"><div class=\"card\"><div class=\"section-title\"><div><h3 id=\"chatTitle\">المحادثة العامة</h3><span id=\"chatSub\" class=\"muted\">رسائل المجتمع</span></div><button id=\"backPublic\" class=\"hidden\" onclick=\"openPublic()\">رجوع للعامة</button></div><div id=\"chatBox\" class=\"chatbox\"></div><div class=\"chatbar\"><input id=\"messageInput\" class=\"input\" maxlength=\"1200\" placeholder=\"اكتب رسالتك...\"><button id=\"send\" class=\"primary\">إرسال</button></div><p id=\"chatLock\" class=\"muted hidden\">المحادثة العامة مغلقة مؤقتاً من الإدارة.</p></div></section>\n<section id=\"rules\" class=\"tab hidden\"><div class=\"card\"><h3>قواعد مجتمع الشبح</h3><div class=\"rule\"><b>01 — الاحترام</b><br>احترم الجميع، ويمنع السب أو التنمر أو المضايقة.</div><div class=\"rule\"><b>02 — الخصوصية</b><br>لا تنشر بياناتك الشخصية أو بيانات أي عضو دون إذنه.</div><div class=\"rule\"><b>03 — الرسائل</b><br>يمنع الإزعاج والتكرار والروابط الضارة أو الاحتيالية.</div><div class=\"rule\"><b>04 — أسماء الأعضاء</b><br>اختر لقباً لائقاً ولا تنتحل شخصية عضو آخر.</div><div class=\"rule\"><b>05 — قرارات الإدارة</b><br>التزم بتوجيهات المشرفين، ويمكنك الاعتراض باحترام.</div></div></section>\n<section id=\"staff\" class=\"tab hidden\"><div class=\"card\"><div class=\"section-title\"><div><h3>مركز الأونر</h3><span class=\"muted\">أدوات الإدارة حسب رتبتك</span></div><span class=\"pill\">STAFF</span></div><div id=\"staffMembers\" class=\"list\"></div></div></section>\n<section id=\"king\" class=\"tab hidden\"><div class=\"card ownerpanel\"><div class=\"section-title\"><div><h3>مركز الملك 👑</h3><span class=\"muted\">صلاحيات المالك الكاملة</span></div><span class=\"pill\">OWNER ONLY</span></div><div class=\"grid\"><div class=\"card stat\"><span class=\"muted\">إجمالي الأعضاء</span><strong id=\"ownerCount\">0</strong></div><div class=\"card stat\"><span class=\"muted\">إجراءات الإدارة</span><strong id=\"auditCount\">—</strong></div><div class=\"card full\"><h3>إدارة المحادثة العامة</h3><div class=\"actions\"><button id=\"lockChat\">إغلاق المحادثة</button><button id=\"unlockChat\">فتح المحادثة</button></div></div><div class=\"card full\"><h3>تغيير رمز دخول الملك والتأسيس</h3><div class=\"formrow\"><input id=\"newOwnerPass\" class=\"input\" type=\"password\" placeholder=\"رمز جديد للملك (8 أحرف على الأقل)\"><button id=\"changeOwnerPass\" class=\"primary\">حفظ</button></div></div><div class=\"card full\"><h3>إلغاء الملكية</h3><p class=\"muted\">تقدر تنهي صلاحية المالك من هنا. سيعود حسابك إلى رتبة عضو.</p><button id=\"openRelinquish\" class=\"danger\">إلغاء ملكيتي 👑</button></div><div class=\"card full\"><h3>سجل الأحداث</h3><div id=\"auditList\" class=\"list muted\">لا توجد أحداث بعد.</div></div><div class=\"card full\"><h3>إدارة جميع الأعضاء والرتب</h3><div id=\"kingMembers\" class=\"list\"></div></div></div></div></section>\n</main><footer>الشبح • مجتمع رقمي مستقل • احترم الآخرين وكن جزءاً من الظل</footer></div></div>\n<div id=\"ownerModal\" class=\"overlay hidden\"><div class=\"modal\"><div class=\"eyebrow\">KING ACCESS</div><h2>بوابة الملك 👑</h2><p class=\"muted\">أدخل كلمة مرور الملك لفتح لوحة التحكم.</p><input id=\"ownerPass\" class=\"input\" type=\"password\" placeholder=\"كلمة مرور الملك\"><button id=\"ownerUnlock\" class=\"primary\" style=\"width:100%\">فتح مركز الملك</button><button onclick=\"closeOwner()\" style=\"width:100%;margin-top:8px\">إلغاء</button></div></div>\n<div id=\"relinquishModal\" class=\"overlay hidden\"><div class=\"modal\"><div class=\"eyebrow\">OWNER CONTROL</div><h2>إلغاء الملكية</h2><p class=\"muted\">أدخل كلمة مرور الملك لتأكيد إلغاء رتبة الملك. هذا الإجراء يعيد حسابك إلى عضو.</p><input id=\"relinquishPass\" class=\"input\" type=\"password\" placeholder=\"كلمة مرور إلغاء الملكية\"><button id=\"confirmRelinquish\" class=\"danger\" style=\"width:100%\">تأكيد إلغاء الملكية</button><button id=\"cancelRelinquish\" style=\"width:100%;margin-top:8px\">رجوع</button></div></div><div id=\"toast\" class=\"toast hidden\"></div>\n<script>\nconst $=id=>document.getElementById(id);let token=localStorage.getItem(\"shabah_token\")||\"\",me=null,peer=null,chatTimer=null,memberCache=[],chatLocked=false;\nconst labels={owner:\"الملك\",crown_prince:\"ولي العهد\",owner_staff:\"الأونر\",deputy_owner:\"نائب الأونر\",admin:\"الأدمن\",moderator:\"المشرف\",watcher:\"المراقب\",vip:\"عضو مميز\",member:\"عضو\"};\nconst roles=[\"member\",\"vip\",\"watcher\",\"moderator\",\"admin\",\"deputy_owner\",\"owner_staff\",\"crown_prince\",\"owner\"];\nconst roleNames={...labels};\nfunction toast(t){$(\"toast\").textContent=t;$(\"toast\").classList.remove(\"hidden\");setTimeout(()=>$(\"toast\").classList.add(\"hidden\"),2600)}\nasync function api(path,opts={}){const res=await fetch(\"/api\"+path,{...opts,headers:{\"content-type\":\"application/json\",...(token?{authorization:\"Bearer \"+token}:{}),...(opts.headers||{})}});const d=await res.json().catch(()=>({error:\"تعذر قراءة رد الخادم\"}));if(!res.ok){const e=Error(d.error||\"تعذر تنفيذ الطلب\");e.status=res.status;throw e}return d}\nfunction roleText(r){return labels[r]||\"عضو\"}\nfunction tab(name){document.querySelectorAll(\".tab\").forEach(x=>x.classList.add(\"hidden\"));$(name).classList.remove(\"hidden\");document.querySelectorAll(\"#nav button\").forEach(b=>b.classList.toggle(\"active\",b.dataset.tab===name));if(name===\"members\")loadMembers();if(name===\"chat\"){if(!peer)loadMessages()}if(name===\"staff\")loadStaff();if(name===\"king\")loadOwner()}\nfunction openOwner(){ $(\"ownerModal\").classList.remove(\"hidden\");$(\"ownerPass\").focus()}\nfunction closeOwner(){$(\"ownerModal\").classList.add(\"hidden\");$(\"ownerPass\").value=\"\"}\nfunction closeRelinquish(){$(\"relinquishModal\").classList.add(\"hidden\");$(\"relinquishPass\").value=\"\"}\nasync function enter(d){token=d.token;localStorage.setItem(\"shabah_token\",token);await boot()}\nasync function join(){try{const d=await api(\"/join\",{method:\"POST\",body:JSON.stringify({nickname:$(\"nickname\").value})});await enter(d)}catch(e){toast(e.message)}}\nasync function boot(){try{const d=await api(\"/me\");me=d.member;localStorage.setItem(\"shabah_nickname\",me.nickname);$(\"retrySession\").style.display=\"none\";$(\"nickname\").style.display=\"\";$(\"join\").style.display=\"\";chatLocked=d.chatLocked;$(\"gate\").classList.add(\"hidden\");$(\"app\").classList.remove(\"hidden\");$(\"myname\").textContent=me.nickname;$(\"myrole\").textContent=roleText(me.role);$(\"myrole\").className=\"pill role-\"+me.role;$(\"rankStat\").textContent=roleText(me.role);$(\"welcome\").textContent=\"نورت الشبح يا \"+me.nickname+\"، نتمنى لك وقتاً ممتعاً.\";$(\"staffTab\").classList.toggle(\"hidden\",![\"vip\",\"watcher\",\"moderator\",\"admin\",\"deputy_owner\",\"owner_staff\",\"crown_prince\",\"owner\"].includes(me.role));$(\"kingTab\").classList.toggle(\"hidden\",me.role!==\"owner\");$(\"chatLock\").classList.toggle(\"hidden\",!chatLocked);await loadMembers()}catch(e){$(\"app\").classList.add(\"hidden\");$(\"gate\").classList.remove(\"hidden\");if(e.status===401){token=\"\";localStorage.removeItem(\"shabah_token\");$(\"retrySession\").style.display=\"none\";$(\"nickname\").style.display=\"\";$(\"join\").style.display=\"\";}else if(token){$(\"nickname\").style.display=\"none\";$(\"join\").style.display=\"none\";$(\"retrySession\").style.display=\"block\";}toast(e.message)}}\nasync function loadMembers(){try{const d=await api(\"/members\");memberCache=d.members;$(\"count\").textContent=d.count;$(\"memberCount\").textContent=d.count+\" عضو\";$(\"ownerCount\").textContent=d.count;renderMembers();$(\"recent\").innerHTML=d.members.slice(0,5).map(m=>memberRow(m,false)).join(\"\")||\"لا يوجد أعضاء بعد.\"}catch(e){toast(e.message)}}\nfunction memberRow(m,showActions){const isSelf=m.id===me.id;return '<div class=\"member\"><div><div class=\"name\">'+esc(m.nickname)+(isSelf?' <span class=\"pill\">أنت</span>':'')+'</div><small class=\"role-'+m.role+'\">'+roleText(m.role)+' • '+(Date.now()-m.last_seen<90000?'متصل':'غير متصل')+'</small></div><div class=\"actions\">'+(!isSelf?'<button onclick=\"startDM(\\''+m.id+'\\',\\''+esc(m.nickname)+'\\')\">خاص</button>':'')+(showActions?staffActions(m):'')+'</div></div>'}\nfunction staffActions(m){if(m.id===me.id)return '';const my=roles.indexOf(me.role),their=roles.indexOf(m.role);if(my<roles.indexOf(\"moderator\")||their>=my)return '';let s='<button onclick=\"modAction(\\''+m.id+'\\',\\'mute\\')\">كتم 30د</button><button onclick=\"modAction(\\''+m.id+'\\',\\'unmute\\')\">فك الكتم</button>';if(my>=roles.indexOf(\"admin\"))s+='<button class=\"danger\" onclick=\"modAction(\\''+m.id+'\\',\\'ban\\')\">حظر</button>';return s}\nfunction renderMembers(){$(\"memberList\").innerHTML=memberCache.map(m=>memberRow(m,false)).join(\"\")||'<p class=\"muted\">لا يوجد أعضاء بعد.</p>'}\nfunction esc(s){return String(s).replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]))}\nasync function startDM(id,name){peer=id;$(\"chatTitle\").textContent=\"خاص مع \"+name;$(\"chatSub\").textContent=\"محادثة خاصة بينك وبين \"+name;$(\"backPublic\").classList.remove(\"hidden\");tab(\"chat\");await loadMessages()}\nfunction openPublic(){peer=null;$(\"chatTitle\").textContent=\"المحادثة العامة\";$(\"chatSub\").textContent=\"رسائل المجتمع\";$(\"backPublic\").classList.add(\"hidden\");loadMessages()}\nasync function loadMessages(){try{const d=await api(\"/messages\"+(peer?\"?with=\"+encodeURIComponent(peer):\"\"));$(\"chatBox\").innerHTML=d.messages.map(m=>'<div class=\"msg '+(m.sender_id===me.id?'mine':'')+'\"><small>'+esc(m.sender_name)+(m.sender_id===me.id?' • أنت':'')+'</small><p>'+esc(m.body)+'</p></div>').join(\"\")||'<p class=\"muted\">ابدأ المحادثة برسالة لطيفة.</p>';$(\"chatBox\").scrollTop=$(\"chatBox\").scrollHeight}catch(e){toast(e.message)}}\nasync function sendMessage(){const v=$(\"messageInput\").value.trim();if(!v)return;try{await api(\"/messages\",{method:\"POST\",body:JSON.stringify({body:v,to:peer})});$(\"messageInput\").value=\"\";await loadMessages()}catch(e){toast(e.message)}}\nasync function loadStaff(){await loadMembers();$(\"staffMembers\").innerHTML=memberCache.map(m=>memberRow(m,true)).join(\"\")}\nasync function modAction(id,action){try{await api(\"/mod/action\",{method:\"POST\",body:JSON.stringify({target:id,action})});toast(\"تم تنفيذ الإجراء\");await loadStaff()}catch(e){toast(e.message)}}\nfunction ownerMemberRow(m){const protectedAccount=m.id===me.id||m.role===\"owner\";const controls=protectedAccount?'<span class=\"pill\">حساب ملك محمي</span>':'<select class=\"input\" style=\"width:auto;padding:7px\" id=\"role-'+m.id+'\">'+roles.filter(r=>r!==\"owner\").map(r=>'<option value=\"'+r+'\" '+(r===m.role?'selected':'')+'>'+roleText(r)+'</option>').join(\"\")+'</select><button onclick=\"ownerRole(\\''+m.id+'\\')\">حفظ الرتبة</button><button class=\"danger\" onclick=\"ownerAction(\\''+m.id+'\\',\\'ban\\')\">حظر</button><button class=\"danger\" onclick=\"ownerAction(\\''+m.id+'\\',\\'delete\\')\">حذف</button>';return '<div class=\"member\"><div><b>'+esc(m.nickname)+'</b><br><small class=\"role-'+m.role+'\">'+roleText(m.role)+'</small></div><div class=\"actions\">'+controls+'</div></div>'}\nasync function loadOwner(){await loadMembers();$(\"kingMembers\").innerHTML=memberCache.map(ownerMemberRow).join(\"\");try{const a=await api(\"/owner/audit\");$(\"auditCount\").textContent=a.events.length;$(\"auditList\").innerHTML=a.events.map(x=>'<div class=\"member\"><span>'+esc(x.nickname||\"عضو\")+' — '+esc(x.action)+'</span><small>'+new Date(x.created_at).toLocaleString(\"ar\")+'</small></div>').join(\"\")||\"لا توجد أحداث.\"}catch(e){}}async function relinquishOwner(){const password=$(\"relinquishPass\").value;if(!password){toast(\"أدخل كلمة المرور\");return}if(!confirm(\"هل أنت متأكد؟ ستفقد رتبة الملك وستعود عضواً.\"))return;try{await api(\"/owner/relinquish\",{method:\"POST\",body:JSON.stringify({password})});closeRelinquish();toast(\"تم إلغاء الملكية\");await boot();tab(\"home\")}catch(e){toast(e.message)}}\nasync function ownerRole(id){const role=$(\"role-\"+id).value;try{await api(\"/owner/action\",{method:\"POST\",body:JSON.stringify({target:id,action:\"role\",role})});toast(\"تم تحديث الرتبة\");await loadOwner()}catch(e){toast(e.message)}}\nasync function ownerAction(id,action){if(!confirm(action===\"delete\"?\"سيتم حذف العضو ورسائله نهائياً. متأكد؟\":action===\"transfer\"?\"ستنقل الملكية إلى هذا العضو وستصبح رتبتك ولي العهد. هل توافق؟\":\"تأكيد تنفيذ الإجراء؟\"))return;try{await api(\"/owner/action\",{method:\"POST\",body:JSON.stringify({target:id,action})});toast(\"تم التنفيذ\");if(action===\"transfer\"){await boot();tab(\"home\");return}await loadOwner()}catch(e){toast(e.message)}}\n$(\"join\").onclick=join;$(\"nickname\").addEventListener(\"keydown\",e=>{if(e.key===\"Enter\")join()});$(\"nav\").addEventListener(\"click\",e=>{const b=e.target.closest(\"button[data-tab]\");if(!b)return;if(b.dataset.tab===\"king\"){openOwner();return}tab(b.dataset.tab)});$(\"send\").onclick=sendMessage;$(\"messageInput\").addEventListener(\"keydown\",e=>{if(e.key===\"Enter\")sendMessage()});\n$(\"openRelinquish\").onclick=()=>$(\"relinquishModal\").classList.remove(\"hidden\");$(\"cancelRelinquish\").onclick=closeRelinquish;$(\"confirmRelinquish\").onclick=relinquishOwner;\n$(\"ownerUnlock\").onclick=async()=>{try{const path=me.role===\"owner\"?\"/owner/login\":\"/owner/claim\";await api(path,{method:\"POST\",body:JSON.stringify({password:$(\"ownerPass\").value})});closeOwner();await boot();if(me.role===\"owner\")tab(\"king\");toast(\"تم التحقق من كلمة المرور\")}catch(e){toast(e.message)}};\n$(\"lockChat\").onclick=async()=>{try{await api(\"/owner/action\",{method:\"POST\",body:JSON.stringify({target:me.id,action:\"chat_lock\",locked:true})});chatLocked=true;$(\"chatLock\").classList.remove(\"hidden\");toast(\"تم إغلاق المحادثة\")}catch(e){toast(e.message)}};\n$(\"unlockChat\").onclick=async()=>{try{await api(\"/owner/action\",{method:\"POST\",body:JSON.stringify({target:me.id,action:\"chat_lock\",locked:false})});chatLocked=false;$(\"chatLock\").classList.add(\"hidden\");toast(\"تم فتح المحادثة\")}catch(e){toast(e.message)}};\n$(\"changeOwnerPass\").onclick=async()=>{try{await api(\"/owner/password\",{method:\"POST\",body:JSON.stringify({password:$(\"newOwnerPass\").value})});$(\"newOwnerPass\").value=\"\";toast(\"تم تغيير كلمة المرور\")}catch(e){toast(e.message)}};\nif(token)boot();\nsetInterval(()=>{if(me&&$(\"chat\")&&!$(\"chat\").classList.contains(\"hidden\"))loadMessages();if(me)loadMembers()},7000);\n</script></body></html>";
const roles=["member","vip","watcher","moderator","admin","deputy_owner","owner_staff","crown_prince","owner"];
const level=role=>Math.max(0,roles.indexOf(role));
const body=async req=>{try{return await req.json()}catch{return {}}};
const hex=bytes=>Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");
const hash=async value=>hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(value))));
const passwordHash=async(value,salt,onStage)=>{
 const passwordBytes=new TextEncoder().encode(String(value));
 const saltBytes=new TextEncoder().encode(String(salt));
 if(saltBytes.byteLength<16)throw new TypeError("PBKDF2 salt must be at least 16 bytes");
 onStage?.("importKey");
 const material=await crypto.subtle.importKey("raw",passwordBytes,{name:"PBKDF2"},false,["deriveBits"]);
 onStage?.("deriveBits");
 const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:saltBytes,iterations:120000,hash:{name:"SHA-256"}},material,256);
 onStage?.("complete");
 return hex(bits);
};
const getBootstrapHash=async env=>{
 const stored=await env.DB.prepare("SELECT value FROM settings WHERE key='bootstrap_hash'").first();
 return String(stored?.value||env.OWNER_BOOTSTRAP_HASH||"");
};
const cookieToken=req=>{
 const auth=req.headers.get("authorization")||"";
 return auth.startsWith("Bearer ")?auth.slice(7).trim():"";
};
const member=async(req,env)=>{
 const token=cookieToken(req);
 if(!token)return null;
 const tokenHash=await hash(token);
 return await env.DB.prepare("SELECT m.* FROM sessions s JOIN members m ON m.id=s.member_id WHERE s.token_hash=? AND s.expires_at>? AND m.banned=0").bind(tokenHash,now()).first();
};
const audit=async(env,actor,action,targetId,details="")=>{
 try{await env.DB.prepare("INSERT INTO audit(id,actor_id,action,target_id,details,created_at) VALUES(?,?,?,?,?,?)").bind(crypto.randomUUID(),actor.id,String(action),targetId||null,String(details||""),now()).run();}catch(e){console.error("audit_write_failed",String(e));}
};
const safe=m=>({id:m.id,nickname:m.nickname,role:m.role,banned:!!m.banned,muted:!!(m.muted_until>now()),muted_until:m.muted_until||0,joined_at:m.joined_at,last_seen:m.last_seen});
async function ownerCount(env){const r=await env.DB.prepare("SELECT COUNT(*) AS n FROM members WHERE role='owner' AND banned=0").first();return r?.n||0;}
async function api(req,env){
 const u=new URL(req.url),p=u.pathname;
 if(p==="/api/health")return json({ok:true,app:"alshabah"});
 if(p==="/api/health/deep"&&req.method==="GET"){
  const checks={crypto:false,database:false,requiredTables:false,bootstrapFormat:false};
  let cryptoError=null,cryptoStage=null,dbError=null;
  try{
   const track=stage=>{cryptoStage=stage;};
   const probeA=await passwordHash("alshabah-runtime-probe","alshabah-fixed-probe-salt",track);
   const probeB=await passwordHash("alshabah-runtime-probe","alshabah-fixed-probe-salt",track);
   checks.crypto=/^[0-9a-f]{64}$/i.test(probeA)&&probeA===probeB;
  }catch(e){cryptoError=String(e?.name||"CryptoError");}
  try{
   const tables=await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
   const present=new Set((tables.results||[]).map(x=>x.name));
   checks.requiredTables=["members","sessions","messages","settings","audit"].every(x=>present.has(x));
   const counts=await env.DB.prepare("SELECT (SELECT COUNT(*) FROM members) members,(SELECT COUNT(*) FROM sessions) sessions,(SELECT COUNT(*) FROM messages) messages,(SELECT COUNT(*) FROM audit) audit,(SELECT COUNT(*) FROM members WHERE role='owner' AND banned=0) owners").first();
   const bootstrap=await getBootstrapHash(env),parts=bootstrap.split(":");
   checks.bootstrapFormat=parts.length===2&&parts[0].length>=16&&/^[0-9a-f]{64}$/i.test(parts[1]);
   checks.database=true;
   return json({ok:checks.crypto&&checks.database&&checks.requiredTables&&checks.bootstrapFormat,checks,counts,cryptoError,cryptoStage});
  }catch(e){dbError=String(e?.name||"DatabaseError");}
  return json({ok:false,checks,cryptoError,dbError},500);
 }
 if(p==="/api/join"&&req.method==="POST"){
  const b=await body(req),nickname=String(b.nickname||"").trim().replace(/\s+/g," ").slice(0,24);
  if(nickname.length<2)return json({error:"اللقب يجب أن يكون حرفين على الأقل"},400);
  if(!/^[\p{L}\p{N}_ .-]+$/u.test(nickname))return json({error:"اللقب يحتوي رموزاً غير مسموحة"},400);
  const existing=await env.DB.prepare("SELECT id FROM members WHERE lower(nickname)=lower(?)").bind(nickname).first();
  if(existing)return json({error:"هذا اللقب مستخدم بالفعل على هذا الجهاز أو بواسطة عضو آخر"},409);
  const id=crypto.randomUUID(),token=crypto.randomUUID()+crypto.randomUUID(),t=now();
  await env.DB.prepare("INSERT INTO members(id,nickname,role,joined_at,last_seen) VALUES(?,?,'member',?,?)").bind(id,nickname,t,t).run();
  await env.DB.prepare("INSERT INTO sessions(token_hash,member_id,expires_at) VALUES(?,?,?)").bind(await hash(token),id,t+31536000000).run();
  return json({token,member:{id,nickname,role:"member"},welcome:true});
 }
 const me=await member(req,env);
 if(p==="/api/me"){if(!me)return json({error:"انتهت الجلسة"},401);await env.DB.prepare("UPDATE members SET last_seen=? WHERE id=?").bind(now(),me.id).run();return json({member:safe(me),ownerExists:(await ownerCount(env))>0,chatLocked:(await env.DB.prepare("SELECT value FROM settings WHERE key='chat_locked'").first())?.value==="1"});}
 if(p==="/api/owner/bootstrap"&&req.method==="POST"){
  if(!me)return json({error:"سجل دخولك أولاً"},401);
  const b=await body(req),count=await ownerCount(env);
  if(count>0)return json({error:"تم إعداد المالك مسبقاً"},403);
  const [bootSalt,bootDigest]=String(await getBootstrapHash(env)).split(":");if(!bootDigest||(await passwordHash(String(b.password||""),bootSalt))!==bootDigest)return json({error:"كلمة المرور غير صحيحة"},403);
  await env.DB.prepare("UPDATE members SET role='owner' WHERE id=? AND NOT EXISTS (SELECT 1 FROM members WHERE role='owner' AND banned=0)").bind(me.id).run();
  const check=await env.DB.prepare("SELECT role FROM members WHERE id=?").bind(me.id).first();
  if(check?.role!=="owner")return json({error:"تم تعيين الملك من جلسة أخرى."},409);
  await audit(env,{...me,role:"owner"},"owner_bootstrap",me.id);return json({ok:true});
 }
 if(!me)return json({error:"سجل دخولك أولاً"},401);
 await env.DB.prepare("UPDATE members SET last_seen=? WHERE id=?").bind(now(),me.id).run();
 if(p==="/api/members"){const rows=me.role==="owner"?await env.DB.prepare("SELECT * FROM members ORDER BY CASE role WHEN 'owner' THEN 0 WHEN 'crown_prince' THEN 1 ELSE 2 END, joined_at DESC").all():await env.DB.prepare("SELECT * FROM members WHERE banned=0 ORDER BY CASE role WHEN 'owner' THEN 0 WHEN 'crown_prince' THEN 1 ELSE 2 END, joined_at DESC").all();return json({members:(rows.results||[]).map(safe),count:rows.results?.length||0});}
 if(p==="/api/messages"&&req.method==="GET"){
  const peer=u.searchParams.get("with"),limit=Math.min(100,Math.max(1,Number(u.searchParams.get("limit")||60)));
  let rows;
  if(peer)rows=await env.DB.prepare("SELECT x.*,a.nickname AS sender_name FROM messages x JOIN members a ON a.id=x.sender_id WHERE (x.sender_id=? AND x.recipient_id=?) OR (x.sender_id=? AND x.recipient_id=?) ORDER BY x.created_at DESC LIMIT ?").bind(me.id,peer,peer,me.id,limit).all();
  else rows=await env.DB.prepare("SELECT x.*,a.nickname AS sender_name FROM messages x JOIN members a ON a.id=x.sender_id WHERE x.recipient_id IS NULL ORDER BY x.created_at DESC LIMIT ?").bind(limit).all();
  return json({messages:(rows.results||[]).reverse().map(x=>({id:x.id,sender_id:x.sender_id,sender_name:x.sender_name,recipient_id:x.recipient_id,body:x.body,created_at:x.created_at}))});
 }
 if(p==="/api/messages"&&req.method==="POST"){
  const b=await body(req),text=String(b.body||"").trim().slice(0,1200),peer=b.to?String(b.to):null;
  if(!text)return json({error:"اكتب رسالة أولاً"},400);
  if(me.muted_until>now())return json({error:"أنت مكتوم حالياً"},403);
  const locked=(await env.DB.prepare("SELECT value FROM settings WHERE key='chat_locked'").first())?.value==="1";
  if(locked&&!peer&&level(me.role)<level("admin"))return json({error:"المحادثة العامة مغلقة مؤقتاً"},403);
  if(peer){const target=await env.DB.prepare("SELECT id,banned FROM members WHERE id=?").bind(peer).first();if(!target||target.banned)return json({error:"العضو غير موجود"},404);}
  await env.DB.prepare("INSERT INTO messages(id,sender_id,recipient_id,body,created_at) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(),me.id,peer,text,now()).run();return json({ok:true});
 }
 if(p==="/api/mod/action"&&req.method==="POST"){
  if(level(me.role)<level("moderator"))return json({error:"ليس لديك صلاحية"},403);
  const b=await body(req),target=await env.DB.prepare("SELECT * FROM members WHERE id=?").bind(String(b.target||"")).first();
  if(!target)return json({error:"العضو غير موجود"},404);
  if(target.id===me.id||level(target.role)>=level(me.role))return json({error:"لا يمكنك إدارة هذا العضو"},403);
  const action=String(b.action||"");
  if(action==="mute"||action==="unmute"){
   const until=action==="mute"?now()+Math.min(604800000,Math.max(60000,Number(b.minutes||30)*60000)):0;
   await env.DB.prepare("UPDATE members SET muted_until=? WHERE id=?").bind(until,target.id).run();
  }else if(action==="ban"){
   if(level(me.role)<level("admin"))return json({error:"تحتاج رتبة أدمن"},403);
   await env.DB.prepare("UPDATE members SET banned=1 WHERE id=?").bind(target.id).run();
   await env.DB.prepare("DELETE FROM sessions WHERE member_id=?").bind(target.id).run();
  }else if(action==="role"){
   if(level(me.role)<level("admin"))return json({error:"تحتاج رتبة أدمن"},403);
   const role=String(b.role||"member");if(!roles.includes(role)||level(role)>=level(me.role))return json({error:"لا يمكنك منح هذه الرتبة"},403);
   await env.DB.prepare("UPDATE members SET role=? WHERE id=?").bind(role,target.id).run();
  }else return json({error:"إجراء غير معروف"},400);
  await audit(env,me,action,target.id,JSON.stringify(b));return json({ok:true});
 }
 if(p==="/api/owner/claim"&&req.method==="POST"){
  if(!me)return json({error:"انتهت جلستك. ادخل بلقبك أولاً ثم حاول دخول الملك."},401);
  const b=await body(req);
  let stage="check_owner";
  try{
   const count=await ownerCount(env);
   if(count>0)return json({error:me.role==="owner"?"أنت الملك بالفعل":"تم تعيين الملك مسبقاً"},403);
   stage="read_bootstrap";
   const stored=await getBootstrapHash(env);
   const parts=stored.split(":");
   if(parts.length!==2||parts[0].length<16||!/^[0-9a-f]{64}$/i.test(parts[1]||"")){
    console.error("owner_claim_invalid_bootstrap_format");
    return json({error:"إعداد تأسيس الملك غير مكتمل في الخادم. يلزم إصلاح رمز التأسيس."},503);
   }
   const supplied=String(b.password||"");
   if(!supplied)return json({error:"أدخل رمز التأسيس أولاً."},400);
   if(supplied.length>256)return json({error:"رمز التأسيس طويل جداً."},400);
   stage="verify_password";
   const ok=(await passwordHash(supplied,parts[0],s=>stage="verify_password/"+s))===parts[1];
   if(!ok)return json({error:"كلمة مرور التأسيس غير صحيحة"},403);
   stage="assign_owner";
   await env.DB.prepare("UPDATE members SET role='owner' WHERE id=? AND NOT EXISTS (SELECT 1 FROM members WHERE role='owner' AND banned=0)").bind(me.id).run();
   const check=await env.DB.prepare("SELECT role FROM members WHERE id=?").bind(me.id).first();
   if(check?.role!=="owner")return json({error:"تعذر تعيين الملك. ربما تم تعيينه من جلسة أخرى."},409);
   await audit(env,{...me,role:"owner"},"owner_claim",me.id);
   return json({ok:true});
  }catch(e){
   const reason=String(e?.name||"UnknownError").replace(/[^A-Za-z0-9_-]/g,"").slice(0,40)||"UnknownError";
   console.error("owner_claim_failed",stage,reason,String(e?.message||e).slice(0,180));
   return json({error:"تعذر التحقق من بيانات التأسيس ("+stage+"/"+reason+"). أرسل هذه العبارة للدعم."},500);
  }
 }
 if(p==="/api/owner/login"&&req.method==="POST"){
  const b=await body(req);if(me.role!=="owner")return json({error:"هذا المكان للمالك فقط"},403);
  const stored=await env.DB.prepare("SELECT value FROM settings WHERE key='owner_password'").first();
  let ok=false;
  if(stored?.value){const [salt,digest]=stored.value.split(":");ok=(await passwordHash(String(b.password||""),salt))===digest;}
  else {const [bootSalt,bootDigest]=String(await getBootstrapHash(env)).split(":");ok=!!bootDigest&&(await passwordHash(String(b.password||""),bootSalt))===bootDigest;}
  return ok?json({ok:true}):json({error:"كلمة مرور الملك غير صحيحة"},403);
 }
 if(p==="/api/owner/relinquish"&&req.method==="POST"){
  if(me.role!=="owner")return json({error:"للمالك فقط"},403);
  const b=await body(req),stored=await env.DB.prepare("SELECT value FROM settings WHERE key='owner_password'").first();
  const credential=String(stored?.value||await getBootstrapHash(env)),parts=credential.split(":");
  if(parts.length!==2||parts[0].length<16||!/^[0-9a-f]{64}$/i.test(parts[1]||""))return json({error:"إعداد كلمة مرور الملك غير مكتمل."},503);
  if((await passwordHash(String(b.password||""),parts[0]))!==parts[1])return json({error:"كلمة المرور غير صحيحة"},403);
  await audit(env,me,"owner_relinquished",me.id,"Owner voluntarily returned to member role");
  await env.DB.prepare("UPDATE members SET role='member' WHERE id=? AND role='owner'").bind(me.id).run();
  return json({ok:true,role:"member"});
 }
 if(p==="/api/owner/password"&&req.method==="POST"){
  if(me.role!=="owner")return json({error:"للمالك فقط"},403);
  const b=await body(req),pass=String(b.password||"");if(pass.length<8)return json({error:"اجعل كلمة المرور 8 أحرف على الأقل"},400);
  const salt=crypto.randomUUID(),digest=await passwordHash(pass,salt);
  await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('owner_password',?)").bind(salt+":"+digest).run();await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('bootstrap_hash',?)").bind(salt+":"+digest).run();await audit(env,me,"owner_password_changed",me.id,"Updated owner login and bootstrap credentials");return json({ok:true});
 }
 if(p==="/api/owner/action"&&req.method==="POST"){
  if(me.role!=="owner")return json({error:"للمالك فقط"},403);
  const b=await body(req),target=await env.DB.prepare("SELECT * FROM members WHERE id=?").bind(String(b.target||"")).first();
  if(!target)return json({error:"العضو غير موجود"},404);
  const action=String(b.action||"");
  if(action==="role"){
   const role=String(b.role||"member");if(!roles.includes(role))return json({error:"رتبة غير صحيحة"},400);
   if(target.role==="owner"&&target.id!==me.id)return json({error:"حساب الملك محمي ولا يمكن تغيير رتبته من حساب آخر."},403);
   if(role==="owner"&&target.id!==me.id)return json({error:"لا يمكن إنشاء ملك ثانٍ. استخدم نقل الملكية."},403);
   if(target.id===me.id&&role!=="owner")return json({error:"لا تخفض رتبة نفسك من هذه الجلسة"},400);
   await env.DB.prepare("UPDATE members SET role=? WHERE id=?").bind(role,target.id).run();
  }else if(action==="ban"){
   if(target.id===me.id||target.role==="owner")return json({error:"حساب الملك محمي من الحظر."},403);
   await env.DB.prepare("UPDATE members SET banned=1 WHERE id=?").bind(target.id).run();await env.DB.prepare("DELETE FROM sessions WHERE member_id=?").bind(target.id).run();
  }else if(action==="unban"){await env.DB.prepare("UPDATE members SET banned=0 WHERE id=?").bind(target.id).run();}
  else if(action==="delete"){
   if(target.id===me.id||target.role==="owner")return json({error:"حساب الملك محمي ولا يمكن حذفه."},403);
   await env.DB.prepare("DELETE FROM messages WHERE sender_id=? OR recipient_id=?").bind(target.id,target.id).run();await env.DB.prepare("DELETE FROM sessions WHERE member_id=?").bind(target.id).run();await env.DB.prepare("DELETE FROM members WHERE id=?").bind(target.id).run();
  }else if(action==="chat_lock"){await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('chat_locked',?)").bind(b.locked?"1":"0").run();}
  else if(action==="transfer"){
   if(target.id===me.id||target.banned||target.role==="owner")return json({error:"اختر عضواً نشطاً غير مالك لنقل الملكية إليه."},400);
   await env.DB.prepare("UPDATE members SET role='crown_prince' WHERE id=?").bind(me.id).run();await env.DB.prepare("UPDATE members SET role='owner' WHERE id=?").bind(target.id).run();
  }
  else return json({error:"إجراء غير معروف"},400);
  await audit(env,me,"owner_"+action,target.id,JSON.stringify(b));return json({ok:true});
 }
 if(p==="/api/owner/audit"){if(me.role!=="owner")return json({error:"للمالك فقط"},403);const r=await env.DB.prepare("SELECT a.*,m.nickname FROM audit a LEFT JOIN members m ON m.id=a.actor_id ORDER BY a.created_at DESC LIMIT 100").all();return json({events:r.results||[]});}
 if(p==="/api/logout"&&req.method==="POST"){const token=cookieToken(req);await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await hash(token)).run();return json({ok:true});}
 return json({error:"غير موجود"},404);
}
export default {async fetch(request,env){const url=new URL(request.url);if(url.pathname.startsWith("/api/")){try{return await api(request,env)}catch(e){return json({error:"حدث خطأ بالخادم",detail:env.DEBUG?String(e):undefined},500)}}if(url.pathname==="/"||url.pathname==="/index.html")return new Response(APP_HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});try{return await env.ASSETS.fetch(request)}catch{return new Response(APP_HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}})}}};
