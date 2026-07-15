const FALLBACK_MODELS = [
  {id:"anthropic/claude-3.5-sonnet",name:"Claude 3.5 Sonnet",context_length:200000,pricing:{prompt:"0.000003",completion:"0.000015"}},
  {id:"anthropic/claude-3.5-haiku",name:"Claude 3.5 Haiku",context_length:200000,pricing:{prompt:"0.0000008",completion:"0.000004"}},
  {id:"anthropic/claude-3-opus",name:"Claude 3 Opus",context_length:200000,pricing:{prompt:"0.000015",completion:"0.000075"}},
  {id:"anthropic/claude-3-haiku",name:"Claude 3 Haiku",context_length:200000,pricing:{prompt:"0.00000025",completion:"0.00000125"}},
  {id:"openai/gpt-4o",name:"GPT-4o",context_length:128000,pricing:{prompt:"0.0000025",completion:"0.00001"}},
  {id:"openai/gpt-4o-mini",name:"GPT-4o Mini",context_length:128000,pricing:{prompt:"0.00000015",completion:"0.0000006"}},
  {id:"openai/o1",name:"o1",context_length:200000,pricing:{prompt:"0.000015",completion:"0.00006"}},
  {id:"openai/o1-mini",name:"o1 Mini",context_length:128000,pricing:{prompt:"0.000003",completion:"0.000012"}},
  {id:"openai/o3-mini",name:"o3 Mini",context_length:200000,pricing:{prompt:"0.0000011",completion:"0.0000044"}},
  {id:"openai/gpt-4-turbo",name:"GPT-4 Turbo",context_length:128000,pricing:{prompt:"0.00001",completion:"0.00003"}},
  {id:"google/gemini-2.0-flash",name:"Gemini 2.0 Flash",context_length:1000000,pricing:{prompt:"0.0000001",completion:"0.0000004"}},
  {id:"google/gemini-2.0-pro",name:"Gemini 2.0 Pro",context_length:2000000,pricing:{prompt:"0.000002",completion:"0.000005"}},
  {id:"google/gemini-1.5-pro",name:"Gemini 1.5 Pro",context_length:2000000,pricing:{prompt:"0.00000125",completion:"0.000005"}},
  {id:"google/gemini-1.5-flash",name:"Gemini 1.5 Flash",context_length:1000000,pricing:{prompt:"0.000000075",completion:"0.0000003"}},
  {id:"deepseek/deepseek-chat",name:"DeepSeek V3",context_length:128000,pricing:{prompt:"0.00000014",completion:"0.00000028"}},
  {id:"deepseek/deepseek-coder",name:"DeepSeek Coder V2",context_length:128000,pricing:{prompt:"0.00000014",completion:"0.00000028"}},
  {id:"deepseek/deepseek-r1",name:"DeepSeek R1",context_length:128000,pricing:{prompt:"0.00000055",completion:"0.00000219"}},
  {id:"qwen/qwen-2.5-72b-instruct",name:"Qwen 2.5 72B",context_length:131072,pricing:{prompt:"0.00000036",completion:"0.0000004"}},
  {id:"qwen/qwen-2.5-32b-instruct",name:"Qwen 2.5 32B",context_length:128000,pricing:{prompt:"0.0000002",completion:"0.0000002"}},
  {id:"mistralai/mistral-large",name:"Mistral Large 2",context_length:128000,pricing:{prompt:"0.000002",completion:"0.000006"}},
  {id:"mistralai/mistral-small",name:"Mistral Small 3",context_length:128000,pricing:{prompt:"0.0000002",completion:"0.0000006"}},
  {id:"meta-llama/llama-3.1-405b",name:"Llama 3.1 405B",context_length:131072,pricing:{prompt:"0.000002",completion:"0.000002"}},
  {id:"meta-llama/llama-3.1-70b",name:"Llama 3.1 70B",context_length:131072,pricing:{prompt:"0.0000004",completion:"0.0000004"}},
  {id:"meta-llama/llama-3.1-8b",name:"Llama 3.1 8B",context_length:131072,pricing:{prompt:"0.00000002",completion:"0.00000003"}},
  {id:"cohere/command-r-plus",name:"Command R+",context_length:128000,pricing:{prompt:"0.0000025",completion:"0.00001"}},
  {id:"cohere/command-r",name:"Command R",context_length:128000,pricing:{prompt:"0.00000015",completion:"0.0000006"}},
  {id:"nousresearch/hermes-3-llama-3.1-405b",name:"Hermes 3 405B",context_length:131072,pricing:{prompt:"0.000001",completion:"0.000001"}}
]

