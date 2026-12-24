# 인물마다 재어 둔 자리(원본 1254px) → spec.json
import json,cv2,numpy as np,sys
#id: eye y 기준, 목표 눈높이(게임 px), [왼눈 x0,y0,x1,y1],[오른눈], 입 [xl,yl,xr,yr,가운데], 입술, 눈썹 [안쪽],[바깥] ×2, 그 외
W={
'miyamoto':dict(poly=[[(515,367),(518,356),(526,344),(537,336),(552,333.5),(572,334),(586,343),(596,357),(593,371),(580,381),(548,381.5),(528,374)],[(663,357),(673,343),(687,334),(707,333.5),(721,338),(732,347),(740,360),(742,366),(731,374),(712,381),(679,381),(667,371)]],t=234,c=630,L=(516,333.5,596,381),R=(663.5,333.5,743,381),m=(597,457.5,665.5,457.5,467),box=(584,446,679,488),br=[[(594,303),(516,316)],[(662,304),(735,315)]],lidink='#33211c',pen=dict(ink='#3a2620',lip=6.4,lipc='#f1b5a2',low='#a3604a')),
'tanaka':dict(t=230,c=634,L=(529,302.5,605,327.5),R=(664,302.5,739,327.5),m=(594.7,431,675,431,434.8),box=(582,420,688,459),br=[[(610,285),(524,284)],[(657,285),(740,281)]],lash=0,lidw=.7,lidink='#1c1618',browlim=295,keep=[(520,290,750,302)],pen=dict(ink='#1d1512',lip=0,lipc='',low='#8d5a45',sh=[8.6,11.6,2.6,'#c69a7a'])),
'nakai':dict(t=229,c=628,L=(524,298,601,322),R=(652,298,727,322),m=(588.9,419,670,418.5,421.6),box=(576,407,683,446),br=[[(608,281),(521,281)],[(646,281),(731,282)]],lash=0,lidw=.75,lidink='#1c1618',pen=dict(ink='#1d1512',lip=0,lipc='',low='#8d5a45',sh=[10.6,11,2.6,'#c69a7a'])),
'emma':dict(poly=[[(516,346),(520,336),(526,324),(537,315),(552,313.5),(575,316),(590,329),(597,346),(592,360),(575,369),(545,370.5),(530,366),(522,354)],[(660,346),(667,329),(680,316),(700,314.5),(712,318),(724,320),(734,332),(742,342),(738,352),(729,366),(712,371),(682,369),(665,360)]],t=234,c=628,L=(511,313.5,596,370),R=(660,313.5,745,370),m=(593.3,445.5,665,445.5,451.4),box=(580,433,678,474),br=[[(598,297),(526,294)],[(652,297),(724,291)]],lidink='#4c2a16',pen=dict(ink='#5a3420',lip=7.6,lipc='#f5ab92',ul=2.8,ulc='#f2a78f',low='#a3604a')),
'tencho':dict(t=231,c=626,L=(519,361,594,392.5),R=(656,361,730,392.5),m=(584.4,493.6,668.6,493.6,500),box=(573,485,680,528),br=[[(596,337),(507,345)],[(654,337),(739,345)]],lash=0,lidw=.75,lidink='#1c1210',sf=2,pen=dict(ink='#1d1512',lip=0,lipc='',low='#8d5a45')),
'kimura':dict(t=233,c=633,L=(533,300,605,322.5),R=(660,300,730,322.5),m=(582,440.8,685.8,440,436.9),box=(573,427,694,468),br=[[(612,293),(520,283)],[(652,293),(742,284)]],lash=0,lidw=.7,lidink='#2a1a16',pen=dict(ink='#3a231a',open=.27,lip=0,lipc='',low='#85503a',sh=[13.6,10.2,3,'#b98a6a'])),
'suzuki':dict(t=246,c=631,L=(516,334.5,597,366),R=(664,334.5,742,366),m=(590.8,449.4,674,449.4,457.5),box=(580,437,687,480),br=[[(593,288),(521,310)],[(661,288),(732,309)]],lidink='#33211c',lidw=.85,pen=dict(ink='#3a2620',lip=6.2,lipc='#efa697',low='#99594c')),
'yamada':dict(t=229,c=630,L=(535.5,368.5,601,391),R=(658.5,368.5,722,391),m=(576.4,488.6,685.3,488.6,495.5),box=(563,477,699,530),br=[[(604,355),(522,355)],[(650,355),(733,355)]],lash=0,lidw=.7,lidink='#1c1210',pen=dict(ink='#1d1512',open=.27,lip=0,lipc='',low='#8a5030',sh=[13.4,18.4,3,'#c08558'])),
'sato':dict(poly=[[(525,331),(530,318),(540,306),(553,299),(568,296.5),(583,299),(594,309),(597,320),(594,335),(584,345),(556,348.5),(536,343)],[(661,320),(664,308),(675,299),(690,296.5),(704,298.5),(716,306),(726,317),(733,331),(724,342),(704,348.5),(676,345),(663,335)]],t=231,c=629,L=(524.5,297,596,349),R=(661,297,732,349),m=(595.8,429,670.3,427.5,432.8),box=(583,417,683,452),br=[[(600,266),(530,276)],[(650,266),(722,276)]],lash=0,lidw=1,lidink='#3b2a20',pen=dict(ink='#3b2a20',w=1.6,lip=0,lipc='',low='#96604a')),
'mori':dict(t=231,c=628,L=(535.5,389,600,411),R=(653.5,389,717,411),m=(581,506.3,676.5,506.3,508),box=(570,494,688,539),br=[[(612,384),(525,379)],[(643,384),(726,378)]],lash=0,lidw=.7,lidink='#140e0c',pen=dict(ink='#140e0c',open=.3,lip=0,lipc='',low='#8a5030',sh=[13.8,12,2.6,'#c0906e'])),
'leo':dict(t=230,c=631,L=(530,345.5,601,387),R=(658.5,345.5,729,387),m=(582,463.6,679.7,463.6,471.4),box=(569,449,693,505),br=[[(608,342),(520,337)],[(648,342),(735,337)]],lash=0,lidw=.95,lidink='#1c1210',pen=dict(ink='#24140f',open=.3,lip=11.4,lipc='#d38260',ul=5,ulc='#c9745a',low='#8a4030',hi=0,sh=[12.8,17.8,3.4,'#a7613f'])),
}
r=lambda v:round(float(v),1)
for id in (sys.argv[1:] or W):
    w=W[id];cs=951;K=627/cs;im=cv2.imread(f'/home/claude/w/art/{id}/normal.png',cv2.IMREAD_UNCHANGED)[...,:3][...,::-1].astype(int);ey=(w['L'][1]+w['L'][3])/2;x0=round(w['c']-cs/2);y0=round(ey-w['t']/K);g=lambda x,y:(r((x-x0)*K),r((y-y0)*K))
    # 피부색: 눈 바로 아래 볼
    P=np.concatenate([im[int(e[3])+4:int(e[3])+14,int(e[0])+18:int(e[2])-12].reshape(-1,3) for e in(w['L'],w['R'])]);sk=np.median(P,0)
    lids=[]
    for i,(a,b,c,d) in enumerate((w['L'],w['R'])):
        # 눈: 피부와 다른 점들의 겉둘레
        q=im[int(b):int(d)+1,int(a):int(c)+1];m=(np.abs(q-sk).sum(2)>60).astype(np.uint8);n,lb,st,_=cv2.connectedComponentsWithStats(m);m=np.isin(lb,[k for k in range(1,n) if st[k,4]>14]).astype(np.uint8);pts=np.argwhere(m)[:,::-1]+[int(a),int(b)];h=cv2.convexHull(pts.astype(np.float32)).reshape(-1,2);ce=h.mean(0);v=h-ce;h=ce+v*(1+3/np.linalg.norm(v,axis=1,keepdims=True))
        if 'keep' in w:h[:,1]=np.maximum(h[:,1],w['keep'][0][3])
        if 'poly' in w:h=np.array(w['poly'][i])
        o,n_=(a+3,c-2) if i==0 else (c-3,a+2);H=d-b;Wd=c-a;my=(b+d)/2;mx=(a+c)/2
        lids.append(dict(poly=[[r(x),r(y)] for x,y in h],line=[[r(o),r(b+.52*H)],[r(mx),r(d+.12*H)],[r(n_),r(b+.6*H)]],smile=[[r(o+(1 if i==0 else -1)),r(my+.1*Wd)],[r(mx),r(my-.26*Wd)],[r(n_),r(my+.1*Wd)]]))
    xl,yl,xr,yr,yc=w['m'];A,B=g(xl,yl),g(xr,yr);sag=(yc-(yl+yr)/2)*K;L=lambda dx,dy,s:[r(A[0]+dx),r(A[1]+dy),r(B[0]-dx),r(B[1]+dy),r(s)]
    X,Y=g(*w['box'][:2]);X2,Y2=g(*w['box'][2:]);bx=[round(X),round(Y),round(X2-X),round(Y2-Y)];fx,fy=g(w['c'],ey);e0=g(w['L'][0]-10,w['L'][1]-12);e1=g(w['R'][2]+10,w['L'][3]+12)
    neg=sag<0
    S=dict(crop=[x0,y0,cs],face=[round(fx-107),round(fy-70),214,186],eye=[round(e0[0]),round(e0[1]),round(e1[0]-e0[0]),round(e1[1]-e0[1])],skin={k:bx for k in('normal','happy','angry','worry')},
      lip=dict(normal=L(0,0,sag),happy=L(1 if neg else -2,-1.5,3 if neg else sag+1.6),angry=L(3,2,-3.2 if neg else -2),worry=L(5,1.5,-1.5)),lids=lids,skinc=[int(v) for v in sk],brows=[[list(p) for p in b] for b in w['br']],pen={'w':1.75,'gap':1 if id in('sato','miyamoto') else 0,**w['pen']})
    if id in('kimura','leo','mori','yamada'):S['shb']=[-17,-5]
    if id in('nakai','tencho'):S['iris']='blue' if id=='nakai' else 'brown'
    for k in('lash','lidw','lidink','browlim','keep','sf'):
        if k in w:S[k]=w[k]
    json.dump(S,open(f'/home/claude/w/art/{id}/spec.json','w'));print(id,'눈',[(round(a),round(b)) for a,b in(g(*w['L'][:2]),g(*w['L'][2:]))],'피부',S['skinc'],'머리끝',round((np.nonzero(cv2.imread(f'/home/claude/w/art/{id}/normal.png',-1)[...,3].max(1)>128)[0][0]-y0)*K))
