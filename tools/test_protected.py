"""Exercise the public CLI on the editable or unpacked UI Bugyo distribution."""
from pathlib import Path
import json, subprocess, sys

root=Path(__file__).resolve().parents[1]
scratch=root/'tmp/check-protected'
scratch.mkdir(parents=True,exist_ok=True)
script=Path(sys.argv[1])
a,b=scratch/'before.txt',scratch/'after.txt'
cases=[
    ('reported','受付は17時まで。','受付は117時まで。',['17時'],1),
    ('same','受付は17時まで。','17時まで受け付けます。',['17時'],0),
    ('changed','17時','18時',['17時'],1),
    ('source suffix','117時','17時',['17時'],1),
    ('no valid original','117時','117時',['17時'],1),
    ('digit on right','17','170',['17'],1),
    ('larger literal','117時','117時',['117時'],0),
    ('clock precision','17時','17時30分',['17時'],1),
    ('fullwidth left','１７時','１１７時',['１７時'],1),
    ('mixed right','１７','１７0',['１７'],1),
    ('mixed left','17時','１17時',['17時'],1),
    ('decimal','17円','0.17円',['17円'],1),
    ('fullwidth fraction','１７','１７．５',['１７'],1),
    ('grouping','100円','1,100円',['100円'],1),
    ('fullwidth grouping','１','１，０００',['１'],1),
    ('number with separator','1,000円','合計1,000円',['1,000円'],0),
    ('punctuation','17','17. 終了',['17'],0),
    ('phrase','第17号','第117号',['第17'],1),
    ('repeated','17時、17時','17時、117時',['17時'],1),
    ('mixed occurrences','17時、117時','117時。17時',['17時'],0),
    ('ignored larger','17時','17時と117時',['17時'],0),
    ('literal syntax','[a.b]+','[axb]+',['[a.b]+'],1),
    ('literal included','窓口','受付窓口',['窓口'],0),
    ('several','17時と窓口','窓口と117時',['窓口','17時'],1),
    ('duplicates','17時','17時',['17時','17時'],0),
    ('missing','受付','受付',['17時'],1),
    ('empty','受付','受付',[''],2),
    ('blank','受付','受付',['　 '],2),
]
results=[]
for name,before,after,values,expected in cases:
    a.write_text(before,encoding='utf-8')
    b.write_text(after,encoding='utf-8')
    args=[sys.executable,'-B',str(script),str(a),str(b)]
    for value in values:args.extend(['--protect',value])
    proc=subprocess.run(args,capture_output=True,text=True)
    results.append(dict(name=name,source=before,revision=after,protect=values,expected=expected,actual=proc.returncode))
    if expected==1 and proc.returncode==1:assert '要確認' in proc.stderr
    if name=='duplicates':assert '1項目' in proc.stdout
failed=[r['name'] for r in results if r['expected']!=r['actual']]
print(script.name,len(results),'cases, failures:',failed)
if len(sys.argv)>2:Path(sys.argv[2]).write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
sys.exit(int(bool(failed)))
