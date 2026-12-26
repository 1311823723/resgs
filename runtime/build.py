from pathlib import Path
import subprocess as sp, shutil, os
root=Path(__file__).resolve().parents[1]
os.chdir(root)
(root/'runtime/tmp').mkdir(exist_ok=True)
os.environ.update(TEMP=str(root/'runtime/tmp'), TMP=str(root/'runtime/tmp'))
def node(*args):
    sp.run(['node',*args],check=True)
node('runtime/build-diy.cjs')
for name in ['core','extensions']:
    src, dest = Path('server/src')/name, Path('client/src')/name
    if src.resolve() != dest.resolve():
        shutil.copytree(src,dest,dirs_exist_ok=True)
ts='server/node_modules/typescript/bin/tsc'
node(ts,'-p','server/tsconfig.json','--noEmitOnError')
node(ts,'-p','client/tsconfig.json','--noEmit')
print('V1 server build and client typecheck OK',flush=True)
node('runtime/build-web.cjs')