let modelsData=[]
let filter='all'
let sortKey='cost'
let sortDir='asc'


window.addEventListener('DOMContentLoaded',()=>{lucide.createIcons();fetchOpenRouterData()})

function toggleSimulator(){
  const a=document.getElementById('sim-active').checked
  const e=document.getElementById('sim-controls')
  e.classList.toggle('opacity-40',!a)
  e.classList.toggle('pointer-events-none',!a)
  calculateCosts()
}

async function fetchOpenRouterData(){
  const s=document.getElementById('data-status')
  s.innerHTML='<span class="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span> Fetching...'
  s.className='text-[10px] bg-blue-950/40 text-blue-400 border border-blue-800/60 px-2 py-1 rounded-full flex items-center gap-1.5'
  try{
    const r=await fetch('https://openrouter.ai/api/v1/models',{headers:{'HTTP-Referer':location.href}})
    if(!r.ok)throw Error('HTTP '+r.status)
    const j=await r.json()
    if(!j||!Array.isArray(j.data))throw Error('bad shape')
    modelsData=j.data.map(m=>({id:m.id,name:m.name||m.id.split('/').pop(),context_length:m.context_length||0,pricing:{prompt:m.pricing?.prompt||"0",completion:m.pricing?.completion||"0"}}))
    s.innerHTML='<span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Live API'
    s.className='text-[10px] bg-emerald-950/40 text-emerald-400 border border-emerald-800/60 px-2 py-1 rounded-full flex items-center gap-1.5'
  }catch(e){
    console.warn('API fallback:',e)
    modelsData=JSON.parse(JSON.stringify(FALLBACK_MODELS))
    s.innerHTML='<span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span> Offline data'
    s.className='text-[10px] bg-amber-950/40 text-amber-400 border border-amber-800/60 px-2 py-1 rounded-full flex items-center gap-1.5'
  }
  calculateCosts()
}

function setFilter(f){
  filter=f
  expandedModelId=null
  document.querySelectorAll('[id^="flt-"]').forEach(el=>{
    const p=el.id.replace('flt-','')
    el.className=p===f
      ?'px-2.5 py-1 rounded-lg text-[10px] font-medium border border-neutral-200 bg-neutral-100 text-black transition active:scale-95'
      :'px-2.5 py-1 rounded-lg text-[10px] font-medium border border-dark-700/60 text-neutral-400 hover:border-dark-600 transition active:scale-95'
  })
  calculateCosts()
}

function setSort(key){
  if(sortKey===key){sortDir=sortDir==='asc'?'desc':'asc'}
  else{sortKey=key;sortDir=key==='cost'?'asc':'desc'}
  document.getElementById('ico-ctx').textContent=sortKey==='context'?(sortDir==='asc'?'↑':'↓'):''
  document.getElementById('ico-cost').textContent=sortKey==='cost'?(sortDir==='asc'?'↑':'↓'):''
  calculateCosts()
}

function fmt(n){return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(0)+'K':String(n)}

let expandedModelId=null

