import twilio from 'twilio';
export default async function handler(req,res){
const base=process.env.PUBLIC_BASE_URL?.replace(/\/$/,'');const token=process.env.TWILIO_AUTH_TOKEN;
if(req.method!=='POST')return res.status(405).send('POST required');
if(!base||!token)return res.status(503).send('Voice setup incomplete');
const params=typeof req.body==='string'?Object.fromEntries(new URLSearchParams(req.body)):req.body||{};
if(!twilio.validateRequest(token,String(req.headers['x-twilio-signature']||''),base+'/api/voice',params))return res.status(403).send('Forbidden');
const response=new twilio.twiml.VoiceResponse();
response.connect().conversationRelay({url:base.replace(/^https:/,'wss:')+'/api/relay',welcomeGreeting:'Welcome to AccessVoice. This is an AI assisted demo. Use fictional details only. Press 1 for English or 2 for Arabic. How can I help?',language:'en-US',dtmfDetection:true,interruptible:'any'}).language({code:'ar-SA'});
res.setHeader('Content-Type','text/xml');return res.status(200).send(response.toString());
}