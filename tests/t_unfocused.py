# Unfocused Encounter (sample, docs/designs/unfocused_encounter.md):
#   - b1 and side 7.2 run Unfocused and win via autoplay (seeded; one re-run with seed+1 on DEFEAT)
#   - A/B against the Focused baseline (__PW.forceEnc): turns, screen time at normal speed (__PW.stats.screenMs,
#     the sum of every animation wait), wall time; Unfocused must need less screen time
#   - b1 once more at real normal speed (fast=0) in both modes: real seconds (skip with --noreal)
#   - determinism: same seed + same choices -> identical autoTarget() and identical batchLog damage numbers
#   - farm is Unfocused (grunts only) and wins; mini bosses / Mirrors are never Unfocused; no JS errors
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _pw import browser,open_page,enter_battle,Checker,run,seed,flag

STAGES=[('b1',"__PW.startStage(2)",'story',1),('s7_2',"__PW.side('7.2')",'side',8)]

async def start(b,sid,js,kind,lv,s,mode=None):
  pg,errs=await open_page(b,s)
  await pg.evaluate(f"(()=>{{const S=__PW.SAVE;S.cleared=10;S.lv={{bd:{lv},ps:{lv},wm:{lv}}}}})()")
  if mode: await pg.evaluate(f"__PW.forceEnc('{sid}','{mode}')")
  await pg.evaluate(js); await pg.wait_for_timeout(300)
  if kind=='story': await enter_battle(pg)
  else: await pg.click('#go'); await pg.wait_for_timeout(800)
  return pg,errs

async def play(pg,fast=1,max_turns=60):
  await pg.evaluate(f"__PW.fast={fast}")
  t0=await pg.evaluate("performance.now()"); first=None
  for _ in range(max_turns*20):
    if await pg.evaluate("__PW.result"): break
    if await pg.evaluate("__PW.phase")=='plan':
      if first is None and await pg.evaluate("__PW.enc")=='unfocused': first=await pg.evaluate("JSON.stringify(__PW.autoTarget())")
      await pg.evaluate("__PW.autoPlan();__PW.runTurn()")
    await pg.wait_for_timeout(100 if fast else 50)
  st=await pg.evaluate("__PW.stats"); r=await pg.evaluate("__PW.result")
  log=await pg.evaluate("JSON.stringify(__PW.batchLog.map(t=>({turn:t.turn,plan:t.plan,dmg:t.actions.map(a=>[a.actor,a.kind,a.dmg])})))")
  return r,st,log,first

async def one(b,sid,js,kind,lv,s,mode=None,fast=1):
  pg,errs=await start(b,sid,js,kind,lv,s,mode); enc=await pg.evaluate("__PW.enc")
  r,st,log,first=await play(pg,fast)
  print(sid,mode or 'default',enc,r,'turns',st['turns'],'screen %.1fs'%(st['screenMs']/1000),'wall %.1fs'%(st['wallMs']/1000),'seed',s,flush=True)
  await pg.context.close(); return r,st,log,first,enc,errs