function toggleDetail(model, tr){
  if(expandedModelId===model.id){
    const detail=document.querySelector('.detail-row')
    if(detail){detail.classList.remove('open');setTimeout(()=>detail.remove(),350)}
    tr.classList.remove('expanded')
    expandedModelId=null
    return
  }
  document.querySelectorAll('.detail-row').forEach(el=>el.remove())
  document.querySelectorAll('.expanded').forEach(el=>el.classList.remove('expanded'))
  expandedModelId=model.id
  tr.classList.add('expanded')
  const detail=document.createElement('tr')
  detail.className='detail-row'
  detail.innerHTML='<td colspan="8"><div class="detail-inner"><div class="detail-content"></div></div></td>'
  tr.after(detail)
  requestAnimationFrame(()=>{
    const container=detail.querySelector('.detail-content')
    const pR=+model.pricing.prompt||0,cR=+model.pricing.completion||0
    const sim=document.getElementById('sim-active').checked
    let inp=0,outCost=0,oom=false
    const cache=+document.getElementById('param-cache').value||0
    const prompt=+document.getElementById('param-input').value||0
    const output=+document.getElementById('param-output').value||0
    const turns=+document.getElementById('sim-turns').value||10
    const growth=+document.getElementById('sim-growth').value||0
    const simOut=+document.getElementById('sim-output').value||0
    if(!sim){
      const total=cache+prompt
      if(total>model.context_length)oom=true
      inp=total*pR;outCost=output*cR
    }else{
      let ctx=cache
      for(let t=1;t<=turns;t++){ctx+=growth;if(ctx>model.context_length)oom=true;inp+=ctx*pR;outCost+=simOut*cR;ctx+=simOut}
    }
    const single=inp+outCost
    const requests=+document.getElementById('param-requests').value||1
    const rpm=+document.getElementById('param-rpm').value||1
    const scaled=single*requests

    const costTotal=inp+outCost
    const inpPct=costTotal>0?(inp/costTotal*100):0
    const donut=costTotal>0?`conic-gradient(#10b981 0% ${inpPct}%, #6b7280 ${inpPct}% 100%)`:'#262626'

    const totalTokens=cache+prompt+output
    const cPct=totalTokens>0?(cache/totalTokens*100):0
    const pPct=totalTokens>0?(prompt/totalTokens*100):0
    const oPct=totalTokens>0?(output/totalTokens*100):0

    const ctxPct=Math.min((cache+prompt)/model.context_length*100,100)

    container.innerHTML=
      '<div class="flex items-start gap-6 px-5 py-4 bg-dark-950/30 border-t border-dark-800/40">'+
        '<div class="flex items-center gap-4 flex-shrink-0">'+
          '<div class="donut" style="background:'+donut+'"><div class="donut-hole flex items-center justify-center text-[10px] font-mono '+(oom||outCost===0?'text-neutral-500':'text-emerald-400')+'">'+(costTotal>0?'$'+single.toFixed(4):'$0')+'</div></div>'+
          '<div class="text-[10px] space-y-1"><div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-emerald-500"></span><span class="text-neutral-400">Input</span><span class="font-mono text-neutral-300">$'+(inp).toFixed(4)+'</span></div><div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-neutral-500"></span><span class="text-neutral-400">Output</span><span class="font-mono text-neutral-300">$'+(outCost).toFixed(4)+'</span></div></div>'+
        '</div>'+
        '<div class="flex-1 min-w-0 space-y-2">'+
          '<div class="flex items-center justify-between text-[10px]"><span class="text-neutral-400">Token composition</span><span class="font-mono text-neutral-500">'+fmt(totalTokens)+' total</span></div>'+
          '<div class="w-full h-2 bg-dark-800/60 rounded-full overflow-hidden flex">'+
            '<div class="h-full bg-blue-500/50 rounded-l-full" style="width:'+cPct+'%"></div>'+
            '<div class="h-full bg-purple-500/50" style="width:'+pPct+'%"></div>'+
            '<div class="h-full bg-amber-500/50 rounded-r-full" style="width:'+oPct+'%"></div>'+
          '</div>'+
          '<div class="flex gap-4 text-[9px]">'+
            '<span class="flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-blue-500/70"></span>Cached <strong class="font-mono text-neutral-400">'+fmt(cache)+'</strong></span>'+
            '<span class="flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-purple-500/70"></span>Prompt <strong class="font-mono text-neutral-400">'+fmt(prompt)+'</strong></span>'+
            '<span class="flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-amber-500/70"></span>Output <strong class="font-mono text-neutral-400">'+fmt(output)+'</strong></span>'+
          '</div>'+
        '</div>'+
        '<div class="flex-shrink-0 grid grid-cols-3 gap-1.5">'+
          '<div class="bg-dark-900/80 rounded-lg px-2 py-1.5 border border-dark-800/40 text-center"><div class="text-[8px] text-neutral-500">$/1M in</div><div class="font-mono text-[11px] text-neutral-200 font-bold">$'+(pR*1e6).toFixed(2)+'</div></div>'+
          '<div class="bg-dark-900/80 rounded-lg px-2 py-1.5 border border-dark-800/40 text-center"><div class="text-[8px] text-neutral-500">$/1M out</div><div class="font-mono text-[11px] text-neutral-200 font-bold">$'+(cR*1e6).toFixed(2)+'</div></div>'+
          '<div class="bg-dark-900/80 rounded-lg px-2 py-1.5 border border-dark-800/40 text-center"><div class="text-[8px] text-neutral-500">Context</div><div class="font-mono text-[11px] '+(oom?'text-red-400':'text-neutral-200')+' font-bold">'+(model.context_length>=1e6?(model.context_length/1e6).toFixed(1)+'M':(model.context_length/1e3).toFixed(0)+'K')+'</div></div>'+
          '<div class="bg-dark-900/80 rounded-lg px-2 py-1.5 border border-dark-800/40 text-center"><div class="text-[8px] text-neutral-500">Usage</div><div class="font-mono text-[11px] '+(oom?'text-red-400':'text-emerald-400')+' font-bold">'+ctxPct.toFixed(0)+'%</div></div>'+
          '<div class="bg-dark-900/80 rounded-lg px-2 py-1.5 border border-dark-800/40 text-center"><div class="text-[8px] text-neutral-500">/ min</div><div class="font-mono text-[11px] text-neutral-200 font-bold">$'+(single*rpm).toFixed(4)+'</div></div>'+
          '<div class="bg-dark-900/80 rounded-lg px-2 py-1.5 border border-dark-800/40 text-center"><div class="text-[8px] text-neutral-500">/ hour</div><div class="font-mono text-[11px] text-neutral-300 font-bold">$'+(single*rpm*60).toFixed(4)+'</div></div>'+
        '</div>'+
      '</div>'
    detail.classList.add('open')
  })
}

