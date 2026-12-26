"""Dựng lại tiếng đạn, nước, băng trong tau-ngam-doc-chu/sfx/ (cần numpy, scipy, ffmpeg).
Riêng load.mp3 lấy từ weapon_change.ogg của Kenney Starter-Kit-FPS (CC0), script này không ghi đè.
    python scripts/tau-ngam/sfx.py
"""
import pathlib
OUT=pathlib.Path(__file__).resolve().parents[2]/"tau-ngam-doc-chu"/"sfx"
import numpy as np, subprocess, json
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
pathlib.Path('/tmp/tau-ngam-sfx').mkdir(exist_ok=True)
SR=44100;R=np.random.default_rng(7)
T=lambda d:np.arange(int(SR*d))/SR
def bp(x,lo,hi,o=2):
    if lo<=0:s=butter(o,hi,'low',fs=SR,output='sos')
    elif hi>=20000:s=butter(o,lo,'high',fs=SR,output='sos')
    else:s=butter(o,[lo,hi],'band',fs=SR,output='sos')
    return sosfilt(s,x)
def env(t,a,d):return np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)/d)
def mixin(y,x,at,v=1):
    i=int(at*SR);n=min(len(x),len(y)-i)
    if n>0:y[i:i+n]+=x[:n]*v
def bubble(f,d=None,rise=None):
    """một bọt khí: sin tắt dần, cao độ trượt lên (Minnaert)"""
    d=d or 1/(.13*f+.0072*f**1.5)*7;rise=R.uniform(.05,.35) if rise is None else rise
    t=T(min(.25,d*5));ph=2*np.pi*np.cumsum(f*(1+rise*t/d*.6))/SR
    return np.sin(ph)*np.exp(-t/d)*np.minimum(1,t/.0012)
def bubbles(y,n,t0,t1,flo,fhi,v,skew=1.6):
    for _ in range(n):
        f=np.exp(R.uniform(np.log(flo),np.log(fhi)));mixin(y,bubble(f),t0+(t1-t0)*R.random()**skew,v*R.uniform(.25,1)*(flo/f)**.35)
def room(x,d=.35,w=.16,dark=3500):
    t=T(d*2.2);ir=bp(R.standard_normal(len(t))*np.exp(-t/(d/2.6)),200,dark);ir/=np.sqrt((ir**2).sum());return np.concatenate([x,np.zeros(len(ir)-1)])+w*fftconvolve(x,ir)
def save(n,y,peak=.85,rate=96):
    y=np.tanh(y/np.abs(y).max()*1.15)/np.tanh(1.15)*peak;k=int(.02*SR);y[-k:]*=np.linspace(1,0,k)
    wavfile.write(f'/tmp/tau-ngam-sfx/{n}.wav',SR,(y*32767).astype(np.int16));subprocess.run(['ffmpeg','-y','-v','error','-i',f'/tmp/tau-ngam-sfx/{n}.wav','-ac','1','-b:a',f'{rate}k',str(OUT/f'{n}.mp3')],check=True)
noise=lambda t:R.standard_normal(len(t))
# --- phóng ngư lôi: "phụp" trầm, luồng khí nén, rồi vệt bọt
for i,p in enumerate((1,1.12,.9)):
    t=T(.75);y=np.zeros(len(t))
    f=(58+190*np.exp(-t/.035))*p;y+=1.1*np.sin(2*np.pi*np.cumsum(f)/SR)*env(t,.002,.085)
    y+=.45*bp(noise(t),350,1500)*env(t,.004,.05)
    s=noise(t);y+=.30*(bp(s,900,3200)*env(t,.02,.10)+bp(s,400,1100)*env(t,.05,.2))
    bubbles(y,46,.03,.6,420,1900,.30,1.3);save(f'launch{i+1}',room(y,.3,.12),.8)
# --- bắn trượt xuống nước: "tõm" gọn, cột nước, giọt rơi lách tách
for i in range(3):
    t=T(1.1);y=np.zeros(len(t));p=R.uniform(.88,1.15)
    y+=.55*bp(noise(t),500,5200)*env(t,.003,.045)+.33*bp(noise(t),350,2600)*env(t,.05,.13)
    mixin(y,bubble(250*p,.055,.9),.035,1.0);mixin(y,bubble(390*p,.04,.8),.075,.6)
    bubbles(y,85,.02,.45,380,2600,.36,1.7);bubbles(y,34,.3,.95,1100,4200,.17,1);save(f'splash{i+1}',room(y,.35,.12,5000),.8)
# --- tàu phóng khỏi mặt biển / rơi xuống
for i,(L,n) in enumerate(((2.0,260),(1.6,200))):
    t=T(L);y=.5*np.sin(2*np.pi*np.cumsum(46+70*np.exp(-t/.09))/SR)*env(t,.006,.18)
    sw=noise(t);y+=.62*bp(sw,300,3000)*env(t,.05 if i==0 else .012,.22)+.28*bp(sw,1500,7000)*env(t,.12,.34)
    y*=1+.35*bp(noise(t),0,14)*6
    bubbles(y,n,.02,L*.6,240,2400,.34,1.5);bubbles(y,90,.45,L*.92,1000,4600,.15,1);save(f'big{i+1}',room(y,.5,.16,5000),.9)
# --- băng vỡ: tiếng nứt giòn, khối trầm, mảnh leng keng, nước
def shard(f,d):
    t=T(d*5);return sum(np.sin(2*np.pi*f*k*t+R.uniform(0,6))*np.exp(-t/d*(1+.6*j))/(1+j) for j,k in enumerate((1,2.32,3.87,5.1)))*np.minimum(1,t/.0006)
