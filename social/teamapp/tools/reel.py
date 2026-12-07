import sys,subprocess,numpy as np
from PIL import Image
src,dst,endpng=sys.argv[1:4]
W,H=1080,1920
end=np.asarray(Image.open(endpng).convert('RGB')).astype(np.float32)
logo=np.asarray(Image.open('logo_patch.png').convert('RGB')).astype(np.float32)
AZ=np.array([58,107,255],np.float32)
def hsv2rgb(h,s,v):
    i=np.floor(h*6);f=h*6-i;p=v*(1-s);q=v*(1-s*f);t=v*(1-s*(1-f));i=i.astype(int)%6
    return np.stack([np.choose(i,[v,q,p,p,t,v]),np.choose(i,[t,v,v,q,p,p]),np.choose(i,[p,p,t,v,v,q])],-1)*255
def mapf(a):
    mx=a.max(2);mn=a.min(2);ch=mx-mn;L=a.mean(2)
    neu=ch<22
    s=np.clip((255-L)/12,0,1)
    w=np.clip(1-np.abs(L-231)/9,0,1)  # tray bump
    out=np.empty_like(a)
    for k,(d,dt) in enumerate(zip((-2,0,6),(-7,-2,16))):
        out[...,k]=np.where(neu,L+d*s+(dt-d)*w*s,a[...,k])
    sat=~neu
    ys,xs=np.nonzero(sat)
    if len(ys):
        p=a[ys,xs]/255;M=p.max(1);m=p.min(1);c=M-m
        r,g,b=p[:,0],p[:,1],p[:,2]
        h=np.where(M==r,(g-b)/c,np.where(M==g,2+(b-r)/c,4+(r-g)/c));h=(h/6)%1
        ind=(h>0.62)&(h<0.74)
        S=c/np.maximum(M,1e-6)
        rgb=hsv2rgb(np.full(ind.sum(),225/360),S[ind],M[ind])
        out[ys[ind],xs[ind]]=rgb
    # captions: grey rows -> azure
    reg=slice(240,480)
    Lr=L[reg,100:980];bgL=L[30,30]
    rm=Lr.min(1)
    bgc=out[30,30].copy()
    for i,mnv in enumerate(rm):
        if 95<mnv<215:
            y=240+i
            al=np.clip((bgL-L[y])/(bgL-mnv),0,1)[:,None]
            out[y]=bgc*(1-al)+AZ*al
    out[75:165]=logo
    return out
dec=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-c:a','copy','-movflags','+faststart','-shortest',dst],stdin=subprocess.PIPE)
n=0;endstart=None;q=[];held=None;B=8
def emit(o): enc.stdin.write(np.clip(o,0,255).astype(np.uint8).tobytes())
while True:
    buf=dec.stdout.read(W*H*3)
    if len(buf)<W*H*3:break
    a=np.frombuffer(buf,np.uint8).reshape(H,W,3).astype(np.float32)
    t=a[95:145,445:495]
    if endstart is None and n>60 and ((t[...,2]-t[...,0])>60).sum()<1100:
        endstart=n-6
        held=[f for i,f in q if i==endstart-1][0]
        q=[(i,f if i<endstart else held*(1-min(1,(i-endstart+1)/10))+end*min(1,(i-endstart+1)/10)) for i,f in q]
    if endstart is None:
        q.append((n,mapf(a)))
    else:
        k=min(1,(n-endstart+1)/10);q.append((n,held*(1-k)+end*k))
        if endstart is not None:
            pass
    while len(q)>B: emit(q.pop(0)[1])
    n+=1
for i,f in q: emit(f)
enc.stdin.close();enc.wait();print('frames',n,'endstart',endstart)
