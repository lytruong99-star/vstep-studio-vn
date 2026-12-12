(() => {
  'use strict';
  const exams = [...window.VSTEP_EXAMS_B2, ...window.VSTEP_EXAMS_C1];
  const exam = exams.find(e => e.id === new URLSearchParams(location.search).get('exam'));
  const panel = document.querySelector('#panel');
  const notice = document.querySelector('#notice');
  const names = ['Nghe','Đọc','Viết','Nói'];
  const minutes = [40,60,60,12];
  const prefix = 'atelier.timed.v1.';
  const escape = value => String(value ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const link = id => './exam.html?exam=' + encodeURIComponent(id);
  function read(id) {
    try { return JSON.parse(localStorage.getItem(prefix + id)) || []; }
    catch { notice.textContent = 'Không đọc được lịch sử trên thiết bị này.'; return []; }
  }
  let history = exam ? read(exam.id) : [];
  let run = history.at(-1);
  function save() {
    try { localStorage.setItem(prefix + exam.id, JSON.stringify(history)); }
    catch { notice.textContent = 'Bộ nhớ thiết bị chưa lưu được phiên này.'; }
  }
  function groups(e, section) {
    return section === 0 ? e.listening.flatMap(p => p.recordings) : [e.reading].flat();
  }
  function questions(e, section) { return groups(e, section).flatMap(g => g.questions); }
  function key(section, i) { return section + '-' + i; }
  function score(e, attempt, section) {
    const qs = attempt.items?.[section] || questions(e,section);
    return qs.filter((q,i) => attempt.answers[key(section,i)] === q.answer).length + '/' + qs.length;
  }
  const button = (action,label) => '<button class="btn btn-primary" type="button" data-action="'+action+'">'+escape(label)+'</button>';
  function report(e,attempt) {
    const mistakes = [];
    for (const section of [0,1]) (attempt.items?.[section] || questions(e,section)).forEach((q,i) => {
      const pick = attempt.answers[key(section,i)];
      if (pick !== q.answer) mistakes.push('<li><strong>'+escape(q.stem)+'</strong><p>Bạn chọn: '+escape(q.options[pick] ?? 'Bỏ trống')+' · Đáp án: '+escape(q.options[q.answer])+'</p><p>'+escape(q.explainVi)+'</p></li>');
    });
    return '<article class="surface surface-pad"><h3>'+escape(e.code)+' · '+escape(new Date(attempt.finished).toLocaleString('vi-VN'))+'</h3><p>Nghe '+score(e,attempt,0)+' · Đọc '+score(e,attempt,1)+'</p><details><summary>Sổ lỗi sai ('+mistakes.length+')</summary><ol>'+mistakes.join('')+'</ol></details><details><summary>Tự đánh giá Viết và Nói</summary><p>Viết: đối chiếu yêu cầu, bố cục, từ vựng và ngữ pháp. Nói: xem lại độ trôi chảy, phát âm và cách phát triển ý.</p>'+Object.entries(attempt.drafts).map(([id,value])=>'<p><strong>'+names[Number(id[0])]+' '+(Number(id.slice(2))+1)+'</strong><br>'+escape(value)+'</p>').join('')+'<label>Ghi lại điểm cần cải thiện<textarea data-review="'+attempt.finished+'" data-exam="'+escape(e.id)+'">'+escape(attempt.review)+'</textarea></label></details></article>';
  }
  function board() {
    panel.innerHTML = '<h1>Lịch sử thi trên thiết bị</h1>'+exams.map(e=>{
      const list=read(e.id);
      return '<section class="stack-2"><a href="'+link(e.id)+'">'+escape(e.code)+' · '+(list.at(-1) && !list.at(-1).finished?'Tiếp tục':'Mở đề')+'</a>'+list.filter(a=>a.finished).reverse().map(a=>report(e,a)).join('')+'</section>';
    }).join('');
  }
  function objective() {
    let index=0;
    return groups(exam,run.section).map((g,gi)=>{
      const passage = g.passageHtml ? g.passageHtml.replace(/<\/p>/gi,'\n\n').replace(/<[^>]+>/g,' ') : '';
      return '<section class="surface surface-pad stack-3"><h2>'+escape(g.title)+'</h2>'+(run.section===0?button('audio-'+gi,'Nghe đoạn '+(gi+1)):'<p>'+escape(passage)+'</p>')+g.questions.map(q=>{
        const id=key(run.section,index++);
        return '<fieldset><legend>'+index+'. '+escape(q.stem)+'</legend>'+q.options.map((o,i)=>'<label><input type="radio" name="'+id+'" value="'+i+'" '+(run.answers[id]===i?'checked':'')+'> '+escape(o)+'</label>').join('')+'</fieldset>';
      }).join('')+'</section>';
    }).join('');
  }
  function prompts() {
    if (run.section === 2) return [exam.writing.task1,exam.writing.task2].map(t=>t.promptEn);
    const s=exam.speaking;
    return [s.part1.flatMap(t=>[t.topicEn,...t.questions.map(q=>q.q)]).join('\n'),
      [s.part2.situationEn,...s.part2.options.map(o=>o.text)].join('\n'),
      [s.part3.centralTopic,...Object.entries(s.part3.nodes).filter(([k])=>k!=='ownIdea').map(([,v])=>v),'Add your own idea.',...s.part3.followUps.map(q=>q.q)].join('\n')];
  }
  function progress() {
    const section=run.section;
    const total=section<2?questions(exam,section).length:prompts().length;
    const count=Object.entries(section<2?run.answers:run.drafts).filter(([k,v])=>k.startsWith(section+'-') && String(v).trim()).length;
    return count+'/'+total+(section===3?' phần có ghi chú':' đã làm');
  }
  function submit() {
    window.speechSynthesis?.cancel();
    run.deadline=null;
    run.section++;
    if(run.section===4) {
      run.finished=Date.now();
      run.items=[0,1].map(s=>questions(exam,s).map(({stem,options,answer,explainVi})=>({stem,options,answer,explainVi})));
    }
    save(); render(); window.scrollTo(0,0);
  }
  function tick() {
    if(!run?.deadline || run.finished) return;
    const sec=Math.ceil((run.deadline-Date.now())/1000);
    if(sec<=0) { submit(); return; }
    const clock=document.querySelector('#clock');
    if(clock) clock.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
  }
  function render() {
    if(!exam) { board(); return; }
    const complete=questions(exam,0).length===35 && questions(exam,1).length===40 && groups(exam,1).length===4;
    const header='<h1>'+escape(exam.code)+' · Thi có giờ</h1><p>'+(complete?'Đề đủ số câu':'Đề rút gọn')+' · '+questions(exam,0).length+' câu Nghe · '+questions(exam,1).length+' câu Đọc · 2 bài Viết · 3 phần Nói.</p>';
    if(!run || run.finished) {
      panel.innerHTML=header+(run?report(exam,run):'')+button('new',run?'Thi lại':'Tạo lượt thi')+'<a href="./exam.html">Lịch sử thi và sổ lỗi sai</a>'; return;
    }
    const section=run.section;
    if(!run.deadline) {
      panel.innerHTML=header+'<h2>Phần '+(section+1)+'/4 · '+names[section]+'</h2><p>Thời gian '+minutes[section]+' phút. Hết giờ sẽ tự nộp phần này.</p>'+button('start','Bắt đầu phần '+names[section]);return;
    }
    const help=['Giọng đọc tổng hợp phụ thuộc thiết bị và giọng tiếng Anh đã cài.','Chọn một đáp án cho mỗi câu.','Viết trực tiếp vào từng ô.','Trả lời thành tiếng. Bạn có thể ghi chú để tự đánh giá sau khi nộp.'][section];
    panel.innerHTML=header+'<div id="timebar"><strong>'+names[section]+' · <span id="clock"></span></strong> · <span id="progress">'+progress()+'</span></div><p>'+help+'</p>'+(section<2?objective():prompts().map((p,i)=>'<section class="surface surface-pad"><h2>'+names[section]+' '+(i+1)+'</h2><p>'+escape(p)+'</p><label>'+(section===2?'Bài viết':'Ghi chú')+'<textarea data-draft="'+key(section,i)+'">'+escape(run.drafts[key(section,i)])+'</textarea></label></section>').join(''))+button('submit','Nộp phần '+names[section]);
    tick();
  }
  function expired() {
    if(run?.deadline && Date.now() >= run.deadline) {submit(); return true;}
    return false;
  }
  panel.addEventListener('input',event=>{
    const el=event.target;
    if(el.matches('[data-review]')) {
      const list=read(el.dataset.exam);
      const saved=list.find(a=>String(a.finished)===el.dataset.review);
      if(saved) {
        saved.review=el.value;
        try { localStorage.setItem(prefix+el.dataset.exam,JSON.stringify(list)); }
        catch { notice.textContent='Thiết bị chưa lưu được nhận xét.'; }
        if(exam?.id===el.dataset.exam) {history=list;run=list.at(-1);}
      }
      return;
    }
    if(!run?.deadline || expired()) return;
    if(el.matches('input[type=radio]')) run.answers[el.name]=Number(el.value);
    else if(el.matches('[data-draft]')) run.drafts[el.dataset.draft]=el.value;
    else return;
    save(); document.querySelector('#progress').textContent=progress();
  });
  panel.addEventListener('click',event=>{
    const act=event.target.closest('[data-action]')?.dataset.action;
    if(!act || expired()) return;
    if(act==='new') {run={section:0,deadline:null,answers:{},drafts:{}};history.push(run);}
    if(act==='start') run.deadline=Date.now()+minutes[run.section]*60000;
    if(act==='submit') {if(confirm('Nộp phần này và khóa câu trả lời?')) submit();return;}
    if(act.startsWith('audio-')) {
      if(!window.speechSynthesis) {notice.textContent='Trình duyệt này chưa hỗ trợ đọc thành tiếng.';return;}
      speechSynthesis.cancel();
      for(const line of groups(exam,0)[Number(act.slice(6))].lines) {
        const speech=new SpeechSynthesisUtterance(line.en); speech.lang='en-US';speechSynthesis.speak(speech);
      }
      return;
    }
    save();render();
  });
  window.addEventListener('storage',event=>{
    if(exam && event.key===prefix+exam.id){history=read(exam.id);run=history.at(-1);render();}
  });
  document.addEventListener('visibilitychange',tick);
  setInterval(tick,500);
  render();
  if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
