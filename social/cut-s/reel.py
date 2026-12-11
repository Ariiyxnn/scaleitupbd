import sys,subprocess,numpy as np
from PIL import Image
src,dst=sys.argv[1:3]
W,H=1080,1920
end=np.asarray(Image.open('end_advisor.png').convert('RGB')).astype(np.float32)
logo=np.asarray(Image.open('logo_patch.png').convert('RGB')).astype(np.float32)
def mapf(a):
    p=a/255;M=p.max(2);m=p.min(2);c=M-m
    r,g,b=p[...,0],p[...,1],p[...,2]
    cc=np.maximum(c,1e-6)
    h=np.where(M==r,(g-b)/cc,np.where(M==g,2+(b-r)/cc,4+(r-g)/cc));h=(h/6)%1
    S=c/np.maximum(M,1e-6)
    sel=(c*255>14)&(h>195/360)&(h<238/360)
    w=np.clip((c*255-14)/14,0,1)  # feather low-chroma
    nh=(h+18/360)%1;V=M*np.where(S>0.5,0.92,1.0)
    i=np.floor(nh*6);f=nh*6-i;P=V*(1-S);Q=V*(1-S*f);T=V*(1-S*(1-f));i=i.astype(int)%6
    rgb=np.stack([np.choose(i,[V,Q,P,P,T,V]),np.choose(i,[T,V,V,Q,P,P]),np.choose(i,[P,P,T,V,V,Q])],-1)*255
    k=(sel*w)[...,None]
    out=a*(1-k)+rgb*k
    out[75:165]=logo
    return out
dec=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-c:a','copy','-movflags','+faststart','-shortest',dst],stdin=subprocess.PIPE)
E0=437;n=0;held=None
while True:
    buf=dec.stdout.read(W*H*3)
    if len(buf)<W*H*3:break
    a=np.frombuffer(buf,np.uint8).reshape(H,W,3).astype(np.float32)
    if n<E0: o=mapf(a); held=o
    else:
        k=min(1,(n-E0+1)/12); k=k*k*(3-2*k); o=held*(1-k)+end*k
    enc.stdin.write(np.clip(o,0,255).astype(np.uint8).tobytes()); n+=1
enc.stdin.close();enc.wait();print('frames',n)
