const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const now=()=>Date.now();
const roles=["member","vip","watcher","moderator","admin","deputy_owner","owner_staff","crown_prince","owner"];
const level=r=>Math.max(0,roles.indexOf(r||"member"));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function hash(s){return hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));}
async function passwordHash(pass,salt){const enc=new TextEncoder();const key=await crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode(salt),iterations:120000,hash:"SHA-256"},key,256));}
async function body(req){try{return await req.json()}catch{return {}}}
function cookieToken(req){return (req.headers.get("authorization")||"").replace(/^Bearer\s+/i,"").trim();}
async function member(req,env){const token=cookieToken(req);if(!token)return null;const h=await hash(token);const row=await env.DB.prepare("SELECT m.* FROM sessions s JOIN members m ON m.id=s.member_id WHERE s.token_hash=? AND s.expires_at>?").bind(h,now()).first();if(!row||row.banned)return null;return row;}
async function audit(env,actor,action,target,details=""){await env.DB.prepare("INSERT INTO audit(id,actor_id,action,target_id,details,created_at) VALUES(?,?,?,?,?,?)").bind(crypto.randomUUID(),actor.id,action,target||null,details,now()).run();}
const safe=m=>({id:m.id,nickname:m.nickname,role:m.role,banned:!!m.banned,muted:!!(m.muted_until>now()),muted_until:m.muted_until||0,joined_at:m.joined_at,last_seen:m.last_seen});
async function ownerCount(env){const r=await env.DB.prepare("SELECT COUNT(*) AS n FROM members WHERE role='owner' AND banned=0").first();return r?.n||0;}
async function api(req,env){
 const u=new URL(req.url),p=u.pathname;
 if(p==="/api/health")return json({ok:true,app:"alshabah"});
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
  const [bootSalt,bootDigest]=String(env.OWNER_BOOTSTRAP_HASH||"").split(":");if(!bootDigest||(await passwordHash(String(b.password||""),bootSalt))!==bootDigest)return json({error:"كلمة المرور غير صحيحة"},403);
  await env.DB.prepare("UPDATE members SET role='owner' WHERE id=?").bind(me.id).run();await audit(env,{...me,role:"owner"},"owner_bootstrap",me.id);return json({ok:true});
 }
 if(!me)return json({error:"سجل دخولك أولاً"},401);
 await env.DB.prepare("UPDATE members SET last_seen=? WHERE id=?").bind(now(),me.id).run();
 if(p==="/api/members"){const rows=await env.DB.prepare("SELECT * FROM members WHERE banned=0 ORDER BY CASE role WHEN 'owner' THEN 0 WHEN 'crown_prince' THEN 1 ELSE 2 END, joined_at DESC").all();return json({members:(rows.results||[]).map(safe),count:rows.results?.length||0});}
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
  if(locked&&level(me.role)<level("admin"))return json({error:"المحادثة العامة مغلقة مؤقتاً"},403);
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
 if(p==="/api/owner/login"&&req.method==="POST"){
  const b=await body(req);if(me.role!=="owner")return json({error:"هذا المكان للمالك فقط"},403);
  const stored=await env.DB.prepare("SELECT value FROM settings WHERE key='owner_password'").first();
  let ok=false;
  if(stored?.value){const [salt,digest]=stored.value.split(":");ok=(await passwordHash(String(b.password||""),salt))===digest;}
  else {const [bootSalt,bootDigest]=String(env.OWNER_BOOTSTRAP_HASH||"").split(":");ok=!!bootDigest&&(await passwordHash(String(b.password||""),bootSalt))===bootDigest;}
  return ok?json({ok:true}):json({error:"كلمة مرور الملك غير صحيحة"},403);
 }
 if(p==="/api/owner/password"&&req.method==="POST"){
  if(me.role!=="owner")return json({error:"للمالك فقط"},403);
  const b=await body(req),pass=String(b.password||"");if(pass.length<8)return json({error:"اجعل كلمة المرور 8 أحرف على الأقل"},400);
  const salt=crypto.randomUUID(),digest=await passwordHash(pass,salt);
  await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('owner_password',?)").bind(salt+":"+digest).run();await audit(env,me,"owner_password_changed",me.id);return json({ok:true});
 }
 if(p==="/api/owner/action"&&req.method==="POST"){
  if(me.role!=="owner")return json({error:"للمالك فقط"},403);
  const b=await body(req),target=await env.DB.prepare("SELECT * FROM members WHERE id=?").bind(String(b.target||"")).first();
  if(!target)return json({error:"العضو غير موجود"},404);
  const action=String(b.action||"");
  if(action==="role"){
   const role=String(b.role||"member");if(!roles.includes(role))return json({error:"رتبة غير صحيحة"},400);
   if(target.id===me.id&&role!=="owner")return json({error:"لا تخفض رتبة نفسك من هذه الجلسة"},400);
   await env.DB.prepare("UPDATE members SET role=? WHERE id=?").bind(role,target.id).run();
  }else if(action==="ban"){await env.DB.prepare("UPDATE members SET banned=1 WHERE id=?").bind(target.id).run();await env.DB.prepare("DELETE FROM sessions WHERE member_id=?").bind(target.id).run();}
  else if(action==="unban"){await env.DB.prepare("UPDATE members SET banned=0 WHERE id=?").bind(target.id).run();}
  else if(action==="delete"){await env.DB.prepare("DELETE FROM messages WHERE sender_id=? OR recipient_id=?").bind(target.id,target.id).run();await env.DB.prepare("DELETE FROM sessions WHERE member_id=?").bind(target.id).run();await env.DB.prepare("DELETE FROM members WHERE id=?").bind(target.id).run();}
  else if(action==="chat_lock"){await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES('chat_locked',?)").bind(b.locked?"1":"0").run();}
  else if(action==="transfer"){if(target.id===me.id)return json({error:"اختر عضواً آخر لنقل الملكية إليه"},400);await env.DB.prepare("UPDATE members SET role='crown_prince' WHERE id=?").bind(me.id).run();await env.DB.prepare("UPDATE members SET role='owner' WHERE id=?").bind(target.id).run();}
  else return json({error:"إجراء غير معروف"},400);
  await audit(env,me,"owner_"+action,target.id,JSON.stringify(b));return json({ok:true});
 }
 if(p==="/api/owner/audit"){if(me.role!=="owner")return json({error:"للمالك فقط"},403);const r=await env.DB.prepare("SELECT a.*,m.nickname FROM audit a LEFT JOIN members m ON m.id=a.actor_id ORDER BY a.created_at DESC LIMIT 100").all();return json({events:r.results||[]});}
 if(p==="/api/logout"&&req.method==="POST"){const token=cookieToken(req);await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await hash(token)).run();return json({ok:true});}
 return json({error:"غير موجود"},404);
}
export default {async fetch(request,env){const url=new URL(request.url);if(url.pathname.startsWith("/api/")){try{return await api(request,env)}catch(e){return json({error:"حدث خطأ بالخادم",detail:env.DEBUG?String(e):undefined},500)}}return env.ASSETS.fetch(request)}};
