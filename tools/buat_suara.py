#!/usr/bin/env python3
"""ORANG KAMPUS: semua musik dan bunyi dibuat dengan kode (numpy + scipy), tanpa rekaman."""
import numpy as np, subprocess, wave, os, json
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(5); A=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'audio')
T=lambda d:np.arange(int(SR*d))/SR; mid=lambda m:440*2**((m-69)/12)
def f(x,k,a,b=None,o=2): return sosfilt(butter(o,[a,b] if b else a,k,fs=SR,output='sos'),x)
def tut(m,d,v=1): # piano listrik
    t=T(d+.9);w=2*np.pi*mid(m)*t; return v*(np.sin(w+.9*np.exp(-t*5)*np.sin(w*2))*np.exp(-t*1.9)+.12*np.sin(w*4)*np.exp(-t*9))*np.minimum(1,t/.006)*np.minimum(1,(d+.9-t)/.5)
def mar(m,v=1): t=T(.7);w=2*np.pi*mid(m)*t; return v*(np.sin(w)*np.exp(-t*7)+.3*np.sin(w*3.93)*np.exp(-t*22))*np.minimum(1,t/.002)
def bel(m,v=1): t=T(2.2);w=2*np.pi*mid(m)*t; return v*(np.sin(w)*np.exp(-t*2.2)+.35*np.sin(w*2.76)*np.exp(-t*4)+.15*np.sin(w*5.4)*np.exp(-t*8))*np.minimum(1,t/.002)
def bas(m,d,v=1): t=T(d+.08);w=2*np.pi*mid(m)*t; return v*np.tanh(1.5*np.sin(w)+.25*np.sin(2*w))*np.minimum(1,t/.012)*np.minimum(1,(d+.08-t)/.08)
def pad(ms,d,v=1):
    t=T(d+1.2);x=sum(np.sin(2*np.pi*mid(m)*t*(1+q)+rng.uniform(0,6)) for m in ms for q in(-.002,0,.0025)); return v*f(x,'low',1400)*np.minimum(1,t/.8)*np.minimum(1,(d+1.2-t)/1.2)/len(ms)/3
def kik(v=1): t=T(.24); return v*np.sin(2*np.pi*(48*t+5.5*(1-np.exp(-t*30))))*np.exp(-t*13)
def snr(v=1): t=T(.2); return v*(f(rng.standard_normal(len(t)),'band',900,5200)*np.exp(-t*24)*.7+np.sin(2*np.pi*190*t)*np.exp(-t*28)*.4)
def hat(v=1): t=T(.06); return v*f(rng.standard_normal(len(t)),'high',7500)*np.exp(-t*75)
def lagu(nama,bpm,bar,isi,vol=.62):
    b=60/bpm;n=int(SR*b*4*bar);L=np.zeros(n);R=np.zeros(n)
    def p(at,x,v=1,pan=0):
        i=(np.arange(len(x))+int(at*b*SR))%n; np.add.at(L,i,x*v*(1-max(0,pan)*.7)); np.add.at(R,i,x*v*(1+min(0,pan)*.7))
    isi(p,b); k=max(abs(L).max(),abs(R).max()); y=np.stack([np.tanh(L/k*1.3),np.tanh(R/k*1.3)],1); y*=vol/np.sqrt((y**2).mean())*.17; y=np.clip(y,-.97,.97)
    e=int(SR*.15); y=np.concatenate([y[-e:],y,y[:e]]); tulis('/tmp/m.wav',y,2)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/m.wav','-ac','2','-b:a','96k',f'{A}/m-{nama}.mp3'],check=True); PETA[nama]=round(n/SR,5)
def tulis(p,y,c,sr=SR):
    w=wave.open(p,'wb');w.setnchannels(c);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