async def main():
  ck=Checker(); s0=seed(); allerr=[]; rows=[]
  async with browser() as b:
    for sid,js,kind,lv in STAGES:
      res={}
      for mode in ('unfocused','focused'):
        r,st,log,first,enc,e=await one(b,sid,js,kind,lv,s0,mode); allerr+=e
        if r!='VICTORY':
          print(sid,mode,'DEFEAT on seed',s0,'- rerun with seed',s0+1,flush=True)
          r,st,log,first,enc,e=await one(b,sid,js,kind,lv,s0+1,mode); allerr+=e
        res[mode]=(r,st,enc)
      u,f=res['unfocused'],res['focused']
      ck.check(f'{sid} runs Unfocused',u[2]=='unfocused',u[2]); ck.check(f'{sid} baseline runs Focused',f[2]=='focused',f[2])
      ck.check(f'{sid} Unfocused VICTORY',u[0]=='VICTORY',u[0]); ck.check(f'{sid} Focused VICTORY',f[0]=='VICTORY',f[0])
      cut=1-u[1]['screenMs']/max(1,f[1]['screenMs'])
      ck.check(f'{sid} Unfocused needs less screen time',u[1]['screenMs']<f[1]['screenMs'],'%.0fs vs %.0fs (-%d%%)'%(u[1]['screenMs']/1000,f[1]['screenMs']/1000,round(cut*100)))
      if u[1]['turns']>f[1]['turns']: ck.warn(f'{sid} Unfocused used more turns',f"{u[1]['turns']} vs {f[1]['turns']}")
      rows.append((sid,f[1]['turns'],u[1]['turns'],f[1]['screenMs'],u[1]['screenMs'],f[1]['wallMs'],u[1]['wallMs']))
    # newly converted stages: autoplay sample (Unfocused only; t_bal / t_side cover the rest)
    for sid,js,kind,lv in [('b3',"__PW.startStage(5)",'story',5),('s9_1',"__PW.side('9.1')",'side',11)]:
      r,st,log,first,enc,e=await one(b,sid,js,kind,lv,s0); allerr+=e
      if r!='VICTORY':
        print(sid,'DEFEAT on seed',s0,'- rerun with seed',s0+1,flush=True)
        r,st,log,first,enc,e=await one(b,sid,js,kind,lv,s0+1); allerr+=e
      ck.check(f'{sid} (converted) runs Unfocused and wins',enc=='unfocused' and r=='VICTORY',[enc,r])
    # mode of every stage / farm wave: Unfocused for grunt waves, Focused when a boss / mini boss / Mirror is in the wave
    pg,errs=await open_page(b,s0); tab=await pg.evaluate("__PW.encTable()"); await pg.context.close(); allerr+=errs
    exp={'b4':['focused'],'b5':['focused'],'b7':['focused'],'boss':['focused']}
    for k,v in sorted(tab.items()):
      want=exp.get(k,['unfocused']*len(v)); print('mode',k,v,flush=True)
      ck.check(f'mode {k}',v==want,v)
    # determinism: same seed, same (autoplay) choices
    a=await one(b,'b1',STAGES[0][1],'story',1,s0,'unfocused'); allerr+=a[5]
    c=await one(b,'b1',STAGES[0][1],'story',1,s0,'unfocused'); allerr+=c[5]
    ck.check('determinism: identical autoTarget() on turn 1',a[3]==c[3] and a[3] not in (None,'[]'),a[3][:160] if a[3] else a[3])
    ck.check('determinism: identical batchLog damage numbers',a[2]==c[2] and len(json.loads(a[2]))>0,'%d turns'%len(json.loads(a[2])))
    # farm: grunts only, Unfocused, wins
    pg,errs=await open_page(b,s0)
    await pg.evaluate("(()=>{const S=__PW.SAVE;S.cleared=10;S.lv={bd:11,ps:11,wm:11}})()")
    waves=await pg.evaluate("JSON.stringify(__PW.farmWaves())")
    ck.check('farm tiers use grunts only',all(k in ('rowdy','brat','brat2','drowned','shade') for t in json.loads(waves) for w in t for k in w),waves[:200])
    await pg.evaluate("__PW.startFarm(2,1)"); await pg.wait_for_timeout(500); await pg.click('#go'); await pg.wait_for_timeout(800)
    enc=await pg.evaluate("__PW.enc"); r,st,log,first=await play(pg)
    print('farm f3',enc,r,'turns',st['turns'],flush=True)
    ck.check('farm f3 runs Unfocused and wins (lv 11)',enc=='unfocused' and r=='VICTORY',[enc,r])
    ck.check('mini bosses and Mirrors stay Focused',await pg.evaluate("__PW.encCheck()"),'')
    allerr+=errs; await pg.context.close()
    # real time at normal speed (b1, both modes)
    if not flag('--noreal'):
      rr={}
      for mode in ('unfocused','focused'):
        r,st,log,first,enc,e=await one(b,'b1',STAGES[0][1],'story',1,s0,mode,fast=0); allerr+=e; rr[mode]=st
      u,f=rr['unfocused'],rr['focused']
      rows.append(('b1 normal spd',f['turns'],u['turns'],f['screenMs'],u['screenMs'],f['wallMs'],u['wallMs']))
      ck.check('b1 real time at normal speed is shorter',u['wallMs']<f['wallMs'],'%.0fs vs %.0fs'%(u['wallMs']/1000,f['wallMs']/1000))
  print('\n%-14s %8s %8s %12s %12s %10s %10s'%('stage','turns F','turns U','screen F','screen U','wall F','wall U'))
  for n,tf,tu,sf,su,wf,wu in rows: print('%-14s %8d %8d %11.1fs %11.1fs %9.1fs %9.1fs'%(n,tf,tu,sf/1000,su/1000,wf/1000,wu/1000))
  print(allerr[:3]); ck.errors(allerr); ck.finish()
run(main())
