import json,re,sys
R='/home/claude/belgesel'
FUN=['kaka','koku','osur','kus','amuda','rekor','dünyanın','en büyük','en hızlı','en küçük','dev ','kat ','kilo','metre','ton','bin','yüz','kalp','zehir','dişi','dil','göz','?','gizli','sır','süper','inanılmaz','tıpkı','kadar']
BAD=('Ve ','Sonra','Ama ','Bu yüzden','O yüzden','Böylece','Bu da','Bunu','Onu','Onlar','Bu ','Yani','Bir de','Ayrıca','Hem')
def sec(slug):
    p=open(f'{R}/{slug}/index.html',encoding='utf-8').read()
    tx=json.loads(re.search(r'const TX=(\[.*?\]);',p,re.S).group(1))
    dur=json.loads(re.search(r'const DUR=(\[.*?\]);',p,re.S).group(1))
    n=len(tx);end=next((i for i,l in enumerate(tx) if 'toparlay' in l.lower()),n)
    L=lambda a,b:sum(dur[a:b+1])+0.6*(b-a)
    # 1: girişten
    b=0
    while b<end-1 and L(0,b)<30:b+=1
    out=[(0,b)]
    # 2: en ilginç pencere
    best=None
    for a in range(b+2,end):
        if tx[a].startswith(BAD):continue
        for c in range(a,end):
            l=L(a,c)
            if l>50:break
            if l<28:continue
            s=sum(sum(tx[k].lower().count(w) for w in FUN)+tx[k].count('!') for k in range(a,c+1))/l*30
            if '?' in tx[a] or tx[a].startswith('Peki'):s+=3
            if best is None or s>best[0]:best=(s,a,c)
    if best:out.append((best[1],best[2]))
    return out
if __name__=='__main__':
    for s in sys.argv[1:]:
        r=sec(s);print(s,r)
