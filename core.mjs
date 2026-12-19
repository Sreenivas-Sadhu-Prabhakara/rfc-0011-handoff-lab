export function createState() {
  return {connections:{A:{phase:'ready',message:''},B:{phase:'ready',message:''}},working:null,handler:null,completed:0};
}
export function act(state, action, connection, message='') {
  const s=structuredClone(state);
  if (['request','prepare','rfnm'].includes(action) && !['A','B'].includes(connection)) throw new Error('Choose connection A or B.');
  const c=s.connections[connection];
  if (action==='request') {
    if(c.phase!=='ready') throw new Error(`Connection ${connection} must finish its current request and receive RFNM before sending again.`);
    if(typeof message!=='string' || !message.trim() || message.trim().length>80) throw new Error('Enter a message label of 1–80 characters.');
    c.phase='queued';c.message=message.trim();
  } else if(action==='prepare') {
    if(s.working) throw new Error('The working output slot is occupied. Give it to the Handler first.');
    if(c.phase!=='queued') throw new Error(`Connection ${connection} has no queued user request to prepare.`);
    s.working={connection,message:c.message};c.phase='prepared';
  } else if(action==='dispatch') {
    if(!s.working) throw new Error('Prepare a message in the working output slot first.');
    if(s.handler) throw new Error('The Handler is still sending. The prepared message must wait.');
    s.handler=s.working;s.working=null;s.connections[s.handler.connection].phase='sending';
  } else if(action==='complete') {
    if(!s.handler) throw new Error('The Handler has no message to complete.');
    s.connections[s.handler.connection].phase='waiting-rfnm';s.handler=null;s.completed++;
  } else if(action==='rfnm') {
    if(c.phase!=='waiting-rfnm') throw new Error(`Connection ${connection} is not waiting for RFNM. In this model, finish sending before delivering it.`);
    c.phase='ready';c.message='';
  } else throw new Error('Unknown action.');
  return s;
}
export function overlapExample() {
  let s=createState();
  for(const [action,connection,message] of [['request','A','Message A'],['request','B','Message B'],['prepare','A'],['dispatch'],['prepare','B']])s=act(s,action,connection,message);
  return s;
}
export function worksheet(state, history=[]) {
  return ['GORDO Handoff Lab — original teaching model',...Object.entries(state.connections).map(([id,c])=>`${id}: ${c.phase}; label: ${c.message||'(none)'}`),`Working slot: ${state.working?.connection||'free'}`,`Handler: ${state.handler?.connection||'free'}`,`Completed sends: ${state.completed}`,'',...history,'','Manual two-connection model; RFNM delivery follows simulated Handler completion. No timing or packet encoding.', 'RFC 11 status UNKNOWN; obsoleted by RFC 33. https://www.rfc-editor.org/rfc/rfc11.txt'].join('\n');
}
