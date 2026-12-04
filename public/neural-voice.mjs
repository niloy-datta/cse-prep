// Pinned upstream neural synthesis engine; run in a dedicated worker.
const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
const VOICES = new Set(["af_heart","af_bella","bf_emma","am_michael"]);
let modelPromise;
function getModel(){
 if(!modelPromise){modelPromise=(async()=>{
  self.postMessage({type:"status",message:"Loading the natural voice model for the first time…"});
  const {KokoroTTS}=await import("https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm");
  return KokoroTTS.from_pretrained(MODEL,{dtype:"q8",device:"wasm"});
 })().catch(error=>{modelPromise=undefined;throw error;});}
 return modelPromise;
}
let chain=Promise.resolve();let latest=0;
self.onmessage=({data})=>{
 if(data.type==="cancel"){latest=data.id;return;}
 if(data.type!=="speak")return;
 latest=data.id;
 chain=chain.catch(()=>{}).then(async()=>{
  const {id,text,voice,speed}=data;if(id!==latest)return;
  try{
   const tts=await getModel();if(id!==latest)return;
   self.postMessage({type:"status",id,message:"Preparing natural speech…"});
   const audio=await tts.generate(text,{voice:VOICES.has(voice)?voice:"af_heart",speed:[0.65,0.85,1,1.15].includes(speed)?speed:0.85});
   if(id!==latest)return;
   const wav=await audio.toBlob().arrayBuffer();
   self.postMessage({type:"audio",id,wav},[wav]);
  }catch(error){if(id===latest)self.postMessage({type:"error",id,message:String(error?.message||error)});}
 });
};
