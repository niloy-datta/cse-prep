// Official browser-specific bundle, kept outside the Next.js bundler.
const MODEL="onnx-community/Kokoro-82M-v1.0-ONNX";
const BUNDLE="https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js";
const VOICES=new Set(["af_heart","af_bella","bf_emma","am_michael"]);
let modelPromise,latest=0,chain=Promise.resolve(),lastProgress=0;
const status=(message,id=latest)=>self.postMessage({type:"status",id,message});
async function getModel(){
 if(!modelPromise)modelPromise=(async()=>{
  status("Downloading the natural voice model…");
  const {KokoroTTS}=await import(BUNDLE);
  return KokoroTTS.from_pretrained(MODEL,{dtype:"q8",device:"wasm",progress_callback:p=>{
   const now=Date.now();if(now-lastProgress<350)return;lastProgress=now;
   if(p.status==="progress"&&Number.isFinite(p.progress))status("Loading voice model: "+Math.round(p.progress)+"% of "+(p.file?.includes("onnx")?"model weights":"asset"));
  }});
 })().catch(e=>{modelPromise=undefined;throw e;});
 return modelPromise;
}
// Separate options and sentences so long questions are not truncated by the model.
function splitText(text){
 const sentences=text.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
 return sentences.flatMap(sentence=>{
  const words=sentence.split(/\s+/);const chunks=[];let chunk="";
  for(const word of words){if(chunk.length+word.length>240&&chunk){chunks.push(chunk);chunk="";}chunk+=(chunk?" ":"")+word;}
  if(chunk)chunks.push(chunk);return chunks;
 });
}
function encodeWav(parts,sampleRate){
 const gap=Math.round(sampleRate*0.22);const length=parts.reduce((n,p)=>n+p.length,0)+Math.max(0,parts.length-1)*gap;
 const buf=new ArrayBuffer(44+length*2);const d=new DataView(buf);
 function ascii(i,s){for(let j=0;j<s.length;j++)d.setUint8(i+j,s.charCodeAt(j));}
 ascii(0,"RIFF");d.setUint32(4,buf.byteLength-8,true);ascii(8,"WAVE");ascii(12,"fmt ");d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,sampleRate,true);d.setUint32(28,sampleRate*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);ascii(36,"data");d.setUint32(40,length*2,true);
 let offset=44;parts.forEach((part,i)=>{for(const value of part){const v=Math.max(-1,Math.min(1,value));d.setInt16(offset,v<0?v*32768:v*32767,true);offset+=2;}if(i<parts.length-1)offset+=gap*2;});return buf;
}
self.onmessage=({data})=>{
 if(data.type==="cancel"){latest=data.id;return;}
 if(data.type!=="speak"&&data.type!=="prepare")return;
 latest=data.id;
 chain=chain.catch(()=>{}).then(async()=>{
  const {id,text,voice,speed}=data;if(id!==latest)return;
  try{
   const tts=await getModel();if(id!==latest)return;
   if(data.type==="prepare"){status("Natural voice ready. Press Read question to listen.",id);return;}
   const segments=splitText(text);const parts=[];let sampleRate=24000;
   for(let i=0;i<segments.length;i++){
    if(id!==latest)return;
    status("Preparing natural speech ("+(i+1)+"/"+segments.length+")…",id);
    const clip=await tts.generate(segments[i],{voice:VOICES.has(voice)?voice:"af_heart",speed:[0.65,0.85,1,1.15].includes(speed)?speed:1});
    if(id!==latest)return;
    sampleRate=clip.sampling_rate;parts.push(clip.audio);
   }
   if(!parts.length)throw Error("Empty audio");
   const wav=encodeWav(parts,sampleRate);
   self.postMessage({type:"audio",id,wav},[wav]);
  }catch(error){if(id===latest)self.postMessage({type:"error",id,message:String(error?.message||error)});}
 });
};
