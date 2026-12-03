(() => {
  const KEY='ai_portfolio_profiles', $=sel=>document.querySelector(sel), clone=x=>JSON.parse(JSON.stringify(x));
  let profiles; try{profiles=JSON.parse(localStorage.getItem(KEY))||clone(window.PORTFOLIOS)}catch{profiles=clone(window.PORTFOLIOS)}
  if(!profiles.length)profiles=clone(window.PORTFOLIOS);
  let active=profiles[0]?.id, tab='settings';
  const schema=[
    {id:'settings',title:'البيانات الأساسية',path:'settings',fields:[['name','الاسم'],['role','المسمى المهني'],['headline','الجملة التعريفية','area'],['location','الموقع والتوفر'],['availability','حالة التوفر'],['email','البريد الإلكتروني'],['phone','رقم الهاتف'],['whatsapp','واتساب بكود الدولة'],['photo','الصورة الشخصية','image'],['cv','رابط السيرة الذاتية'],['accent','اللون المميز','color'],['linkedin','LinkedIn'],['github','GitHub'],['website','الموقع الشخصي'],['seoTitle','عنوان محركات البحث'],['seoDesc','وصف محركات البحث','area']]},
    {id:'about',title:'النبذة والإنجازات',path:'about',fields:[['intro','النبذة القصيرة','area'],['details','نبذة تفصيلية','area']],list:{path:'about.stats',title:'الأرقام والإنجازات',fields:[['value','الرقم'],['label','الوصف']]}},
    {id:'expertise',title:'مجالات الخبرة',path:'expertise',list:{path:'expertise',fields:[['name','المجال'],['level','النسبة (0–100)','number'],['tools','الأدوات والتقنيات','area'],['description','تفصيل عن هذا التخصص','area']]}},
    {id:'projects',title:'المشاريع',path:'projects',list:{path:'projects',fields:[['title','اسم المشروع'],['category','التصنيف'],['description','وصف مختصر يظهر على البطاقة','area'],['overview','ملخص دراسة الحالة','area'],['client','العميل أو جهة العمل'],['myRole','دوري ومسؤولياتي'],['duration','مدة المشروع'],['problem','المشكلة والتحدي','area'],['solution','الحل وكيف بنيته','area'],['outcomes','النتائج والأرقام (كل نتيجة في سطر)','area'],['impact','الأثر المختصر على البطاقة'],['stack','التقنيات المستخدمة'],['image','صورة الغلاف أو لقطة رئيسية','image'],['video','رابط فيديو YouTube أو Vimeo أو MP4'],['gallery','روابط الصور أو ارفع لقطات متعددة','gallery'],['demo','رابط الموقع أو العرض المباشر'],['code','رابط الكود أو المستودع']]}},
    {id:'experience',title:'الخبرة المهنية',path:'experience',list:{path:'experience',fields:[['role','المسمى الوظيفي'],['company','الشركة'],['period','الفترة'],['description','المسؤوليات والإنجازات','area']]}},
    {id:'research',title:'الأبحاث والمنشورات',path:'research',list:{path:'research',fields:[['title','عنوان البحث'],['venue','المجلة أو المؤتمر والسنة'],['description','ملخص','area'],['url','رابط البحث']]}},
    {id:'services',title:'الخدمات',path:'services',list:{path:'services',fields:[['title','الخدمة'],['description','الوصف','area']]}},
    {id:'education',title:'التعليم والشهادات',path:'education',list:{path:'education',fields:[['degree','الدرجة أو الشهادة'],['school','الجامعة أو الجهة'],['period','الفترة'],['note','تفصيل إضافي']]}},
    {id:'testimonials',title:'آراء الزملاء والعملاء',path:'testimonials',list:{path:'testimonials',fields:[['quote','نص الرأي','area'],['name','الاسم'],['role','المسمى أو جهة العمل']]}},
    {id:'socials',title:'روابط التواصل',path:'socials',list:{path:'socials',fields:[['label','اسم المنصة'],['url','الرابط']]}},
    {id:'labels',title:'عناوين الموقع',path:'labels',fields:Object.keys(window.PORTFOLIOS[0].labels).map(k=>[k,k,'text'])},
    {id:'sections',title:'إظهار الأقسام',path:'sections',fields:Object.keys(window.PORTFOLIOS[0].sections).map(k=>[k,k,'bool'])}
  ];
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const current=()=>profiles.find(x=>x.id===active)||profiles[0];
  const get=(obj,path)=>path.split('.').reduce((o,k)=>o?.[k],obj);
  const toast=msg=>{const t=$('#toast');t.textContent=msg;t.style.opacity=1;clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.style.opacity=0,1500)};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(profiles));localStorage.setItem('ai_portfolio_draft',JSON.stringify(current()));$('#save-state').textContent='تم الحفظ محليًا · '+new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});}catch{$('#save-state').textContent='المساحة المحلية امتلأت؛ استخدم روابط صور عامة';}};
  function render(){
    $('#profiles').innerHTML=profiles.map(p=>`<option value="${esc(p.id)}" ${p.id===active?'selected':''}>${esc(p.settings.name)}</option>`).join('');
    $('#tabs').innerHTML=schema.map(x=>`<button data-tab="${x.id}" class="${x.id===tab?'active':''}">${x.title}</button>`).join('');
    const sc=schema.find(x=>x.id===tab), p=current(); let out=`<h2 class="panel-title">${sc.title}</h2>`;
    const field=(path,f)=>{const [key,label,type='text']=f,val=get(p,path+'.'+key)??'',attr=`data-path="${path+'.'+key}"`;
      if(type==='bool')return `<label class="field bool"><input type="checkbox" ${attr} ${val?'checked':''}>${label}</label>`;
      if(type==='area')return `<label class="field full">${label}<textarea ${attr}>${esc(val)}</textarea></label>`;
      if(type==='color')return `<label class="field color">${label}<input type="color" ${attr} value="${esc(val||'#a7f36b')}"></label>`;
      if(type==='image')return `<label class="field full">${label}<input ${attr} value="${esc(val)}" placeholder="رابط صورة أو ارفعها من جهازك"><input type="file" accept="image/*" data-upload="${path+'.'+key}"><small>يتم تصغير الصورة تلقائيًا قبل حفظها.</small></label>`;
      if(type==='gallery')return `<label class="field full">${label}<textarea ${attr} placeholder="رابط عام واحد في كل سطر">${esc(val)}</textarea><input type="file" accept="image/*" multiple data-upload="${path+'.'+key}"><small>اختر صورًا من جهازك أو اكتب روابط عامة، كل رابط في سطر.</small></label>`;
      return `<label class="field ${type==='number'?'':''}">${label}<input type="${type==='number'?'number':'text'}" ${attr} value="${esc(val)}"></label>`;};
    if(sc.fields)out+=`<div class="fields">${sc.fields.map(f=>field(sc.path,f)).join('')}</div>`;
    if(sc.list){const list=get(p,sc.list.path)||[];out+=`<h3>${sc.list.title||sc.title}</h3>${list.map((item,i)=>`<div class="item"><div class="item-title"><span>عنصر ${i+1}</span><div class="item-actions"><button data-action="up" data-index="${i}">↑</button><button data-action="down" data-index="${i}">↓</button><button class="danger" data-action="remove" data-index="${i}">حذف</button></div></div><div class="item-fields">${sc.list.fields.map(f=>field(sc.list.path+'.'+i,f)).join('')}</div></div>`).join('')}<button class="primary add-row" data-action="add">+ إضافة عنصر</button>`;}
    $('#panel').innerHTML=out;
  }
  $('#profiles').onchange=ev=>{active=ev.target.value;render()};
  $('#tabs').onclick=ev=>{const b=ev.target.closest('[data-tab]');if(b){tab=b.dataset.tab;render()}};
  $('#panel').addEventListener('input',ev=>{const el=ev.target;if(!el.dataset.path)return;const keys=el.dataset.path.split('.'),prop=keys.pop(),obj=keys.reduce((o,k)=>o[k],current());obj[prop]=el.type==='checkbox'?el.checked:el.type==='number'?Number(el.value):el.value;save()});
  $('#panel').addEventListener('change',ev=>{const input=ev.target;if(!input.dataset.upload||!input.files?.length)return;const path=input.dataset.upload,isGallery=path.endsWith('.gallery'),files=[...input.files];const resized=files.map(file=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>{const scale=Math.min(1,1600/image.width),canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.76));URL.revokeObjectURL(image.src)};image.onerror=reject;image.src=URL.createObjectURL(file)}));Promise.all(resized).then(urls=>{const keys=path.split('.'),prop=keys.pop(),obj=keys.reduce((o,k)=>o[k],current());obj[prop]=isGallery?[obj[prop],...urls].filter(Boolean).join('\n'):urls[0];save();render();toast('تمت إضافة الصورة')}).catch(()=>toast('تعذر تحميل الصورة'));});
  $('#panel').onclick=ev=>{const b=ev.target.closest('[data-action]');if(!b)return;const sc=schema.find(x=>x.id===tab),arr=get(current(),sc.list.path),i=Number(b.dataset.index);if(b.dataset.action==='add'){const item={};sc.list.fields.forEach(f=>item[f[0]]=f[2]==='number'?0:f[2]==='bool'?false:'');arr.push(item)}if(b.dataset.action==='remove')arr.splice(i,1);if(b.dataset.action==='up'&&i>0)[arr[i-1],arr[i]]=[arr[i],arr[i-1]];if(b.dataset.action==='down'&&i<arr.length-1)[arr[i+1],arr[i]]=[arr[i],arr[i+1]];save();render()};
  $('#add-profile').onclick=()=>{const base=clone(profiles[0]);base.id='profile-'+Date.now();base.settings.name='اسم المهندس الجديد';base.settings.email='';base.settings.photo='';base.projects=[];base.experience=[];base.research=[];base.testimonials=[];base.socials=[];profiles.push(base);active=base.id;save();render();toast('تم إنشاء ملف جديد')};
  $('#delete-profile').onclick=()=>{if(profiles.length<2)return toast('يجب الاحتفاظ بملف واحد على الأقل');if(!confirm('حذف الملف الشخصي الحالي؟'))return;profiles=profiles.filter(x=>x.id!==active);active=profiles[0].id;save();render()};
  $('#preview').onclick=()=>{localStorage.setItem('ai_portfolio_draft',JSON.stringify(current()));window.open('index.html?preview=1','_blank')};
  $('#export').onclick=()=>{const js='window.PORTFOLIOS = '+JSON.stringify(profiles,null,2)+';\n';const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([js],{type:'text/javascript'}));a.download='data.js';a.click();URL.revokeObjectURL(a.href);toast('تم تنزيل data.js')};
  $('#import').onchange=async ev=>{const file=ev.target.files[0];if(!file)return;try{const txt=await file.text();let data;try{data=JSON.parse(txt)}catch{const match=txt.match(/window\.PORTFOLIOS\s*=\s*([\s\S]*?);?\s*$/);if(!match)throw 0;data=JSON.parse(match[1].replace(/;\s*$/,''))}if(!Array.isArray(data)||!data.length)throw 0;profiles=data;active=data[0].id;save();render();toast('تم استيراد البيانات')}catch{toast('تعذر قراءة الملف؛ استخدم data.js صالحًا أو JSON')}ev.target.value=''};
  render();save();
})();
