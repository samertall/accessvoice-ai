export function createSession(respond,{classify=async()=>null,send,onRequest=()=>{}}){
let state={step:"start"},language="en",lastReply="",ready=false,epoch=0,ended=false,queue=Promise.resolve(),turns=0;
const speak=token=>{lastReply=token;send({type:"text",token,last:true,interruptible:true,preemptible:true});};
async function handle(m){
 if(ended)return;
 if(m.type==="setup"){if(ready)return;ready=true;language=m.customParameters?.language==="ar"?"ar":"en";lastReply=language==="ar"?"مرحباً. هذا نظام تجريبي. لا تشارك بيانات شخصية.":"Welcome to AccessVoice. This is a demo. Please use fictional details.";return;}
 if(!ready)return;
 if(m.type==="dtmf"&&["1","2"].includes(m.digit)){
  epoch++;language=m.digit==="2"?"ar":"en";state={step:"start"};const code=language==="ar"?"ar-SA":"en-US";send({type:"language",ttsLanguage:code,transcriptionLanguage:code});speak(language==="ar"?"كيف يمكنني مساعدتك في طلب موعد أو خدمة؟":"How can I help you with a demo appointment or service request?");return;
 }
 if(m.type!=="prompt"||m.last!==true||typeof m.voicePrompt!=="string")return;
 const raw=m.voicePrompt.trim().slice(0,200);if(!raw)return;
 const ticket=epoch; if(++turns>40){ended=true;send({type:"end",handoffData:JSON.stringify({reason:"demo-turn-limit"})});return;}
 const clean=raw.replace(/[.!?،؟]+$/u,"").trim();
 if(/^(repeat|repeat that|كرر|أعد|اعد)$/i.test(clean)){speak(lastReply||"Please repeat your request.");return;}
 let input=clean;
 if(state.step==="start"&&!/^(yes|no|confirm|cancel|نعم|لا|تأكيد|إلغاء)$/i.test(clean)){
 const intent=await classify(clean,language).catch(()=>null);
 if(ticket!==epoch||ended)return;
 const map={appointment:language==="ar"?"حجز موعد":"book appointment",service:language==="ar"?"طلب خدمة":"service request",support:language==="ar"?"مساعدة موظف":"human assistance"};
 if(Object.hasOwn(map,intent))input=map[intent];
 }
 const result=respond(state,input,language);state=result.state;
 if(result.request)onRequest(result.request);speak(result.reply);
}
return {receive(m){if(m.type==="interrupt"){epoch++;return queue;}queue=queue.then(()=>handle(m)).catch(()=>{if(!ended)speak(language==="ar"?"حدث خطأ. حاول مرة أخرى.":"Something went wrong. Please try again.");});return queue;},close(){ended=true;epoch++;}};
}