function calculateCosts(){
  const cache=+document.getElementById('param-cache').value||0
  const prompt=+document.getElementById('param-input').value||0
  const output=+document.getElementById('param-output').value||0
  const requests=+document.getElementById('param-requests').value||1
  const sim=document.getElementById('sim-active').checked
  const turns=+document.getElementById('sim-turns').value||10
  const growth=+document.getElementById('sim-growth').value||0
  const simOut=+document.getElementById('sim-output').value||0
  const rpm=+document.getElementById('param-rpm').value||1
  const q=document.getElementById('search-model').value.toLowerCase()
  const ctxMin=+document.querySelector('input[name="ctx"]:checked').value||0

  document.getElementById('lbl-cache').textContent=fmt(cache)
  document.getElementById('lbl-input').textContent=fmt(prompt)
  document.getElementById('lbl-output').textContent=fmt(output)
  document.getElementById('lbl-req').textContent=fmt(requests)
  document.getElementById('lbl-rpm').textContent=String(rpm)
  document.getElementById('lbl-turns').textContent=String(turns)
  document.getElementById('lbl-growth').textContent=fmt(growth)
  document.getElementById('lbl-simout').textContent=fmt(simOut)

  let list=modelsData.filter(m=>{
    if(q&&!m.name.toLowerCase().includes(q)&&!m.id.toLowerCase().includes(q))return false
    if(filter!=='all'&&!m.id.startsWith(filter+'/'))return false
    if(m.context_length<ctxMin)return false
    if((+m.pricing.prompt||0)<=0||(+m.pricing.completion||0)<=0)return false
    return true
  })

  const processed=list.map(m=>{
    const pR=+m.pricing.prompt||0
    const cR=+m.pricing.completion||0
    let inp=0,outC=0,oom=false
    if(!sim){
      const total=cache+prompt
      if(total>m.context_length)oom=true
      inp=total*pR;outC=output*cR
    }else{
      let ctx=cache
      for(let t=1;t<=turns;t++){
        ctx+=growth
        if(ctx>m.context_length)oom=true
        inp+=ctx*pR;outC+=simOut*cR;ctx+=simOut
      }
    }
    const single=inp+outC
    const costMin=single*rpm
    const costHr=costMin*60
    return{...m,single,scaled:single*requests,oom,inp,outC,costMin,costHr}
  })

  processed.sort((a,b)=>{
    if(sortKey==='context')return sortDir==='asc'?a.context_length-b.context_length:b.context_length-a.context_length
    if(sortKey==='cost'){
      if(a.oom&&!b.oom)return 1
      if(!a.oom&&b.oom)return-1
      return sortDir==='asc'?a.scaled-b.scaled:b.scaled-a.scaled
    }
    return 0
  })

  const tbody=document.getElementById('model-rows')
  tbody.innerHTML=''
  document.getElementById('count-shown').textContent=processed.length
  document.getElementById('count-total').textContent=modelsData.length
  document.getElementById('sum-total').textContent=modelsData.length

  let minCost=Infinity,maxCost=-Infinity
  for(const m of processed){
    if(!m.oom){minCost=Math.min(minCost,m.scaled);maxCost=Math.max(maxCost,m.scaled)}
  }
  document.getElementById('sum-min').textContent=minCost===Infinity?'$—':'$'+minCost.toFixed(3)
  document.getElementById('sum-max').textContent=maxCost===-Infinity?'$—':'$'+maxCost.toFixed(3)

  const cheapestModel=processed.find(m=>!m.oom&&m.scaled===minCost)
  const minPerMin=cheapestModel?cheapestModel.costMin:0
  const minPerHr=minPerMin*60
  const minPerDay=minPerHr*24
  document.getElementById('lbl-cost-min').textContent=minPerMin>0?'$'+minPerMin.toFixed(3):'$—'
  document.getElementById('lbl-cost-hr').textContent=minPerHr>0?'$'+minPerHr.toFixed(3):'$—'
  document.getElementById('lbl-cost-day').textContent=minPerDay>0?'$'+minPerDay.toFixed(3):'$—'

  const empty=document.getElementById('empty-state')
  if(processed.length===0){empty.classList.remove('hidden');tbody.innerHTML=''}
  else empty.classList.add('hidden')

  const maxScaled=processed.reduce((a,b)=>Math.max(a,b.scaled),0)||1
  const isCheapest=(m)=>!m.oom&&m.scaled===minCost&&minCost!==Infinity&&processed.filter(p=>!p.oom).length>1
  const isCostliest=(m)=>!m.oom&&m.scaled===maxCost&&maxCost!==-Infinity&&processed.filter(p=>!p.oom).length>1

  processed.forEach((m,i)=>{
    const tr=document.createElement('tr')
    const cheap=isCheapest(m),dear=isCostliest(m)
    let rowBg='hover:bg-white/[0.03]'
    if(cheap)rowBg='bg-emerald-950/15 hover:bg-emerald-950/25'
    else if(dear)rowBg='bg-red-950/10 hover:bg-red-950/20'
    else if(m.oom)rowBg='bg-red-950/5 hover:bg-red-950/10'
    tr.className='model-row '+(expandedModelId===m.id?'expanded ':'')+rowBg+' transition'

    const inp1M=(+m.pricing.prompt*1e6).toFixed(2)
    const out1M=(+m.pricing.completion*1e6).toFixed(2)
    const ctx=m.context_length>=1e6?(m.context_length/1e6).toFixed(1)+'M':(m.context_length/1e3).toFixed(0)+'K'
    const ctxPct=Math.min((cache+prompt)/m.context_length*100,100)
    const costPct=Math.min(m.scaled/maxScaled*100,100)

    let costCls='text-white font-bold'
    if(cheap)costCls='text-emerald-300 font-bold'
    else if(dear)costCls='text-red-300 font-bold'

    const badge=m.oom
      ?'<span class="text-[9px] font-mono px-1.5 py-0.5 rounded border border-red-900/50 bg-red-950/30 text-red-400">OOM</span>'
      :'<span class="text-[9px] font-mono px-1.5 py-0.5 rounded border border-emerald-900/50 bg-emerald-950/30 text-emerald-400">OK</span>'

    const ctxBar=m.oom
      ?'<div class="w-full bg-dark-800/40 rounded-full h-1 mt-1 overflow-hidden"><div class="h-full bg-red-500/40 rounded-full" style="width:'+ctxPct+'%"></div></div>'
      :'<div class="w-full bg-dark-800/40 rounded-full h-1 mt-1 overflow-hidden"><div class="h-full bg-neutral-500/30 rounded-full" style="width:'+ctxPct+'%"></div></div>'

    const costBar='<div class="w-full bg-dark-800/40 rounded-full h-1 mt-1 overflow-hidden"><div class="cost-bar h-full rounded-full '+(m.oom||dear?'bg-red-500/30':cheap?'bg-emerald-400/40':'bg-neutral-400/40')+'" style="width:'+costPct+'%"></div></div>'

    let tag=''
    if(cheap)tag='<span class="text-[8px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/50 text-emerald-400 border border-emerald-800/50 ml-2">BEST</span>'
    else if(dear)tag='<span class="text-[8px] font-mono px-1.5 py-0.5 rounded bg-red-950/50 text-red-400 border border-red-800/50 ml-2">COSTLY</span>'

    tr.innerHTML=
      '<td class="py-3 pl-5 pr-4"><div class="flex items-center gap-2"><span class="font-medium text-neutral-200 text-[13px]">'+m.name+'</span>'+badge+tag+' <span class="chevron text-neutral-600 text-[9px]">▼</span></div><div class="text-[10px] text-neutral-600 font-mono">'+m.id+'</div></td>'+
      '<td class="py-3 px-3"><div class="font-mono text-neutral-300">'+ctx+'</div>'+ctxBar+'</td>'+
      '<td class="py-3 px-3 text-right"><div class="font-mono text-neutral-300">$'+inp1M+'</div></td>'+
      '<td class="py-3 px-3 text-right"><div class="font-mono text-neutral-300">$'+out1M+'</div></td>'+
      '<td class="py-3 px-3 text-right"><div class="font-mono text-neutral-400 text-[11px]">$'+(m.single<0.01?m.single.toFixed(6):m.single.toFixed(4))+'</div></td>'+
      '<td class="py-3 px-3 text-right"><div class="font-mono text-neutral-400 text-[11px]">$'+(m.costMin.toFixed(4))+'</div></td>'+
      '<td class="py-3 px-3 text-right"><div class="font-mono text-neutral-400 text-[11px]">$'+(m.costHr.toFixed(4))+'</div></td>'+
      '<td class="py-3 pl-3 pr-5 text-right"><div class="font-mono '+costCls+' text-[13px]">$'+m.scaled.toFixed(3)+'</div><div class="text-[9px] text-neutral-500">for '+requests+' runs</div>'+costBar+'</td>'

    tr.addEventListener('click',()=>toggleDetail(m,tr))
    tbody.appendChild(tr)
  })

  lucide.createIcons()
}

