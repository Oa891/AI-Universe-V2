
/* AI UNIVERSE V2
   Local Educational Assistant
*/

// KNOWLEDGE BASE

const knowledge = [
 {
  keys:["ما هو ai","الذكاء الاصطناعي","artificial intelligence"],
  answer:"Artificial Intelligence هو مجال من علوم الكمبيوتر يهدف إلى تطوير أنظمة تستطيع أداء مهام تتطلب عادةً قدرات ذهنية بشرية، مثل التعلم والاستنتاج وفهم اللغة."
 },
 {
  keys:["ما هو ml","تعلم الآلة","machine learning"],
  answer:"Machine Learning هو فرع من الذكاء الاصطناعي يسمح للأنظمة بالتعلم من البيانات واكتشاف الأنماط وتحسين أدائها."
 },
 {
  keys:["ما هو dl","التعلم العميق","deep learning"],
  answer:"Deep Learning هو فرع من Machine Learning يعتمد على الشبكات العصبية الاصطناعية متعددة الطبقات."
 },
 {
  keys:["generative ai","genai","الذكاء التوليدي","الذكاء الاصطناعي التوليدي"],
  answer:"Generative AI هو مجال يركز على إنشاء محتوى جديد مثل النصوص والصور والأصوات والأكواد."
 },
 {
  keys:["الفرق بين ai و ml","الفرق بين ml و dl","الفرق بين"],
  answer:"AI هو المجال الأوسع، وMachine Learning فرع منه، وDeep Learning فرع من Machine Learning. أما Generative AI فيركز على إنشاء محتوى جديد."
 },
 {
  keys:["أنواع تعلم الآلة","انواع تعلم الآلة","supervised learning"],
  answer:"الأنواع الأساسية هي Supervised Learning وUnsupervised Learning وReinforcement Learning."
 },
 {
  keys:["الشبكات العصبية","neural network"],
  answer:"الشبكات العصبية نماذج حاسوبية تتكون من وحدات مترابطة وطبقات تساعد على معالجة البيانات واكتشاف الأنماط."
 },
 {
  keys:["استخدامات","أمثلة","امثلة"],
  answer:"من الاستخدامات: تحليل الصور، الترجمة الآلية، أنظمة التوصيات، إنشاء النصوص والصور، وتحليل البيانات."
 },
 {
  keys:["الهيكل التسلسلي","التسلسل","الترتيب"],
  answer:"يمكن تبسيط العلاقة هكذا: AI يحتوي على ML، وML يحتوي على DL، وكثير من تطبيقات GenAI تعتمد على DL. لكن GenAI ليس فرعاً محصوراً في DL."
 },
 {
  keys:["ما هو agi","agi"],
  answer:"AGI هو مفهوم الذكاء الاصطناعي العام، الذي يُفترض أن يستطيع التعامل مع مجموعة واسعة من المهام المعرفية. لم يتحقق حتى الآن."
 }
];

// LOCAL ASSISTANT

function normalize(text) {
 return text
  .toLowerCase()
  .replace(/[؟?!.,،؛:]/g," ")
  .replace(/\s+/g," ")
  .trim();
}

function localAnswer(question) {
 const q=normalize(question);

 for(const item of knowledge) {
  if(item.keys.some(key=>q.includes(normalize(key)))) {
   return item.answer;
  }
 }

 return "لم أجد إجابة دقيقة في قاعدة المعرفة المحلية. حاول صياغة السؤال بشكل أوضح، أو اسأل عن AI أو ML أو DL أو Generative AI.";
}

// CHAT

function addMessage(text,type) {
 const box=document.getElementById("messages");
 const message=document.createElement("div");

 message.className="message "+type;
 message.textContent=text;

 box.appendChild(message);
 box.scrollTop=box.scrollHeight;
}

async function sendMessage() {
 const input=document.getElementById("chatInput");
 const question=input.value.trim();

 if(!question)return;

 input.value="";
 addMessage(question,"user");

 const status=document.getElementById("chatStatus");

 status.textContent="جاري البحث عن الإجابة...";

 // Try secure AI backend first.
 // If unavailable, use local knowledge.

 try {
  const response=await fetch("/api/chat",{
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({message:question})
  });

  if(!response.ok)throw new Error("AI unavailable");

  const data=await response.json();

  if(!data.answer)throw new Error("Empty answer");

  addMessage(data.answer,"bot");
  status.textContent="متصل بالمساعد الذكي.";

 } catch(error) {
  addMessage(localAnswer(question),"bot");
  status.textContent="المساعد المحلي يعمل حالياً. الذكاء الاصطناعي الخارجي غير متصل.";
 }
}

