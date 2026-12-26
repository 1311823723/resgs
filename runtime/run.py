"""本机开发沙盒。进程退出后通过 Windows 作业对象回收所有子进程。"""
import os, sys, time, subprocess as sp, socket, secrets, shutil, ctypes as ct
from pathlib import Path
from ctypes import wintypes as wt
ROOT = Path(__file__).resolve().parents[1]
R = ROOT/'runtime'
LOG = ROOT/'logs'
PREVIEW = '--web-test' in sys.argv
DB = ROOT/'.kele-db'
if PREVIEW: DB=ROOT/'check-data'
DBPORT = 28698 if PREVIEW else 27698
STOP = R/('preview.stop' if PREVIEW else 'stop.request')
NODE = shutil.which('node')
def job():
    k=ct.WinDLL('kernel32',use_last_error=True)
    k.CreateJobObjectW.restype=wt.HANDLE
    k.GetCurrentProcess.restype=wt.HANDLE
    k.SetInformationJobObject.argtypes=[wt.HANDLE,wt.DWORD,ct.c_void_p,wt.DWORD]
    k.AssignProcessToJobObject.argtypes=[wt.HANDLE,wt.HANDLE]
    h=k.CreateJobObjectW(None,None)
    if not h or ct.sizeof(ct.c_void_p)!=8: raise RuntimeError('Windows x64 required')
    info=ct.create_string_buffer(144)
    ct.c_uint32.from_buffer(info,16).value=0x2000
    if not k.SetInformationJobObject(h,9,info,len(info)) or not k.AssignProcessToJobObject(h,k.GetCurrentProcess()):
        raise ct.WinError(ct.get_last_error())
    return h
def available(port):
    with socket.socket() as s:
        s.setsockopt(socket.SOL_SOCKET,socket.SO_EXCLUSIVEADDRUSE,1)
        s.bind(('127.0.0.1',port))
def sandbox_mongo_pid():
    # 只复用此项目自己的数据库。
    # 预览和自检使用独立测试库，必须自行启动和停止。
    if DB != ROOT/'.kele-db' or not (DB/'mongod.lock').is_file():
        return None
    pid=(DB/'mongod.lock').read_text().strip()
    if not pid.isdecimal():return None
    listeners=sp.check_output(['netstat.exe','-ano','-p','TCP'],creationflags=sp.CREATE_NO_WINDOW)
    for line in listeners.decode(errors='ignore').splitlines():
        fields=line.split()
        if len(fields)==5 and fields[1]==f'127.0.0.1:{DBPORT}' and fields[2]=='0.0.0.0:0' and fields[-1]==pid:
            return pid
    return None
def database_alive(mongo,shared):
    if mongo is not None:return mongo.poll() is None
    try:return (DB/'mongod.lock').read_text().strip()==shared
    except OSError:return False
def ready(p,port):
    for _ in range(200):
        if p.poll() is not None: return False
        try:
            with socket.create_connection(('127.0.0.1',port),timeout=.15):return True
        except OSError: time.sleep(.12)
    return False
def run():
    if not NODE: raise RuntimeError('Node.js is missing')
    if not (R/'mongod.exe').is_file(): raise RuntimeError('Place MongoDB Community mongod.exe in runtime/')
    versions = ['v1']
    ports={'v1':28691 if PREVIEW else 27691}
    for v in versions:
        if v not in ports:raise ValueError(v)
        available(ports[v])
    shared=sandbox_mongo_pid()
    if not shared:available(DBPORT)
    h=job()
    for d in [LOG,DB,R/'tmp']:d.mkdir(exist_ok=True)
    if not shared:STOP.unlink(missing_ok=True)
    env={k:v for k,v in os.environ.items() if k.upper() in ['SYSTEMROOT','WINDIR','PATH','COMSPEC','PATHEXT','SYSTEMDRIVE']}
    env.update(KELE_STANDALONE='1',SANDBOX_DBPORT=str(DBPORT),COLYSEUS_NO_GREETING='1',TEMP=str(R/'tmp'),TMP=str(R/'tmp'),USERPROFILE=str(R/'tmp'),NODE_ENV='production',JWT_SECRET=secrets.token_hex(32))
    def launch(name,cwd,cmd,**extra):
        with (LOG/(('preview-' if PREVIEW else '')+name+'.log')).open('wb') as out:
            return sp.Popen(cmd,cwd=cwd,stdout=out,stderr=sp.STDOUT,stdin=sp.DEVNULL,env=dict(env,**extra),creationflags=sp.CREATE_NO_WINDOW)
    mongo=None if shared else launch('mongo',DB,[R/'mongod.exe','--dbpath',DB,'--bind_ip','127.0.0.1','--port',str(DBPORT),'--wiredTigerCacheSizeGB','0.25','--setParameter','diagnosticDataCollectionEnabled=false'])
    apps=[]
    try:
        if shared:print('Using running sandbox database.',flush=True)
        elif not ready(mongo,DBPORT):raise RuntimeError('MongoDB failed, see logs/mongo.log')
        for v in versions:
            port=ports[v]
            cwd=ROOT/'server'
            entry='build/index.js'
            p=launch(v,cwd,[NODE,'--permission','--allow-fs-read='+str(ROOT),'--allow-fs-write='+str(LOG),'--require',R/'loopback.cjs',entry],SANDBOX_PORT=str(port),LOG_DIR=os.path.relpath(LOG/v,cwd))
            if ready(p,port):
                print(v,'OK',f'http://127.0.0.1:{port}/', '(web client)' if v=='v1' else '(web preview)',flush=True)
                apps.append(p)
            else:
                print(v,'failed, see logs/'+v+'.log',flush=True)
                if p.poll() is None:p.terminate()
        if not apps:raise RuntimeError('No backend available')
        print('Press Ctrl+C or close this window to stop.',flush=True)
        while not STOP.exists() and database_alive(mongo,shared) and any(p.poll() is None for p in apps):time.sleep(.3)
    except KeyboardInterrupt:pass
    finally:
        for p in apps:
            if p.poll() is None:p.terminate()
        if mongo is not None and mongo.poll() is None:
            try:
                sp.run([NODE,R/'shutdown.cjs'],cwd=ROOT,timeout=6,creationflags=sp.CREATE_NO_WINDOW,env=env)
                mongo.wait(timeout=12)
            except sp.TimeoutExpired:pass
        if not shared:STOP.unlink(missing_ok=True)
        print('Stopped.',flush=True)
if __name__=='__main__':run()