function exportCSV(){
  const cache=+document.getElementById('param-cache').value||0
  const prompt=+document.getElementById('param-input').value||0
  const output=+document.getElementById('param-output').value||0
  const requests=+document.getElementById('param-requests').value||1
  const sim=document.getElementById('sim-active').checked
  const turns=+document.getElementById('sim-turns').value||10
  const growth=+document.getElementById('sim-growth').value||0
  const simOut=+document.getElementById('sim-output').value||0
  const q=document.getElementById('search-model').value.toLowerCase()
  const ctxMin=+document.querySelector('input[name="ctx"]:checked').value||0
  let list=modelsData.filter(m=>{
    if(q&&!m.name.toLowerCase().includes(q)&&!m.id.toLowerCase().includes(q))return false
    if(filter!=='all'&&!m.id.startsWith(filter+'/'))return false
    if(m.context_length<ctxMin)return false
    if((+m.pricing.prompt||0)<=0||(+m.pricing.completion||0)<=0)return false
    return true
  })
  const rows=[['Model','ID','Context','Input $/1M','Output $/1M','Single Run $','Total for '+requests+' Runs $','OOM']]
  for(const m of list){
    const pR=+m.pricing.prompt||0,cR=+m.pricing.completion||0
    let inp=0,outC=0,oom=false
    if(!sim){const total=cache+prompt;if(total>m.context_length)oom=true;inp=total*pR;outC=output*cR}
    else{let ctx=cache;for(let t=1;t<=turns;t++){ctx+=growth;if(ctx>m.context_length)oom=true;inp+=ctx*pR;outC+=simOut*cR;ctx+=simOut}}
    const single=inp+outC
    rows.push([m.name,m.id,m.context_length,(pR*1e6).toFixed(4),(cR*1e6).toFixed(4),single.toFixed(4),(single*requests).toFixed(4),oom?'yes':'no'])
  }
  const csv=rows.map(r=>r.map(v=>String(v).includes(',')?'"'+v+'"':v).join(',')).join('\n')
  const a=document.createElement('a')
  a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv)
  a.download='llm_costs.csv';document.body.appendChild(a);a.click();a.remove()
}