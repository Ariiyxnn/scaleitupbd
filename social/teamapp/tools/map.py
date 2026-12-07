import sys,numpy as np
from PIL import Image
import colorsys
src,dst,y0,y1=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)[y0:y1]
mx=a.max(2);mn=a.min(2);ch=mx-mn;L=a.mean(2)
out=a.copy()
neu=ch<22
s=np.clip((255-L)/12,0,1)
d=np.array([-2,0,6],np.float32)
# neutral: rebuild from luminance, cool tint
cool=L[...,None]+d*s[...,None]
out[neu]=cool[neu]
if len(sys.argv)>5:
    x0,ty0,x1,ty1,rad=map(int,sys.argv[5].split(','))
    H,W=L.shape;yy,xx=np.mgrid[0:H,0:W];yy=yy+y0
    cx=np.clip(xx,x0+rad,x1-rad);cy=np.clip(yy,ty0+rad,ty1-rad)
    inside=((xx-cx)**2+(yy-cy)**2<=rad**2)&(xx>=x0)&(xx<=x1)&(yy>=ty0)&(yy<=ty1)
    dt=np.array([-7,-2,16],np.float32)
    st=np.clip((255-L)/18,0,1)
    tr=L[...,None]+dt*st[...,None]
    sel=neu&inside
    out[sel]=tr[sel]
# saturated indigo -> azure via hsv
r,g,b=[a[...,i]/255 for i in range(3)]
import numpy as N
h=N.zeros_like(r);V=mx/255;S=N.where(mx>0,ch/N.maximum(mx,1),0)
m=ch>0
rc=N.where(m,(mx/255-r)/N.maximum(ch/255,1e-6),0);gc=N.where(m,(mx/255-g)/N.maximum(ch/255,1e-6),0);bc=N.where(m,(mx/255-b)/N.maximum(ch/255,1e-6),0)
h=N.where(mx/255==r,bc-gc,N.where(mx/255==g,2+rc-bc,4+gc-rc));h=(h/6)%1
ind=(~neu)&(h>0.62)&(h<0.74)
# target azure hue 225/360, keep S,V but nudge V up
nh=N.full_like(h,225/360)
def hsv2rgb(h,s,v):
    i=N.floor(h*6);f=h*6-i;p=v*(1-s);q=v*(1-s*f);t=v*(1-s*(1-f));i=i.astype(int)%6
    R=N.choose(i,[v,q,p,p,t,v]);G=N.choose(i,[t,v,v,q,p,p]);B=N.choose(i,[p,p,t,v,v,q]);return N.stack([R,G,B],-1)*255
az=hsv2rgb(nh,N.clip(S*0.98,0,1),N.clip(V*1.0,0,1))
out[ind]=az[ind]
bgc=np.array([239,241,247],np.float32)
H=out.shape[0]
if len(sys.argv)>6: out[(np.arange(H)+y0>1192)[:,None]&(np.arange(out.shape[1])>620)[None,:]]=bgc
for i in range(22):
    k=(i+1)/23; out[H-22+i]=out[H-22+i]*(1-k)+bgc*k
Image.fromarray(N.clip(out,0,255).astype(N.uint8)).save(dst)
print(out[5,5])
