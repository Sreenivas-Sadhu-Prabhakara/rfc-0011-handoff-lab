import {createState,act,overlapExample,worksheet} from './core.mjs';
const $=id=>document.getElementById(id);
let state=createState(),history=['Start: connections A and B are established and ready.'];
const names={ready:'Ready for a user request',queued:'User output page: request queued',prepared:'Network working slot: message prepared',sending:'Handler: sending message', 'waiting-rfnm':'Sending finished: waiting for RFNM'};
function add(parent,tag,text,className){const el=document.createElement(tag);el.textContent=text;if(className)el.className=className;parent.append(el);return el;}
function render(){
  $('stages').replaceChildren();
  for(const [id,c] of Object.entries(state.connections)){const card=add($('stages'),'div','','card');add(card,'h3',`Connection ${id}`);add(card,'p',names[c.phase]);if(c.message)add(card,'p',`Label: ${c.message}`);}
  const card=add($('stages'),'div','','card');add(card,'h3','Shared processing resources');add(card,'p',`Network working output: ${state.working?`prepared for ${state.working.connection}`:'free'}`);add(card,'p',`Handler output: ${state.handler?`sending ${state.handler.connection}`:'free'}`);
  $('status').textContent=`${state.completed} completed send(s). ${Object.values(state.connections).filter(c=>c.phase==='waiting-rfnm').length} connection(s) awaiting RFNM.`;
  $('trace').replaceChildren();history.slice(-50).forEach(s=>add($('trace'),'li',s));
}
document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{
  try{const {action,connection}=button.dataset;state=act(state,action,connection,$('message').value);history.push(`${button.textContent}: accepted.`);$('error').textContent='';render();}
  catch(e){$('error').textContent=e.message;}
}));
$('reset').addEventListener('click',()=>{state=createState();history=['Reset: both connections ready.'];$('error').textContent='';render();});
$('example').addEventListener('click',()=>{state=overlapExample();history=['Example: queue A and B; prepare A; give A to Handler; prepare B. A is sending while B is prepared.'];$('error').textContent='';render();});
$('download').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([worksheet(state,history)],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='gordo-handoff.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});render();