PETA={}
def beranda(p,b):
    C=[(48,[64,67,71]),(45,[64,67,72]),(41,[65,69,72]),(43,[65,67,71])]
    M=[(0,76),(.5,79),(1,83),(2,81),(2.5,79),(3.5,76),(4,72),(5,76),(5.5,79),(6.5,76),(8,77),(8.5,81),(9,84),(10,83),(10.5,81),(11.5,77),(12,79),(13,77),(13.5,74),(14.5,71)]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4
            for k in(0,1.5,2.5):p(q+k,bas(ba-12 if ba>43 else ba,.4),.5)
            for k in(.5,1.5,2.5,3.5):[p(q+k,tut(m,.18),.16,.3) for m in ch]
            for k in(0,2):p(q+k,kik(),.75)
            for k in(1,3):p(q+k,snr(),.4)
            for k in np.arange(0,4,.5):p(q+k,hat(),.16 if k%1 else .1,-.4)
        for t,m in M:p(r+t,mar(m if r==0 else m+(0 if t<8 else 0)),.6,-.15); 
        if r:[p(r+t+.25,mar(m-12),.22,.5) for t,m in M[::2]]
def kerja(p,b):
    C=[(41,[64,67,69,72]),(40,[62,67,71,74]),(38,[60,65,69,72]),(43,[59,65,69,74])]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4;[p(q+.02*j,tut(m,2.6),.24,(-.3,.3)[j%2]) for j,m in enumerate(ch)];[p(q+2.5+.02*j,tut(m,.9),.14) for j,m in enumerate(ch)]
            p(q,bas(ba,1.3),.5);p(q+1.75,bas(ba,.3),.34);p(q+2.5,bas(ba+7 if i%2 else ba+12,.8),.36)
            for k in(0,2.25):p(q+k,kik(),.7)
            for k in(1,3):p(q+k+.02,snr(),.3)
            for k in np.arange(0,4,.5):p(q+k+(.07 if k%1 else 0),hat(),.13,.4)
    for t,m in[(1,76),(1.75,79),(2.5,76),(5,74),(6,71),(9,72),(9.75,76),(10.5,77),(13,74),(14.5,72),(17,79),(18,81),(18.75,79),(21,76),(22.5,74),(25,77),(26,76),(26.75,72),(29,71),(30.5,74)]:p(t,mar(m),.3,-.35)
def malam(p,b):
    for r in(0,16):
        for i,ch in enumerate([[45,60,64,67],[41,60,64,69],[48,59,64,67],[43,59,62,69]]):
            q=r+i*4;p(q,pad(ch[1:],b*4),.9);p(q,bas(ch[0],2.4),.3)
            for j,k in enumerate((0,1,2,3)):p(q+k,tut(ch[1+j%3]+(12 if j==3 else 0),1.2),.2,(-.4,.4)[j%2])
    for t,m in[(2,76),(3,72),(6.5,69),(10,79),(11,76),(14.5,74),(18,81),(19,79),(22,76),(26,72),(27.5,74),(30,71)]:p(t,bel(m),.13,.35)