// QUIZ

const questions=[
 {
  q:"هل يعتبر Machine Learning فرعاً من Artificial Intelligence؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! تعلم الآلة أحد فروع الذكاء الاصطناعي."
 },
 {
  q:"هل Deep Learning فرع من Machine Learning؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! التعلم العميق أحد فروع تعلم الآلة."
 },
 {
  q:"هل AI هو المجال الأوسع في الهيكل؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! الذكاء الاصطناعي هو المجال الأوسع."
 },
 {
  q:"هل Generative AI يستطيع إنشاء صور ونصوص؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! يستطيع إنشاء أنواع مختلفة من المحتوى."
 },
 {
  q:"هل Supervised Learning يعتمد على بيانات مصنفة؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! يعتمد على بيانات تحتوي على أمثلة وإجابات معروفة."
 },
 {
  q:"هل الشبكات العصبية تستخدم في Deep Learning؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! الشبكات العصبية متعددة الطبقات أساس مهم للتعلم العميق."
 },
 {
  q:"هل كل تطبيقات AI تستخدم Deep Learning؟",
  a:["صح","غلط"],
  c:1,
  e:"غلط! توجد طرق كثيرة للذكاء الاصطناعي لا تستخدم التعلم العميق."
 },
 {
  q:"هل Reinforcement Learning يعتمد على المكافآت؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! يتعلم النظام من نتائج أفعاله والتغذية الراجعة."
 },
 {
  q:"هل Generative AI هو نفس Deep Learning تماماً؟",
  a:["صح","غلط"],
  c:1,
  e:"غلط! هما مفهومان مختلفان، وكثير من تطبيقات GenAI تستخدم DL."
 },
 {
  q:"هل حماية البيانات من تحديات الذكاء الاصطناعي؟",
  a:["صح","غلط"],
  c:0,
  e:"صحيح! الخصوصية وحماية البيانات من أهم التحديات."
 }
];

let current=0;
let score=0;
let answered=false;

function renderQuestion() {
 answered=false;

 const item=questions[current];

 document.getElementById("quizCount").textContent=
  "السؤال "+(current+1)+" من "+questions.length;

 document.getElementById("question").textContent=item.q;

 document.getElementById("feedback").textContent="";
 document.getElementById("result").textContent="";

 document.getElementById("nextBtn").hidden=true;

 document.getElementById("progressBar").style.width=
  (current/questions.length*100)+"%";

 const answers=document.getElementById("answers");
 answers.innerHTML="";

 item.a.forEach((answer,index)=>{
  const button=document.createElement("button");

  button.className="answer";
  button.textContent=answer;

  button.onclick=()=>checkAnswer(index);

  answers.appendChild(button);
 });
}

function checkAnswer(index) {
 if(answered)return;

 answered=true;

 const item=questions[current];
 const feedback=document.getElementById("feedback");

 if(index===item.c) {
  score++;

  feedback.style.color="#43e4a2";
  feedback.textContent="✓ إجابة صحيحة! "+item.e;

 } else {
  feedback.style.color="#ff9292";
  feedback.textContent="✗ إجابة خاطئة. "+item.e;
 }

 document.querySelectorAll(".answer").forEach((button,i)=>{
  button.disabled=true;

  if(i===item.c) {
   button.style.borderColor="#43e4a2";
  }
 });

 document.getElementById("nextBtn").hidden=false;
}

function nextQuestion() {
 current++;

 if(current>=questions.length) {
  showResult();
  return;
 }

 renderQuestion();
}

function showResult() {
 document.getElementById("question").textContent="انتهى الاختبار! 🎉";

 document.getElementById("answers").innerHTML="";
 document.getElementById("feedback").textContent="";
 document.getElementById("nextBtn").hidden=true;

 document.getElementById("progressBar").style.width="100%";

 const percent=Math.round(score/questions.length*100);

 document.getElementById("quizCount").textContent="النتيجة النهائية";

 let message="";

 if(percent>=80) {
  message="ممتاز! أداء رائع 👑";
 } else if(percent>=50) {
  message="جيد جداً! واصل التعلم 🚀";
 } else {
  message="حاول مرة أخرى وستتحسن 💡";
 }

 document.getElementById("result").textContent=
  "نتيجتك: "+score+" من "+questions.length+
  " ("+percent+"%) - "+message;
}

function restartQuiz() {
 current=0;
 score=0;
 renderQuestion();
}

// START QUIZ ONLY ON ASSISTANT PAGE

if(document.getElementById("question")) {
 renderQuestion();
                                  }
    