for i in range(4):
    last=i==3;L=1.9 if last else 1.05;t=T(L);y=np.zeros(len(t))
    for k in range(16 if last else 9):
        at=(R.random()**2)*(.22 if last else .11);c=T(.03);mixin(y,bp(noise(c),1400,9000)*np.exp(-c/R.uniform(.002,.007)),at,R.uniform(.5,1.2))
    y+=(1.0 if last else .7)*np.sin(2*np.pi*np.cumsum(52+110*np.exp(-t/.04))/SR)*env(t,.002,.2 if last else .11)
    y+=.42*bp(noise(t),180,1300)*env(t,.004,.12 if last else .07)
    for k in range(26 if last else 11):mixin(y,shard(R.uniform(1500,4300),R.uniform(.012,.05)),.04+R.random()**1.4*(1.1 if last else .5),R.uniform(.03,.13))
    bubbles(y,90 if last else 30,.12,L*.75,380,2300,.22,1.2);save(f'ice{i+1}',room(y,.45 if last else .3,.16,6000),.92)
# --- dưới nước: tiếng ù êm và bọt nổi dày dần
t=T(2.1);y=.22*bp(noise(t),40,260)*np.minimum(1,t/.4)*np.minimum(1,(2.1-t)/.3)
for k in range(170):
    f=np.exp(R.uniform(np.log(190),np.log(1100)));mixin(y,bubble(f,rise=R.uniform(.2,.6)),R.random()**.75*1.9,R.uniform(.05,.26))
save('under',bp(room(y,.5,.3,1500),30,2300),.7)
# --- băng trồi lên: ầm nhẹ và nước rút
t=T(1.3);y=.5*bp(noise(t),45,170)*np.sin(np.pi*np.minimum(1,t/1.2))**1.2*3+.22*bp(noise(t),500,3000)*np.sin(np.pi*np.minimum(1,t/1.1))**2
bubbles(y,120,.1,1.15,320,1900,.24,1);save('rise',room(y,.4,.14),.62)
# --- băng chìm khi bắn nhầm: hai nốt gỗ trầm đi xuống, không gắt
t=T(.7);y=np.zeros(len(t))
for at,f in((0,233),(.16,175)):
    q=T(.4);mixin(y,(np.sin(2*np.pi*f*q)+.35*np.sin(2*np.pi*f*3.93*q)*np.exp(-q/.02))*np.exp(-q/.11)*np.minimum(1,q/.002),at)
bubbles(y,26,.2,.65,260,900,.25,1);save('wrong',room(y,.25,.1),.6)
def bar(f,d=.32):
    q=T(d*4);return (np.sin(2*np.pi*f*q)+.28*np.sin(2*np.pi*f*4*q)*np.exp(-q/.05)+.1*np.sin(2*np.pi*f*9.2*q)*np.exp(-q/.015))*np.exp(-q/d)*np.minimum(1,q/.0015)
def tune(n,seq,L,pk):
    y=np.zeros(int(SR*L))
    for at,f,v in seq:mixin(y,bar(f),at,v)
    save(n,room(y,.5,.14,6000),pk)
tune('win',[(0,523.25,.8),(.09,659.25,.8),(.18,783.99,.85),(.30,1046.5,1),(.30,783.99,.4)],1.5,.6)
tune('done',[(0,392,.7),(.12,523.25,.8),(.24,659.25,.8),(.36,783.99,.9),(.54,659.25,.7),(.66,1046.5,1),(.66,783.99,.5),(.66,523.25,.5)],2.2,.68)
tune('buy',[(0,587.33,.7),(.08,739.99,.8),(.16,880,.9),(.26,1174.66,1)],1.4,.62)
# --- pháo hoa
t=T(1.0);y=.9*np.sin(2*np.pi*np.cumsum(60+90*np.exp(-t/.05))/SR)*env(t,.002,.12)+.3*bp(noise(t),300,2500)*env(t,.003,.1)
for k in range(60):q=T(.012);mixin(y,bp(noise(q),2500,9000)*np.exp(-q/.002),.15+R.random()*.75,R.uniform(.1,.35))
save('fire',room(y,.5,.18),.6)
# --- nền biển lặp liền mạch 9 giây
L=9;n=SR*L;t=np.arange(n)/SR
def loopnoise(lo,hi):
    f=np.fft.rfftfreq(n,1/SR);m=np.exp(-((np.log(np.maximum(f,1))-np.log((lo*hi)**.5))/(np.log(hi/lo)/2))**2)/np.maximum(f,20)**.5
    x=np.fft.irfft(m*np.exp(1j*R.uniform(0,6.283,len(f))),n);return x/np.abs(x).max()
y=.8*loopnoise(90,500)*(.55+.45*np.sin(2*np.pi*t/4.5))+.5*loopnoise(500,2600)*(.4+.6*np.sin(2*np.pi*t/4.5-1.1))**2+.3*loopnoise(700,4000)*(.5+.5*np.sin(2*np.pi*t/3+2))**3
wavfile.write('/tmp/tau-ngam-sfx/sea.wav',SR,(y/np.abs(y).max()*.6*32767).astype(np.int16));z=np.concatenate([y[-SR//2:],y,y[:SR//2]]);wavfile.write('/tmp/tau-ngam-sfx/sea2.wav',SR,(z/np.abs(z).max()*.6*32767).astype(np.int16));subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/tau-ngam-sfx/sea2.wav','-ac','1','-b:a','64k',str(OUT/'sea.mp3')],check=True)
