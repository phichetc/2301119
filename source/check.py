import sys
from sympy import *
x,y,h,t=symbols('x y h t',real=True)
X=x
def near(a,b,e): return abs(N(a)-N(b))<=e
def eq(a,b):
    d=sympify(a)-sympify(b)
    if not d.free_symbols: return abs(N(d))<1e-9
    return all(abs(complex(N(d.subs({s:v for s in d.free_symbols}))))<1e-8 for v in(Rational(37,100),Rational(29,10),Rational(73,10)))
def anti(F,f): return eq(diff(F,x),f)
def imp(F,a,b,v): return eq(F.subs({x:a,y:b}),0) and eq((-diff(F,x)/diff(F,y)).subs({x:a,y:b}),v)
bad=n=0
for fn in sys.argv[1:]:
    title=''
    for l in open(fn):
        if l[0] in '=?!#': title=l.strip()
        if l.startswith('%%'):
            n+=1
            try: r=eval(l[2:].strip())
            except Exception as e: r=repr(e)
            if r is not True and r!=True: bad+=1; print('BAD',title,'|',l.strip()[:150],'->',r)
print(n,'checks',bad,'bad')