def tegang(p,b):
    for r in range(0,32,4):
        ba=[45,45,41,40][r//4%4]
        for k in np.arange(0,4,.5):p(r+k,bas(ba,.2),.4 if k%2==0 else .24);p(r+k,hat(),.1)
        p(r,pad([ba+12,ba+15 if ba!=41 else ba+16,ba+19],b*4),.7);p(r,kik(),.7);p(r+2,kik(),.5)
        for j,k in enumerate((0,.75,1.5,2.5)):p(r+k,tut([ba+24,ba+27 if ba!=41 else ba+28,ba+31,ba+24][j],.2),.2,(-.4,.4)[j%2])
def rayakan(p,b):
    C=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4
            for k in range(4):p(q+k,bas(ba-(12 if ba>45 else 0),.35),.5);p(q+k,kik(),.6 if k%2==0 else .3);p(q+k+.5,hat(),.22)
            for k in(1,3):p(q+k,snr(),.45)
            for k in(0,.75,1.5,2.5,3.25):[p(q+k,tut(m+12,.2),.16,(-.4,.4)[m%2]) for m in ch]
    for t,m in[(0,79),(1,84),(1.5,83),(2,84),(3,88),(4,86),(5,83),(6,79),(8,81),(9,84),(9.5,86),(10,88),(11,84),(12,84),(13,81),(14,77),(15,79)]:
        for r in(0,16):p(r+t,bel(m),.24);p(r+t,mar(m),.4)
def salju(p,b):
    for r in(0,16):
        for i,ch in enumerate([[50,66,69,73],[47,66,69,74],[43,66,71,74],[45,64,69,73]]):
            q=r+i*4;p(q,pad(ch[1:],b*4),.7);p(q,bas(ch[0],1.8),.3);p(q+2.5,bas(ch[0],.6),.2)
            for j,k in enumerate(np.arange(0,4,.5)):p(q+k,bel(ch[1+j%3]+12,.7),.11,(-.5,.5)[j%2])
            p(q,kik(),.35);p(q+2,snr(),.12)
    for t,m in[(1,78),(2,81),(3,85),(5,83),(6.5,81),(9,78),(10.5,79),(13,76),(17,81),(18,85),(19,86),(21,83),(25,79),(26,78),(29,76),(30.5,73)]:p(t,mar(m),.36)
def fx(nama,x,v=.8):
    x=x/(abs(x).max()+1e-9)*v;n=len(x);k=min(300,n//4);x[-k:]*=np.linspace(1,0,k);tulis(f'{A}/{nama}.wav',x[::2] if False else f(x,'low',10000)[::2],1,SR//2)
def gab(d,*l):
    o=np.zeros(int(SR*d))
    for at,x,v in l:
        i=int(at*SR);n=min(len(x),len(o)-i);o[i:i+n]+=x[:n]*v
    return o
def bunyi():
    t=T(.09);fx('klik',np.sin(2*np.pi*(620*t+900*t*t))*np.exp(-t*55)+hat(.2)[:1].sum()*0,.45)
    fx('pilih',gab(.35,(0,mar(76),1),(.06,mar(81),1)),.55);fx('batal',gab(.3,(0,mar(71),1),(.06,mar(66),1)),.45)
    fx('chat',gab(.5,(0,bel(84),.7),(.09,bel(91),1)),.5);fx('kirim',gab(.3,(0,f(rng.standard_normal(9000),'band',1200,5000)*np.hanning(9000),.4),(.05,mar(88),.5)),.4)
    t=T(.3);fx('stempel',gab(.36,(0,np.sin(2*np.pi*(70*t+9*(1-np.exp(-t*40))))*np.exp(-t*20),1.2),(0,f(rng.standard_normal(4000),'band',500,3500)*np.exp(-np.arange(4000)/500),.9),(.12,f(rng.standard_normal(2500),'band',900,4000)*np.exp(-np.arange(2500)/900),.12)),.85)
    fx('ketik',gab(.62,*[(i*.085+rng.uniform(0,.03),f(rng.standard_normal(1300),'band',1500,6500)*np.exp(-np.arange(1300)/170),rng.uniform(.6,1)) for i in range(6)]),.4)
    fx('kertas',gab(.34,(0,f(rng.standard_normal(int(SR*.32)),'band',1800,9000)*np.hanning(int(SR*.32))*(1+.6*np.sin(np.arange(int(SR*.32))/420)),1)),.35)
    fx('naik',gab(.5,(0,mar(72),1),(.07,mar(76),1),(.14,mar(79),1)),.5);fx('turun',gab(.5,(0,mar(67),1),(.1,mar(63),1)),.4);fx('koin',gab(.6,(0,bel(88),.8),(.07,bel(93),1)),.42)
    fx('sukses',gab(2.6,*[(i*.11,bel(m),1) for i,m in enumerate((72,76,79,84,88))],*[(.55,tut(m,1.2),.6) for m in(60,64,67,72)]),.7)
    fx('gagal',gab(1.6,(0,tut(67,.5),1),(.22,tut(63,.5),1),(.44,tut(60,.9),1)),.5)
    t=T(.8);d=lambda:np.sin(2*np.pi*52*T(.2))*np.exp(-T(.2)*18);fx('jantung',gab(.8,(0,d(),1),(.22,d(),.7)),.75)
    fx('jam',gab(.3,(0,hat(),1),(.0,mar(96),.2)),.25)
if __name__=='__main__':
    os.makedirs(A,exist_ok=True);bunyi()
    lagu('beranda',104,8,beranda);lagu('kerja',78,8,kerja);lagu('malam',66,8,malam,.55);lagu('tegang',88,8,tegang,.55);lagu('rayakan',112,8,rayakan);lagu('salju',74,8,salju,.55)
    open(os.path.join(os.path.dirname(A),'js','suara-peta.js'),'w').write('// lama putaran musik (detik), dibuat tools/buat_suara.py\nexport const LAMA = '+json.dumps(PETA)+';\n'); print(PETA)
