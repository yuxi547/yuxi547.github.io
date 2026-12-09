// The replay HTML is sandboxed without allow-same-origin, so its message origin is null.
// Accept sizing messages only from this exact iframe window and only for this protocol.
const replayFrame=document.querySelector('.rsi-article iframe.replay');
window.addEventListener('message',event=>{
 if(!replayFrame||event.source!==replayFrame.contentWindow||event.origin!=='null')return;
 const data=event.data;
 if(!data||data.type!=='hyperplane-replay-height'||typeof data.height!=='number')return;
 const height=data.height;
 if(Number.isFinite(height)&&height>=300&&height<=10000)replayFrame.style.height=Math.ceil(height)+'px';
});
