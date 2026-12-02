export function respond(state,input,lang='en'){
const ar=lang==='ar', t=(en,arText)=>ar?arText:en;
const value=String(input).trim(), lower=value.toLowerCase();
if(!value)return {state,reply:t('Please enter a request.','يرجى إدخال طلب.')};
if(/^(cancel|no|إلغاء|لا)$/i.test(value))return {state:{step:'start'},reply:t('Cancelled. How else can I help?','تم الإلغاء. كيف يمكنني مساعدتك؟')};
if(/(human|operator|agent|موظف|دعم بشري)/i.test(value))return {state:{step:'confirm',kind:'support',detail:t('Human assistance','مساعدة موظف')},reply:t('Would you like to create a demo request for human assistance? Say yes to confirm.','هل تريد إنشاء طلب تجريبي لمساعدة موظف؟ قل نعم للتأكيد.')};
if(state.step==='confirm'){
 if(/^(yes|confirm|نعم|تأكيد)$/i.test(value))return {state:{step:'start'},request:{kind:state.kind,detail:state.detail,status:'Pending'},reply:t('Your demo request has been saved. No real service has been booked.','تم حفظ طلبك التجريبي. لم يتم حجز خدمة فعلية.')};
 return {state,reply:t('Please say yes to confirm or no to cancel.','قل نعم للتأكيد أو لا للإلغاء.')};
}
if(state.step==='details')return {state:{...state,step:'confirm',detail:value.slice(0,200)},reply:t('Confirm this demo request: '+value.slice(0,200)+'. Say yes or no.','أكد الطلب التجريبي: '+value.slice(0,200)+'. قل نعم أو لا.')};
if(/(appointment|book|schedule|موعد|حجز)/i.test(lower))return {state:{step:'details',kind:'appointment'},reply:t('What appointment day and time would you prefer? Use fictional details.','ما اليوم والوقت المفضلان للموعد؟ استخدم معلومات تجريبية.')};
if(/(request|issue|report|service|طلب|مشكلة|خدمة)/i.test(lower))return {state:{step:'details',kind:'service'},reply:t('Describe your demo service request without personal information.','صف طلب الخدمة التجريبي دون معلومات شخصية.')};
return {state:{step:'start'},reply:t('I can help create a demo appointment, service request, or human assistance request. Which would you like?','يمكنني إنشاء طلب تجريبي لموعد أو خدمة أو مساعدة موظف. ماذا تريد؟')};
}
export function selfTest(){
let s={step:'start'};let a=respond(s,'book appointment');let b=respond(a.state,'Monday at 10');let c=respond(b.state,'yes');
let d=respond(b.state,'no');let e=respond(s,'موعد','ar');let f=respond(s,'human');let g=respond(f.state,'yes');
return [a.state.step==='details',b.state.step==='confirm',c.request?.kind==='appointment',d.state.step==='start'&&!d.request,e.state.kind==='appointment',g.request?.kind==='support',!respond(s,'yes').request].every(Boolean);
}