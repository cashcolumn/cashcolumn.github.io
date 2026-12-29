((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zI(d){var w,v,u,t=B.b("^\\d+",!0,!1).n(d),s=d.split(" ")
if(s.length===2){w=B.ap(s[0],null)
v=D.Wb.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Wb.h(0,d)
else{w=t.b[0]
w.toString
u=B.ap(w,null)}return u!=null&&u>=1&&u<=31?u:null},
r2(d,e,f){var w=B.ac(B.ao(d,e+1,0,0,0,0,0))
return B.ao(d,e,f>w?w:f,0,0,0,0)},
cWa(d,e){var w=B.ao(B.L(d),B.W(d),B.ac(d),0,0,0,0),v=A.r2(B.L(d),B.W(d),e)
return v.ea(w)?A.r2(B.L(d),B.W(d)+1,e):v},
ecU(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.awW()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).n(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ao(B.ap(w,null),12,31,0,0,0,0)}v=D.h6.h(0,w[1])
v.toString
w=w[2]
u=B.aZ(w==null?"":w,null)
if(u==null)u=v<B.W(e)?B.L(e)+1:B.L(e)
return B.ao(u,v+1,0,0,0,0,0)},
a1t(d,e,f){var w,v,u,t,s=B.ao(B.L(e),B.W(e),B.ac(e),0,0,0,0)
A.e9K(d,s)
w=new A.cx1(s)
v=new A.cxs()
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cx2(v))
d.bS(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cx3(v))
d.bS(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cx4(v))
d.bS(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cxf(v,w,s))
d.bS(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cxi(s,v))
d.bS(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cxj(v,w,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cxk(v,s))
d.bS(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cxl(v))
d.bS(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cxm(v))
d.bS(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cxn(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cxo(v,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cx5(s,v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cx6(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cx7(v))
if(!C.c.A(d.a,new A.cx8())){u=new A.cxr(d)
d.bS(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cx9(u,v,w,s))
d.bS(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.awW()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cxa(s,w,u,v))}d.bS(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cxb(v))
d.bS(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cxc(s,v))
u=new A.cxp(w,s,v)
t=$.awW()
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cxd(u))
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cxe(u))
d.bS(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cxg(u))
d.bS(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cxh(s,v,w))},
e9K(d,e){var w,v=new A.cs_(e),u=new A.cs9(e),t=new A.csf(e)
d.bS(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cql())
w=new A.crR(v,e)
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cqm(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cqn(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cqy(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.cqJ(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cqU(w))
w=$.awW()
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.cr4(v,t))
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.crf(v,t))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.crq(v,u))
d.bS(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.crB(v,u))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.crL(v,new A.cs8()))
D.dDw.aK(0,new A.cqo(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bS(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cqp(e))
d.bS(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cqq())
v=new A.crM()
d.bS(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cqr(e,v))
d.bS(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.cqs(v))
d.bS(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.cqt(e,v))},
cx1:function cx1(d){this.a=d},
cxs:function cxs(){},
cxt:function cxt(){},
cx2:function cx2(d){this.a=d},
cx3:function cx3(d){this.a=d},
cx4:function cx4(d){this.a=d},
cxf:function cxf(d,e,f){this.a=d
this.b=e
this.c=f},
cxi:function cxi(d,e){this.a=d
this.b=e},
cxj:function cxj(d,e,f){this.a=d
this.b=e
this.c=f},
cxk:function cxk(d,e){this.a=d
this.b=e},
cxl:function cxl(d){this.a=d},
cxm:function cxm(d){this.a=d},
cxn:function cxn(d){this.a=d},
cxo:function cxo(d,e){this.a=d
this.b=e},
cx5:function cx5(d,e){this.a=d
this.b=e},
cx6:function cx6(d){this.a=d},
cx7:function cx7(d){this.a=d},
cx8:function cx8(){},
cxr:function cxr(d){this.a=d},
cx9:function cx9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxa:function cxa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxb:function cxb(d){this.a=d},
cxc:function cxc(d,e){this.a=d
this.b=e},
cxp:function cxp(d,e,f){this.a=d
this.b=e
this.c=f},
cxq:function cxq(d){this.a=d},
cxd:function cxd(d){this.a=d},
cxe:function cxe(d){this.a=d},
cxg:function cxg(d){this.a=d},
cxh:function cxh(d,e,f){this.a=d
this.b=e
this.c=f},
cs_:function cs_(d){this.a=d},
cs4:function cs4(){},
cs9:function cs9(d){this.a=d},
csf:function csf(d){this.a=d},
cql:function cql(){},
cq8:function cq8(){},
crR:function crR(d,e){this.a=d
this.b=e},
cqm:function cqm(d){this.a=d},
cqn:function cqn(d){this.a=d},
cqy:function cqy(d){this.a=d},
cqJ:function cqJ(d){this.a=d},
cqU:function cqU(d){this.a=d},
cr4:function cr4(d,e){this.a=d
this.b=e},
crf:function crf(d,e){this.a=d
this.b=e},
crq:function crq(d,e){this.a=d
this.b=e},
crB:function crB(d,e){this.a=d
this.b=e},
cs8:function cs8(){},
crL:function crL(d,e){this.a=d
this.b=e},
cqo:function cqo(d,e,f){this.a=d
this.b=e
this.c=f},
cq7:function cq7(d,e){this.a=d
this.b=e},
cqp:function cqp(d){this.a=d},
cqq:function cqq(){},
cq6:function cq6(){},
crM:function crM(){},
cqr:function cqr(d,e){this.a=d
this.b=e},
cqs:function cqs(d){this.a=d},
cqt:function cqt(d,e){this.a=d
this.b=e},
daa(d){return new B.ih(A.e7v(d),x.D)},
e7v(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$daa(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.b.bH(w,"'s")?3:4
break
case 3:v=5
return e.b=C.b.O(w,0,w.length-2),1
case 5:case 4:v=C.b.bH(w,"s'")?6:7
break
case 6:v=8
return e.b=C.b.O(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.b.bH(w,"s")&&!C.b.bH(w,"ss")?9:11
break
case 9:v=12
return e.b=C.b.O(w,0,s-1),1
case 12:v=C.b.bH(w,"es")?13:14
break
case 13:v=15
return e.b=C.b.O(w,0,s-2),1
case 15:case 14:v=C.b.bH(w,"ies")?16:17
break
case 16:v=18
return e.b=C.b.O(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
Lq(d){var w,v,u
for(w=new B.mi(A.daa(d).a());w.k();){v=w.b
u=$.EJ().h(0,v)
if(u!=null)return u}return null},
d6(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.ak){++w
continue}u=Math.min($.dSw(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.c.b_(a0,w,w+u)
if(C.c.A(m,new A.cxv()))break A
l=B.z(m).i("au<1,i>")
k=new B.au(m,new A.cxw(),l).a8(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a_))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.c.gE(m)
i=i.a===D.ak&&$.iV().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.c.gE(m)
i=$.EJ().h(0,"birthday card")
i.toString
n=new A.q0(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.c.gE(m)
i=$.EJ().h(0,"superdrug")
i.toString
n=new A.q0(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.Lq(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.Lq(k)
if(f==null)break A
e=new B.au(m,new A.cxx(),l).a8(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.q0(w,u,k,B.fR(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.e8P(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
e8P(d,e){var w,v
if(d.a===D.ak&&$.iV().j(0,d.c))return null
w=d.c
v=$.e8X.cG(w,new A.cli(w))
return v==null?null:new A.q0(e,1,w,d.b,v)},
daS(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.daS(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.b.a5(d,v)===C.b.a5(e,v):C.b.a5(d,v)===C.b.a5(e,w)},
nj(d,e,f){return new A.DD(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cRt(d){var w=B.B(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.b.W(B.B(w,v," "))},
dWy(d){var w=d.length
return w>3&&C.b.bH(d,"s")&&!C.b.bH(d,"ss")?C.b.O(d,0,w-1):d},
xi(d){var w=C.b.bW(A.cRt(d),B.b("\\s+",!0,!1))
return new B.au(w,A.dca(),B.z(w).i("au<1,i>")).a8(0," ")},
FW(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.z(d).i("n<1>")
v=w.i("w.E")
u=B.x(new B.n(d,new A.aFB(),w),v)
t=B.x(new B.n(d,new A.aFC(),w),v)
w=new A.aFE()
v=new A.aFF()
if(t.length!==0){s=C.c.gE(t)
if(u.length===0)return s
r=A.d2N(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.c.gE(w)===B.a0(r.e.a)&&D.eAG.j(0,C.c.gE(w))||D.ezP.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d2N(u)
if(v.$1(r))v=C.c.A(u,w)||C.c.A(e,new A.aFD())
else v=!1
if(v){w=B.a0(new B.n(u,w,B.z(u).i("n<1>")))
return w==null?r:w}return r},
d2N(d){var w=B.z(d).i("n<1>"),v=new B.n(d,new A.aFv(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a0(new B.n(d,new A.aFw(),w))
return w==null?C.c.gE(d):w},
q0:function q0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cxv:function cxv(){},
cxw:function cxw(){},
cxx:function cxx(){},
cli:function cli(d){this.a=d},
DD:function DD(d,e,f){this.a=d
this.b=e
this.c=f},
aFt:function aFt(d){this.a=d
this.b=$},
aFu:function aFu(){},
aFG:function aFG(d){this.a=d},
aFH:function aFH(d){this.a=d},
aFI:function aFI(d){this.a=d},
aFx:function aFx(d,e){this.a=d
this.b=e},
aFy:function aFy(d){this.a=d},
aFz:function aFz(d){this.a=d},
aFA:function aFA(d){this.a=d},
aFB:function aFB(){},
aFC:function aFC(){},
aFE:function aFE(){},
aFF:function aFF(){},
aFD:function aFD(){},
aFv:function aFv(){},
aFw:function aFw(){},
eah(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.ap(p,null)
p=d.h(0,3)
p.toString
v=B.ap(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.dc8&&v<=12
else t=!0
s=t?v:w
r=t?w:v
if(s<1||s>12||r<1||r>31){p=d.h(0,0)
p.toString
return p}A:{if(1===r||21===r||31===r){p="st"
break A}if(2===r||22===r){p="nd"
break A}if(3===r||23===r){p="rd"
break A}p="th"
break A}q=d.h(0,4)==null?"":" 20"+B.e(d.h(0,4))
return"on "+C.c9[s-1]+" "+r+p+q},
dc9(d){var w,v,u,t=null,s=B.an(B.an(d,$.dPe(),A.ecV(),t),$.dQT(),new A.cxz(),t),r=$.dGi(),q=B.an(B.an(B.an(B.B(s,r,"a hundred"),$.dJi(),new A.cxA(),t),$.dLT(),new A.cxB(),t),$.dMo(),new A.cxC(),t)
for(s=$.dFw(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.B(q,v.a,v.b)}for(s=$.dNM(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.an(q,u.a,new A.cxD(v),t)}return q},
cxz:function cxz(){},
cxA:function cxA(){},
cxB:function cxB(){},
cxC:function cxC(){},
cxD:function cxD(d){this.a=d},
cRu(d){var w=J.LZ(d)
C.c.cq(w,new A.aFK())
return new B.au(w,B.avy(),B.z(w).i("au<1,i>")).a8(0,"|")},
xj(d){return B.b(d,!1,!1)},
cRv(d){var w=B.b("\\s+",!0,!1),v=B.B(d.toLowerCase(),w," ")
w=D.z2.h(0,v)
return w==null?$.awd().h(0,v):w},
d2Q(d){var w,v,u
if(d==null)return null
w=C.b.bW(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.q7.h(0,C.c.gE(w))
v.toString
if(w.length<2)return v
u=D.q7.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d2O(d){var w=B.de(C.b.F(B.B(d,",","")," ","."))
return C.h.a7((w==null?0:w)*100)},
dWA(d){var w,v,u,t=$.deC().n(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.Lx(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cRv(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.Yf(u.b.test(w),v)},
d2P(d,e){var w=C.e.S(d,100)===0&&!E.cW3(E.Ev(e).a)?0:2
return C.h.ao(d/100,w)+" dollars"},
dWB(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.an(d,$.deI(),new A.aFR(),t)
s.a=q
q=B.an(q,$.deD(),new A.aFS(),t)
s.a=q
w=new A.aFY(r)
q=B.an(B.an(q,$.cXq(),new A.aFT(w),t),$.deB(),new A.aFU(w),t)
s.a=q
q=B.an(q,$.cXr(),new A.aFV(s,r),t)
s.a=q
q=B.an(q,$.deE(),new A.aFW(r),t)
s.a=q
v=$.deF().n(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.Lx(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cRv(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.c.aM(r,new A.aFX()))return t
return new A.aFJ(s.a,r)},
dWz(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.be(w,0,v),t=J.Z(u.a),u=u.b,s=new B.bK(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a2(B.aU())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.be(d,0,v),t=J.Z(v.a),v=v.b,s=new B.bK(t,v),r=J.al(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a2(B.aU())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bJ(e.b,new A.aFM())
m=B.x(w,w.$ti.i("w.E"))
if(C.c.cf(m,0,new A.aFN(),x.S)===C.c.gU(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.c.gU(u).a},
aFJ:function aFJ(d,e){this.a=d
this.b=e},
aFK:function aFK(){},
aFR:function aFR(){},
aFS:function aFS(){},
aFY:function aFY(d){this.a=d},
aFT:function aFT(d){this.a=d},
aFU:function aFU(d){this.a=d},
aFV:function aFV(d,e){this.a=d
this.b=e},
aFW:function aFW(d){this.a=d},
aFX:function aFX(){},
aFO:function aFO(d){this.a=d},
aFP:function aFP(d){this.a=d},
aFQ:function aFQ(){},
aFL:function aFL(d){this.a=d},
aFM:function aFM(){},
aFN:function aFN(){},
zs(d,e,f,g){return new A.apW(d,e,f,g,B.c([],x.R),B.H(x.a))},
zt(d){return B.b(d,!1,!1)},
e4k(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bU||v.c==="and")return!1
if(u===D.ak){v=$.iV().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cUB(d){return C.b.W(new B.au(B.c(d.b.split(" "),x.s),new A.c2e(),x.C).a8(0," "))},
Lb(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.iV().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e34(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bS(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bF5())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).n(c5.gbZ())
if(w!=null){v=B.aA(J.bJ(c4.b,new A.bF6(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bJ(u,new A.bF7())
s=B.x(t,t.$ti.i("w.E"))
if(s.length===0)return!1
A.e36(c4,c5,s)
t=c5.gbZ()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.b.W(C.b.F(B.B(t,r,""),$.cZQ(),""))
t=c5.a
r=B.z(t).i("n<1>")
p=B.x(new B.n(t,new A.bFi(),r),r.i("w.E"))
t=B.z(s).i("n<1>")
o=B.aA(new B.n(s,new A.bFq(),t))
if(o==null)o=C.c.gG(s)
r=c5.a
n=new A.z6(c4,u,r,"!!",!1)
m=new A.bFy(n)
l=new A.bFx(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.c.gG(r).a===D.ak){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.ak)r.push(g)}f=c4.a.p0(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.d6(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.z(u))
e.pop()
C.c.cP(e,new A.bFr())
c4.a7L(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.f8(p[p.length-2],n.mh(o))
a0=c4.f8(C.c.gG(p),n.mh(o))
if(d+a0===Math.abs(o.a)){v=o.aS()
v.db=null
v.bo(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bFs(d))}}if(A.e33(c4,c5.gbZ(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e35(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.c.gU(p)
a2=new A.bFz(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFt(a2))
t=B.b("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.b("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)u=a4<=a5||a4>a5*1.35
else u=!1
if(u)return a3&&a4>a5
return l.$2(B.c([o],x.R),new A.bFu(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.f8(a1,D.ch)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFv(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.f8(a1,D.ch)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFw(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).n(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.c.kI(c5.a,new A.bF8())
a7=n.Yg("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.b.a5(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.c.C(c4.f,u)
return!0}}a8=c4.f8(a1,D.ch)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bF9(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.f8(a1,D.ch)
return l.$2(B.c([o],x.R),new A.bFa(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFb(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFc(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.f8(a1,D.ch)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFd(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).n(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.ap(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bFe(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).n(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.ap(t,c3)
u=m.$1(C.b.O(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bFf(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).n(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.ap(u,c3)
return l.$2(B.c([o],x.R),new A.bFg(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bFh(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFj(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).n(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bFA().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.f8(a1,D.ch)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bFk(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rD(q)
r=r==null?c3:r.b
if(t.n(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.Lb(t)
r=B.c([a1,D.akj,D.akg],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.ak){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.z6(c4,u,r,"",!1).Yg(new A.pZ(r).gbZ(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.c.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aA(new B.n(s,new A.bFl(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bFm(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aA(new B.n(s,new A.bFn(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bFo(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.c.bJ(c5.a,a1)
t=new A.pZ(C.c.b_(c5.a,b9,c0)).gbZ()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.B(t,j,"")
j=$.cZQ()
c1=C.b.W(B.fR(t,j,"",0))
c2=new A.z6(c4,u,c5.a,"!!",!1).rD(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.p(0,C.c.gU(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b6<1>")
u=B.x(new B.b6(b8,u),u.i("w.E"))
return l.$2(u,new A.bFp(c4,b8,n))}return!1},
e36(d,e,f){var w,v,u,t,s,r,q,p=new A.bG1(f)
e.bS(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bFU(d,p))
e.bS(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bFV(d,p))
w=B.z(f).i("n<1>")
v=B.x(new B.n(f,new A.bFW(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.c.gU(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gbZ()
w=w.b.test(u)}if(w){t=C.c.dq(e.a,new A.bFX())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a_)++t
w=B.c([D.aki],x.U)
C.c.C(w,C.c.dF(e.a,t))
w.push(D.Fd)
for(u=C.c.gU(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oG(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bS(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bFY(f))
e.bS(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bFZ())
e.bS(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bG_(f))
e.bS(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bG0())},
e33(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bF4(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bEO())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).n(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEP())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).n(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEQ())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).n(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.n(B.B(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).n(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bEX(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aA(J.bJ(a5.b,new A.bEY(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEZ(a5,a8,b0))}if(a4!==1)return!1
n=C.c.gU(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).n(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bF_(a5,n,b0))}a4=$.dyc()
if(a4.b.test(a7)&&a5.f8(n,D.ch)<Math.abs(a9.a))return!0
a4=J.bJ(a5.b,new A.bF0())
l=B.x(a4,a4.$ti.i("w.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.c.cf(l,0,new A.bF1(),x.S)===a5.f8(n,D.ch)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.f8(n,b0.mh(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.f8(n,b0.mh(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bF2(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bF3(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.f8(n,D.ch)
if(i&&C.c.A(l,new A.bER(k)))return!1
return b1.$2(l,new A.bES(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bET(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).n(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bEU(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).n(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.f8(n,b0.mh(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bEV(k,f))}k=a5.f8(n,D.ch)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).n(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).n(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a0(new B.i_(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bEW(a7,k,e))},
e35(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).n(a2)
if(a0==null)w=null
else{v=a1.a.gj1()
u=a0.b[1]
u.toString
w=v.ns(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bFB(),B.z(a4).i("n<1>")),new A.bFC(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).n(a2)!=null){t=C.c.hO(a3.a,new A.bFD())
v=B.c([],x.U)
for(u=a3.a,u=B.bf(u,t+1,null,B.z(u).c),s=u.$ti,u=new B.b2(u,u.gt(0),s.i("b2<aL.E>")),s=s.i("aL.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.ak)v.push(r)}q=a1.a.p0(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aS()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fw(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rD(a2)
o=v==null?null:B.aA(v.a)
v=B.x(a3.a,x.F)
n=new A.pZ(v)
v=a1.d
A.a1t(n,v,!1)
u=n.a
m=B.a0(new B.n(u,new A.bFH(),B.z(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aS()
u.db=null
u.oG(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bFI())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bFJ(),B.z(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bFK())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).n(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rD(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bFL())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).n(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rD(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bFM())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.c.gG(a4).z==null)return a7.$2(B.c([C.c.gG(a4)],x.R),new A.bFN(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).n(a2)
if(g!=null&&C.c.aM(a4,new A.bFO())){f=C.c.cf(a4,0,new A.bFE(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bFF(a4,f,C.b.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.c.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bFG(e,Math.abs(u),Math.abs(v)))}return!1},
e37(d,e){var w,v,u=new A.bGj(),t=new A.bGk(d,e)
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bG7())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bG8())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bG9(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bGb(t,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bGc(t,d,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bGd(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bGe(u,d))
e.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bGf(u,t))
w=e.a
if(new B.n(w,new A.bGg(),B.z(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gbZ()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bS(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bGh(w))
w=w.a
if(w!=null){e.bS(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bGi(t,d,w,u))
e.bS(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bGa())}}},
dWK(d,e){var w=x.N,v=x.v
return new A.G1(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
la(d){return d.length===0?d:d[0].toUpperCase()+C.b.a5(d,1)},
dWM(d){var w,v,u,t,s,r=A.cP(d)
A.a1t(r,new B.a4(Date.now(),0,!1),!1)
w=A.FW(A.d6(r.a),r.a)
if(w!=null)return B.c([C.b.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uH(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bf(v,0,B.d8(3,"count",x.S),x.N).dA(0)},
dWN(d){var w=A.cP(d).a,v=A.FW(A.d6(w),w),u=v==null?null:B.a0(v.e.a)
return u==null?"":$.A3().h(0,u).a},
cRy(d,e){if(e!=null&&A.xi(e.b)===A.xi(d.c))return""
return A.la(B.B(d.d,"_"," "))},
uH(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.ak){t=u.c
s=$.iV().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
dWL(d){var w=B.z(d).i("n<1>")
w=B.Ip(new B.n(d,new A.aGx(),w),3,w.i("w.E"))
w=B.id(w,new A.aGy(),B.F(w).i("w.E"),x.N).a8(0," ")
return A.la(B.B(w,"_"," "))},
apW:function apW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c3w:function c3w(d){this.a=d},
c3u:function c3u(d){this.a=d},
c3v:function c3v(){},
c3x:function c3x(){},
c3q:function c3q(d){this.a=d},
c3r:function c3r(){},
c3p:function c3p(d,e){this.a=d
this.b=e},
c3n:function c3n(){},
c3s:function c3s(){},
c3t:function c3t(d){this.a=d},
c3o:function c3o(d){this.a=d},
c4i:function c4i(d){this.a=d},
c4j:function c4j(){},
c47:function c47(d){this.a=d},
c48:function c48(){},
c4c:function c4c(){},
c4e:function c4e(){},
c4f:function c4f(){},
c2c:function c2c(){},
c2d:function c2d(){},
c4l:function c4l(){},
c4m:function c4m(){},
c4n:function c4n(){},
c4o:function c4o(){},
c4p:function c4p(d){this.a=d},
c13:function c13(){},
c14:function c14(){},
c2m:function c2m(){},
c2n:function c2n(){},
c2k:function c2k(){},
c2o:function c2o(){},
c2q:function c2q(d){this.a=d},
c2r:function c2r(){},
c2s:function c2s(){},
c2t:function c2t(d){this.a=d},
c2f:function c2f(){},
c2g:function c2g(){},
c2h:function c2h(){},
c2i:function c2i(){},
c2j:function c2j(){},
c2U:function c2U(d,e,f){this.a=d
this.b=e
this.c=f},
c2S:function c2S(d){this.a=d},
c3i:function c3i(d){this.a=d},
c3g:function c3g(){},
c3h:function c3h(){},
c3j:function c3j(){},
c3k:function c3k(d){this.a=d},
c3f:function c3f(){},
c3l:function c3l(){},
c3m:function c3m(){},
c2F:function c2F(){},
c2G:function c2G(){},
c2y:function c2y(){},
c2z:function c2z(){},
c2H:function c2H(){},
c2O:function c2O(){},
c2Q:function c2Q(){},
c2B:function c2B(){},
c2D:function c2D(d,e,f){this.a=d
this.b=e
this.c=f},
c2E:function c2E(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2I:function c2I(d){this.a=d},
c2J:function c2J(){},
c2K:function c2K(){},
c24:function c24(){},
c25:function c25(){},
c23:function c23(){},
c26:function c26(){},
c22:function c22(){},
c27:function c27(){},
c21:function c21(){},
c1l:function c1l(d){this.a=d},
c1m:function c1m(){},
c1n:function c1n(d){this.a=d},
c1y:function c1y(){},
c1z:function c1z(){},
c1A:function c1A(){},
c1B:function c1B(){},
c1D:function c1D(d){this.a=d},
c1k:function c1k(){},
c1C:function c1C(){},
c1E:function c1E(){},
c34:function c34(){},
c35:function c35(){},
c36:function c36(){},
c37:function c37(){},
c17:function c17(d){this.a=d},
c18:function c18(){},
c19:function c19(){},
c1b:function c1b(){},
c1c:function c1c(d){this.a=d},
c2e:function c2e(){},
c3K:function c3K(){},
c3L:function c3L(){},
c3M:function c3M(){},
c3z:function c3z(d){this.a=d},
c3A:function c3A(d){this.a=d},
c3B:function c3B(){},
c3I:function c3I(){},
c3J:function c3J(){},
c3C:function c3C(){},
c3D:function c3D(){},
c3E:function c3E(){},
c3F:function c3F(){},
c3G:function c3G(){},
c3H:function c3H(){},
c3y:function c3y(d){this.a=d},
c1j:function c1j(d){this.a=d},
c1N:function c1N(){},
c1O:function c1O(){},
c1P:function c1P(){},
c1U:function c1U(){},
c1V:function c1V(){},
c1W:function c1W(){},
c1X:function c1X(d){this.a=d},
c1Y:function c1Y(){},
c3Q:function c3Q(){},
c3R:function c3R(){},
c32:function c32(){},
c42:function c42(d){this.a=d},
c43:function c43(d,e,f){this.a=d
this.b=e
this.c=f},
c45:function c45(d){this.a=d},
c3S:function c3S(){},
c3T:function c3T(d){this.a=d},
c3U:function c3U(d){this.a=d},
c3V:function c3V(d){this.a=d},
c3W:function c3W(d){this.a=d},
kr:function kr(d,e){this.a=d
this.b=e},
z6:function z6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bDi:function bDi(){},
bCG:function bCG(){},
bCH:function bCH(d){this.a=d},
bCI:function bCI(){},
bCJ:function bCJ(){},
bCK:function bCK(d){this.a=d},
bCL:function bCL(){},
bCX:function bCX(){},
bCY:function bCY(){},
bCZ:function bCZ(){},
bD9:function bD9(){},
bDa:function bDa(){},
bDb:function bDb(){},
bDc:function bDc(){},
bDd:function bDd(d){this.a=d},
bDe:function bDe(d){this.a=d},
bDf:function bDf(d){this.a=d},
bDg:function bDg(){},
bD_:function bD_(){},
bCF:function bCF(){},
bCj:function bCj(){},
bCk:function bCk(){},
bCl:function bCl(){},
bCv:function bCv(){},
bCw:function bCw(){},
bCx:function bCx(){},
bCy:function bCy(){},
bCz:function bCz(){},
bCA:function bCA(){},
bCB:function bCB(){},
bCT:function bCT(){},
bCU:function bCU(){},
bF5:function bF5(){},
bF6:function bF6(d){this.a=d},
bF7:function bF7(){},
bFi:function bFi(){},
bFq:function bFq(){},
bFy:function bFy(d){this.a=d},
bFA:function bFA(){},
bFx:function bFx(d,e){this.a=d
this.b=e},
bFr:function bFr(){},
bFs:function bFs(d){this.a=d},
bFz:function bFz(d,e,f){this.a=d
this.b=e
this.c=f},
bFt:function bFt(d){this.a=d},
bFu:function bFu(d,e,f){this.a=d
this.b=e
this.c=f},
bFv:function bFv(d){this.a=d},
bFw:function bFw(d){this.a=d},
bF8:function bF8(){},
bF9:function bF9(d){this.a=d},
bFa:function bFa(d){this.a=d},
bFb:function bFb(d){this.a=d},
bFc:function bFc(d){this.a=d},
bFd:function bFd(d,e){this.a=d
this.b=e},
bFe:function bFe(d,e,f){this.a=d
this.b=e
this.c=f},
bFf:function bFf(d){this.a=d},
bFg:function bFg(d){this.a=d},
bFh:function bFh(d){this.a=d},
bFj:function bFj(d){this.a=d},
bFk:function bFk(d){this.a=d},
bFl:function bFl(d,e,f){this.a=d
this.b=e
this.c=f},
bFm:function bFm(d,e,f){this.a=d
this.b=e
this.c=f},
bFn:function bFn(d){this.a=d},
bFo:function bFo(d){this.a=d},
bFp:function bFp(d,e,f){this.a=d
this.b=e
this.c=f},
bG1:function bG1(d){this.a=d},
bFU:function bFU(d,e){this.a=d
this.b=e},
bFS:function bFS(){},
bFT:function bFT(d,e){this.a=d
this.b=e},
bFV:function bFV(d,e){this.a=d
this.b=e},
bFR:function bFR(d){this.a=d},
bFW:function bFW(){},
bFX:function bFX(){},
bFY:function bFY(d){this.a=d},
bFZ:function bFZ(){},
bG_:function bG_(d){this.a=d},
bFQ:function bFQ(d){this.a=d},
bG0:function bG0(){},
bFP:function bFP(){},
bF4:function bF4(d){this.a=d},
bEO:function bEO(){},
bEP:function bEP(){},
bEQ:function bEQ(){},
bEX:function bEX(d,e,f){this.a=d
this.b=e
this.c=f},
bEY:function bEY(d,e,f){this.a=d
this.b=e
this.c=f},
bEZ:function bEZ(d,e,f){this.a=d
this.b=e
this.c=f},
bF_:function bF_(d,e,f){this.a=d
this.b=e
this.c=f},
bF0:function bF0(){},
bF1:function bF1(){},
bF2:function bF2(d){this.a=d},
bF3:function bF3(d){this.a=d},
bER:function bER(d){this.a=d},
bES:function bES(d,e){this.a=d
this.b=e},
bET:function bET(d){this.a=d},
bEU:function bEU(d){this.a=d},
bEV:function bEV(d,e){this.a=d
this.b=e},
bEW:function bEW(d,e,f){this.a=d
this.b=e
this.c=f},
bFB:function bFB(){},
bFC:function bFC(d){this.a=d},
bFD:function bFD(){},
bFH:function bFH(){},
bFI:function bFI(){},
bFJ:function bFJ(){},
bFK:function bFK(){},
bFL:function bFL(){},
bFM:function bFM(){},
bFN:function bFN(d){this.a=d},
bFO:function bFO(){},
bFE:function bFE(){},
bFF:function bFF(d,e,f){this.a=d
this.b=e
this.c=f},
bFG:function bFG(d,e,f){this.a=d
this.b=e
this.c=f},
bGj:function bGj(){},
bGk:function bGk(d,e){this.a=d
this.b=e},
bGl:function bGl(){},
bG7:function bG7(){},
bG8:function bG8(){},
bG9:function bG9(d,e){this.a=d
this.b=e},
bGb:function bGb(d,e){this.a=d
this.b=e},
bGc:function bGc(d,e,f){this.a=d
this.b=e
this.c=f},
bG6:function bG6(){},
bGd:function bGd(d,e){this.a=d
this.b=e},
bG5:function bG5(){},
bGe:function bGe(d,e){this.a=d
this.b=e},
bG4:function bG4(){},
bGf:function bGf(d,e){this.a=d
this.b=e},
bG3:function bG3(){},
bGg:function bGg(){},
bGh:function bGh(d){this.a=d},
bG2:function bG2(){},
bGi:function bGi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bGa:function bGa(){},
G1:function G1(d,e,f,g,h,i,j){var _=this
_.CW=_.ch=$
_.a=d
_.b=e
_.c=$
_.d=f
_.x=_.w=_.r=_.f=_.e=!1
_.y=g
_.z=!1
_.Q=h
_.as=$
_.at=i
_.ax=j},
aGI:function aGI(){},
aGJ:function aGJ(){},
aGP:function aGP(){},
aGC:function aGC(d){this.a=d},
aGD:function aGD(d,e){this.a=d
this.b=e},
aGA:function aGA(d){this.a=d},
aGz:function aGz(d){this.a=d},
aGB:function aGB(){},
aGK:function aGK(){},
aGL:function aGL(){},
aGE:function aGE(){},
aGQ:function aGQ(){},
aGR:function aGR(){},
aGN:function aGN(d){this.a=d},
aGO:function aGO(d,e){this.a=d
this.b=e},
aGM:function aGM(){},
aGF:function aGF(){},
aGG:function aGG(){},
aGH:function aGH(d){this.a=d},
aGx:function aGx(){},
aGy:function aGy(){},
bQX(d,e){var w,v,u=A.d6(A.cP(d).a),t=A.d6(A.cP(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.C(0,u[v].e.a)
if(!C.c.A(t,new A.bQY(s)))s=s.j(0,"home")&&C.c.A(t,new A.bQZ())
else s=!0
return s},
e3t(d){var w=B.b("\\d",!1,!1)
return w.b.test(d)&&C.c.A(A.d6(A.cP(d).a),new A.bQU())},
d85(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
e3v(d,e){var w,v,u,t=B.B(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.cZZ()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dyt()
if(w.b.test(t))return e!=null
w=$.cZY()
if(w.b.test(t)){w=$.awK()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.cUm(t)
u=A.d85(e)
w=!1
if(v!=null)if(A.d6(A.cP(v).a).length!==0)w=u==null||u.length===0||!A.bQX(u,v)
return w},
e3u(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.cZZ()
if(u.b.test(w))return A.e3t(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1)
u=A.d6(A.cP(B.B(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
d86(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.B(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dyq().n(g).b[0]
v=w.length
if(v!==0){u=A.d86(C.b.a5(g,v))
return u==null?h:w+u}t=$.cUn
if(t==="")t=h
v=!1
if($.d87){s=$.awJ()
if(s.b.test(g)){v=$.awK()
v=!v.b.test(g)}}if(v){r=$.dyp().n(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1)
if(!v.b.test(g))return h
v=$.dyy()
s=C.b.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1)
p=C.b.F(s,q,C.b.j(g,v)?" ":"yet")
for(v=$.dyx(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dyu()
if(B.el(p,n,0))break
p=B.zX(p,q.a,new A.bRO(s),0)}if(p!==g){v=B.b("\\s+",!1,!1)
return C.b.W(B.B(p,v," "))}v=$.dyo()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dys().n(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bo(q)
s=s[3]
s.toString
s=q>A.bo(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bo(s)
q=v[3]
q.toString
q=A.bo(q)
return B.e(v[1])+C.h.ao(s-q,2)}for(s=$.dyw(),o=0;o<51;++o){q=s[o]
r=q.a.n(p)
if(r!=null){n=$.awK()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.b.bW(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1))
s=l.length
if(s>1&&s<5&&C.c.aM(l,new A.bRP())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1)
s=l[k]
if(v.b.test(s)&&A.amw(l[k])==null&&A.amw(l[k-1])!=null)l[k]="returned "+l[k]}v=B.c([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.amw(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bQX(l[s],l[k])}else s=!1
if(s)return h}v=B.c([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.amw(j)
v.push(q==null?j:q)}return C.c.a8(v,", ")===C.c.a8(l,", ")?h:C.c.a8(v,", ")}i=A.amw(p)
if(i!=null&&v&&A.bQX(t,i))return h
return i},
amw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.awK(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1)
h=B.B(d,h," ")
if(i.b.test(h))return j
i=$.cZY()
w=i.b.test(d)
i=$.dyz()
v=i.b.test(d)
i=$.dyk()
u=i.b.test(d)
i=!w
if(i)h=!(v&&u)
else h=!1
if(h)return j
h=!1
if(i){t=B.b("\\b(?:fee|bill|payment due|charged)\\b",!1,!1)
if(t.b.test(d)){h=B.b("\\bback\\b|refund|reimburs",!1,!1)
h=!h.b.test(d)}}if(h)return j
h=!1
if(i){i=B.b("\\bgot \\D?\\d",!1,!1)
if(i.b.test(d)){i=B.b("\\bback\\b|refund|reimburs|return",!1,!1)
i=!i.b.test(d)}else i=h}else i=h
if(i)return j
i=B.b("\\breturns? (?:shipping|postage|label|fee|ticket|flight|trip|train|bus|journey|fare|ferry)\\b|\\bway back\\b",!1,!1)
if(i.b.test(d)){i=B.b("\\d.*\\d",!1,!1)
i=!i.b.test(d)}else i=!1
if(i)return j
d=C.b.v(C.b.F(C.b.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1),""),$.dym(),new A.bQV())
i=new A.bQW()
s=$.dyv().n(d)
h=!1
if(s!=null){t=$.awJ()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.ap(t,j))/100
o=C.b.dc(d,h.index,q.gbi()," ")}else{n=$.dyr().n(d)
h=!1
if(n!=null){h=$.awJ()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.b.dc(d,h.index,q.gbi()," "+B.e(h[2])+" ")}else{h=$.cPW().b5(0,d)
l=B.x(h,B.F(h).i("w.E"))
if(l.length!==1)return j
q=C.c.gU(l)
h=q.b
t=h.index
if(A.d6(A.cP(C.b.O(d,0,t)).a).length!==0&&A.d6(A.cP(C.b.a5(d,q.gbi())).a).length!==0)return j
p=i.$1(h[0])
o=C.b.dc(d,t,q.gbi()," ")
if(p===C.h.j3(p)){i=h[0]
i.toString
i=!C.b.j(i,".")}else i=!1
if(i){k=A.cUm(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.cUm(o)
return k==null?j:"refund "+k+" "+C.h.ao(p,2)},
cUm(d){var w,v=$.dyl(),u=v.n(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.B(d,v," ")
u=$.dyA()
v=B.B(v,u," ")
u=B.b("[^a-z&' -]",!1,!1)
v=B.B(v,u," ")
u=B.b("\\s+",!1,!1)
w=C.b.W(B.B(v,u," "))
return w.split(" ").length>5?null:C.b.W(w+" "+t)},
e3w(d){var w,v=null,u=$.dyF().b5(0,d),t=B.x(u,B.F(u).i("w.E"))
if(t.length===1){u=$.dyE()
u=u.b.test(d)}else u=!1
if(u)return C.c.gU(t).b[0]
if(t.length===1){u=$.dyD()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dyC().n(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.EJ().aa(w))return v
u=$.dyG()
if(!u.b.test(d)&&A.d6(A.cP(d).a).length!==0)return v
return A.d89(C.b.dc(d,C.c.gU(t).b.index,C.c.gU(t).gbi()," "))?C.c.gU(t).b[0]:v},
d89(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b5(0,d),w=new B.dH(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.B(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eC3.j(0,r[1])?1:0
r=B.bf(r,s,null,x.N)
w=$.dyH()
return r.aM(0,w.gb6(w))},
e3K(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.b.bW(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b5(0,t)
t=new B.dH(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.c.a8(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.c.aM(w,A.ecW())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.be(w,0,x.N),u=J.Z(p.a),p=p.b,t=new B.bK(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a2(B.aU())
q.push(r.b+" "+v[r.a])}return C.c.a8(q,", ")},
d8j(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.W8.h(0,C.b.O(u,0,2))
if(t==null){w=D.W8.h(0,u[0])
w.toString
t=w}v=D.dBe.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e3L(d,e){var w,v=$.dAb().n(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.ez5.j(0,w)&&J.a2m(d,new A.bW6(w))},
d8h(d,e){return C.c.A(d.a,new A.bVP(e))},
d8i(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bo(v)
break A}return w},
bo(d){var w=B.b("[^\\d.]",!1,!1)
w=B.de(B.B(d,w,""))
return w==null?0:w},
e3N(d,e){var w=new A.bX1(),v=new A.bX0(w),u=d+" "+e,t=$.d_5(),s=!1
if(t.b.test(u)){t=$.l4()
if(!t.b.test(u)){t=$.dAq()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.l4()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e3O(d,e,u,w,v)},
e3O(d,e,f,g,h){var w=$.dBS()
if(w.b.test(d)){w=$.dCc()
w=!w.b.test(e)}else w=!1
$.tY=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.tY=!1}},
e3M(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bX_(),j=$.dzB().n(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dzz().n(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.b.a5(d,C.b.bJ(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iB(v)}v=u[4]
v.toString
v=A.bo(v)
return k.$2(w,v*(r?q:1))}p=$.dzZ().n(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bo(v)/2)}o=$.dAy().n(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b5(0,B.B(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bo(v)*(q+1))}n=$.dBC().n(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bo(v))}m=$.dze().n(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bo(v))}l=$.dzF().n(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bo(v)
k=k[2]
k.toString
k=v<A.bo(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
d8l(d,e){var w,v,u,t,s=B.aA(d),r=s==null||!s.e?null:$.dBr().n(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ap(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.b.dc(e,0,r.gbi(),B.e(v[1])+B.e(v[2])+".00"):e},
DN(d){var w,v,u,t,s,r,q
d=C.b.v(C.b.v(C.b.v(C.b.v(d,$.dCj(),new A.bW7()),$.dz1(),new A.bW8()),$.dyR(),new A.bW9()),$.dzL(),new A.bWa())
w=$.tY?null:A.d86(d)
if(w!=null)return w
v=$.tY?null:A.E0(d)
u=A.d8k(v==null?d:v)
if(u!==d)return u
t=$.cXs().n(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.b.a5(d,s.length)
q=A.d8k(r)
return q===r?u:s+q},
d8k(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.b.arC(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(A.dc9(d),$.dzk(),new A.bWb()),$.dzh(),""),$.dz2(),""),$.dyZ(),new A.bWc()),$.dAp(),""),$.dC8(),new A.bWd()),$.dCb(),new A.bWo()),$.dzX(),new A.bWz()),$.dAA(),new A.bWK()),$.dBp(),new A.bWV()),$.dC3(),new A.bWW()),$.dBs(),new A.bWX()),$.dz7(),new A.bWY()),$.dzQ(),new A.bWZ()),$.dC6(),new A.bWe()),$.dzD(),new A.bWf()),$.dAi(),""),$.dz3(),new A.bWg()),$.dBX(),new A.bWh()),$.dCa(),new A.bWi()),$.dA5(),""),$.dC7(),""),$.dzO(),new A.bWj()),$.dA8(),""),$.dBl(),new A.bWk()),$.dCi(),new A.bWl()),$.dAs(),"create it"),$.dzp(),new A.bWm()),$.dBK(),new A.bWn()),$.dAS(),new A.bWp()),$.dC9(),new A.bWq())),j=$.dzg().n(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.B("make those "+w+" into one","  "," ")}k=C.b.v(k,$.dzS(),new A.bWr())
v=$.dCx().n(k)
if(v!=null){w=v.b[1]
w.toString
w=A.d6(A.cP(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.d8i(u)
t=w[3]
t.toString
s=u-A.bo(t)
if(s>0)k=B.e(w[1])+" "+C.h.ao(s,2)}r=$.dBU().n(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dBt().n(k)
if(q!=null){w=q.b[3]
w.toString
w=A.d6(A.cP(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dzs().n(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.F(A.e3M(C.b.v(k,$.dzP(),new A.bWs())),$.dAJ(),""),$.dzK(),"on the 1st"),$.dBE(),new A.bWt()),$.dBd(),new A.bWu()),$.dAa(),new A.bWv()),$.dB6(),new A.bWw()),$.dzq(),new A.bWx()),$.dAk(),new A.bWy()),$.dCy(),new A.bWA()),$.dBh(),new A.bWB()),$.dAN(),new A.bWC()),$.dCm(),new A.bWD()),$.dAu(),new A.bWE())
u=$.dAn()
w=C.b.v(C.b.v(C.b.v(B.an(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(B.an(C.b.F(C.b.F(C.b.v(B.B(w,u,""),$.dCr(),new A.bWF()),$.dyX(),""),$.dBj(),"gas "),$.dAK(),new A.bWG(),null),$.dAj(),new A.bWH()),$.dBM(),"split it "),$.dz8(),"between "),$.dBG(),new A.bWI()),$.dzE(),"split it in half"),$.dA7(),new A.bWJ()),$.dAz(),A.ecX()),$.dzA(),new A.bWL()),$.dyT(),new A.bWM()),$.dzi(),new A.bWN()),$.dA_(),new A.bWO(),null),$.dBL(),new A.bWP()),$.dC4(),new A.bWQ()),$.dC0(),new A.bWR())
u=$.dCq()
w=B.B(w,u,"last Saturday")
u=$.dCp()
k=C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(B.B(w,u,"weekly shop"),$.dz6(),"refund for bottles"),$.dAg(),"every month on the 31st"),$.dB_(),new A.bWS()),$.dzb(),"cashback"),$.dzV(),new A.bWT()),$.dBN(),new A.bWU())
if(!$.tY)k=A.ans(k)
o=$.dAF().n(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dz5().n(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dBw().n(k)
if(m!=null){w=m.b[3]
w.toString
w=A.d6(A.cP(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ao(A.bo(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
ans(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bW5(),b3=$.dB4().n(b4)
if(b3==null)b3=$.dAV().n(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.d6(A.cP(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jg(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jg(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dzy().n(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.d6(A.cP(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jg(v,w)/2)}r=$.dBF().n(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jg(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iB(w))}p=$.dBa().n(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jg(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.anr(w))/100)}o=$.dBc().n(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jg(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.anr(w))/100)}n=$.dza().n(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bo(v)
u=w[1]
u.toString
t=v-A.bo(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dA2().n(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bo(v)
u=w[3]
u.toString
t=v-A.bo(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dB2().n(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bo(v)
v=t>0?t:A.anr(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jg(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jg(v,w))}k=$.dBD().n(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dzW().n(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bo(v)
u=w[2]
u.toString
t=v-A.bo(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dzc().n(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bo(v)
u=w[3]
u.toString
t=v-A.bo(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dBy().n(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dA0().n(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dBO().n(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jg(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iB(w))}e=$.dzM().n(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jg(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jg(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dA1().n(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jg(v,w)/2)}a0=$.dB0().n(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jg(v,q)
w=D.kl.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dAO().n(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jg(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.anr(w))/100)}a3=$.dAP().n(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jg(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.anr(w))/100)}a4=$.dAL().n(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jg(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jg(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dB5(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.n(b4)
if(a6==null)continue
a7=new A.bW4(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jg(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jg(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aZ(a8,null)
a8=b0==null?D.W2.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kl.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eBk.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dAM().n(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.d6(A.cP(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jg(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jg(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.E0(b4)
return w==null?b4:w},
XY(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b5(0,d),w=new B.dH(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cC(t))}return s},
bX2(d,e){var w,v,u,t,s,r,q=$.dyn()
if(q.b.test(d)){q=$.cPW()
q=q.b.test(e)&&A.d6(A.cP(e).a).length!==0}else q=!1
if(q)return!1
w=$.tY
$.cUF=$.tY=!0
q=d+" "+e
v=A.DN(q)
u=A.ans(v)
t=A.ans(A.DN(d))
s=A.ans(A.DN(e))
$.tY=w
$.cUF=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e4r(d,e))return!0
r=A.XY(q)
return r.NF(A.XY(t))&&r.NF(A.XY(s))&&!r.NF(A.XY(u))},
anr(d){var w=B.aZ(d,null)
if(w==null)w=D.dCJ.h(0,d.toLowerCase())
return w==null?0:w},
jg(d,e){var w=A.bo(e),v=A.d6(A.cP(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.c.gG(v).e.b*12?w/100:w},
e3I(d){return A.d6(A.cP(d).a).length!==0},
e3J(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d_5().n(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.b.bW(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.z(k8).i("n<1>")
v=B.x(new B.n(k8,new A.bVQ(),w),w.i("w.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.aT(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.c.C(q,p)
C.c.C(u,p)}l0.bR=l0.b7=l0.bt=""
return new B.I(t,u,F.aJ)}}k8=B.c([],x.R)
for(w=J.aW(l2),q=w.gH(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bW3(l0,l2)
m=$.dBi().n(l3)
l=m==null?k4:l1.qO("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aU(l2,new A.bVR())
k=B.aA(new B.n(q,new A.bVS(l),q.$ti.i("n<w.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a7(A.bo(k8)*100))}}q=$.dAc()
if(q.b.test(l3)){j=B.aA(w.aU(l2,new A.bVU()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([j],x.a))}i=B.aA(l2)
h=B.aA(l0.lG)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.lG.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.ii
if(!p.b.test(o)){q=$.dyY()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aS()
i.c=h.c
i.b=h.b
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([i],x.a))}g=B.aA(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dAh().n(l3)
if(f==null)f=$.d_1().n(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bo(p)*100
q=p}else q=!1
if(q)l0.bQ="minus "+B.e(f.b[1])
q=$.dC_().n(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dCd()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bQ="and water bill "+e}q=$.dyQ().n(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaD(l2))l0.bQ="make it "+d
q=$.dBQ()
if(q.b.test(l3)){q=B.aA(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bQ="monthly"
a0=B.aA(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dzH().n(l3)
q=$.dB7().n(l3)
a2=q==null?k4:q.b[1]
q=$.dyK().n(l3)
a3=q==null?k4:q.b[1]
a4=A.cP(l3).a
if(a4.length===1&&C.c.gU(a4).a===D.a_){q=C.c.gU(a4).e
if((q==null?0:q)>=100){q=C.c.gU(a4).e
q.toString
a5=q}else{q=C.c.gU(a4).d
a5=q}}else a5=0
a6=$.dyS().n(l3)
q=$.dzj().n(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dAU()
if(q.b.test(l3))l0.bQ="twice"
q=$.dAR()
if(q.b.test(l3))l0.bQ=k5
q=$.dBq().n(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bQ="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a7(A.bo(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d_9().n(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bo(b0)*100>Math.abs(k.a))l0.bQ="make it "+b0
q=$.dBo().n(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bo(b1)*100<Math.abs(k.a))l0.bQ="minus "+b1
q=$.dBJ().n(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iB(b2))
b3=$.dBe().n(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iB(w)
k8=k8[2]
k8.toString
a9=w*C.h.a7(A.bo(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dBk().n(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.d8h(l1,o)){q=p[2]
q.toString
q=!C.b.ab(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bQ="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dBZ().n(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bQ="delete "+b6
q=$.dAB().n(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.d8h(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bQ="put it under "+B.e(b8)
if(a2!=null&&A.bo(a2)*100<Math.abs(k.a))l0.bQ="make it "+a2
if(a3!=null&&A.bo(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a7(A.bo(a3)*100))
l0.bQ="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dAe()
p=l0.ii
q=q.b.test(p)&&!l0.jf}if(q){q=a6.b
l0.bQ=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a6(a5,100)===C.e.a6(q,100)}else q=!1
if(q)l0.bQ="make it "+C.h.ao(a5/100,2)
q=$.dyW()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.lG.length===0)l0.bQ="put it together"
q=$.dAY().n(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.b.bH(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aS()
k.c=A.la(b9)
return new B.I(l2,C.j,B.aG([k],x.a))}if(!(a7!=null&&C.c.A(B.c(k.c.toLowerCase().split(" "),x.s),new A.bVV(a7)))){q=$.dzU()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dBA().n(l3)
if(c0!=null)l0.bQ="scrap that, "+B.e(c0.b[1])
c1=$.d_3().n(l3)
if(c1!=null){q=c1.b
l0.bQ=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.lG.length===0){q=$.d_a().n(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bQ="all "+B.e($.d_a().n(l3).b[1])
if(w.gaD(l2)){q=$.dz0()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dA4().n(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaD(l2))l0.bQ="no "+c2
q=$.dzw()
if(q.b.test(l3)){q=$.d_0()
p=l0.ii
q=!q.b.test(p)}else q=!1
if(q)l0.bQ=k6
q=$.dBb().n(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d_8()
p=l0.ii
q=q.b.test(p)}else q=!1
if(q)l0.bQ=c3+" percent off"
q=$.d_8()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aA(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dAW().n(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a7(A.bo(c5)*100))
q=$.dBg().n(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a7(A.bo(c6)*100))}if(k8.length===0)return k4
c7=C.c.gG(k8)
q=$.dzl()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b5(0,l3),p=new B.dH(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.ap(c8,k4))}if(B.be(q,0,x.S).aM(0,new A.bVW(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dBY()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dAX()
p=l0.ii
if(q.b.test(p)){q=$.cXx()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dCu().n(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a7(A.bo(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dBm().n(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bQ="no it was "+d1
q=$.dz_().n(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bQ="put that in a new category "+d2
d3=$.dzY().n(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bQ=k6
d4=$.dCf().n(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bo(d5)*100<Math.abs(c7.a))l0.bQ=d5+" of that was "+d6}q=$.dzu().n(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bQ="minus "+d7
q=$.dzf().n(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.bQ=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dAm(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.n(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fR(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bQ=B.fR(p,"{2}",q,0)
break}q=$.dA9().n(l3)
e0=q==null?k4:q.b[1]
if(!(C.c.A($.dzd(),new A.bVX(l3))&&l1.qO(l3)==null))q=e0!=null&&C.h.a7(A.bo(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dAd()
if(!q.b.test(l3)){q=$.dCo()
if(q.b.test(l3)){q=$.dB8()
p=l0.ii
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dAr().n(l3)
e2=$.dC1().n(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.d8j(e1)
else{e2.toString
e3=1-A.d8j(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a7(Math.abs(c7.a)*e3))}q=$.dAI().n(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bQ="add a note "+e4
q=$.dBx()
if(q.b.test(l3))l0.bQ=k5
e5=new A.bW1(k8)
e6=$.dBR().n(l3)
e7=$.dA3().n(l0.ii)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a7(A.bo(q)*100)
p=e7.b[1]
p.toString
p=q*A.iB(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dBI().n(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a7(A.bo(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d_2().n(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bQ="delete "+B.e(e9.b[1])
f0=$.dzN().n(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dzo().n(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aS()
k8=f2.d
f2.d=B.ao(B.L(k8),B.W(k8),B.ac(k8)-1,0,0,0,0)
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([f2],x.a))}}f3=$.dAx().n(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a7(A.bo(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a7(A.bo(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dBT().n(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bVY(C.h.a7(A.bo(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gU(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a7(A.bo(q)*100))}}f6=$.dCh().n(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a7(A.bo(k8)*100))}}f7=$.dC2().n(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a7(A.bo(q)*100))}}if(k8.length===2){q=$.dCl()
q=q.b.test(l3)}else q=!1
if(q)l0.bQ=k7
f8=$.dzv().n(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bQ="delete "+B.e(b5.b[1])
f9=$.dzt().n(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.d6(A.cP(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bQ="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dCn().n(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a7(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a7(g1/A.iB(g0)))
g2=B.a0(new B.n(k8,new A.bVZ(),x.i))
if(g2!=null){q=$.dyM()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.bw(k8,x.a))}g3=$.dAv().n(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a7(A.bo(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a7(A.bo(k8)*100))}}g4=$.dAw().n(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a7(A.bo(q)*100))}}g6=$.dBV().n(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a7(A.bo(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a7(A.bo(q)*100))
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}g9=$.dAt().n(l3)
if(g9!=null){q=g9.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8){k8=g7.a
n.$2(g7,Math.abs(g8.a))
n.$2(g8,Math.abs(k8))
return new B.I(l2,C.j,B.aG([g7,g8],x.a))}}h0=$.dAE().n(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bQ=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dz4()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dCe().n(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bQ=k6
if(k8.length>1){h2=$.dAG().n(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bQ="delete "+h3
f=$.dzG().n(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bQ="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dzJ().n(l3)
if(h4!=null&&C.c.gE(k8).c.length!==0)l0.bQ=(C.c.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dCk().n(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.d6(A.cP(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aS()
k8=q[2]
k8.toString
k.c=A.la(k8)
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([k],x.a))}}b0=$.dAo().n(l3)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k8=g7.a
q=g8.a
w.V(l2,g8)
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dC5().n(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dBn().n(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aS()
k8=h9.b[2]
k8.toString
i0.c=A.la(k8)
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dCA()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a6(i1,10))
q=$.dCz()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dCs()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dCw().n(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dBH().n(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a7(A.bo(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dCg().n(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a7(A.bo(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dAC()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aS()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([c7],x.a))}i3=$.dyP().n(l3)
if(i3!=null){q=x.X
l=B.a0(new B.n(new B.i_(w.jl(l2,new A.bW_(),x.T),q),new A.bW0(i3),q.i("n<w.E>")))
if(l!=null)l0.bQ=B.e(i3.b[1])+" in a new category "+l}q=$.dzT().n(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a7(A.bo(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dyU().n(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d_0()
p=l0.ii
q=q.b.test(p)}else q=!1
if(q)l0.bQ="delete "+i5
q=$.dAZ()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.ii
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dA6()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dAl().n(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a7(A.bo(i6)*100)===C.c.cf(k8,0,new A.bVT(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dyO().n(l0.ii)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dyV()
q=q.b.test(l3)}else q=!1
if(q)l0.bQ=l3+" "+i7
q=$.dBW()
if(q.b.test(l3)&&k8.length>1)l0.bQ=k7
k8=$.dz9().n(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.b.ab(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aS()
c7.c=A.la(d6)
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dzm().n(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bQ="that was "+(C.b.ab(i8,"the ")?"on ":"")+i8
k8=$.dzn()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aS()
c7.d=B.ao(B.L(i9),B.W(i9),B.ac(i9)-1,0,0,0,0)
l0.bR=l0.b7=l0.bt=""
return new B.I(l2,C.j,B.aG([c7],x.a))}k8=$.dBf().n(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a7(A.bo(j0)*100))
k8=$.dB3().n(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iB(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dCt()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dzx()
if(k8.b.test(l3))l0.bQ=k6
j2=$.dAf().n(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bQ="minus "+B.e(q==null?k8[2]:q)}k8=$.dBB()
if(k8.b.test(l3))l0.bQ="start over"
k8=$.dB1().n(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a7(A.bo(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dBz().n(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bQ="no it was "+j5
k8=$.dyL()
q=l0.ii
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dBP().n(l3):k4
k8=$.dB9().n(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iB(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dCv().n(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a7(A.bo(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dAQ().n(l3)
if(j9!=null){k8=j9.b
l0.bQ="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dzI()
if(k8.b.test(l3)){a9=l0.li
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dAT()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bQ="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dzR().n(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a7(A.bo(k0)*100))
k8=$.dAD()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dzC().n(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a7(Math.abs(c7.a)/k8))}k8=$.dBu().n(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.d6(A.cP(k2).a).length!==0)l0.bQ=k2+" "+C.h.ao(Math.abs(c7.a)/100,2)
k3=$.dBv().n(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.d6(A.cP(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ao(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ao(A.bo(a9)/2,2)
l0.bQ=B.e(w)+" "+k8}return k4},
v(d){return B.b(d,!1,!1)},
iB(d){var w=B.aZ(d,null)
if(w==null)w=D.W2.h(0,d.toLowerCase())
return w==null?0:w},
cUu(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dD4()
if(q.b.test(e)){q=$.dDb()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dE4()
if(q.b.test(e)){w=$.tY
$.tY=!0
v=A.ans(A.DN(d))
$.tY=w
q=!A.XY(d).NF(A.XY(v))}else q=!1
if(q)return!1
q=C.b.W(d)
u=C.b.W(e)
t=q+" # "+u
if(f){s=$.dD6()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.c.A($.dDZ(),new A.bXH(t))&&!A.e4_(d,e))return!0
if(A.e3N(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bX2(d,e))return!0
q=$.pI()
if(!q.b.test(e))return!1
q=$.dDG().n(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.d6(A.cP(r).a).length!==0}else q=!1
return q},
e4_(d,e){var w,v,u=$.dE_()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.d6(A.cP(d).a)
v=A.d6(A.cP(e).a)
return w.length!==0&&v.length!==0&&C.c.gE(C.c.gG(w).e.a)!==C.c.gE(C.c.gG(v).e.a)},
e3Y(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.b.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.al(o)
if(n.gt(o)===1){w=$.d_h()
w=w.b.test(p)}else w=!1
if(w)d.nj=p
w=g.a
v=J.al(w)
if(v.gt(w)===f.length){u=$.dE7()
u=u.b.test(h)}else u=!1
if(u){u=B.be(w,0,x.a)
t=B.F(u)
d.nh=new B.eh(new B.n(u,new A.bXQ(f),t.i("n<w.E>")),new A.bXR(),t.i("eh<w.E,l>")).cf(0,-1,new A.bXS(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a2b()
if(t.b.test(h)){u=$.pI()
u=!u.b.test(h)}}}if(u)d.ei=v.bJ(w,g.c.gU(0))
if(n.gt(o)===1){o=$.dCY()
o=o.b.test(h)}else o=!1
if(o)d.lh=!0
s=d.dB
d.dB=""
if(s.length!==0){d.mz=s
return}o=!0
if(f.length!==0)if(!d.dS)if(v.gt(w)===f.length){n=$.dEa()
if(!n.b.test(h)){o=$.awf()
o=o.b.test(h)||!e.eQ(h)}}if(o)return
o=B.c([],x.t)
for(n=B.be(w,0,x.a),u=J.Z(n.a),n=n.b,t=new B.bK(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a2(B.aU())
q=r.a
if(!A.AR(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.c.gU(o)].c.length!==0&&v.h(w,C.c.gU(o)).c!==f[C.c.gU(o)].c&&v.h(w,C.c.gU(o)).a===f[C.c.gU(o)].a
d.lK=n
if(o.length!==0&&!n)return
d.mz=h
d.lJ=f},
e3V(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.e8.length===0?m:$.dE9().n(f)
if(l!=null){w=l.b
d.bQ=B.e(w[1])+"."+B.e(w[2])}w=$.a2b()
if(w.b.test(f))return!1
v=$.dCT().n(f)
u=$.dCS().n(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cRz(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.e8=w
d.bR=d.b7=d.bt=""
return!0}w=$.d_b().n(f)
o=w==null?m:w.b[1]
if(o==null||!e.eQ(o))return!1
n=C.b.F(d.bt,". ","")
if(d.e8.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.e8
if(r.length===0)w.push(n)
else C.c.C(w,r)
w.push(o)
s=A.cRz(e,C.c.a8(w," and "))
if(s.length<2)return!1
d.e8=s
d.bR=d.b7=d.bt=""
return!0},
DO(d,e){var w,v=A.cP(e).a,u=B.a0(new B.n(v,new A.bX6(),B.z(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e3Q(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dD5().n(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bXs()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bQ=B.e(v[5])+" "+C.h.ao(s,2)
return d3}}r=d5.vm
q=d5.te
p=d5.kf
d5.vm=null
d5.te=!1
d5.kf=""
w=J.aW(d7)
o=B.aA(w.aU(d7,new A.bX9()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dDv()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bo(r.b)
d5.bR=d5.b7=d5.bt=""
return new B.I(d7,C.j,B.aG([n],x.a))}v=$.dEk()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dEl().n(d8)
if(m==null)m=$.dE1().n(d8)
l=$.dDl().n(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.DO(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.vm=new B.d(w.bJ(d7,o),j)
o.db=null
o.db=o.aS()
o.bo(s)
d5.bR=d5.b7=d5.bt=""
return new B.I(d7,C.j,B.aG([o],x.a))}}if(q){v=$.dD8()
v=v.b.test(d8)}else v=!1
if(v){d5.te=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dDd().n(d8)
if(i!=null){v=i.b
u=v[1]
if(u==null){h=v[3].toLowerCase()
A:{if("five"===h||"fiver"===h){v=500
break A}if("ten"===h||"tenner"===h){v=1000
break A}if("twenty"===h){v=2000
break A}if("fifty"===h){v=5000
break A}v=1e4
break A}s=v}else{v=u
v.toString
s=A.DO(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.te=!0
d5.li=s
d5.bR=d5.b7=d5.bt=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.lH
v=!1
if(f!=null)if(d5.i4.length!==0)if(f<w.gt(d7))if(C.c.aM(d5.i4,new A.bXa(d7))){v=$.d_i()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.i4,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bo(C.c.cf(v,Math.abs(n.a),new A.bXb(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.i4=B.c([],x.t)
d5.lH=null
d5.jf=!1
d5.bR=d5.b7=d5.bt=""
w=B.aG([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.ei
a1=d5.bP
a2=d5.e1
d5.ei=-1
d5.bP=!1
d5.e1=""
a3=$.dDr().n(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.DO(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aS()
o.bo(s)
d5.bR=d5.b7=d5.bt=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a4=d5.jg
d5.jg=""
if(a4.length!==0){s=$.cPY().n(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.DO(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bR=d5.b7=d5.bt=""
d5.bQ=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dEd().n(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eQ(a5)){d5.jg=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.nj
d5.nj=""
a7=a6.length===0?d3:$.dDu().n(d8)
if(a7!=null){v=$.d_h().n(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.b.dc(a6,u,u+v,t)
s=E.oO(d6.aT(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aS()
o.bo(Math.abs(s.a))
d5.nj=a8
d5.bR=d5.b7=d5.bt=""
return new B.I(d7,C.j,B.aG([o],x.a))}}a9=$.dCN().n(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.v7(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.A(d7,new A.bXk(b1))){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aS()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bR=d5.b7=d5.bt=""
return new B.I(d7,C.j,B.bw(v,x.a))}}v=$.dCQ()
if(v.b.test(d8)){d5.bP=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dDD()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dCB().n(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.DO(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.eY(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dEb().n(d8)
if(b4!=null)d5.bQ="rounded up to "+B.e(b4.b[1])
b5=new A.bX7(d7)
b6=new A.bX8(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dCH().n(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a0(d6.aT(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bXl(b8))}b9=$.dDn().n(d8)
if(b9!=null){c0=w.aU(d7,new A.bXm()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bR=d5.b7=d5.bt=""
return d6.aT(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dDN().n(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.v7(C.b.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bXn(b0))
u=$.d_c()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bXo())}u=$.dDU()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.my
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.d8n(v)
u=B.z(v).i("j3<1,aK>")
v=B.x(new B.j3(v,b5,u),u.i("w.E"))
c2=v}}if(J.aD(c2)!==0){d5.my=""
return b6.$2(c2,new A.bXp())}}v=$.a2b()
u=!1
if(!v.b.test(d8)){v=$.dD3()
if(v.b.test(d8)){v=$.dDE()
if(!v.b.test(d8))if(d6.eQ(d8)){v=$.dE5()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.i5
d5.i5=!1
if(c3){v=$.pI()
v=v.b.test(d8)}else v=!1
if(v){s=$.cPY().n(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.DO(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bXq(c0))}}v=$.dEe()
if(v.b.test(d8)){d5.i5=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.bXt()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dCX().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.i5=!0
c0=Math.abs(o.a)
f=C.e.a6(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.bXr(f,c0))}v=$.dCL()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bXc())
c5=$.dDw().n(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.v7(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.v7(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bXd(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bXe(c5))}v=$.dDI()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bXf())}c6=$.dDV().n(d8)
v=B.c([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.c.aM(v,new A.bXg())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.b.dc(d8,c7.index,c6.gbi(),"the "+n.c)
d5.bQ=d8}c8=$.dEg().n(d8)
if(c8!=null){n=B.aA(w.aU(d7,new A.bXh(c8)))
if(n!=null){d8=C.b.dc(d8,c8.b.index,c8.gbi(),"the "+n.c)
d5.bQ=d8}}v=$.dD2().n(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dq(d7,new A.bXi(c9))
v=B.c([],x.s)
u=w.dO(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b2(u,u.gt(0),t.i("b2<aL.E>"))
t=t.i("aL.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.kf=C.c.gU(v).toLowerCase()
if(v.length>1)d5.my=C.c.a8(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dDC().n(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.e1=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dDB().n(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.A(d7,new A.bXj(d2))){if(a2.length!==0){d5.bQ="the "+d2+" "+a2
return d3}d5.kf=d2}return d3},
e3Z(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dDt()
if(c5.b.test(c9))c6.bQ="new category"
w=A.e3J(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aW(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bXV(v)
if(v.length!==0){p=$.dDa().n(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dD9().n(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iB(C.c.gG(o.split(" ")))
m=n===0?v:B.bf(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aD(m)>1){for(c5=J.Z(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aS()
u=v.a
t=Math.abs(C.h.a7(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bR=c6.b7=c6.bt=""
return new B.I(c8,C.j,B.bw(m,x.a))}}l=$.dCR().n(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bQ=k+" was "+B.e(l.b[3])
t=$.dDg().n(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bQ="that was "+C.c.gG(j.split(" "))+"'s treat"
i=$.dDz().n(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bQ="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bQ="that was "+B.e(t[2])+"'s treat"}}h=$.dDm().n(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bQ="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dDk().n(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bQ="no it was "+g
f=$.dDJ().n(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bQ="delete "+e
t=$.dCI().n(c9)
d=t==null?c4:t.b[1]
t=$.dDR().n(c6.ii)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bQ=a0+" "+d
a1=C.c.gG(v)
a2=$.dDX().n(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.DO(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aS()
a1.bo(a3)
c6.bR=c6.b7=c6.bt=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}}a5=B.aA(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dDq()
v=v.b.test(c9)}if(v){a1=E.oO(c7.aT(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bR=c6.b7=c6.bt=""
v=B.x(u.fN(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aJ)}}if(u.ga2(c8)){v=$.d_k()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d_k().n(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.A(c8,new A.bXT(a6)))c6.bQ="delete "+a6
a7=c6.mC
c6.mC=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pI()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aT(C.j,"lunch "+c9,d0).b
v=J.al(a3)
if(v.gt(a3)===1){a1.bo(Math.abs(v.gU(a3).a))
c6.bR=c6.b7=c6.bt=""
return new B.I(c8,C.j,B.aG([a1],x.a))}}a8=$.dE6().n(c9)
if(a8!=null)c6.bQ="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dCO().n(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.de(t)
b0=C.h.ao((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bQ=v}b1=c6.lM
c6.lM=C.pq
v=$.dEf()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.lM=v}v=$.dCM().n(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.be(c8,0,v),s=J.Z(v.a),v=v.b,r=new B.bK(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a2(B.aU())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c_(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bR=c6.b7=c6.bt=""
return new B.I(c8,C.j,t)}}b4=B.aA(u.aU(c8,new A.bXU()))
v=$.dDS().n(c9)
if(v==null)v=$.dCW().n(c9)
b5=v==null?c4:v.b[1]
b6=$.dDc().n(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.v7(s,"")
s=t[2]
s.toString
b8=c7.v7(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eQ(b3)){r=t[2]
r.toString
r=c7.eQ(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a6(o,2)
c0=b4.aS()
c0.db=null
c0.bo(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.la(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fw(b8)
b4.db=null
b4.db=b4.aS()
b4.bo(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.la(v)}else b4.fw(b7)
c6.bR=c6.b7=c6.bt=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aG([b4],v))}}t=b5==null
if(t){s=$.dCF().n(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a0(c7.aT(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aS()
a1.db=null
a1.d=c2
c6.bR=c6.b7=c6.bt=""
c6.mC=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.L(t)===B.L(c2)&&B.W(t)===B.W(c2)&&B.ac(t)===B.ac(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aS()
a1.e=!1}c6.bR=c6.b7=c6.bt=""
return new B.I(c8,C.j,B.bw(c5,x.a))},
e3X(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bQ=C.b.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bXM())
w=$.dCK()
if(w.b.test(a2)){w=$.d_i()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dj(a1)){w=$.dCJ()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.awg()
if(w.b.test(a2))return d.e8.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aW(a1)
v=!1
if(w.A(a1,new A.bXN())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dCP()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.c.A(A.d6(A.cP(a2).a),new A.bXO())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e3Q(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bQ
s=d.ni
d.ni=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bQ="of that "+s+" "+a2
return e}r=$.dCZ().n(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.ni=v
w=w[1]
w.toString
d.bQ=w
return e}if(A.e3V(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e3Z(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.mA
v=$.dD_()
d.mA=v.b.test(a2)
if(p){v=$.dDA()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aU(a1,new A.bXP())
o=B.x(v,v.$ti.i("w.E"))
n=B.aA(o)
m=d.ng
v=$.dCV()
d.ng=v.b.test(a2)
l=d.mB
v=$.dCE().n(a2)
v=v==null?e:v.b[1]
d.mB=v==null?"":v
k=d.nh
d.nh=-1
j=$.dDF().n(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bo(h-C.h.a7(h/w))
d.bR=d.b7=d.bt=""
return new B.I(a1,C.j,B.aG([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dCD().n(a2)
if(g!=null)d.bQ="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dEj()
if(!v.b.test(a2)){v=$.dDT()
v=v.b.test(a2)}else v=!0
if(v){d.bR=d.b7=d.bt=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dEi()
if(v.b.test(a2))d.bQ="add a note"
f=m?$.dCU().n(a2):e
if(f!=null)d.bQ="no, on the "+B.e(f.b[1])}v=A.e3U(d,a0,a1,a2,a3)
if(v==null)v=A.e3R(d,a0,a1,a2,a3)
if(v==null)v=A.e3P(d,a0,a1,o,a2,a3)
if(v==null)v=A.e3S(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e3T(d,a0,a1,n,a2,a3)}else w=v
return w},
e3R(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kE
d.kE=null
w=d.mz
d.mz=""
v=$.dDQ()
if(v.b.test(a1)){d.kE=D.dXC
d.bR=d.b7=d.bt=""
return new B.I(a0,C.j,B.H(x.a))}v=J.al(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dEh()
t=t.b.test(a1)}else t=!1
if(t){d.kE=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d_d()
if(v.b.test(a1)){v=e.aT(C.j,w+" "+a1+" "+s,a2).b
if(J.dk(v)){d.bR=d.b7=d.bt=""
u=x.a
t=B.x(a0,u)
C.c.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cPX().n(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.cXv()
u=!0
if(!v.b.test("and "+r)){v=$.d_e()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kE=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d_j().n(r)
q=v==null?g:v.b[1]
if(q==null)q=C.b.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eQ(q)){d.kE=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a1O()
t=d.bt
if(u.b.test(t)){u=$.d_d()
u=!u.b.test(a1)&&e.eQ(a1)}else u=!1
if(u){d.kE=new B.d(C.b.F(d.bt,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bR=d.b7=d.bt=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dDh().n(a1)
if(p!=null){v=p.b[1]
v.toString
d.kE=new B.d(v,"")
d.bR=d.b7=d.bt=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.lJ.length===v.gt(a0)){u=new A.bXu(a0,d)
o=$.d_e().n(a1)
if(o!=null){v=o.b[1]
v.toString
d.kE=new B.d(v,w)
d.bR=d.b7=d.bt=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cPX().n(a1)
n=t==null?g:t.b[1]
if(d.lK&&n!=null&&e.eQ(n))d.dB=n
t=$.pI()
if(t.b.test(a1))t=d.lK||A.e3W(w,a0,a1)
else t=!1
if(t){t=e.aT(C.j,w+" "+a1,a2).b
if(J.dk(t)){d.bR=d.b7=d.bt=""
v=x.a
u=B.x(u.$0(),v)
C.c.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d_b().n(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.b.j(m.toLowerCase(),"categor"))if(e.eQ(m)){u=$.awf()
u=!u.b.test(m)&&!v.A(a0,new A.bXv(m))}if(u){d.kE=new B.d("",m)
d.bR=d.b7=d.bt=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aA(v.aU(a0,new A.bXw()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dDs().n(a1)
k=u==null?g:u.b[1]
u=$.dD1().n(a1)
j=u==null?g:u.b[1]
i=e.cU("present")
u=!1
if(k!=null)if(e.eQ(k))if(!v.A(a0,new A.bXx(k))){v=$.awf()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dD7()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kE=f
d.bR=d.b7=d.bt=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d_j().n(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eQ(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kE=new B.d("",v)
d.bR=d.b7=d.bt=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e3W(d,e,f){var w,v,u,t=C.b.bW(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.z(t).i("n<1>"),r=B.bw(new B.n(t,new A.bXI(),s),s.i("w.E"))
t=r.pg(D.ezd)
if(!t.gaD(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.b.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.db(e,new A.bXJ(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.cP(f).a
w=B.a0(new B.n(t,new A.bXK(),B.z(t).i("n<1>")))
t=B.aA(J.bJ(e,new A.bXL()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
d8n(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.b.bW(B.B(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.au(w,new A.bXF(),B.z(w).i("au<1,i>")).mV(0,new A.bXG())
w=B.x(w,w.$ti.i("w.E"))
return w},
d8m(d,e){var w=A.d8n(e)
return w.length>1&&C.c.aM(w,new A.bXE(d))},
e3P(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.my
d.my=""
if(p.length!==0){w=C.b.F(C.b.F(C.b.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d_c()
if(v.b.test(h)){d.bR=d.b7=d.bt=""
return e.aT(f,"delete "+w,i)}u=C.b.F(h,$.dDf(),"were ")
v=$.dCC()
if(v.b.test(u)){v=$.d_f()
v=!v.b.test(p)}else v=!1
if(v){d.bR=d.b7=d.bt=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aT(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a2b()
if(v.b.test(h)&&A.d8m(g,p))d.bQ=p+" "+h}if(g.length>1&&A.d8m(g,h)){d.my=C.b.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dDY()
s=$.cPX().n(h)
s=s==null?q:s.b[1]
t=v.n(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d_f().n(h)
if(r!=null){d.my="the "+B.e(r.b[1])
return q}if(!v){v=$.dEc()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.my=v
return new B.I(f,C.j,B.H(x.a))},
e3U(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dDo().n(g)
if(o!=null){w=o.b[2]
d.og=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.Z(f);v.k();)w.push(v.gu().aS())
d.td=w
return p}u=d.og
if(u.length===0)return p
d.og=C.n
t=$.dDW().n(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).n(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qO("move 1 to "+B.e(v[1]))!=null&&e.qO("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.og=B.c([w,r,v,"fixed"],x.s)
return A.cUt(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a2b()
v=!v.b.test(g)&&e.qO("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.b.W(g)
w[3]="fixed"
d.og=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cUt(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qO("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.x(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.og=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cUt(d,e,f,h)},
cUt(d,e,f,g){var w,v,u,t=d.og,s=B.c([],x.R)
for(w=d.td,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aS())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aT(s,C.c.a8(w," "),g).b
if(J.dj(s))return null
d.bR=d.b7=d.bt=""
w=x.a
v=B.x(J.EK(f,d.td.length),w)
C.c.C(v,s)
return new B.I(v,s,B.H(w))},
e3S(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.lI
d.lI=null
w=Date.now()
w=new A.bXz(new B.a4(w,0,!1))
if(k!=null&&k.a<J.aD(f)){v=J.cl(f,k.a)
u=$.cXy().n(C.b.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iB(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.lI=k
d.bR=d.b7=d.bt=""
return new B.I(f,C.j,B.aG([v],x.a))}s=$.cPa()
if(s.b.test(g)){v.bo(k.b)
v.z=null
d.bR=d.b7=d.bt=""
return new B.I(f,C.j,B.aG([v],x.a))}}r=$.dDP().n(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iB(s)}if(t<2||t>60)return null
p=C.b.W(C.b.dc(g,r.b.index,r.gbi(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.M1(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.al(s)
n=o.a
m=q.gaD(s)?J.a2n(n,q.gG(s)):J.dTA(n,new A.bXy())
if(m<0)return null
v=J.cl(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.lI=new B.d(m,l)}d.bR=d.b7=d.bt=""
w=B.bw(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e3T(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bXC(a7,a4,a6),a3=a4.lh
a4.lh=!1
if(a3){w=$.dDe().n(a8)
w=w==null?a1:w.b[1]
v=A.iB(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bt.length===0&&a7.c.length!==0){w=$.dDp().n(a8)
w=w==null?a1:w.b[1]
u=A.iB(w==null?"":w)
if(u>1&&a7===J.hL(a6))return a2.$1(u)
a2=$.dDK()
if(a2.b.test(a8)){a4.lh=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.lL===0){a2=$.dD0()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dE2().n(a8)
if(t!=null){a4.bQ=B.e(t.b[1])+" percent off"
return a1}s=$.dE3().n(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eQ(a2)}}if(a2)s=a1
p=a4.lL
a4.lL=0
a2=$.d_2().n(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.db(a6,new A.bXA(o))){a4.bQ="delete "+o
return a1}n=$.dDj().n(a8)
if(n==null)n=s
m=$.dDL().n(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cPY().n(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lL=!a2?-1:1
a4.bR=a4.b7=a4.bt=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.cP(w).a
j=B.a0(new B.n(w,new A.bXB(),B.z(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a7(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aS()
a7.bo(k?i+h:i-h)
w=a4.bR=a4.b7=a4.bt=""
r=J.a2n(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.pc=new B.aP(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aG([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dDi().n(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iB(w)
a2=a2[2]
a2.toString
a2=C.b.ab(a2,"y")?12:1
e=u.c
a7.z=new B.f4(u.a,u.b,e,B.ao(B.L(e),B.W(e)+w*a2,B.ac(e)-1,0,0,0,0),u.e)
a4.bR=a4.b7=a4.bt=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a2=$.dDy().n(a8)
a2=a2==null?a1:a2.b[1]
d=B.aZ(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aC&&d>0&&d<32){w=Date.now()
e=A.cWa(new B.a4(w,0,!1),d)
a7.z=new B.f4(u.a,u.b,e,a2,!0)
a4.bR=a4.b7=a4.bt=""
return new B.I(a6,C.j,B.aG([a7],x.a))}a0=$.dDO().n(a8)
if(a0!=null)a4.bQ="until "+B.e(a0.b[1])
return a1},
E0(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cUF){w=$.dEN()
if(!w.b.test(d)){w=$.awL()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b5(0,d).gt(0)<2)){k=$.d_n()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dEO().n(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.E0(C.b.a5(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.B(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.B(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.B(k,w,"5")
s=$.dES().n(t)
r=$.dER().n(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.d8F(q)){k=$.awL()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.E0(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.d8F(q)){k=$.awL()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.E0(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dEP()
t=C.b.v(t,k,new A.c61())
p=$.dEL().n(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.n(d)
if(o!=null&&B.b(m,!1,!1).b5(0,d).gt(0)===1){l=o.b
return C.b.dc(d,l.index,o.gbi(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.an(t,$.dEU(),new A.c62(l),n)+" "
u=new A.c52(k,k).aHs()
return u==null?n:u+l.a},
e4r(d,e){var w,v=$.d_n()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.E0(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dEI()
if(v.b.test(e)){v=$.dET()
return v.b.test(d)}v=$.dEM()
w=!1
if(v.b.test(d))if(A.E0(d)==null)if(A.E0(e)==null){v=$.dEK()
v=!v.b.test(e)&&A.d6(A.cP(e).a).length===0}else v=w
else v=w
else v=w
return v},
d8F(d){var w=$.awL()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.d6(A.cP(d).a).length!==0}else w=!1
return w},
a6Q(){var w=x.s,v=x.R
return new A.Oa(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.n,B.c([],v),B.c([],v),C.pq,B.c([],w),B.c([],v),B.c([],v),C.j,F.pt,C.j,C.n,C.n)},
dWO(d){return C.c.aM(d,new A.aGT())},
cRz(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.l4()
if(h.b.test(e))return C.n
w=A.cP(e).a
v=A.d6(w)
h=v.length
if(h<2||h>5)return C.n
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.c.b_(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.bU){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.n}u=r+s.b}if(u<w.length)return C.n
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.c.b_(w,q,q+s.b)
h.push(new B.au(q,new A.aH3(),B.z(q).i("au<1,i>")).a8(0," "))}r=B.H(x.T)
for(q=B.be(h,0,x.N),p=J.Z(q.a),q=q.b,m=new B.bK(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a2(B.aU())
k=d.cU(l.b)
r.D(0,k==null?B.a0(v[l.a].e.a):k)}j=new B.n(v,new A.aH4(),B.z(v).i("n<1>")).gt(0)
i=w.length>C.c.cf(v,0,new A.aH5(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.n},
d2V(d){var w=A.cP(d).a,v=A.FW(A.d6(w),w)
return $.dWP.j(0,v==null?null:B.a0(v.e.a))},
dWQ(d,e,f){var w,v,u,t=null,s=$.dfr().n(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eQ(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qO(v)!=null)return t
w=w[1]
w.toString
u=B.aA(d.aT(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
Ob(d,e){var w=d.c
return w.length>1&&C.b.j(e.toLowerCase(),w.toLowerCase())},
AR(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gbZ()
v=e.z
if(w==(v==null?u:v.gbZ())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.L(w)===B.L(v))if(B.W(w)===B.W(v))if(B.ac(w)===B.ac(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
dWR(d,e){var w,v=B.aA(e)
if(v==null||A.cxu(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d2U(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aW(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.cXz()
q=!q.b.test(p)&&A.d6(A.cP(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.deQ().n(g)
u=u==null?null:u.b[1]
o=B.aZ(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.be(w,0,x.a),r=J.Z(u.a),u=u.b,q=new B.bK(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a2(B.aU())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.l4()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.b.b5(j,n).gt(0)===1}if(m)t+=3}if(J.dj(e.b)){w=e.c
w=w.ga2(w)&&C.c.A(A.cP(f).a,new A.aGS())}else w=!1
if(w)++t
return A.cxu(g)?t+1:t},
ecS(d){var w=A.cP(d)
A.a1t(w,new B.a4(Date.now(),0,!1),!1)
if(!C.c.A(w.a,new A.cxE()))return!0
return A.cxu(d)},
cxu(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.b.W(B.B(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
ecN(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
ecR(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).n(d)
return w==null?null:w.b[1]},
ecO(d){var w=$.cXt()
return w.b.test(d)},
ecQ(d){var w=$.pI(),v=!0
if(!w.b.test(d)){w=$.cXA().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
ecP(d){var w=$.cXq()
if(!w.b.test(d)){w=$.cXr()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bR_:function bR_(){},
bR0:function bR0(){},
bR1:function bR1(){},
bRc:function bRc(){},
bRn:function bRn(){},
bRy:function bRy(){},
bRJ:function bRJ(){},
bRK:function bRK(){},
bRL:function bRL(){},
bRM:function bRM(){},
bRN:function bRN(){},
bR2:function bR2(){},
bR3:function bR3(){},
bR4:function bR4(){},
bR5:function bR5(){},
bR6:function bR6(){},
bR7:function bR7(){},
bR8:function bR8(){},
bR9:function bR9(){},
bRa:function bRa(){},
bRb:function bRb(){},
bRd:function bRd(){},
bRe:function bRe(){},
bRf:function bRf(){},
bRg:function bRg(){},
bRh:function bRh(){},
bRi:function bRi(){},
bRj:function bRj(){},
bRk:function bRk(){},
bRl:function bRl(){},
bRm:function bRm(){},
bRo:function bRo(){},
bRp:function bRp(){},
bRq:function bRq(){},
bRr:function bRr(){},
bRs:function bRs(){},
bRt:function bRt(){},
bRu:function bRu(){},
bRv:function bRv(){},
bRw:function bRw(){},
bRx:function bRx(){},
bRz:function bRz(){},
bRA:function bRA(){},
bRB:function bRB(){},
bRC:function bRC(){},
bRD:function bRD(){},
bRE:function bRE(){},
bRF:function bRF(){},
bRG:function bRG(){},
bRH:function bRH(){},
bRI:function bRI(){},
bQY:function bQY(d){this.a=d},
bQZ:function bQZ(){},
bQU:function bQU(){},
bRO:function bRO(d){this.a=d},
bRP:function bRP(){},
bQV:function bQV(){},
bQW:function bQW(){},
bT7:function bT7(){},
bW6:function bW6(d){this.a=d},
bVP:function bVP(d){this.a=d},
bX1:function bX1(){},
bX0:function bX0(d){this.a=d},
bX_:function bX_(){},
bW7:function bW7(){},
bW8:function bW8(){},
bW9:function bW9(){},
bWa:function bWa(){},
bWb:function bWb(){},
bWc:function bWc(){},
bWd:function bWd(){},
bWo:function bWo(){},
bWz:function bWz(){},
bWK:function bWK(){},
bWV:function bWV(){},
bWW:function bWW(){},
bWX:function bWX(){},
bWY:function bWY(){},
bWZ:function bWZ(){},
bWe:function bWe(){},
bWf:function bWf(){},
bWg:function bWg(){},
bWh:function bWh(){},
bWi:function bWi(){},
bWj:function bWj(){},
bWk:function bWk(){},
bWl:function bWl(){},
bWm:function bWm(){},
bWn:function bWn(){},
bWp:function bWp(){},
bWq:function bWq(){},
bWr:function bWr(){},
bWs:function bWs(){},
bWt:function bWt(){},
bWu:function bWu(){},
bWv:function bWv(){},
bWw:function bWw(){},
bWx:function bWx(){},
bWy:function bWy(){},
bWA:function bWA(){},
bWB:function bWB(){},
bWC:function bWC(){},
bWD:function bWD(){},
bWE:function bWE(){},
bWF:function bWF(){},
bWG:function bWG(){},
bWH:function bWH(){},
bWI:function bWI(){},
bWJ:function bWJ(){},
bWL:function bWL(){},
bWM:function bWM(){},
bWN:function bWN(){},
bWO:function bWO(){},
bWP:function bWP(){},
bWQ:function bWQ(){},
bWR:function bWR(){},
bWS:function bWS(){},
bWT:function bWT(){},
bWU:function bWU(){},
bW5:function bW5(){},
bW4:function bW4(d){this.a=d},
bVQ:function bVQ(){},
bW3:function bW3(d,e){this.a=d
this.b=e},
bVR:function bVR(){},
bVS:function bVS(d){this.a=d},
bVU:function bVU(){},
bVV:function bVV(d){this.a=d},
bVW:function bVW(d){this.a=d},
bVX:function bVX(d){this.a=d},
bW1:function bW1(d){this.a=d},
bW2:function bW2(d){this.a=d},
bVY:function bVY(d){this.a=d},
bVZ:function bVZ(){},
bW_:function bW_(){},
bW0:function bW0(d){this.a=d},
bVT:function bVT(){},
bXH:function bXH(d){this.a=d},
bXQ:function bXQ(d){this.a=d},
bXR:function bXR(){},
bXS:function bXS(){},
bX6:function bX6(){},
bXs:function bXs(){},
bX9:function bX9(){},
bXa:function bXa(d){this.a=d},
bXb:function bXb(){},
bXk:function bXk(d){this.a=d},
bX7:function bX7(d){this.a=d},
bX8:function bX8(d,e){this.a=d
this.b=e},
bXl:function bXl(d){this.a=d},
bXm:function bXm(){},
bXn:function bXn(d){this.a=d},
bXo:function bXo(){},
bXp:function bXp(){},
bXq:function bXq(d){this.a=d},
bXt:function bXt(){},
bXr:function bXr(d,e){this.a=d
this.b=e},
bXc:function bXc(){},
bXd:function bXd(d){this.a=d},
bXe:function bXe(d){this.a=d},
bXf:function bXf(){},
bXg:function bXg(){},
bXh:function bXh(d){this.a=d},
bXi:function bXi(d){this.a=d},
bXj:function bXj(d){this.a=d},
bXV:function bXV(d){this.a=d},
bXW:function bXW(d){this.a=d},
bXT:function bXT(d){this.a=d},
bXU:function bXU(){},
bXM:function bXM(){},
bXN:function bXN(){},
bXO:function bXO(){},
bXP:function bXP(){},
bXu:function bXu(d,e){this.a=d
this.b=e},
bXv:function bXv(d){this.a=d},
bXw:function bXw(){},
bXx:function bXx(d){this.a=d},
bXI:function bXI(){},
bXJ:function bXJ(d){this.a=d},
bXK:function bXK(){},
bXL:function bXL(){},
bXF:function bXF(){},
bXG:function bXG(){},
bXE:function bXE(d){this.a=d},
bXD:function bXD(d){this.a=d},
bXz:function bXz(d){this.a=d},
bXy:function bXy(){},
bXC:function bXC(d,e,f){this.a=d
this.b=e
this.c=f},
bXA:function bXA(d){this.a=d},
bXB:function bXB(){},
c52:function c52(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c61:function c61(){},
c62:function c62(d){this.a=d},
c54:function c54(d){this.a=d},
c55:function c55(d){this.a=d},
c56:function c56(d){this.a=d},
c5h:function c5h(d){this.a=d},
c5s:function c5s(d){this.a=d},
c5D:function c5D(d){this.a=d},
c5O:function c5O(d){this.a=d},
c5X:function c5X(d){this.a=d},
c5Y:function c5Y(d){this.a=d},
c5Z:function c5Z(d){this.a=d},
c6_:function c6_(d){this.a=d},
c57:function c57(){},
c58:function c58(d){this.a=d},
c59:function c59(d){this.a=d},
c5a:function c5a(d){this.a=d},
c5b:function c5b(d){this.a=d},
c5c:function c5c(d){this.a=d},
c5d:function c5d(d){this.a=d},
c5e:function c5e(d){this.a=d},
c5f:function c5f(d){this.a=d},
c5g:function c5g(d){this.a=d},
c5i:function c5i(d){this.a=d},
c5j:function c5j(d){this.a=d},
c5k:function c5k(d){this.a=d},
c5l:function c5l(d){this.a=d},
c5m:function c5m(d){this.a=d},
c5n:function c5n(d,e){this.a=d
this.b=e},
c5o:function c5o(){},
c5p:function c5p(d){this.a=d},
c5q:function c5q(d){this.a=d},
c5r:function c5r(d){this.a=d},
c5t:function c5t(d){this.a=d},
c5u:function c5u(){},
c5v:function c5v(){},
c5w:function c5w(){},
c5x:function c5x(d){this.a=d},
c5y:function c5y(){},
c5z:function c5z(d){this.a=d},
c5A:function c5A(d){this.a=d},
c5B:function c5B(d){this.a=d},
c5C:function c5C(d){this.a=d},
c5E:function c5E(d){this.a=d},
c5F:function c5F(d){this.a=d},
c5G:function c5G(d){this.a=d},
c5H:function c5H(d){this.a=d},
c5I:function c5I(d){this.a=d},
c5J:function c5J(d){this.a=d},
c53:function c53(){},
c5K:function c5K(d){this.a=d},
c5L:function c5L(d){this.a=d},
c5M:function c5M(d){this.a=d},
c5N:function c5N(d){this.a=d},
c5P:function c5P(d){this.a=d},
c5Q:function c5Q(d){this.a=d},
c5R:function c5R(d){this.a=d},
c5S:function c5S(d){this.a=d},
c5T:function c5T(d){this.a=d},
c5U:function c5U(d){this.a=d},
c5V:function c5V(){},
c5W:function c5W(){},
c60:function c60(d){this.a=d},
Oa:function Oa(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.fp=_.bt=""
_.hh=null
_.dS=!1
_.e8=d
_.fm=""
_.fT=!1
_.hL=null
_.d5=0
_.d6=_.ed=!1
_.b7=""
_.cQ=e
_.dQ=f
_.bR=""
_.hi=g
_.ii=_.ih=_.ee=""
_.je=h
_.iY=null
_.mx=""
_.lG=i
_.lH=_.pc=_.qw=null
_.i4=j
_.jf=!1
_.kE=null
_.my=""
_.og=k
_.td=l
_.lI=null
_.lh=!1
_.mz=""
_.lJ=m
_.lK=!1
_.dB=""
_.mA=!1
_.lL=0
_.ng=!1
_.mB=""
_.nh=-1
_.lM=n
_.ni=""
_.mC=-1
_.vm=null
_.te=!1
_.li=0
_.kf=""
_.ei=-1
_.bP=!1
_.nj=_.jg=_.e1=""
_.i5=!1
_.Ov=_.bQ=""
_.Bl=!1
_.Bm=null
_.a=""
_.b=!1
_.c=null
_.d=""
_.e=null
_.f=""
_.r=o
_.w=null
_.y=_.x=""
_.z=p
_.Q=q
_.as=null
_.at=!1
_.ax=null
_.CW=_.ch=_.ay=!1
_.cx=null
_.cy=r
_.db=!1
_.dx=!0
_.fr=_.dy=!1
_.fx=null
_.fy=s
_.go=t
_.k2=_.k1=_.id=!1
_.k3=""
_.p3=_.p2=_.p1=_.ok=_.k4=!1
_.p4=null
_.R8=!1
_.RG=0
_.x2=_.x1=_.to=_.ry=_.rx=!1
_.xr=""
_.y1=0
_.y2=!1
_.aj=""
_.aP=!1
_.ac=_.I=""
_.ae=0
_.au=""
_.ag=!1
_.aN=0
_.aY=_.aH=_.aq=null
_.bb=!1
_.aJ=null
_.cR=_.cM=_.aX=""
_.d1=!1
_.cK=_.aZ=_.bl=_.cS=""
_.d2=!1
_.dl=_.dw=_.ez=_.dK=_.b1=_.d9=""
_.P=!1
_.K=_.eO=""
_.bg=_.X=_.a9=!1
_.cw=_.cC=_.bp=""
_.h4=null
_.f4=""
_.eG=!1
_.ef=_.eA=""
_.fc=null
_.fo=""
_.iz=!1
_.fU=""
_.el=null
_.kF=""
_.dm=u
_.ij=v
_.fH=""},
aGT:function aGT(){},
aH3:function aH3(){},
aH4:function aH4(){},
aH5:function aH5(){},
aHQ:function aHQ(){},
aHR:function aHR(){},
aHS:function aHS(d){this.a=d},
aHs:function aHs(){},
aHt:function aHt(d){this.a=d},
aHv:function aHv(d){this.a=d},
aHw:function aHw(d){this.a=d},
aHu:function aHu(d){this.a=d},
aHx:function aHx(d){this.a=d},
aH6:function aH6(d){this.a=d},
aH7:function aH7(d){this.a=d},
aH8:function aH8(){},
aH9:function aH9(){},
aHa:function aHa(){},
aHz:function aHz(d,e){this.a=d
this.b=e},
aHM:function aHM(d,e){this.a=d
this.b=e},
aHA:function aHA(){},
aHB:function aHB(){},
aHN:function aHN(){},
aHO:function aHO(){},
aHP:function aHP(){},
aHE:function aHE(d){this.a=d},
aHF:function aHF(d){this.a=d},
aHG:function aHG(){},
aHH:function aHH(d){this.a=d},
aHI:function aHI(){},
aHy:function aHy(d){this.a=d},
aHJ:function aHJ(){},
aHK:function aHK(){},
aHL:function aHL(d){this.a=d},
aHC:function aHC(d){this.a=d},
aHD:function aHD(d){this.a=d},
aGU:function aGU(d){this.a=d},
aGV:function aGV(d){this.a=d},
aGW:function aGW(d){this.a=d},
aGX:function aGX(){},
aGY:function aGY(){},
aGZ:function aGZ(){},
aH_:function aH_(){},
aH0:function aH0(){},
aH1:function aH1(d){this.a=d},
aH2:function aH2(d){this.a=d},
aGS:function aGS(){},
aHc:function aHc(){},
aHd:function aHd(){},
aHe:function aHe(){},
aHk:function aHk(){},
aHl:function aHl(){},
aHm:function aHm(){},
aHn:function aHn(){},
aHo:function aHo(){},
aHb:function aHb(d){this.a=d},
aHp:function aHp(){},
aHq:function aHq(){},
aHr:function aHr(d){this.a=d},
aHf:function aHf(){},
aHg:function aHg(){},
aHh:function aHh(){},
aHi:function aHi(){},
aHj:function aHj(){},
cxE:function cxE(){},
oG(d,e){return new A.by(D.ak,d,e,0,null,!1,!1,0,null,!1,null,!1)},
eam(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cu4(j,d)
j.b=!1
v=new A.cu3(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fo.aa(u)||D.yY.aa(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fo.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fo.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fo.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fo.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fo.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fo.h(0,d[p]))
p=n}if(o.length>=3)return new B.ay([p-e,0,B.ap(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.ay([t,u,null,!0]):new B.ay([t,0,u,!1])}}j.a=m
return new B.ay([m-e,0,v,l])},
cP(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.dc9(B.B(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.B(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.B(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.B(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.B(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.B(a2,w," ")
u=C.b.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dSx().aK(0,new A.cxI(a1))
t=B.c([],x.U)
for(a2=$.dND().b5(0,a1.a),a2=new B.dH(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.b.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oG("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oG(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.B(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.B(p,q,".")}i=B.cC(j)
if(m==="k")t.push(new A.by(D.a_,o,"",C.h.a7(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.by(D.a_,o,"",C.h.a7(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.el(j,".",0)||k)t.push(new A.by(D.a_,o,"",C.h.a7(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oG(o,"long_number"))
else{h=B.ap(j,a0)
t.push(new A.by(D.a_,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.by(D.bU,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.c.aM(f,new A.cxJ()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.oG(d,d))}else t.push(A.oG(o,g))}return new A.pZ(A.ebe(A.ebk(t)))},
ebk(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ak){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aA(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cvi(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aA(e)
s=s==null?f:s.a===D.a_
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.by(D.a_,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.ak))break
q.push(d[p].c);++p}o=A.eam(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a2f()
if(!t.b.test(j)){t=$.cQ2()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.c.a8(t," ")
e.push(l==null?new A.by(D.a_,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.by(D.a_,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
ebe(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cv3(a2),a1=new A.cvc(a2)
for(w=B.z(a2),v=w.c,w=w.i("ci<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.ak
q=!1
if(r){p=$.a2f()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aA(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.by(D.a_,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a2f()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aA(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.by(D.a_,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a_){d.push(t)
continue}else{s=$.a2f()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cQA(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.el(t.b,"\xa3",0)){s=u+3
r=new B.ci(a2,s,e,w)
r.e3(a2,s,e,v)
r=r.A(0,new A.cv2())
s=r}if(s){u=n
continue}t=new A.by(D.a_,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cQ2()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.by(D.a_,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cQ2()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.e8U(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a_){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a2f()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.eaA(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.ak){p=$.iV().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.by(D.a_,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
eaA(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bU))break
if(d[v].a===D.a_)return!0;++v}return!1},
e8U(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bU)return!1
if(u===D.ak){v=$.iV().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
t_:function t_(d,e){this.a=d
this.b=e},
by:function by(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
pZ:function pZ(d){this.a=d},
aEp:function aEp(){},
aEn:function aEn(d){this.a=d},
aEo:function aEo(){},
cu4:function cu4(d,e){this.a=d
this.b=e},
cu3:function cu3(d,e,f){this.a=d
this.b=e
this.c=f},
cxI:function cxI(d){this.a=d},
cxJ:function cxJ(){},
cvi:function cvi(d){this.a=d},
cv3:function cv3(d){this.a=d},
cvc:function cvc(d){this.a=d},
cv2:function cv2(){},
oH:function oH(d,e,f){this.a=d
this.b=e
this.c=f},
cxG:function cxG(){},
cxH:function cxH(d){this.a=d},
cxF:function cxF(d){this.a=d},
cxy:function cxy(){},
egc(d){return $.dc8=d},
ecT(d){return d instanceof A.Oa&&d.bt.length!==0}},D,E,F,G,I,H,K
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[14],A)
D=c[34]
E=c[19]
F=c[33]
G=c[36]
I=c[32]
H=c[23]
K=c[35]
A.q0.prototype={}
A.DD.prototype={}
A.aFt.prototype={
gE5(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.B(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.b.bW(C.b.W(B.B(r,q," ")),B.b("\\s+",!0,!1))
w.p(0,s.a,new B.au(r,A.dca(),B.z(r).i("au<1,i>")).a8(0," "))}p.b!==$&&B.aB()
p.b=w
o=w}return o},
gul(){var w=this.a
return new B.n(w,new A.aFu(),B.z(w).i("n<1>"))},
ns(d){var w,v,u,t,s,r,q,p=this,o=A.xi(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gE5().h(0,t.a)===o)return t}if(n>=4)for(n=p.gul(),w=J.Z(n.a),n=new B.ck(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gE5().h(0,s.a).split(" "),v)
if(r.length>1&&C.c.j(r,o)&&!$.iV().j(0,o))return s}for(n=$.A3(),n=new B.cM(n,B.F(n).i("cM<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.A(0,new A.aFG(o))){t=p.vB(q.a)
if(t!=null)return t}}return null},
vB(d){var w,v,u,t,s,r=this,q=$.A3().h(0,d)
q.toString
for(w=r.gul(),v=J.Z(w.a),w=new B.ck(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gE5().h(0,t.a)
s.toString
if(u.A(0,new A.aFH(s)))return t}for(w=r.gul(),v=J.Z(w.a),w=new B.ck(v,w.b);w.k();){t=v.gu()
if(u.A(0,new A.aFI(" "+B.e(r.gE5().h(0,t.a))+" ")))return t}for(w=r.gul(),v=J.Z(w.a),w=new B.ck(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
GE(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cRt(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.B(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.b.W(B.B(l,k," "))
l=B.el(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a0j(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.gul(),a5=B.a0(new B.n(a4,new A.aFx(a1,a6),a4.$ti.i("n<w.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.vB(s)
t=r!=null
if(t&&s==="pets"){q=$.cQ5().h(0,s)
q.toString
p=new A.aFy(a6)
o=new B.n(q,p,B.z(q).i("n<1>"))
for(q=C.c.gH(q),p=new B.ck(q,p);p.k();){n=q.gu()
for(m=a1.gul(),l=J.Z(m.a),m=new B.ck(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.B(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.b.W(B.B(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cQ5().h(0,s)
q.toString
if(C.c.A(q,new A.aFz(r))&&!o.ga2(0)){h=o.gH(0)
if(!h.k())B.a2(B.aU())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.c.gE(a4)!=="fuel"?"Car":a2)
g=$.cQ5().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.gul(),p=J.Z(q.a),q=new B.ck(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.B(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.b.W(B.B(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a0(new B.n(g,new A.aFA(a6),B.z(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.A3().h(0,s).a:w)}}if(t===0||!F.a1_.j(0,C.c.gE(a4)))for(a4=a1.gul(),w=J.Z(a4.a),a4=new B.ck(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.B(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.b.W(B.B(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.qz}}
A.aFJ.prototype={
Pz(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.Z(e),t=B.z(w),s=t.i("n<1>"),t=t.i("eh<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.c.A(d,new A.aFO(r)))continue
if(this.aBW(Math.abs(r.a)))continue
q=o.a===1?o.gU(0):B.a0(new B.eh(new B.n(w,new A.aFP(r),s),new A.aFQ(),t))
if(q!=null){p=E.Ev(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aBW(d){var w=!1
if(C.e.S(d,100)===0)if(!C.c.A(this.b,new A.aFL(d))){w=B.b("(?<!\\d)"+C.e.a6(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.apW.prototype={
gqY(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ao(B.L(w),B.W(w),B.ac(w),0,0,0,0)
u.e!==$&&B.aB()
u.e=v
t=v}return t},
gjz(){var w=B.x(this.b,x.a)
C.c.C(w,this.f)
return w},
aXZ(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c3w(j),h=new A.c3u(j),g=new A.c3x(),f=new A.c3p(j,new A.c3q(j)),e=j.c,d=$.dED().n(e)
if(d==null)d=$.dEA().n(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aA(w)
if(u==null)return v
t=B.c([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.x(v.a,e)
C.c.C(s,t)
e=B.x(w,e)
C.c.C(e,t)
return new B.I(s,e,v.c)}d=$.dEo().n(e)
r=B.aA(J.bJ(j.b,new A.c3n()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjz(),w,B.H(x.a))}q=new A.c3s()
d=$.dEw().n(e)
w=!1
if(d!=null){s=d.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){e=B.b("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1)
w=d.b
s=w[1]
s.toString
s=e.n(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.b.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dEy().n(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[2]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
w=e[3]
s=e[2]
p=e[4]
n=e[1]
n.toString
n=h.$1(n)
e=e[2]
e.toString
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dEr().n(e)
if(d!=null){w=d.b
s=w[2]
s.toString
s=h.$1(s)
w=w[4]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
w=e[1]
s=e[2]
s.toString
s=h.$1(s)
p=e[4]
p.toString
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dEt().n(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zs(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iR()
e=B.x(v.b,x.a)
C.c.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dEx().n(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dEq().n(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj1().vB("gifts")
e=v.b
w=J.al(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).n(e)
if(d!=null){e=new A.c3t(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.al(k)
if(e.gt(k)>1&&J.aD(m)>=e.gt(k)&&B.be(k,0,x.N).aM(0,new A.c3o(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b5s(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aXZ()
if(m!=null)return m
w=n.c
v=$.dEB().n(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zs(w,n.b,t,s).iR()
q=A.zs(w,r.a,"make it "+B.e(u[2]),s).iR()
s=r.b
u=x.a
w=B.x(s,u)
C.c.C(w,q.b)
u=B.bw(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.du(J.dTM(s)))}p=$.dEu().n(w)
if(p==null)return null
w=new A.c4i(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zs(n.a,n.b,B.e(u[1])+C.h.ao(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iR()},
b4E(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.x(s.gjz(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.z(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aA(new B.n(m,new A.c47(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.c.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b5k(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dEC().n(n)
if(m==null)return null
w=m.b
v=C.b.O(n,0,w.index)
w=w[1]
w.toString
w=A.cP(w).a
u=B.a0(new B.n(w,new A.c48(),B.z(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.f8(u,D.ch)
s=new A.c4c()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.Z(r);q.k();)w.push(q.gu().aS())
q=o.d
p=A.zs(n,w,v,q).iR()
w=p.b
if(J.aD(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zs(n,r,v,q).iR()},
aOi(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dEz().n(j)
if(i==null||!C.b.j(C.b.O(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.b.v(C.b.v(C.b.F(C.b.a5(j,i.gbi()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c2c()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c2d())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).n(w)
j=B.c([C.b.O(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbi()
j.push(C.b.a5(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.apW(o,s,j[m],n,B.c([],u),B.H(t)).iR()
s=l.a
C.c.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.du(B.eb(r,t)))},
iR(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b5s(),j=k==null?l.b5k():k
if(j==null)j=l.aOi()
if(j!=null)return j
k=l.c
w=C.b.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).n(w)
if(v!=null)if(!J.db(l.b,new A.c4l())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.b.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.la(B.B(t,s,""))
w=C.b.O(w,0,u.index)}r=A.cP(C.b.v(C.b.F(B.an(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c4m(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c4n()))
if(A.e34(l,r))return new B.I(l.gjz(),l.f,l.r)
A.e37(l,r)
l.aQB(r)
if(!l.aCf(r))l.a7L(r.a)
if(l.w!=null){u=l.f
q=B.aA(u)
if(q==null)q=B.aA(J.bJ(l.b,new A.c4o()))
if(q!=null){if(!C.c.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aW(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.c.A(p,new A.c4p(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.OH()}if(n!==0){l.b4E()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.I(l.gjz(),p,o)},
aCf(d){var w,v,u,t,s,r,q,p,o,n,m=J.bJ(this.b,new A.c13()),l=B.x(m,m.$ti.i("w.E"))
m=d.a
w=B.z(m).i("n<1>")
v=B.x(new B.n(m,new A.c14(),w),w.i("w.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gbZ()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aS()
s.db=null
t.db=s
s=v[u]
r=B.c([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oG(n,n))}s=Math.abs(this.f8(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aQB(d){var w,v,u,t,s,r,q,p=this
d.bS(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c2m())
d.bS(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c2n())
d.bS(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c2o())
d.bS(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c2q(d))
A.a1t(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a_){s=u[w+1]
if(s.a===D.ak){t=$.iV().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.z(u)
r=s.c
s=s.i("ci<1>")
q=new B.ci(u,0,t,s)
q.e3(u,0,t,r)
q=B.x(q,v)
q.push(D.Fa)
s=new B.ci(u,t,null,s)
s.e3(u,t,null,r)
C.c.C(q,s)
d.a=q}}d.bS(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c2r())
if(A.d6(d.a).length===0)d.bS(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c2s())
d.bS(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c2t(d))
p.aWT(d)
p.aRF(d)
p.a.GN(d)
p.aRY(d)
p.aIF(d)},
aRY(d){var w,v,u,t=B.H(x.N)
for(w=J.Z(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.Lb(v))}for(w=A.uH(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bS(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c2U(this,t,d))},
aWT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c3i(this))
d.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c3j())
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c3k(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a_)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a_){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a_}}else s=!0}if(s){o=q.a===D.a_?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.ak||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.ak)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a_){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.iV().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a_||v.j(0,m))&&w[m].a!==D.bU
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a_||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.c.A(C.c.b_(w,r,Math.min(m,u+4)),new A.c3l())||C.c.A(A.d6(C.c.b_(w,r,m)),new A.c3m())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.ak){s=$.iV()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e4k(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aRF(d){var w,v,u=B.aA(J.bJ(this.b,new A.c2F()))
if(u!=null&&u.at&&u.y!=null)d.bS(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c2G())
if(!C.b.j(d.gbZ(),"categor"))return
d.bS(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c2H())
w=new A.c2O()
v=new A.c2D(d,new A.c2B(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bS(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c2I(w))
d.bS(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c2J())
d.bS(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c2K())},
aIF(d){d.bS(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c24())
d.bS(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c25())
d.bS(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c26())
d.bS(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c27())},
a7L(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aG([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aW(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.Lb(t))}for(u=a9.$ti,t=u.i("i8<1>"),u=u.c,s=B.z(b0),r=s.c,s=s.i("ci<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fh)a8.D(0,q)
if(o===D.bU&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.c.b_(b0,a8.eC(0,I.jx),q)
k=A.uH(l)
if(!(C.c.A(k,new A.c1l(a9))&&C.c.aM(l,new A.c1m())&&C.c.aM(k,new A.c1n(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.ak)if(o===D.a_){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.ci(b0,q,a7,s)
n.e3(b0,q,a7,r)
n=n.fN(0,9)
j=new B.au(n,new A.c1y(),n.$ti.i("au<aL.E,i>")).a8(0," ")+" "
n=$.dEv()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fh){h=!1
if(i===D.a_)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.i8(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f0(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.ak){o=$.iV().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.c.ha(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.c.b_(b0,n,d<o?f[d]:b0.length)
o=B.a0(a0)
a1=(o==null?a7:o.a)===D.fh?C.c.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fh)o.push(p)}a3=a6.aVu(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.c.aM(a3,new A.c1z())&&!C.c.A(o,new A.c1A())){a4=a6.a9K(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.c.C(n,t)
n=B.x(n,s)
C.c.C(n,a4)
a5=new A.z6(a6,n,o,a1,!0).iR()}if(a5!=null){o=B.x(a4,s)
C.c.C(o,a5.b)
C.c.C(t,o)
e=B.c([],a9)
continue}}if(A.d6(a3).length===0){n=B.x(w,s)
C.c.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.c.C(n,t)
a5=new A.z6(a6,n,o,a1,a6.y).iR()}if(a5!=null){C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb6(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uH(o).length!==0||C.c.A(o,new A.c1B())){n=B.z(a3).i("n<1>")
m=B.x(C.c.b_(e,0,e.length-a3.length),u)
C.c.C(m,B.Ip(new B.n(a3,new A.c1C(),n),1,n.i("w.E")))
C.c.C(m,new B.n(a3,new A.c1D(o),n))
C.c.C(m,o)
e=m}else{n=B.x(e,u)
C.c.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.a9K(e)
n=B.x(w,s)
C.c.C(n,t)
n=B.x(n,s)
C.c.C(n,a4)
if(n.length!==0){a5=new A.z6(a6,n,o,a1,a6.y).iR()
if(a5!=null){C.c.C(t,a4)
C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb6(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.Fa)
C.c.C(n,o)
e=n}C.c.C(t,a6.a9L(e,!0))
C.c.cP(t,new A.c1E())},
aVu(d){var w,v,u,t=C.c.hO(d,new A.c34())
if(t<0){w=A.uH(d)
return!new B.n(w,new A.c35(),B.z(w).i("n<1>")).gH(0).k()&&!C.c.A(d,new A.c36())?D.ch:d}v=C.c.jO(d,new A.c37(),t)
if(v<0)return D.ch
u=C.c.dF(d,v)
return A.uH(u).length===0?D.ch:u},
a9L(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.dP&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.z(d).i("n<1>")
r=B.x(new B.n(d,new A.c17(w),v),v.i("w.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a_)v.push(q)
if(v.length===0)for(v=C.c.gH(r),p=new B.ck(v,new A.c18()),o=g.b,n=J.al(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.aZR(r,v)
g.x=null
p=B.z(r).i("m3<1>")
k=B.a0(new B.n(new B.m3(r,new A.c19(),p),new A.c1b(),p.i("n<w.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aHK(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.pZ(C.c.dF(r,C.c.gG(v))).gbZ()
v=p.b.test(v)}else v=!1
if(v)s.push(C.c.gG(s).aS())
g.b_K(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.c.A(o.gj1().a,new A.c1c(h)))continue
s.push(E.b9U(A.cUB(h),p))}return s},
a9K(d){return this.a9L(d,!1)},
b_K(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.pZ(d).gbZ()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.z(d).i("n<1>")
u=B.aA(new B.n(d,new A.c3K(),v))
t=B.aA(new B.n(d,new A.c3L(),v))
s=t==null?null:t.z
v=B.aA(new B.n(d,new A.c3M(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.Zj(r,0)}if(q){l=u.w
m.d=l===0?o:B.ao(B.L(o),B.W(o),B.ac(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
aZR(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c3B()
v=new A.c3y(new A.c3z(A.d6(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.c.b_(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.c.b_(a1,0,a2[0]),C.c.b_(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.c.dF(i,f),C.c.b_(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.c.dF(C.c.gG(s),f),C.c.dF(a1,C.c.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.c.b_(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
TE(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.FW(A.d6(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c1j(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
f8(d,e){return this.TE(d,e,null)},
aHK(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.pZ(a9).gbZ(),a7=B.b(" ?[.,]",!0,!1),a8=B.B(a6,a7,"")
a7=B.z(a9)
w=a7.i("n<1>")
v=B.x(new B.n(a9,new A.c1N(),w),w.i("w.E"))
u=B.a0(new B.n(a9,new A.c1O(),w))
a7=a7.i("eh<1,f4>")
t=new B.eh(new B.n(a9,new A.c1P(),w),new A.c1U(),a7)
s=B.a0(new B.n(t,new A.c1V(),a7.i("n<w.E>")))
if(s==null)s=B.a0(t)
r=B.a0(new B.n(a9,new A.c1W(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.Zj(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.b.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b3b(a9,b0,a8)
if(m!=null){a7=new E.aK(a4.TE(b0,D.ch,300),a5,"",q,a4.UB(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.p0(v)
k=l.a
j=l.b
i=l.c
h=A.d6(v)
g=A.FW(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aP_(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a0(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bp){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.TE(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj1().vB("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).n(a8)
if(d!=null){o=o.a
a0=B.a0(new B.n(o,new A.c1X(d),B.z(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aK(o,a1,j,q,a4.UB(a9),a5,a5,a5,!1,!1,a4.aVs(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.c.A(a9,new A.c1Y()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.b.W(a8)
if(a1.b.test(a3)){o=B.b("\\d for ",!0,!1)
a1=b1.r
o=o.b.test(a1)}}if(o)a2.b=b1.b
o=!1
if(w)if(n)if(j.length===0)if(r==null)if(!(b1.x!=null&&b1.w!=null))if(a7){a7=B.b("\\b(?:again|another)\\b",!0,!1)
a7=a7.b.test(a6)}else a7=!0
else a7=o
else a7=o
else a7=o
else a7=o
else a7=o
if(a7){a2.b=b1.b
a2.c=b1.c}if(r!=null)a4.YC(a2,r)
if(C.b.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
Zj(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ao(B.L(w),B.W(w),B.ac(w)-e,12,0,0,0)}return w},
UB(d){var w=B.z(d)
w=new B.eh(new B.n(d,new A.c3Q(),w.i("n<1>")),new A.c3R(),w.i("eh<1,i>")).a8(0," ")
return B.B(w,"_"," ")},
YC(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj1().ns(w)
if(v!=null)d.fw(v.a)
else{d.b=null
d.y=A.cUB(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aP_(d,e){var w,v,u,t=$.dSy()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a0(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dSv()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.B(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1).n(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.Lq(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dj(this.b)&&this.f.length===0},
aVs(d,e,f){var w=B.aA(new B.n(d,new A.c32(),B.z(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b3b(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1o().a
v=a3.gb7j()
r=v==null?d:v.a
v=new A.c43(a6,w,new A.c42(a6))
t=new A.c45(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.z(a4).i("n<1>")
v=B.x(new B.n(a4,new A.c3S(),v),v.i("w.E"))
o=A.FW(A.d6(v),a4)
n=!1
if(o!=null)if(!D.ezB.j(0,B.a0(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dEs()
l=!0
if(!v.b.test(a6)){v=$.d_m()
if(!v.b.test(a6)){v=$.d_l()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.c.j_(w,new A.c3T(q)).a)
if(a2.a!=null)return new B.d(C.c.j_(w,new A.c3U(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dEE()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a0(new B.n(w,new A.c3V(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d_l().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a0(new B.n(w,new A.c3W(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d_m()
if(h.b.test(a6)&&w.length!==0){i=C.c.gE(w).a
if(i===s)a3=d
else a3=new B.d(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.d(g,a2.a)
a3=B.b("(?:^| )(?:to|into|onto|over to|towards) @",!0,!1)
w=!0
if(!a3.b.test(a6)){if(l){a3=B.b("\\bin @",!0,!1)
a3=!a3.b.test(a6)}else a3=!1
if(!a3)a3=l&&a2.a!==r
else a3=w}else a3=w
if(a3){a3=a2.a
if(a3===s){if(r!=null)a3=k.test(a6)
else a3=!1
a3=a3?r:""
a3=new B.d(a3,a2.a)}else a3=new B.d(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.d(q,g)
if(C.c.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.d(q,s)
return d}w=$.dEp()
if(w.b.test(a6)&&A.uH(a4).length<3){i=a3.gS_()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kr.prototype={}
A.z6.prototype={
gvE(){var w,v,u=this,t=u.f
if(t===$){w=J.bJ(u.b,new A.bDi())
v=B.x(w,w.$ti.i("w.E"))
u.f!==$&&B.aB()
u.f=v
t=v}return t},
rD(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvE()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).n(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.c.cq(t,new A.bCG())
A:{if("first"===u){t=C.c.gE(e)
break A}if("second"===u){t=B.rX(e,1)
break A}if("third"===u){t=B.rX(e,2)
break A}if("fourth"===u){t=B.rX(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.c.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.c.gG(t)
break A}t=C.c.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.b.bH(r," two")){s=s
s.toString
s=C.b.bH(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.z(e).c
q=u==="first"?B.bf(e,0,B.d8(2,"count",x.S),t).dA(0):B.bf(e,e.length-2,f,t).dA(0)}return new B.d(q,C.b.W(C.b.dc(d,v.index,w.gbi()," ref")))}}v=$.awI()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).n(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aA(new B.n(e,new A.bCH(B.ap(t,f)),B.z(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.W(C.b.dc(d,v.index,p.gbi()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aA(new B.n(e,new A.bCI(),B.z(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.z(e).i("cU<1>"),e=new B.cU(e,v),e=new B.b2(e,e.gt(0),v.i("b2<aL.E>")),t=this.a.a.a,s=B.z(t).i("n<1>"),v=v.i("aL.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.Lb(r)
k=B.x(l,B.F(l).c)
C.c.cq(k,new A.bCJ())
j=B.a0(new B.n(t,new A.bCK(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f0(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).n(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aP(C.b.bJ(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.b.bg7(" ref ",3)
o=B.fy(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.c.cq(n,new A.bCL())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.b.W(B.B(m,v," ")))},
oT(d){var w,v,u,t
for(w=J.aW(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aS()
t.db=null
u.db=t}for(v=J.Z(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.pZ(u).gbZ():null}},
iR(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.c.A(b8,new A.bCX()))return b6
w=new A.pZ(b8).gbZ()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.B(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.b.F(C.b.F(C.b.W(B.B(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvE()
v=B.z(w).i("n<1>")
t=B.aA(new B.n(w,new A.bCY(),v))
if(t==null)t=B.aA(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bJ(b5.b,new A.bCZ())
r=B.x(b8,b8.$ti.i("w.E"))
b8=r.length
if(b8===0)return C.b.ab(u,"undo")&&t!=null?b5.um(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.a9M(p,w)}return new A.kr(B.eb(r,B.z(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).n(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.iV().j(0,n)){s=$.awI()
s=!s.b.test(u)&&b5.Du(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.oT(B.c([t],x.R))
w=B.z(b8).i("n<1>")
k=B.x(new B.n(b8,new A.bD9(),w),w.i("w.E"))
b8=B.bf(k,k.length-l,b6,B.z(k).c)
j=new A.by(D.dP,new B.au(b8,new A.bDa(),b8.$ti.i("au<aL.E,i>")).a8(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cUB(j)
t.Q=!1}else b5.a.YC(t,j)
return new A.kr(B.aG([t],x.a),C.j)}}i=b5.Yg(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.oT(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kr(B.aG([t],x.a),C.j)}s=$.dy5()
g=s.n(u)
f=b5.rD(u)
e=B.aA(new B.n(w,new A.bDb(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.c.A(b8,new A.bDc())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.b.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.z(m).i("n<1>")
a0=B.x(new B.n(m,new A.bDd(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.oT(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kr(B.eb(a0,B.z(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).n(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).n(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rD(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.n(w,new A.bDe(a7),v),v.i("w.E"))
w=$.awI()
if(w.b.test(u))return b5.um(a0)
return b5.a7m(a0,C.b.W(C.b.F(C.b.O(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.n(w,new A.bDf(f),v),v.i("w.E"))
return b5.um(b8)}v=$.awI()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.um(w)
if(d)return b5.um(f.a)
return b5.Du(C.b.F(u,v,b7)).length===0?b5.um(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.um(w)
if(g!=null&&m)return b5.a7m(w,C.b.W(C.b.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aW(w)
b0=B.aA(v.aU(w,new A.bDg()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.a9M(b0,b8)
b8=B.aG([b0],x.a)
b8.C(0,b5.um(a0).a)
return new A.kr(b8,C.j)}b1=C.b.ab(a9,"ref")||C.b.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bD_(),B.z(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.B(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.b.W(B.B(b8,s,b7))
b4=b5.aDs(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Du(B.B(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.c.gG(a0).dy=!0
return new A.kr(B.H(x.a),C.j)}return b6}return b5.aDr(B.c([t],x.R),u,!1)},
a9M(d,e){d.a=e.a
d.b=e.b
d.c=e.c
d.d=e.d
d.e=e.e
d.f=e.f
d.w=e.w
d.x=e.x
d.ax=e.ax
d.y=e.y
d.Q=e.Q
d.as=e.as
d.z=e.z
d.go=e.go
d.db=null},
um(d){var w,v,u
this.oT(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kr(B.eb(d,B.z(d).c),C.j)},
Du(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oG(t,t))}r=A.uH(r)
w=B.z(r).i("n<1>")
r=B.x(new B.n(r,new A.bCF(),w),w.i("w.E"))
return r},
TG(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.z(t).i("n<1>")
r=s.i("w.E")
q=B.x(new B.n(t,new A.bCj(),s),r)
p=B.aA(new B.n(t,new A.bCk(),s))
o=B.x(new B.n(t,new A.bCl(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a0(o)
n=r==null?e1:r.z}m=C.c.gG(e3).z!=null&&!C.c.A(t,new A.bCv())?A.ecU(e4,e0.a.gqY()):e1
l=B.aA(new B.n(t,new A.bCw(),s))
k=B.a0(new B.n(t,new A.bCx(),s))
s=m==null
r=s?e4:C.b.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.B(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.B(r,j,e2)
h=C.c.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).n(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.c.A(e3,new A.bCy())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dDH.h(0,f)
if(r==null)r=B.aZ(f==null?"":f,e1)
if(r==null){r=B.a0(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.oT(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a7(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kr(B.eb(e3,B.z(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Du(i).length===0){a1=C.c.gG(e3).aS()
a1.db=null
if(p!=null)a1.oG(p.w,e0.a.d)
return new A.kr(B.H(x.a),B.c([a1],x.R))}a2=e0.Du(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.c.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.c.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.oT(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.f8(q[a6],e0.mh(t)))
t.a=t.a<0?-s:s}return new A.kr(B.eb(e3,B.z(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.f8(e,e0.mh(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kr(B.H(x.a),C.j)
j=B.b("\\d (?:more|extra|on top|higher)\\b|\\b(?:plus|add) (?:another |an extra )?\\$?\\d+|\\d tip\\b|tip (?:of|was) ",!0,!1)
if(j.b.test(e4)){j=B.b("\\b(?:including|included|with) ",!0,!1)
j=!j.b.test(e4)}else j=!1
if(j)a5=a7
else{j=B.b("\\d (?:less|lower|cheaper|off|discount|dollar coupon|(?:pound |euro )?(?:coupon|voucher|discount))\\b|\\b(?:minus|less|take off|knock off) \\$?\\d+",!0,!1)
if(j.b.test(e4))a5=-a7
else a4=a7}if(e6&&a5===0)return e1
a8=!0
if(e0.d.length===0)if(!e0.e){if(!u)if(!e5)if(q.length!==2){j=!1
if(a5!==0)if(a2.length===0){j=B.b("more|tip|less|extra|off|top|minus|add|coupon|voucher|discount",!0,!1)
j=j.b.test(e4)}if(!j){j=B.b("\\b(?:flat|even|make|exactly|should be)\\b",!0,!1)
j=j.b.test(e4)}else j=a8}else j=a8
else j=a8
else j=a8
a8=j}if(!a8)return e1}j=e0.d
a9=j==="!!"
b0=!1
if(a9)if(a2.length===1)if(C.c.gU(a2).c.length>3)if(e4===C.c.gU(a2).c)if(q.length===0)if(A.d6(a2).length===0)if(e0.a.a.gj1().ns(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.oT(B.c([h],x.R))
h.c=A.la(C.c.gU(a2).b)
h.as=h.y=h.b=null
return new A.kr(B.aG([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.ak)b1.push(b5)}b6=A.d6(b1)
b1=e0.a.a
b4=b1.gj1()
b7=B.z(a2).i("au<1,i>")
b8=b4.ns(new B.au(a2,new A.bCz(),b7).a8(0,e2))
b9=B.b("^ *(?:(?:put|move|file|log|book|goes|belongs|belong|count|should|be|go|change|set|is|was|are|were) +)*(?:in|into|under|to|as)\\b",!0,!1)
c0=b9.b.test(i)
b9=B.b("^in .*\\b(?:we|i)\\b",!0,!1)
if(b9.b.test(e4)&&!u)return e1
b9=!u
c1=!0
if(b9)if(!e5){if(!a9)c2=c0&&q.length===0
else c2=c1
c1=c2}if(!c1)return e1
if(a3&&b9&&!a9&&!e5)return e1
a9=!1
if(a3)if(j==="!")if(v){v=B.b("^(?:that|it)",!0,!1)
v=!v.b.test(e4)}else v=a9
else v=a9
else v=a9
if(v)return e1
v=B.c([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.ak){b0=$.cPU()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.p0(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.c.A(b6,new A.bCA()))b2=b8
else if(b6.length!==0||b4.GE(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.oT(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.au(a2,new A.bCB(),b7).a8(0,e2)
return new A.kr(B.eb(e3,B.z(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).n(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zI(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.oT(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f4(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.PY(B.ao(2024,1,c7,0,0,0,0),d2.gqY())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eZ(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ao(B.L(d3),B.W(d3),B.ac(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.PY(d7,d2.gqY())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.Zj(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.YC(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.d6(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kr(B.eb(e3,B.z(e3).c),C.j)},
a7m(d,e,f,g){return this.TG(d,e,f,g,!1)},
aDs(d,e,f,g){return this.TG(d,e,f,!1,g)},
aDr(d,e,f){return this.TG(d,e,f,!1,!1)},
mh(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bp)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oG(u,u))}return t},
Yg(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).n(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.z(w).i("n<1>")
u=B.a0(new B.n(w,new A.bCT(),v))
if(u==null||new B.n(w,new A.bCU(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.ak)v.push(r)}w=this.a
q=w.f8(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.go=q
return new A.kr(B.aG([e],x.a),C.j)}p=w.a.p0(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.oT(B.c([e],m))
e.bo(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aK(l,t,n,e.d,w.UB(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kr(B.aG([e],x.a),B.c([k],m))}}
A.G1.prototype={
gj1(){var w=this.ch
return w===$?this.ch=new A.aFt(this.a):w},
aT(d,e,f){return A.zs(this,d,e,f==null?new B.a4(Date.now(),0,!1):f).iR()},
Fc(d,e){return this.aT(d,e,null)},
BE(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aS())
w=this.Fc(w,e).c
return w.gaD(w)},
eQ(d){var w=A.cP(d).a
if(C.c.A(w,new A.aGI())||new B.n(w,new A.aGJ(),B.z(w).i("n<1>")).gt(0)>=9)return!1
return A.d6(w).length!==0||this.jQ(d).a!=null},
cU(d){return this.jQ(d).a},
jQ(d){var w=this.p0(A.cP(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
v7(d,e){var w=this.gj1().ns(d)
w=w==null?null:w.a
return w==null?this.jQ(d+" "+e).a:w},
qO(d){var w,v=A.cP(d)
this.GN(v)
w=v.a
w=B.a0(new B.n(w,new A.aGP(),B.z(w).i("n<1>")))
return w==null?null:w.z.a},
gXg(){var w,v=this,u=v.CW
if(u===$){w=new A.aGC(v).$0()
v.CW!==$&&B.aB()
v.CW=w
u=w}return u},
ga1o(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.z(u).i("n<1>")
v=B.a0(new B.n(u,new A.aGK(),w))
w=v==null?B.a0(new B.n(u,new A.aGL(),w)):v
u=w==null?C.c.gE(u):w}return u},
gb7j(){var w=B.a0(J.bJ(this.gXg(),new A.aGE()))
return w==null?null:w.b},
gS_(){var w=B.a0(J.bJ(this.gXg(),new A.aGQ()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a0(new B.n(w,new A.aGR(),B.z(w).i("n<1>")))}return w},
GN(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.Z(this.gXg());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f0(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.c.A(q,new A.aGN(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bS(r,new A.aGO(v,d))}},
p0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.z(d),h=new B.eh(new B.n(d,new A.aGF(),i.i("n<1>")),new A.aGG(),i.i("eh<1,i>")).a8(0," "),g=A.FW(A.d6(d),d),f=A.uH(d),e=A.dWL(f)
i=this.gj1()
w=i.GE(h)
if(w!=null)return new B.aP(w,g==null?e:A.cRy(g,w),j)
for(v=f.length,u=this.a,t=B.z(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a0(new B.n(u,new A.aGH(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aP(o,!r||f.length===1?"":A.cRy(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.el(m," ",0))n=B.el(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.el(m,i,0)}else i=!0
l=i?"":g.d
i=B.B(l,"_"," ")
return new B.aP(o,i.length===0?i:i[0].toUpperCase()+C.b.a5(i,1),j)}}if(s)return new B.aP(j,e,j)
k=i.a0j(g)
o=k.a
return new B.aP(o,A.cRy(g,o),k.b)}}
A.c52.prototype={
dt(d,e){var w,v,u=this,t=$.d8E.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.d8E.p(0,d,t)}w=t.n(u.b)
if(w==null)return!1
e.$1(w)
t=C.b.dc(u.b,w.b.index,w.gbi()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.B(t,v," ");++u.ch
return!0},
aHs(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dt("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c54(e))
if(e.c==null)e.dt("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c55(e))
e.dt("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c56(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5h(e))
e.dt("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c5s(e))
e.dt("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c5D(e))
e.dt("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c5O(e))
e.dt("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c5X(e))
e.dt("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c5Y(e))
e.dt("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c5Z(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c6_(e))
e.dt("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c57())
if(!e.dt("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c58(e)))if(!e.dt("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c59(e)))e.dt("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c5a(e))
e.dt("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5b(e))
e.dt("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c5c(e))
if(e.f==null)e.dt("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5d(e))
if(e.f!=null)if(!(e.dt("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c5e(e))||e.dt("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c5f(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5g(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c5i(e))
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c5j(e))
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c5k(e))
e.dt("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c5l(e))
e.dt("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c5m(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).n(e.b)
if(u!=null){e.dt("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c5n(e,u))
if(e.ax)e.dt("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c5o())}e.dt("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5p(e))
e.dt("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c5q(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5r(e))
for(t=0;t<3;++t)if(!e.dt("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c5t(e)))break
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c5u())
e.dt("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c5v())
e.dt("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c5w())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dt("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c5x(e)))e.dt(a0,new A.c5y())
e.dt("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5z(e))
if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c5A(e)))if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c5B(e)))if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c5C(e)))e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c5E(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dt("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c5F(e))
if(e.d==null)e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c5G(e))
e.dt(a1,new A.c5H(e))
e.dt("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c5I(e))
e.dt("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c5J(e))
e.dt("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c5K(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dt(w[s],new A.c5L(e)))break
e.dt("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c5M(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dt("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c5N(e))
if(e.Q){e.dt("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c5P(e))
if(!e.dt("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c5Q(e)))if(!e.dt("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c5R(e)))if(!e.dt(a1,new A.c5S(e)))if(!e.dt("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c5T(e)))e.dt("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c5U(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dEQ()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dt("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c5V())
w=B.b(a2,!1,!1).b5(0,e.b)
r=B.x(w,B.F(w).i("w.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.B(w,v," ")
v=$.dEJ()
w=B.B(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.B(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.b.W(B.B(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.d6(A.cP(q).a)
if(p.length===0||new B.n(p,new A.c5W(),B.z(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.n
else{w=B.c([],x.s)
for(v=[C.b.O(e.b,0,C.c.gU(r).b.index),C.b.a5(e.b,C.c.gU(r).gbi())],n=v.length,s=0;s<n;++s){m=B.a0(A.d6(A.cP(v[s]).a))
m=m==null?d:B.a0(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c60(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.c.gU(r).b[0]
n.toString
if(v.b.test(n)){v=C.c.gU(r).b[0]
v.toString
v=C.h.S(A.bo(C.b.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.c.gU(r).b[0]
v.toString
v=A.bo(C.b.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.c.gU(r).b[0]
v.toString
v=w.$1(A.bo(C.b.F(v,B.b(a3,!1,!1),"")))
k=v}v=e.e
if(v!=null&&e.f!=null){n=e.f
n.toString
j=v-n}else j=d
v=k==null
i=v?j:k
if(i==null){n=e.c
i=n==null?d:w.$1(n)}n=i==null
if(n)m=e.d==null||e.at
else m=!1
if(m)return d
v=!v
if(v){m=e.c
m=m!=null&&k<w.$1(m)}else m=!1
if(m)e.y=1
m=e.d
if(m!=null){h=w.$1(m)
if(!n&&h>i)return d}else{i.toString
h=i*e.y-e.r-e.x+e.w
w=e.z
if(w>1&&!e.as)h/=w}if(h<=0)return d
g=e.cx
if(g!=null&&v)h=g
w=!1
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b5(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.b.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.ao(h,2)}}
A.Oa.prototype={
aYE(d,e,f,g){var w,v,u,t,s,r=null,q=B.aA(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dfc().n(f)
p=!0
if(w!=null)if(A.d2V(q.c)){p=w.b[2]
p.toString
p=A.d2V(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aT(e,v,g)
v=u.a
t=B.aA(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.KY(d,v,p,g)
p=B.bw(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b3q(d,e,f){var w,v,u,t,s,r,q=this
if(q.cQ.length===0){w=$.l4()
v=q.b7
w=w.b.test(v)||J.aD(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.cP(q.b7).a
t=A.cP(f).a
w=!0
if(C.c.A(A.d6(u),new A.aHQ()))if(C.c.A(A.d6(t),new A.aHR())){w=B.x(u,x.F)
C.c.C(w,t)
w=C.c.A(A.d6(w),new A.aHS(u))}if(w)return!1
s=d.eQ(q.b7)?d.cU(q.b7):null
r=J.uf(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eL(){var w=this,v=A.a6Q()
v.Jw(w)
v.ee=w.ee
v.je=w.je
v.iY=w.iY
v.mx=w.mx
v.lG=w.lG
v.qw=w.qw
return v},
Jw(d){var w,v,u,t,s=this
s.bt=d.bt
s.fp=d.fp
s.Ov=d.Ov
s.hh=d.hh
s.dS=d.dS
s.ed=d.ed
s.pc=d.pc
s.lH=d.lH
w=B.x(d.i4,x.S)
s.i4=w
s.jf=d.jf
s.kE=d.kE
s.my=d.my
s.og=d.og
s.td=d.td
s.lI=d.lI
s.lh=d.lh
s.mz=d.mz
s.lJ=d.lJ
s.lK=d.lK
s.mA=d.mA
s.lL=d.lL
s.i5=d.i5
s.jg=d.jg
s.nj=d.nj
s.ei=d.ei
s.bP=d.bP
s.e1=d.e1
s.vm=d.vm
s.te=d.te
s.kf=d.kf
s.mC=d.mC
s.ni=d.ni
s.lM=d.lM
s.mB=d.mB
s.nh=d.nh
s.ng=d.ng
s.bR=d.bR
w=B.c([],x.R)
for(v=d.hi,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aS())
s.hi=w
w=B.x(d.e8,x.N)
s.e8=w
s.fm=d.fm
s.fT=d.fT
s.hL=d.hL
s.d5=d.d5
s.d6=d.d6
s.Bl=d.Bl
s.Bm=d.Bm
s.b7=d.b7
s.cQ=d.cQ
s.dQ=d.dQ
s.ii=d.ii
s.ih=d.ih
s.li=d.li},
aiL(d){var w,v,u,t=this
if(t.qw==null||t.mx.length===0||t.ee.length===0)return!1
w=t.mx+" "+t.ee
if(w.length+d.length>160)return!1
if(A.bX2(w,d))return!0
v=$.l4()
u=t.mx
v=v.b
if(v.test(u)){u=t.ee
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cUu(w,d,t.lG.length===0)},
dD(d,e,f,g){var w,v,u,t,s=this.aRQ(d,e,f,g),r=C.b.W(this.Ov+" "+f),q=B.c([],x.R)
for(w=J.Z(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga2(q)}else q=!1
this.Ov=q?r:""
return s},
H_(d,e,f){return this.dD(d,e,f,null)},
aRQ(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.dfs().n(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.Z(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c_(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.dWA(a3)
a0=x.R
v=B.c([],a0)
for(u=J.aW(a2),t=u.gH(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.c.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.p)(q),++p){o=q[p]
n=E.Ev(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.e9.aa(u)){u=C.bj.h(0,u)
u=C.bP.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bw(q,x.a))}if(e.fp.length!==0){v=$.awg()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.e3u(e.fp,a3)
e.fp=""
if(l!=null){v=$.l4()
if(!v.b.test(l)){e.fp=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.e3v(a3,B.aA(a2))){e.fp=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.dWB(a3)
a0=B.c([],a0)
for(v=u.gH(a2);v.k();)a0.push(v.gu().aS())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dyJ().n(j)
t=!1
if(u.gaD(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.b.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.b.j(r," ")&&$.EJ().aa(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaD(a2)){u=$.dyI()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aA(a2)
$.cUn=A.d85(h)
$.d87=h!=null&&h.e&&h.a>0
g=A.e3w(j)
if(g!=null&&e.aTo(a1,a2,j,g,a4))j="make it "+g
f=e.agL(a1,a2,j,a4)
if(f==null)f=e.Dv(a1,a2,j,a4)
if(!v)k.Pz(a0,f.a)
A.dWz(a0,f)
return f},
aTo(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aA(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.jf){l=$.l4()
w=n.ee
if(!l.b.test(w)){l=n.ee
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.d89(l))}else l=!1}if(l)return!1
v=A.bo(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aW(e)
t=l.cf(e,0,new A.aHs(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eL()
w=B.c([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aS())
q=s.agL(d,w,f,h)
if(q==null)q=s.Dv(d,w,f,h)
r=q.b
p=J.al(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gU(0)===C.c.gG(w)&&Math.abs(r.gU(0).a)===C.h.a7(v)&&r.gU(0).c!==m.c&&J.aD(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aM(0,new A.aHt(w))&&J.aD(q.a)===l.gt(e)+1},
agL(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.G1){w=J.al(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.jf)if(i.i4.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.c.A($.d_6(),new A.aHv(f))){w=$.d_1()
if(!w.b.test(f)){w=$.d_3()
if(!w.b.test(f)){w=$.d_9()
if(!w.b.test(f)){w=$.d_7()
if(!w.b.test(f)){w=$.dfh()
if(!w.b.test(f)){w=$.cXu()
w=!w.b.test(f)}else w=!1
if(!w){w=$.l4()
v=i.ee
w=w.b
u=!1
if(!w.test(v)){v=$.df9()
t=i.ee
if(!v.b.test(t)){v=$.dfa()
u=i.ee
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cUu(i.ee,f,i.je.length===0))if(!i.aiL(f)){if(!w.test(f)){w=$.cP8()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dfj()
w=C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(A.DN(f),$.deU(),""),$.deX(),""),$.dfu(),""),$.cP7(),"bill "),$.df0(),""),$.dft()," "),$.df1(),""),$.deZ(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eL()
w=x.R
v=B.c([],w)
for(u=J.aW(e),t=u.gH(e);t.k();)v.push(t.gu().aS())
s=g.Dv(d,v,f,a0)
r=u.aM(e,new A.aHw(s))
q=C.b.W(A.DN(f))!==C.b.W(f)
p=J.aD(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a6Q()
n=o.Dv(d,C.j,C.b.F(f,$.cXs(),""),a0).a
g=J.al(n)
if(g.gt(n)!==1)return h
m=g.gU(n)
l=B.eb(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.cXu()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.l4()
g=!g.b.test(f)||A.d6(A.cP(f).a).length===0}if(g)return h
if(m.a>0){g=$.dfv()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.cXz()
if(v.b.test(g)){g=$.cP7()
g=!g.b.test(f)}else g=!1
if(!g)if(A.d6(A.cP(f).a).length===0){g=$.cP7()
if(!g.b.test(f)){g=$.deL()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.A(e,new A.aHx(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.Jw(o)
i.ee=f
i.iY=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aJ)},
Dv(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.ee
v=d.iY
u=v!=null
t=!1
if(u)if(A.cUu(w,a4,d.je.length===0)){if(d.qw!=null){s=d.mx
s=s.length!==0&&A.bX2(s+" "+w,a4)&&!A.bX2(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.aiL(a4)
else u=!1
if(u){r=d.je
if(!t){w=d.mx+" "+w
u=d.qw
u.toString
r=d.lG
v=u}d.qw=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aS())
d.Jw(v)
d.iY=null
o=d.Dv(a2,s,w+" "+A.d8l(a3,a1.a),a5)
s=B.c([],u)
for(q=J.Z(o.a),n=J.al(a3);q.k();){m=q.gu()
l=B.a0(n.aU(a3,new A.aH6(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aJ)}d.qw=d.iY
d.mx=w
d.lG=d.je
u=A.a6Q()
u.Jw(d)
d.iY=u
d.ii=w
d.ee=a4
u=x.R
s=B.c([],u)
for(q=J.aW(a3),n=q.gH(a3);n.k();)s.push(n.gu().aS())
d.je=s
if(q.gaD(a3)){s=$.dDH()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.c.A($.d_6(),new A.aH7(a1)))s=q.gaD(a3)&&A.e3L(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dfm()
if(s.b.test(w)){s=$.deY()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.b.v(a1.a,$.cXA(),new A.aH8())
s=!1
if(q.gaD(a3)){n=$.d_4()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.df6()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.b.v(C.b.v(C.b.F(C.b.F(C.b.F(a1.a,$.dDM(),""),$.dDx(),""),$.dE8(),"two times "),$.dE0(),new A.aH9()),$.dCG(),new A.aHa())
a1.a=a4
s=$.d_7().n(a4)
j=s==null?a0:s.b[1]
s=B.aA(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bo(j)*200>i&&A.bo(j)*100<i)a1.a="make it "+j
a4=A.d8l(a3,A.DN(a1.a))
a1.a=a4
h=C.b.F(a4,$.d_g(),"")
if(h.length===0&&q.gaD(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.l4()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dyN().n(a1.a)
s=s==null?a0:s.b[1]
d.ih=s==null?d.ih:s}else{s=$.dzr()
n=a1.a
if(s.b.test(n))d.ih=""}s=a1.a
g=$.dAH().n(s)
k=B.aA(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.d8i(n)
s=s[2]
s.toString
s=C.h.a7((n-A.bo(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.li
o=A.e3X(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aS())
o=d.M1(a2,a3,d.bQ,a5)
A.e3Y(d,a2,u,o,d.bQ)}if(d.li===f)d.li=0
if(d.ih.length!==0&&J.dk(o.b)){u=B.a0(a2.aT(C.j,"lunch 1 on "+d.ih,a5).b)
e=u==null?a0:u.d
for(u=J.Z(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
M1(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.al(b9),b6=b5.gt(b9),b7=b4.pc
b4.pc=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lH
if(w!=null)w=w>=b6||C.c.A(b4.i4,new A.aHz(b6,b9))
else w=!1
if(w){b4.lH=null
b4.i4=B.c([],x.t)
b4.jf=!1}v=new A.aHM(b4,b9)
if(b6>1){w=$.dfd()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aT(b9,"put them together",c1)
b4.b7=""
return u}t=$.deV().n(c0)
w=b7!=null
if(w&&t!=null&&C.b.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bo(b5-C.h.a7(b5/w))
b4.pc=b7
return v.$1(B.aG([s],x.a))}r=$.deM().n(c0)
q=!1
if(r!=null){p=$.cP9()
o=b4.bR
if(!p.b.test(o)){p=r.b[2]
if(!C.b.ab(p.toLowerCase(),"and")){q=p
q.toString
q=!C.c.A(A.d6(A.cP(q).a),new A.aHA())&&b5.A(b9,new A.aHB())}}}if(q){b5=r.b
n=b4.M1(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lH!=null){m=b4.M1(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bw(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cPa()
if(w.b.test(c0)){s.bo(k)
s.go=0
return v.$1(B.aG([s],x.a))}i=$.cXy().n(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).n(j)
if(i!=null&&h!=null){g=new A.aHN()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bo(k)
s.go=0
p=h.gbi()
q=q[1]
q.toString
e=C.b.dc(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aT(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dj(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.pc=new B.aP(l,k,e)
return v.$1(B.aG([s],x.a))}}}}f=b4.lH
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.i4.length!==0){q=$.cPa()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.c.nA(b4.i4))
s.bo(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aS()
t.e=!1
return v.$1(B.aG([s,t],x.a))}d=$.dfk().n(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jQ(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aS()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.la(b5)
if(w)s.fw(a1)
else s.b=null
return v.$1(B.aG([s],x.a))}a3=$.df7().n(c0)
if(a3!=null){q=b4.i4
a4=B.a0(new B.au(q,new A.aHE(b9),B.z(q).i("au<1,aK>")).mV(0,new A.aHF(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aS()
a4.e=!1
return v.$1(B.aG([a4],x.a))}}q=$.cXw()
if(q.b.test(c0)&&b4.i4.length!==0){q=A.cP(c0).a
p=B.z(q).i("n<1>")
a5=B.x(new B.n(q,new A.aHG(),p),p.i("w.E"))
if(a5.length!==1)a6=0
else{q=b4.i4
if(C.c.gU(a5).f)p=C.c.gU(a5).d
else{p=C.c.gU(a5).e
p=(p==null?0:p)*100}a6=C.c.cf(q,p,new A.aHH(b9),x.S)}if(a6>0){s.db=null
s.db=s.aS()
s.bo(a6)
return v.$1(B.aG([s],x.a))}}q=$.cP9()
if(q.b.test(c0)){q=$.l4()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hO(b9,new A.aHI())
if(a7>=0){q=$.dfn()
q=q.b.test(c0)}else q=!1
if(q){b4.lH=a7
b4.i4=B.c([],x.t)
b4.jf=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aNE(b8,b9,c0,c1)
a8=new A.aHy(u)
b5=B.c([],q)
o=u.a
a9=J.al(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.al(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.c.A(A.cP(c0).a,new A.aHJ())
if(b4.jf&&w){b2=!1
if(b0.length===1)if(C.c.gU(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.c.gU(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.c.gU(b0))<a8.$1(f)&&!C.c.A(A.d6(A.cP(c0).a),new A.aHK())}if(b2){a9.h(o,f).bo(a8.$1(f)-a8.$1(C.c.gU(b0)))
C.c.D(b4.i4,C.c.gU(b0))
b5=B.bw(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.jf=!1}if(w&&b0.length===0&&b5.length===1){l=C.c.gU(b5)
if(C.c.j(b4.i4,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bo(a6)
b5=B.bw(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.cXw()
w=w.b.test(c0)}else w=!1
if(w){a6=C.c.cf(b4.i4,a8.$1(l),new A.aHL(a8),x.S)
if(a6>0)a9.h(o,l).bo(a6)
return u}}w=$.cP9()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.c.gU(b5)]-a8.$1(C.c.gU(b5))===C.c.cf(b0,0,new A.aHC(a8),x.S)){if(b4.lH!==C.c.gU(b5))b4.i4=B.c([],q)
b4.lH=C.c.gU(b5)
w=B.x(b4.i4,x.S)
C.c.C(w,b0)
b4.i4=w}else if(b5.length===0&&b0.length>1){b4.lH=C.c.gE(b0)
w=x.S
q=b4.i4=B.bf(b0,1,null,w).dA(0)
a6=B.bf(q,1,null,B.z(q).c).cf(0,a8.$1(C.c.gE(b0)),new A.aHD(a8),w)
w=$.dfb()
if(w.b.test(c0)&&a6>0)a9.h(o,C.c.gE(b0)).bo(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.c.gU(b5)).e){q=$.deN()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.pc=new B.aP(C.c.gU(b5),p[C.c.gU(b5)],c0)
return u},
aNE(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.cXt()
if(!a0.b.test(a3)){a0=!1
if(J.dk(a2)){w=$.l4()
if(!w.b.test(a3))if(!C.b.j(a3.toLowerCase(),"categor")){a0=$.deP()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aW(a2),u=v.gH(a2);u.k();)w.push(u.gu().aS())
if(d.bR.length!==0&&v.gaD(a2)&&d.dQ.length!==v.gt(a2)&&d.hi.length===v.gt(a2)&&B.be(a2,0,x.a).aM(0,new A.aGU(d))){d.b7=d.bR
d.dQ=d.cQ=w}t=$.dff().n(a3)
if(t!=null&&C.b.W(d.bR).toLowerCase()===t.b[2].toLowerCase()&&d.hi.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.be(a2,0,x.a),w=J.Z(a0.a),a0=a0.b,v=new B.bK(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a2(B.aU())
u.b.d=d.hi[u.a].d}d.b7=d.bR=""
a0=t.b
return d.KY(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dfi()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bR
u=u.b.test(s)}else u=!1
if(u){r=d.bR+" "+a3
w=B.c([],a0)
for(u=d.hi,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aS())
p=a1.aT(w,r,a4)
w=B.c([],a0)
for(u=J.Z(p.a);u.k();){s=u.gu()
o=B.a0(v.aU(a2,new A.aGV(s)))
w.push(o==null?s:o)}d.bR=r
d.b7=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bR=a3
d.hi=w
m=d.b7.length!==0&&d.dQ.length===v.gt(a2)&&B.be(a2,0,x.a).aM(0,new A.aGW(d))
l=!0
if(!d.d6)if(!d.Bl){if(d.Bm==null){u=$.l4()
if(!(u.b.test(a3)&&v.A(a2,new A.aGX())))if(d.hh==null)if(d.e8.length===0)if(d.fm.length===0)if(!d.fT)if(!d.ed)if(!d.dS){u=$.a1O()
s=d.bt
u=u.b.test(s)||C.b.ab(d.bt,"add ")||v.A(a2,new A.aGY())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.KY(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b3q(a1,p,a3))if(!(d.i4.length!==0&&J.db(p.b,new A.aGZ())))if(d.e8.length===0)if(d.fm.length===0)if(!d.fT)if(!v.A(a2,new A.aH_())){if(v.gaD(a2)){v=$.a1O()
v=v.b.test(a3)}else v=!1
if(!v){v=d.b7
if(v.length+a3.length<300){s=B.b("\\d\\W*$",!0,!1)
if(s.b.test(v)){v=B.b("^\\W*\\d",!0,!1)
v=v.b.test(a3)}else v=!1
if(!v){v=B.b("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1)
v=!v.b.test(a3)}else v=u}else v=u}else v=u}else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
if(v){v=B.c([],a0)
for(u=d.cQ,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aS())
k=a1.aT(v,d.b7+" "+a3,a4)
j=A.dWR(d.b7,w)
i=A.d2U(w,p,a3,d.b7,j)
h=A.d2U(d.cQ,k,d.b7+" "+a3,"",!1)
v=p.b
u=J.al(v)
if(u.ga2(v)){s=p.c
g=s.gaD(s)&&C.c.A(A.cP(a3).a,new A.aH0())}else g=!1
if(!j){f=!1
if(!g){s=$.df3()
s=s.b.test(a3)}else s=!1
if(!s){s=$.l4()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.c.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.awf()
v=!v.b.test(a3)&&!C.c.A(w,new A.aH1(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bt=""
d.b7=d.b7+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aW(u),o=s.gH(u);o.k();)v.push(o.gu().aS())
d.dQ=v
v=B.c([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a0(new B.n(w,new A.aH2(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.c.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaD(v)&&J.dj(p.b)}else v=!0
if(v){d.b7=w.length===0?a3:""
d.cQ=w}else if(d.b7.length===0||J.dk(p.b)){d.b7=a3
d.cQ=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cxu(a3)||a3.split(" ").length<4){w=$.awg()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b7=d.b7+" "+a3}a0=B.c([],a0)
for(w=J.Z(p.a);w.k();)a0.push(w.gu().aS())
d.dQ=a0
return p},
KY(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aYE(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.d5
v=$.dfl()
if(v.b.test(d4))v=2
else{v=$.deT()
v=v.b.test(d4)?1:0}c9.d5=v
if(c9.e8.length!==0){u=A.cP(d4).a
v=x.s
t=B.c([],v)
for(s=$.dfp().b5(0,d4),s=new B.dH(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aHc(),B.z(u).i("n<1>")).gt(0)
o=t.length===c9.e8.length
if((s===1||o)&&C.c.aM(u,new A.aHd())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aT(l,C.c.dL(c9.e8,0)+" "+j,d5)
l=i.a
C.c.C(m,i.b)}c9.d5=0
return new B.I(l,m,B.H(x.a))}if(!A.dWO(u))c9.e8=B.c([],v)}h=A.cRz(d2,d4)
if(h.length>1){c9.e8=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.fm
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.fm=o
return new B.I(d3,C.j,B.H(x.a))}c9.fm=""
return d2.aT(d3,o,d5)}v=J.aW(d3)
if(v.A(d3,new A.aHe())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.fm=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aA(v.aU(d3,new A.aHk()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).n(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.c.aM(A.d6(A.cP(t).a),new A.aHl())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aT(d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bw(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.fT){c9.fT=!1
return d2.aT(d3,"make that two, "+d4,d5)}if(v.A(d3,new A.aHm())){t=$.df4()
t=t.b.test(d4)}else t=!1
if(t){c9.fT=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aA(v.aU(d3,new A.aHn()))
a0=c9.hL
if(a0!=null&&d!=null){t=$.df5()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.hL=null
t=$.deR()
if(t.b.test(d4)){v=a0.a
i=d2.aT(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.df_().n(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.hL=new B.d(t,d.c)}a2=B.aA(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.A(d3,new A.aHo()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).n(d4).b[0]
t.toString
a3=B.ap(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bo(f+a3)
return new B.I(d3,C.j,B.aG([a2],x.a))}}a4=c9.hh
a5=c9.dS
a6=c9.ed
c9.hh=null
c9.ed=c9.dS=!1
if(v.gaD(d3)){t=$.dfe()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.aT(d3,d4,d5)
c9.hh=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.l4()
if(!s.b.test(d4)){t=$.deW()
t=!t.b.test(d4)}}if(t){a7=new A.aHb(a4)
t=B.c([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aS())
s="delete "+d4
i=d2.aT(a7.$1(t),s,d5)
t=i.c
if(t.gaD(t)&&J.dj(i.b))return d2.aT(a7.$1(d3),s,d5)}if(a6){t=$.cXx()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaD(d3)){t=$.dfo()
t=t.b.test(d4)}else t=!1
c9.ed=t
if(a5||v.A(d3,new A.aHp())){t=$.pI()
t=t.b.test(d4)}else t=!1
if(t)return d2.aT(d3,"no, "+d4,d5)
a8=c9.Bl
c9.Bl=!1
a9=c9.Bm
c9.Bm=null
if(v.A(d3,new A.aHq())){t=$.df8()
if(t.b.test(d4)){c9.Bl=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.deO()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dfg().n(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.Bm=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.b.j(n,b1.toLowerCase())
b2=a9.b
e=C.b.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aA(v.aU(d3,new A.aHr(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.l4()
t=!t.b.test(d4)}if(t){if(A.Ob(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jQ(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aS()
b3.c=A.la(b6==null?b1:b6)
if(b5!=null)b3.fw(b5)
return new B.I(d3,C.j,B.aG([b3],x.a))}}}if(v.gaD(d3)){t=$.a1O()
t=t.b.test(d4)}else t=!1
if(t){c9.bt=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bt
c9.bt=""
t=b7.length!==0
if(t){s=$.awg()
s=s.b.test(d4)}else s=!1
if(s){c9.bt=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a1O()
if(s.b.test(b7)){s=$.pI()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aT(C.j,v.gG(d3).c+" "+d4+" "+C.b.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.c.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d6
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.d6=s.b.test(d4)&&v.gaD(d3)
b9=A.cP(d4)
if(b8){s=$.pI()
s=s.b.test(d4)}else s=!1
if(s)return d2.aT(d3,"no, "+d4,d5)
if(b8&&!C.c.A(b9.a,new A.aHf())&&d2.eQ(d4)){c9.dS=!0
return d2.aT(d3,"no, "+d4,d5)}c0=$.deS().n(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aT(d3,t,d5)
v=v[2]
v.toString
c9.bt=v
return i}s=$.cXv()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aT(d3,b7+" "+d4,d5)
c1=B.aA(d3)
for(v=J.Z(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dd(c2)===B.dd(new B.a4(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a4(r,0,!1)}}return i}if(t)if(!v.A(d3,new A.aHg())){t=$.pI()
s=!0
if(!t.b.test(d4)){t=$.dfq()
if(!t.b.test(d4))t=C.c.A(b9.a,new A.aHh())&&C.c.aM(b9.a,new A.aHi())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aT(d3,b7+" "+d4,d5)
if(v.gaD(d3)){q=$.df2().n(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aT(d3,"no, "+C.b.W(v),d5)}}c5=B.aA(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pI()
if(r.b.test(d4)){s=E.oO(d2.aT(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pI()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oO(d2.aT(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aT(d3,"no, "+d4,d5)}c7=$.dfw().n(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.KY(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bw(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.dWQ(d2,d4,d5)
i=d2.aT(d3,d4,d5)
if(c8!=null){c9.bt=". "+c8
return i}if(b8){t=i.c
t=t.gaD(t)&&!C.c.A(b9.a,new A.aHj())}else t=!1
if(t)c9.dS=!0
t=!1
if(v.gaD(d3))if(J.dj(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bt="add a tip of"
else{if(J.dj(i.b)){t=i.c
t=t.ga2(t)&&d2.eQ(d4)}else t=!1
if(t)c9.bt=v.ga2(d3)?d4:". "+d4}return i}}
A.t_.prototype={
a_(){return"K."+this.b}}
A.by.prototype={
gls(){var w,v=this,u=v.a
A:{if(D.ak===u||D.bU===u||D.fh===u){w=v.c
break A}if(D.a_===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dO===u){w="^"
break A}if(D.iF===u){w="%"
break A}if(D.xU===u){w="@"
break A}if(D.dP===u){w="*"
break A}w=null}return w}}
A.pZ.prototype={
gbZ(){var w=this.a
return new B.au(w,new A.aEp(),B.z(w).i("au<1,i>")).a8(0," ")},
bS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.gls()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a0(d.rQ(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.c.dq(s,new A.aEn(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.c.b_(r,j,i))
if(h==null)continue
r=B.x(C.c.b_(g.a,0,j),w)
C.c.C(r,h)
C.c.C(r,C.c.dF(g.a,i))
g.a=r
t=j<s.length?s[j]+J.wO(h,0,new A.aEo(),u):l}}}
A.oH.prototype={}
var z=a.updateTypes(["r(by)","A<by>(cA,A<by>)","A<by>?(cA,A<by>)","r(q0)","i(by)","r(DD)","i(dT)","A<by>(l,A<by>)","r(A<by>)","A<by>?(l,l,A<by>[l?])","A<by>(e4,l,A<by>{start:a4?})","A<by>?(i,A<by>[l])","l(by,by)","A<by>?(by,a4)","oH?()","by?(cA,A<by>,i?{own!r})","u(A<by>,A<by>)","u(A<by>)","u(A<by>,l,l)","f4(by)","A<by>?(r(aK))","by(by,l)","l(by)","i?(i)","ek(ek,q0)","u(by)","l(l,by)","by(l)","bI<i,oH>()","oH()","i(i)","r(i)"])
A.cx1.prototype={
$1(d){var w=this.a
return C.e.a6(B.fe(B.L(w),B.W(w),B.ac(w),0,0,0,0,0).du(B.fe(B.L(d),B.W(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:94}
A.cxs.prototype={
$2(d,e){return B.c([new A.by(D.dO,new B.au(e,new A.cxt(),B.z(e).i("au<1,i>")).a8(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cxt.prototype={
$1(d){return d.b},
$S:z+4}
A.cx2.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cx3.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cx4.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cxf.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aZ(t,null)
w=t==null?D.VW.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.b.ab(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.r2(B.L(u),B.W(u)-w,B.ac(u))),e)}u=u
u.toString
u=C.b.ab(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cxi.prototype={
$2(d,e){var w,v,u=d.b,t=D.kq.h(0,u[2])
t.toString
w=C.e.S(B.dd(this.a)-t,7)
u=u[1]
u.toString
v=B.ap(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cxj.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zI(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.r2(B.L(v),B.W(v)-1,w)),e)}return v},
$S:z+2}
A.cxk.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kq.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dd(this.b)-w+7,e)},
$S:z+1}
A.cxl.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cxm.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cxn.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cxo.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kq.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dd(this.b)-w-7,e)},
$S:z+1}
A.cx5.prototype={
$2(d,e){var w,v=D.kq.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dd(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cx6.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cx7.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cx8.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cxr.prototype={
$1(d){var w=this.a,v=C.c.bJ(w.a,C.c.gE(d))
return v<1||!D.eCq.j(0,w.a[v-1].c)},
$S:z+8}
A.cx9.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.r2(B.L(w),B.W(w)-1,B.ac(w))),e)}else w=null
return w},
$S:z+2}
A.cxa.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.h6.h(0,q[2])
p.toString
w=r.a
v=p>B.W(w)?1:0
u=B.L(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ao(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ao(u,p+1,0,0,0,0,0)
break A}q=B.ao(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cxb.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aZ(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.b.ab(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cxc.prototype={
$2(d,e){var w,v=D.kq.h(0,d.b[1])
v.toString
w=C.e.S(B.dd(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cxp.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cxq(w)
u=g==null
t=A.r2(u?B.L(r.b):g,e,d)
if(u){u=r.b
s=A.r2(B.L(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.r2(B.L(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cxq.prototype={
$1(d){return J.d17(this.a.$1(d))},
$S:94}
A.cxd.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zI(u)
if(w==null)v=null
else{u=D.h6.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cxe.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zI(u)
if(w==null)v=null
else{u=D.h6.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cxg.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ap(v,null)
w=D.h6.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cxh.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zI(u)
if(w==null)return null
u=this.a
v=A.r2(B.L(u),B.W(u),w)
if(v.er(u))v=A.r2(B.L(u),B.W(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cs_.prototype={
$4$start(d,e,f,g){var w=new B.au(f,new A.cs4(),B.z(f).i("au<1,i>")).a8(0," "),v=g==null,u=v?this.a:g
return B.c([new A.by(D.iF,w,"",0,null,!1,!1,0,new B.f4(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cs4.prototype={
$1(d){return d.b},
$S:z+4}
A.cs9.prototype={
$1(d){var w=this.a,v=D.kq.h(0,C.b.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fG(B.cF(C.e.S(v-B.dd(w),7),0,0,0,0,0).a)},
$S:152}
A.csf.prototype={
$2(d,e){var w=this.a,v=A.r2(B.L(w),d,e)
return v.ea(w)?A.r2(B.L(w)+1,d,e):v},
$S:463}
A.cql.prototype={
$2(d,e){return B.c([new A.by(D.iF,new B.au(e,new A.cq8(),B.z(e).i("au<1,i>")).a8(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cq8.prototype={
$1(d){return d.b},
$S:z+4}
A.crR.prototype={
$3(d,e,f){var w=A.zI(d)
return w==null?null:this.a.$4$start(C.aC,f,e,A.cWa(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cqm.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cqn.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cqy.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cqJ.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cqU.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ap(w,null))},
$S:z+2}
A.cr4.prototype={
$2(d,e){var w=d.b,v=D.h6.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zI(w)
if(w==null)w=1}return this.a.$4$start(C.bp,1,e,this.b.$2(v,w))},
$S:z+1}
A.crf.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h6.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zI(v)
if(v==null)v=1
return this.a.$4$start(C.bp,1,e,this.b.$2(u,v))},
$S:z+1}
A.crq.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aZ(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aI,w,e,this.b.$1(u))},
$S:z+1}
A.crB.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aI,1,e,this.b.$1(w))},
$S:z+1}
A.cs8.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.dY
break
case"w":w=C.aI
break
case"m":w=C.aC
break
default:w=C.bp
break}return w},
$S:1243}
A.crL.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aZ(w,null)
if(w==null){v=D.VW.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cqo.prototype={
$2(d,e){this.a.bS(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cq7(this.c,e))},
$S:153}
A.cq7.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cqp.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zI(t)
v=C.c.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.by(D.iF,C.c.gE(e).b,"",0,u,!1,!1,0,new B.f4(v.a,v.b,A.cWa(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cqq.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.c.gE(e)],t)
C.c.cq(s,new A.cq6())
return B.c([C.c.gE(s)],t)},
$S:z+1}
A.cq6.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.crM.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.by(D.iF,d.b,"",0,null,!1,!1,0,new B.f4(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cqr.prototype={
$2(d,e){var w,v=d.b,u=D.h6.h(0,v[1])
u.toString
v=v[2]
w=B.aZ(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.W(v)?B.L(v)+1:B.L(v)}return this.b.$2(C.c.gE(e),B.ao(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cqs.prototype={
$2(d,e){var w=C.c.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ao(B.ap(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cqt.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ap(t,null)
t=C.c.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.c.gE(e)
switch(u[2]){case"weeks":u=v.fG(B.cF(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ao(B.L(v)+w,B.W(v),B.ac(v)-1,0,0,0,0)
break
default:u=B.ao(B.L(v),B.W(v)+w,B.ac(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cxv.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.cxw.prototype={
$1(d){return d.c},
$S:z+4}
A.cxx.prototype={
$1(d){return d.b},
$S:z+4}
A.cli.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dL4(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.daS(q,u))return r.b}return null},
$S:z+14}
A.aFu.prototype={
$1(d){return!d.f},
$S:6}
A.aFG.prototype={
$1(d){return A.xi(d)===this.a},
$S:3}
A.aFH.prototype={
$1(d){return A.xi(d)===this.a},
$S:3}
A.aFI.prototype={
$1(d){return d.length>3&&C.b.j(this.a," "+A.xi(d)+" ")},
$S:3}
A.aFx.prototype={
$1(d){return this.a.gE5().h(0,d.a)===A.xi(this.b.c)},
$S:6}
A.aFy.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aFz.prototype={
$1(d){var w=A.cRt(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aFA.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aFB.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aFC.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aFE.prototype={
$1(d){return J.q(B.a0(d.e.a),"eat")},
$S:z+3}
A.aFF.prototype={
$1(d){return J.q(B.a0(d.e.a),"food")},
$S:z+3}
A.aFD.prototype={
$1(d){return d.a===D.ak&&$.dSu().j(0,d.c)},
$S:z+0}
A.aFv.prototype={
$1(d){return J.q(B.a0(d.e.a),"gifts")},
$S:z+3}
A.aFw.prototype={
$1(d){var w=d.c
return!D.eCb.j(0,w)&&!D.eAV.j(0,w)},
$S:z+3}
A.cxz.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga40();++w)v.push(w)
return new B.i_(d.a41(v),x.X).hk(0)},
$S:0}
A.cxA.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cxB.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cxC.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cxD.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aFK.prototype={
$2(d,e){return e.length-d.length},
$S:59}
A.aFR.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.awd().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.Lx(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d2Q(d.h(0,3))
u=d.h(0,5)==null?0:A.d2Q(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.q7.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.b.bT(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aFS.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aFY.prototype={
$3(d,e,f){var w,v,u=$.awe().h(0,f.toLowerCase())
u.toString
w=A.d2O(e)
this.a.push(new B.d(w,u))
v=$.deG()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d2P(w,u)
return u},
$S:1245}
A.aFT.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aFU.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aFV.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cRv(t)
s.toString
if(!E.Lx(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.b.ab(t,"pound")){w=$.deH()
v=C.b.a5(this.a.a,d.gbi())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d2O(w)
v=d.h(0,3)
v=B.aZ(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.awd().aa(t)||d.h(0,3)!=null)s=A.d2P(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aFW.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.ap(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aFX.prototype={
$1(d){var w=E.Ev(d.b),v=$.rD
if(v.length===0)v=$.hq
return w.a===v},
$S:103}
A.aFO.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aFP.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:103}
A.aFQ.prototype={
$1(d){return d.b},
$S:1246}
A.aFL.prototype={
$1(d){return d.a===this.a},
$S:103}
A.aFM.prototype={
$1(d){return d.ch==null},
$S:2}
A.aFN.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.c3w.prototype={
$1(d){var w=this.a
return A.zs(w.a,w.b,d,w.d).iR()},
$S:1247}
A.c3u.prototype={
$1(d){return this.a.f8(C.c.j_(A.cP(d).a,new A.c3v()),D.ch)},
$S:73}
A.c3v.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3x.prototype={
$1(d){return C.h.ao(d/100,2)},
$S:41}
A.c3q.prototype={
$1(d){var w,v=A.cP(d)
A.a1t(v,this.a.d,!1)
w=v.a
w=B.a0(new B.n(w,new A.c3r(),B.z(w).i("n<1>")))
return w==null?null:w.w},
$S:248}
A.c3r.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c3p.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gqY()
u=d.d
t=C.e.a6(v.du(B.ao(B.L(u),B.W(u),B.ac(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aS()
v.db=null
v.oG(s,w.d)
f.push(v)},
$S:1248}
A.c3n.prototype={
$1(d){return d.e},
$S:2}
A.c3s.prototype={
$1(d){return A.d6(A.cP(d).a).length!==0},
$S:3}
A.c3t.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.Z(A.zs(w.a,B.c([],x.R),d,w.d).iR().b);w.k();)v.push(w.gu().c)
return v},
$S:226}
A.c3o.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:103}
A.c4i.prototype={
$1(d){return this.a.f8(C.c.j_(A.cP(d).a,new A.c4j()),D.ch)},
$S:73}
A.c4j.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c47.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c48.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c4c.prototype={
$1(d){return J.bJ(d,new A.c4e()).cf(0,0,new A.c4f(),x.S)},
$S:108}
A.c4e.prototype={
$1(d){return d.e},
$S:2}
A.c4f.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.c2c.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2d.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c4l.prototype={
$1(d){return d.e},
$S:2}
A.c4m.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c4n.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c4o.prototype={
$1(d){return d.e},
$S:2}
A.c4p.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c13.prototype={
$1(d){return d.e},
$S:2}
A.c14.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2m.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c2n.prototype={
$2(d,e){return B.c([C.c.kI(e,new A.c2k())],x.U)},
$S:z+1}
A.c2k.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2o.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c2q.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.b.W(C.b.O(this.a.gbZ(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c2r.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c2s.prototype={
$2(d,e){var w
if(!C.c.gG(e).f){w=d.b[1]
w.toString
w=B.ap(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c2t.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c2f(),B.z(r).i("n<1>")).gt(0)<=1||C.c.gG(e).f||C.c.gG(e).a!==D.a_)return t
r=s.a
if(!B.bf(r,C.c.bJ(r,C.c.gG(e))+1,t,B.z(r).c).A(0,new A.c2g())){r=C.c.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.c.gE(e).c==="bus"||C.c.gE(e).c==="flight"){r=s.a
r=B.bf(r,C.c.bJ(r,C.c.gG(e))+1,t,B.z(r).c).a5l(0,new A.c2h())
w=B.x(r,r.$ti.i("w.E"))
if(C.c.A(w,new A.c2i())||A.d6(w).length!==0)return t
v=C.c.bJ(s.a,C.c.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a_||s===D.bU||u.c==="and"}else s=!1
if(s)return t}s=new B.au(e,new A.c2j(),B.z(e).i("au<1,i>")).a8(0," ")
if(A.Lq(C.c.gE(e).c)!=null||C.c.gE(e).c==="iphone"||C.c.gE(e).c==="ps"||C.c.gE(e).c==="galaxy"||C.c.gE(e).c==="ipad")r=C.c.gE(e).c==="ps"?"playstation":C.c.gE(e).c
else r="number_name"
return B.c([A.oG(s,r)],x.U)},
$S:z+2}
A.c2f.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2g.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2h.prototype={
$1(d){return d.a!==D.a_},
$S:z+0}
A.c2i.prototype={
$1(d){return d.a===D.bU||d.c==="and"},
$S:z+0}
A.c2j.prototype={
$1(d){return d.b},
$S:z+4}
A.c2U.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.iV().j(0,t)||!this.b.j(0,t))return null
if(!(J.db(this.a.b,new A.c2S(t))||A.Lq(t)!=null))return null
t=this.c
w=C.b.W(C.b.a5(t.gbZ(),d.gbi()))
v=C.b.W(C.b.O(t.gbZ(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.akh)
return t},
$S:z+2}
A.c2S.prototype={
$1(d){return d.e&&A.Lb(d).j(0,this.a)},
$S:2}
A.c3i.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ap(p,q)
v=C.c.kI(e,new A.c3g())
if(w<2||w>30)return q
p=B.z(e).i("n<1>")
p=B.x(new B.n(e,new A.c3h(),p),p.i("w.E"))
p=B.c([new A.by(D.a_,v.b,"",this.a.f8(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.ak){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c3g.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3h.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c3j.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.c3k.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ap(t,u)
v=C.c.kI(e,new A.c3f())
return B.c([new A.by(D.a_,v.b,"",this.a.f8(v,D.ch)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c3f.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3l.prototype={
$1(d){var w,v
if(d.a===D.ak){w=d.c
v=$.iV().j(0,w)
w=!v&&C.b.bH(w,"s")}else w=!1
return w},
$S:z+0}
A.c3m.prototype={
$1(d){return J.q(B.a0(d.e.a),"eat")},
$S:z+3}
A.c2F.prototype={
$1(d){return d.e},
$S:2}
A.c2G.prototype={
$2(d,e){var w=null,v=d.b,u=B.bf(e,e.length-v[1].split(" ").length,w,B.z(e).c),t=new B.au(u,new A.c2y(),u.$ti.i("au<aL.E,i>")).a8(0," ")
if($.iV().j(0,v[1])||C.c.A(e,new A.c2z()))v=w
else{v=v[1]
v.toString
v=B.c([new A.by(D.dP,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c2y.prototype={
$1(d){return d.b},
$S:z+4}
A.c2z.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.c2H.prototype={
$2(d,e){return B.c([D.ake],x.U)},
$S:z+1}
A.c2O.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.b.F(C.b.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.au(e,new A.c2Q(),B.z(e).i("au<1,i>")).a8(0," ")
s=t.length
if(s!==0){v=C.b.nq(w.toLowerCase(),t)
if(v>=0)t=C.b.O(w,v,v+s)}return new A.by(D.dP,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c2Q.prototype={
$1(d){return d.b},
$S:z+4}
A.c2B.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.b.oB(C.b.O(e,0,t.index)),r=C.b.a5(e,d.gbi()),q=B.b("\\d",!0,!1),p=q.b.test(s)
q=B.b("\\b(?:and|also|then|\\.|please)$",!0,!1)
if(!q.b.test(s)){q=B.b("^(?:and|also|then|i|can|could|please|create|make|add)\\b",!0,!1)
w=t[0]
w.toString
v=q.b.test(w)}else v=!0
q=!1
if(p)if(v){w=B.b("\\d",!0,!1)
if(!w.b.test(r)){w=B.b("^ (?:for (?:it|that|this|them)|and put)",!0,!1)
if(!w.b.test(r)){w=B.b(" for (?:it|that|this|them)\\b",!0,!1)
u=t[0]
u.toString
if(!w.b.test(u)){q=B.b("^(?:in|into|under|to|with|as)\\b",!0,!1)
t=t[0]
t.toString
t=!q.b.test(t)}else t=q}else t=q}else t=q}else t=q
else t=q
return t},
$S:466}
A.c2D.prototype={
$2(d,e){var w=this.a
return w.bS(d,new A.c2E(w,e,this.b,this.c))},
$S:1250}
A.c2E.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gbZ(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.b.W(p).split(" "),x.s)
if(n==null)n=C.n
w=!1
if(n.length===2){v=d.gbi()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.b.oB(q)
p.toString
if(C.b.bH(q,C.b.W(p)))if(A.Lq(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.b.O(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.b.a5(r,d.gbi())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.by(D.dP,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.c.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c2I.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c2J.prototype={
$2(d,e){return B.c([new A.by(D.dP,C.c.gE(e).b,C.c.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c2K.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c24.prototype={
$2(d,e){return C.c.b_(e,0,e.length-1)},
$S:z+1}
A.c25.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.z(e).c
v=B.bf(e,0,B.d8(t,"count",x.S),w)
v=B.c([new A.by(D.fh,new B.au(v,new A.c23(),v.$ti.i("au<aL.E,i>")).a8(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.c.C(v,B.bf(e,t,u,w))
return v},
$S:z+2}
A.c23.prototype={
$1(d){return d.b},
$S:z+4}
A.c26.prototype={
$2(d,e){return B.c([new A.by(D.fh,new B.au(e,new A.c22(),B.z(e).i("au<1,i>")).a8(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c22.prototype={
$1(d){return d.b},
$S:z+4}
A.c27.prototype={
$2(d,e){return B.c([new A.by(D.fh,"",C.c.A(e,new A.c21())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c21.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c1l.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c1m.prototype={
$1(d){var w=d.a
return w===D.ak||w===D.fh},
$S:z+0}
A.c1n.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c1y.prototype={
$1(d){return d.gls()},
$S:z+4}
A.c1z.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dP)if(w!==D.bU)w=w===D.ak&&$.iV().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c1A.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1B.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c1D.prototype={
$1(d){var w=d.a
if(w!==D.dO)w=w===D.xU&&!C.c.A(this.a,new A.c1k())
else w=!0
return w},
$S:z+0}
A.c1k.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c1C.prototype={
$1(d){return d.a===D.bU},
$S:z+0}
A.c1E.prototype={
$1(d){return!d.e},
$S:2}
A.c34.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c35.prototype={
$1(d){var w=$.cPU()
return!w.b.test(d.c)},
$S:z+0}
A.c36.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c37.prototype={
$1(d){var w
if(d.a!==D.bU){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c17.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:z+0}
A.c18.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.c19.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dO)if(w!==D.bU)w=w===D.ak&&$.iV().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c1b.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c1c.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c2e.prototype={
$1(d){return d==="and"||d==="&"?d:A.la(d)},
$S:25}
A.c3K.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c3L.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c3M.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c3z.prototype={
$1(d){return C.c.A(this.a,new A.c3A(d))},
$S:18}
A.c3A.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c3B.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c3I(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.c.A(d,new A.c3C())||C.c.A(e,new A.c3D())?2.5:4)
else w=0
v=A.d6(d)
u=A.d6(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a2c()
s=C.c.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.c.A(v,new A.c3E())
s=C.c.A(u,new A.c3F())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a2c()
s=C.c.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.c.aU(t[q],new A.c3G()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bU){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.c.b_(p,0,o))>0&&k.$1(C.c.dF(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aA(new B.n(d,new A.c3H(),B.z(d).i("n<1>")))
if(l!=null){t=$.cQ0()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c3I.prototype={
$1(d){var w=A.uH(d).length
return w+(J.db(d,new A.c3J())?1:0)},
$S:z+17}
A.c3J.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c3C.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c3D.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c3E.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c3F.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c3G.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c3H.prototype={
$1(d){return d.a!==D.bU},
$S:z+0}
A.c3y.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bU){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dP)w=(q==null?null:q.a)!==D.bU
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bU||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a2c()
u=C.c.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a2c()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.ak){w=B.b("^(?:a|an|the|my|some)$",!0,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a2c()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dO&&q.a!==D.bU)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cQ0()
w=C.c.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cQ0()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c1j.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:170}
A.c1N.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c1O.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c1P.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c1U.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c1V.prototype={
$1(d){return d.e},
$S:467}
A.c1W.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.c1X.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.b.W(v)
w=v}else w=!1
return w},
$S:6}
A.c1Y.prototype={
$1(d){return d.y},
$S:z+0}
A.c3Q.prototype={
$1(d){return d.a!==D.bU},
$S:z+0}
A.c3R.prototype={
$1(d){return d.b},
$S:z+4}
A.c32.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c42.prototype={
$1(d){return C.b.b5("@",C.b.O(this.a,0,d)).gt(0)},
$S:26}
A.c43.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).n(this.a)
return w==null?null:this.b[this.c.$1(w.gbi()-1)].a},
$S:75}
A.c45.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).n(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.la(w)}return w},
$S:75}
A.c3S.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c3T.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c3U.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c3V.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c3W.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bDi.prototype={
$1(d){return d.e},
$S:2}
A.bCG.prototype={
$2(d,e){return C.e.bw(Math.abs(d.a),Math.abs(e.a))},
$S:146}
A.bCH.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a6(w,100)===v},
$S:2}
A.bCI.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bCJ.prototype={
$2(d,e){return C.e.bw(e.length,d.length)},
$S:59}
A.bCK.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bCL.prototype={
$2(d,e){return C.e.bw(d.a,e.a)},
$S:1252}
A.bCX.prototype={
$1(d){return d.Q},
$S:z+0}
A.bCY.prototype={
$1(d){return d.dy},
$S:2}
A.bCZ.prototype={
$1(d){return d.db!=null},
$S:2}
A.bD9.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bDa.prototype={
$1(d){return d.b},
$S:z+4}
A.bDb.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bDc.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDd.prototype={
$1(d){return d!==this.a},
$S:2}
A.bDe.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:2}
A.bDf.prototype={
$1(d){return!C.c.j(this.a.a,d)},
$S:2}
A.bDg.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bD_.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bCF.prototype={
$1(d){var w=$.cPU()
return!w.b.test(d.c)},
$S:z+0}
A.bCj.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bCk.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bCl.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bCv.prototype={
$1(d){return d.a===D.iF},
$S:z+0}
A.bCw.prototype={
$1(d){return d.a===D.iF},
$S:z+0}
A.bCx.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bCy.prototype={
$1(d){return d.at},
$S:2}
A.bCz.prototype={
$1(d){return d.c},
$S:z+4}
A.bCA.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bCB.prototype={
$1(d){return A.la(d.c)},
$S:z+4}
A.bCT.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bCU.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bF5.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oG(w,w))}return v},
$S:z+1}
A.bF6.prototype={
$1(d){return!d.e&&A.Lb(d).j(0,this.a.b[1])},
$S:2}
A.bF7.prototype={
$1(d){return d.e},
$S:2}
A.bFi.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bFq.prototype={
$1(d){return d.dy},
$S:2}
A.bFy.prototype={
$1(d){var w=this.a.rD(d)
return w==null?null:B.aA(w.a)},
$S:147}
A.bFA.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.b.W(d)
return w.b.test(v)},
$S:3}
A.bFx.prototype={
$2(d,e){this.a.oT(d)
J.re(d,e)
this.b.r.C(0,d)
return!0},
$S:1253}
A.bFr.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bFs.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bFz.prototype={
$1(d){return this.a.f8(this.b,this.c.mh(d))},
$S:1254}
A.bFt.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bFu.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bo(w.b)},
$S:9}
A.bFv.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bFw.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bF8.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bF9.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bFa.prototype={
$1(d){return d.bo(Math.abs(d.a)+this.a)},
$S:9}
A.bFb.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bFc.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bo(Math.abs(w)*v)},
$S:9}
A.bFd.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a.f8(this.b,D.ch))},
$S:9}
A.bFe.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a7(w*this.a/100),u=this.b
if(u&&C.b.j(this.c,"tip"))d.go=v
d.bo(w+(u?v:-v))},
$S:9}
A.bFf.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bFg.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bFh.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bFj.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bo(w)},
$S:9}
A.bFk.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bFl.prototype={
$1(d){return Math.abs(d.a)===this.a.f8(this.b[0],this.c.mh(d))},
$S:2}
A.bFm.prototype={
$1(d){return d.bo(this.a.f8(this.b[1],this.c.mh(d)))},
$S:9}
A.bFn.prototype={
$1(d){return C.e.a6(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bFo.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bo(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bFp.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bo(this.a.f8(w,this.c.mh(d)))},
$S:9}
A.bG1.prototype={
$1(d){var w,v=C.c.hO(this.a,d)
if(v<0||v>3)return null
w=D.O_[v]
return B.c([D.uB,A.oG(w,w),D.Fc],x.U)},
$S:z+20}
A.bFU.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.cP(u)
u=this.a
A.a1t(w,u.d,!1)
t=w.a
t=B.a0(new B.n(t,new A.bFS(),B.z(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bFT(u,v))},
$S:z+2}
A.bFS.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bFT.prototype={
$1(d){var w=this.a.gqY(),v=d.d
return C.e.a6(w.du(B.ao(B.L(v),B.W(v),B.ac(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bFV.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qO(v)
return w==null?null:this.b.$1(new A.bFR(w))},
$S:z+2}
A.bFR.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bFW.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bFX.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bFY.prototype={
$2(d,e){return this.a.length===2?D.dae:D.cFF},
$S:z+1}
A.bFZ.prototype={
$2(d,e){return B.c([e[0],e[1],D.Fb],x.U)},
$S:z+1}
A.bG_.prototype={
$2(d,e){var w=this.a,v=C.c.hO(w,new A.bFQ(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.O_[u]
return B.c([D.uB,A.oG(w,w),D.Fc],x.U)},
$S:z+2}
A.bFQ.prototype={
$1(d){return A.Lb(d).j(0,this.a.b[2])},
$S:2}
A.bG0.prototype={
$2(d,e){var w=C.c.hO(e,new A.bFP()),v=B.c([C.c.gE(e)],x.U)
C.c.C(v,C.c.dF(e,w))
v.push(D.Fd)
C.c.C(v,C.c.b_(e,2,w))
return v},
$S:z+1}
A.bFP.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bF4.prototype={
$1(d){var w,v=d==null?null:this.a.rD(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.c.gU(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.c.gU(v.a):null},
$S:1255}
A.bEO.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEP.prototype={
$1(d){return d.bo(C.h.eZ(Math.abs(d.a)/100)*100)},
$S:9}
A.bEQ.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEX.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bEY.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.f8(this.b[0],this.c.mh(d))
else w=!1
return w},
$S:2}
A.bEZ.prototype={
$1(d){return d.bo(this.a.f8(this.b[1],this.c.mh(d)))},
$S:9}
A.bF_.prototype={
$1(d){return d.bo(this.a.f8(this.b,this.c.mh(d)))},
$S:9}
A.bF0.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bF1.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bF2.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bF3.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bER.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bES.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bo(Math.abs(w)+v)},
$S:9}
A.bET.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bEU.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bEV.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bo(w)},
$S:9}
A.bEW.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bo(Math.abs(u)+w)},
$S:9}
A.bFB.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bFC.prototype={
$1(d){d.fw(this.a.a)
d.y=null
return d},
$S:9}
A.bFD.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bFH.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bFI.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFJ.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bFK.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFL.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFM.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFN.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bFO.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bFE.prototype={
$2(d,e){return d+e.a},
$S:33}
A.bFF.prototype={
$1(d){var w
if(d!==C.c.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.la(w)}},
$S:9}
A.bFG.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bGj.prototype={
$2(d,e){return new A.by(D.a_,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bGk.prototype={
$1(d){var w=this.b.a,v=B.z(w).i("n<1>")
w=B.x(new B.n(w,new A.bGl(),v),v.i("w.E"))
return this.a.f8(d,w)},
$S:z+22}
A.bGl.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bG7.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bG8.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bG9.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ap(v,null)
return w>1&&!C.c.gG(e).f?B.c([this.a.$2(C.c.gE(e),this.b.$1(C.c.gE(e))*w)],x.U):null},
$S:z+2}
A.bGb.prototype={
$2(d,e){var w,v=this.a.$1(C.c.gE(e)),u=d.b,t=u[3]
t.toString
w=B.ap(t,null)
t=C.c.gE(e)
return B.c([this.b.$2(t,C.h.a7(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bGc.prototype={
$2(d,e){var w=B.z(e).i("n<1>"),v=B.x(new B.n(e,new A.bG6(),w),w.i("w.E")),u=this.a.$1(C.c.gE(v))-this.b.f8(C.c.gG(v),D.ch)
return u>0?B.c([this.c.$2(C.c.gE(v),u)],x.U):null},
$S:z+2}
A.bG6.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGd.prototype={
$2(d,e){var w,v=B.z(e).i("n<1>"),u=B.x(new B.n(e,new A.bG5(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.ap(v,null)
return w>1?B.c([this.a.$2(C.c.gE(u),this.b.$1(C.c.gE(u))*w)],x.U):null},
$S:z+2}
A.bG5.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGe.prototype={
$2(d,e){var w=C.c.kI(e,new A.bG4()),v=C.c.gE(e),u=this.b.f8(C.c.gE(e),D.ch),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.ap(t,null))],x.U)
if(w===C.c.gE(e))t.push(w)
return t},
$S:z+1}
A.bG4.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGf.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ap(p,null)
p=!0
if(w>=2)if(!C.c.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.c.kI(e,new A.bG3())
if(u!==C.c.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.c.b_(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.ak){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bG3.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGg.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGh.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.c.kI(e,new A.bG2())
return B.c([],x.U)},
$S:z+2}
A.bG2.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGi.prototype={
$2(d,e){var w=this,v=w.a.$1(C.c.gE(e))-w.b.f8(w.c,D.ch)
return v>0?B.c([w.d.$2(C.c.gE(e),v)],x.U):null},
$S:z+2}
A.bGa.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aGI.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aGJ.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aGP.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aGC.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aGD(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.b.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.b.bH(s," account"))j.$2(C.b.O(s,0,s.length-8),t)
r=C.c.gE(s.split(" "))
if(B.el(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.el(s," ",0)&&s.length>6)j.$2(C.b.O(s,0,3)+" "+C.b.a5(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cxF[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.b.bW(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.c.A(l,new A.aGA(q))){for(o=J.Z(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.c.cq(k,new A.aGB())
return k},
$S:468}
A.aGD.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:238}
A.aGA.prototype={
$1(d){return J.db(this.a.a,new A.aGz(d))},
$S:3}
A.aGz.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.b.ab(w,d)},
$S:3}
A.aGB.prototype={
$2(d,e){return C.e.bw(e.a.length,d.a.length)},
$S:469}
A.aGK.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aGL.prototype={
$1(d){return d.d},
$S:12}
A.aGE.prototype={
$1(d){return d.a==="cash"},
$S:470}
A.aGQ.prototype={
$1(d){return d.a==="savings"},
$S:470}
A.aGR.prototype={
$1(d){return!d.d},
$S:12}
A.aGN.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aGO.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.Lq(u.b)!=null&&!D.eCi.j(0,u.b),s=this.b,r=C.b.oB(C.b.O(s.gbZ(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.b.a5(s.gbZ(),d.gbi())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.by(D.xU,new B.au(e,new A.aGM(),B.z(e).i("au<1,i>")).a8(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aGM.prototype={
$1(d){return d.b},
$S:z+4}
A.aGF.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aGG.prototype={
$1(d){return d.c},
$S:z+4}
A.aGH.prototype={
$1(d){return!d.f&&A.xi(d.b)===A.xi(this.a.c)},
$S:6}
A.aGx.prototype={
$1(d){var w=$.deK()
return!w.b.test(d.c)},
$S:z+0}
A.aGy.prototype={
$1(d){return d.b},
$S:z+4}
A.bR_.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bR0.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bR1.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRc.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bRn.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bRy.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bRJ.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRK.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.d6(A.cP(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bRL.prototype={
$1(d){var w,v=$.cUn
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bQX(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bRM.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bRN.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bR2.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bR3.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bR4.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bR5.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bR6.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bR7.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bR8.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bR9.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bRa.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRb.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRd.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bRe.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bRf.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bRg.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bRh.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bRi.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bRj.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bRk.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bRl.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRm.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bRo.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bRp.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bRq.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bRr.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bRs.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRt.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bo(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bo(w)}return"refund rent deposit "+C.h.ao(v-w,2)},
$S:0}
A.bRu.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRv.prototype={
$1(d){var w,v=$.awJ(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bo(v)
u=d.h(0,3)
u.toString
u=v>A.bo(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bo(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ao(u-A.bo(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bRw.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bRx.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.b.F(w,B.b(" (?:company|provider)",!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bRz.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bRA.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bRB.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bRC.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bRD.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bRE.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bRF.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bRG.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bRH.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.b.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bRI.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bQY.prototype={
$1(d){var w=this.a
return C.c.A(d.e.a,w.gb6(w))},
$S:z+3}
A.bQZ.prototype={
$1(d){return C.c.j(d.e.a,"tools")},
$S:z+3}
A.bQU.prototype={
$1(d){var w=B.aG(["food","eat","groceries"],x.N)
return C.c.A(d.e.a,w.gb6(w))},
$S:z+3}
A.bRO.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bRP.prototype={
$1(d){var w=$.cPW()
return w.b.test(d)&&A.d6(A.cP(d).a).length!==0},
$S:3}
A.bQV.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bQW.prototype={
$1(d){d.toString
return A.bo(d)},
$S:1259}
A.bT7.prototype={
$1(d){return d.length!==0},
$S:3}
A.bW6.prototype={
$1(d){return!C.b.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bVP.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bX1.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.b.W(B.B(d,w," "))},
$S:25}
A.bX0.prototype={
$1(d){return this.a.$1(C.b.F(A.DN(d),$.d_g(),""))},
$S:25}
A.bX_.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bo(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ao(w,2)
else{v=v[0]
v.toString}return v},
$S:1260}
A.bW7.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bW8.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bW9.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bWa.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bWb.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWc.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bWd.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bWo.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bWz.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWK.prototype={
$1(d){var w=$.d_4(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bWV.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWW.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWX.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bWY.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWZ.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bWe.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bWf.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bWg.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bo(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bo(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.b.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bWh.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bWi.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bWj.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bo(u)
w=v[2]
w.toString
if(u>A.iB(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bWk.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bo(u)
w=v[1]
w.toString
if(u<A.bo(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bWl.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bo(u)
w=v[1]
w.toString
if(u<A.bo(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bWm.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWn.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bWp.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bWq.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.d6(A.cP(v).a).length!==0){v=w[2]
v.toString
v=A.d6(A.cP(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bWr.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bWs.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWt.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWu.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bWv.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWw.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bWx.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bWy.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bWA.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bWB.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bo(u)
w=v[1]
w.toString
if(u>A.bo(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bWC.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bWD.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bWE.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWF.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bWG.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bWH.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWI.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bWJ.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bWL.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bWM.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bWN.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bWO.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ao(A.bo(w)/2,2)},
$S:0}
A.bWP.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bWQ.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bWR.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bWS.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bWT.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWU.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ao(A.bo(w)/2,2)},
$S:0}
A.bW5.prototype={
$2(d,e){return d+" "+C.h.ao(e,2)},
$S:1261}
A.bW4.prototype={
$1(d){var w=this.a
return w.gRZ().j(0,d)?w.j2(d):null},
$S:75}
A.bVQ.prototype={
$1(d){return C.b.W(d).length!==0},
$S:3}
A.bW3.prototype={
$2(d,e){var w
d.db=null
d.db=d.aS()
d.bo(e)
w=this.a
w.bR=w.b7=w.bt=""
return new B.I(this.b,C.j,B.aG([d],x.a))},
$S:1262}
A.bVR.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bVS.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bVU.prototype={
$1(d){return!d.e},
$S:2}
A.bVV.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bVW.prototype={
$1(d){return d.b===C.c.gE(this.a)+d.a},
$S:459}
A.bVX.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.bW1.prototype={
$1(d){var w=this.a
return B.aA(new B.n(w,new A.bW2(C.b.W(d).toLowerCase()),B.z(w).i("n<1>")))},
$S:147}
A.bW2.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.c.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bVY.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bVZ.prototype={
$1(d){return d.y!=null},
$S:2}
A.bW_.prototype={
$1(d){return d.y},
$S:1263}
A.bW0.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bVT.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bXH.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.bXQ.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:27}
A.bXR.prototype={
$1(d){return d.a},
$S:1264}
A.bXS.prototype={
$2(d,e){return e},
$S:23}
A.bX6.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bXs.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.de(B.B(d,w,""))
return w==null?0:w},
$S:65}
A.bX9.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bXa.prototype={
$1(d){return d<J.aD(this.a)},
$S:18}
A.bXb.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bXk.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bX7.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.Z(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1265}
A.bX8.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aS()
e.$1(u)}w=this.a
w.bR=w.b7=w.bt=""
return new B.I(this.b,C.j,B.bw(d,x.a))},
$S:1266}
A.bXl.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bXm.prototype={
$1(d){return d.e},
$S:2}
A.bXn.prototype={
$1(d){return d.fw(this.a)},
$S:9}
A.bXo.prototype={
$1(d){return d.e=!1},
$S:9}
A.bXp.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bXq.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bXt.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.c.ha(w)
return C.c.hk(w)},
$S:41}
A.bXr.prototype={
$1(d){var w=this.a
return d.bo((C.e.S(w,10)*10+C.e.a6(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bXc.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bXd.prototype={
$1(d){return d.fw(this.a)},
$S:9}
A.bXe.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.la(w)},
$S:9}
A.bXf.prototype={
$1(d){return d.e=!1},
$S:9}
A.bXg.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bXh.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.DO(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bXi.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXj.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXV.prototype={
$1(d){return C.c.A(this.a,new A.bXW(d))},
$S:3}
A.bXW.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bXT.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXU.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bXM.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bXN.prototype={
$1(d){return d.e},
$S:2}
A.bXO.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bXP.prototype={
$1(d){return d.e},
$S:2}
A.bXu.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.be(this.a,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bK(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aU())
r=s.a
q=s.b
p.push(A.AR(q,t.lJ[r])?q:t.lJ[r])}return p},
$S:199}
A.bXv.prototype={
$1(d){return A.Ob(d,this.a)},
$S:2}
A.bXw.prototype={
$1(d){return d.e},
$S:2}
A.bXx.prototype={
$1(d){return A.Ob(d,this.a)},
$S:2}
A.bXI.prototype={
$1(d){return d.length>2},
$S:3}
A.bXJ.prototype={
$1(d){var w=this.a
return C.c.A(C.b.bW(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gb6(w))},
$S:2}
A.bXK.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bXL.prototype={
$1(d){return d.e},
$S:2}
A.bXF.prototype={
$1(d){return C.b.W(C.b.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:25}
A.bXG.prototype={
$1(d){return d.length!==0},
$S:3}
A.bXE.prototype={
$1(d){return C.c.A(this.a,new A.bXD(d))},
$S:3}
A.bXD.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bXz.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ao(B.L(v),B.W(v),B.ac(v),0,0,0,0)}d.bo(C.h.a7(e/f))
v=B.ao(B.L(u),B.W(u)+f,B.ac(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f4(C.aC,1,u,v,w===!0)},
$S:1267}
A.bXy.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bXC.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aS()
v.bo(Math.abs(v.a)*d)
w=this.b
w.bR=w.b7=w.bt=""
return new B.I(this.c,C.j,B.aG([v],x.a))},
$S:440}
A.bXA.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXB.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c61.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c62.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.b.W(u))
return" "},
$S:0}
A.c54.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c55.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c56.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c5h.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5s.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c5D.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c5O.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.b.bH(v,"off")){v=B.b("\\d",!1,!1)
w=C.b.O(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c5X.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c5Y.prototype={
$1(d){var w=this.a,v=w.y,u=D.kl.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c5Z.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c6_.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c57.prototype={
$1(d){},
$S:10}
A.c58.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c59.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5a.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5b.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bo(C.b.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5c.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5d.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5e.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5f.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5g.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5i.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5j.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kl.h(0,u[1])
u.toString
u=1/u}else{u=D.kl.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c5k.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c5l.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c5m.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5n.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iB(C.b.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c5o.prototype={
$1(d){},
$S:10}
A.c5p.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5q.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5r.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bo(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5t.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iB(C.b.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bo(C.b.F(q,B.b(s,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.b.j(u,"each")){q=v
q.toString
q=!C.b.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bo(C.b.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bo(C.b.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bo(C.b.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c5u.prototype={
$1(d){},
$S:10}
A.c5v.prototype={
$1(d){},
$S:10}
A.c5w.prototype={
$1(d){},
$S:10}
A.c5x.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5y.prototype={
$1(d){},
$S:10}
A.c5z.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5A.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5B.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5C.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5E.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bo(C.b.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c5F.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bo(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5G.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kl.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c5H.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iB(C.b.W(v))+1
w.Q=!0},
$S:10}
A.c5I.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c5J.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.b.bW(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c53(),B.z(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c53.prototype={
$1(d){return!D.ez2.j(0,d)},
$S:3}
A.c5K.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c5L.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iB(C.b.W(w))},
$S:10}
A.c5M.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c5N.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iB(C.b.W(w))}},
$S:10}
A.c5P.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iB(C.b.W(w))}},
$S:10}
A.c5Q.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iB(C.b.W(v))+1}return w.z=v},
$S:10}
A.c5R.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c5S.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iB(C.b.W(v))+1}return w.z=v},
$S:10}
A.c5T.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c5U.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c5V.prototype={
$1(d){},
$S:10}
A.c5W.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c60.prototype={
$1(d){return A.jg(this.a,C.h.ao(d,d===C.h.j3(d)?0:2))},
$S:4}
A.aGT.prototype={
$1(d){var w=d.a
if(w!==D.bU)w=w===D.ak&&$.iV().j(0,d.c)&&w!==D.a_
else w=!0
return w},
$S:z+0}
A.aH3.prototype={
$1(d){return d.b},
$S:z+4}
A.aH4.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aH5.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aHQ.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHR.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aHS.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aHs.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.aHt.prototype={
$1(d){return d===C.c.gG(this.a)&&!d.e},
$S:2}
A.aHv.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.aHw.prototype={
$1(d){return J.db(this.a.a,new A.aHu(d))},
$S:2}
A.aHu.prototype={
$1(d){return A.AR(this.a,d)},
$S:2}
A.aHx.prototype={
$1(d){var w=this.a
return C.c.A(B.c(d.c.toLowerCase().split(" "),x.s),w.gb6(w))},
$S:2}
A.aH6.prototype={
$1(d){return A.AR(d,this.a)},
$S:2}
A.aH7.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:83}
A.aH8.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.cP(t).a
if(w.length!==1||C.c.gU(w).a!==D.a_){u=u[0]
u.toString
return u}v=C.c.gU(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ao(v.d/100,2):v.e)},
$S:0}
A.aH9.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aHa.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aHz.prototype={
$1(d){return d>=this.a||!J.cl(this.b,d).e},
$S:18}
A.aHM.prototype={
$1(d){var w=this.a
w.bR=w.b7=""
return new B.I(this.b,C.j,d)},
$S:1269}
A.aHA.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHB.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aHN.prototype={
$1(d){var w=A.cP(d).a,v=B.z(w)
return B.a0(new B.eh(new B.n(w,new A.aHO(),v.i("n<1>")),new A.aHP(),v.i("eh<1,u>")))},
$S:246}
A.aHO.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHP.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aHE.prototype={
$1(d){return J.cl(this.a,d)},
$S:1270}
A.aHF.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aHG.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHH.prototype={
$2(d,e){return d-Math.abs(J.cl(this.a,e).a)},
$S:23}
A.aHI.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aHy.prototype={
$1(d){return Math.abs(J.cl(this.a.a,d).a)},
$S:26}
A.aHJ.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHK.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHL.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aHC.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:23}
A.aHD.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aGU.prototype={
$1(d){return A.AR(d.b,this.a.hi[d.a])},
$S:27}
A.aGV.prototype={
$1(d){return A.AR(d,this.a)},
$S:2}
A.aGW.prototype={
$1(d){return A.AR(d.b,this.a.dQ[d.a])},
$S:27}
A.aGX.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aGY.prototype={
$1(d){return d.dy},
$S:2}
A.aGZ.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aH_.prototype={
$1(d){return d.dy},
$S:2}
A.aH0.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aH1.prototype={
$1(d){return A.Ob(d,this.a)},
$S:2}
A.aH2.prototype={
$1(d){return A.AR(d,this.a)},
$S:2}
A.aGS.prototype={
$1(d){var w
if(d.a===D.ak){w=$.iV().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aHc.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHd.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bU)w=w===D.ak&&$.iV().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aHe.prototype={
$1(d){return d.e},
$S:2}
A.aHk.prototype={
$1(d){return d.e},
$S:2}
A.aHl.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aHm.prototype={
$1(d){return d.e},
$S:2}
A.aHn.prototype={
$1(d){return d.e},
$S:2}
A.aHo.prototype={
$1(d){return d.dy},
$S:2}
A.aHb.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.be(d,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bK(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aU())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:125}
A.aHp.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aHq.prototype={
$1(d){return d.e},
$S:2}
A.aHr.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.Ob(d,w.a)||A.Ob(d,w.b)}else w=!1
return w},
$S:2}
A.aHf.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHg.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aHh.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHi.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bU)w=w===D.ak&&$.iV().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aHj.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cxE.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aEp.prototype={
$1(d){return d.gls()},
$S:z+4}
A.aEn.prototype={
$1(d){return d>=this.a.b.index},
$S:18}
A.aEo.prototype={
$2(d,e){return d+e.gls().length+1},
$S:z+26}
A.cu4.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.yY.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fo.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fo.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:472}
A.cu3.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o="^(?:hundred|thousand|grand)$",n=p.a,m=n.a,l=p.b,k=!1
if(m+1<l.length)if(l[m]==="a"){k=B.b(o,!0,!1)
w=l[n.a+1]
k=k.b.test(w)}if(k){++n.a
v=1}else v=p.c.$0()
if(v==null){n.a=m
return null}k=p.c
u=0
t=!1
for(;;){if(n.a<l.length){w=B.b(o,!0,!1)
s=l[n.a]
w=w.b.test(s)}else w=!1
if(!w)break
w=n.a
s=l[w]
r=n.a=w+1
u=s==="hundred"?u+v*100:(u+v)*1000
if(r<l.length&&l[r]==="and")n.a=r+1
q=k.$0()
if(q==null){n.a=r
v=0
t=!0
break}v=q
t=!0}if(t)n.b=!0
return t?u+v:v},
$S:472}
A.cxI.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.B(v,d,e)},
$S:167}
A.cxJ.prototype={
$1(d){return D.fo.aa(d)||D.yY.aa(d)||d==="hundred"},
$S:3}
A.cvi.prototype={
$1(d){return new A.by(D.a_,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cv3.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.cvc.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a_}else w=!1
return w},
$S:18}
A.cv2.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cxG.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cxH(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cxH.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.b.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.b.bJ(r,":")
p=C.b.O(r,0,q).split("=")
o=B.c([],t)
for(n=C.b.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oH(o,B.cC(C.b.W(p[1])),e)
for(o=C.b.a5(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.b.W(o[l])
if(m.length!==0)u.cG(m,new A.cxF(j))}}},
$S:412}
A.cxF.prototype={
$0(){return this.a},
$S:z+29}
A.cxy.prototype={
$2(d,e){return C.b.b5(" ",e).gt(0)+1>d?C.b.b5(" ",e).gt(0)+1:d},
$S:187};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dca","dWy",30)
w(A,"ecV","eah",6)
v(A.G1.prototype,"gGP","cU",23)
w(A,"ecX","e3K",6)
w(A,"ecW","e3I",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iZ,[A.cx1,A.cxt,A.cx8,A.cxr,A.cxp,A.cxq,A.cs_,A.cs4,A.cs9,A.cq8,A.crR,A.cs8,A.cxv,A.cxw,A.cxx,A.aFu,A.aFG,A.aFH,A.aFI,A.aFx,A.aFy,A.aFz,A.aFA,A.aFB,A.aFC,A.aFE,A.aFF,A.aFD,A.aFv,A.aFw,A.cxz,A.cxA,A.cxB,A.cxC,A.cxD,A.aFR,A.aFS,A.aFY,A.aFT,A.aFU,A.aFV,A.aFW,A.aFX,A.aFO,A.aFP,A.aFQ,A.aFL,A.aFM,A.c3w,A.c3u,A.c3v,A.c3x,A.c3q,A.c3r,A.c3p,A.c3n,A.c3s,A.c3t,A.c3o,A.c4i,A.c4j,A.c47,A.c48,A.c4c,A.c4e,A.c2c,A.c2d,A.c4l,A.c4m,A.c4n,A.c4o,A.c4p,A.c13,A.c14,A.c2k,A.c2f,A.c2g,A.c2h,A.c2i,A.c2j,A.c2S,A.c3g,A.c3h,A.c3f,A.c3l,A.c3m,A.c2F,A.c2y,A.c2z,A.c2O,A.c2Q,A.c23,A.c22,A.c21,A.c1l,A.c1m,A.c1n,A.c1y,A.c1z,A.c1A,A.c1B,A.c1D,A.c1k,A.c1C,A.c1E,A.c34,A.c35,A.c36,A.c37,A.c17,A.c18,A.c19,A.c1b,A.c1c,A.c2e,A.c3K,A.c3L,A.c3M,A.c3z,A.c3A,A.c3I,A.c3J,A.c3C,A.c3D,A.c3E,A.c3F,A.c3G,A.c3H,A.c3y,A.c1j,A.c1N,A.c1O,A.c1P,A.c1U,A.c1V,A.c1W,A.c1X,A.c1Y,A.c3Q,A.c3R,A.c32,A.c42,A.c43,A.c45,A.c3S,A.c3T,A.c3U,A.c3V,A.c3W,A.bDi,A.bCH,A.bCI,A.bCK,A.bCX,A.bCY,A.bCZ,A.bD9,A.bDa,A.bDb,A.bDc,A.bDd,A.bDe,A.bDf,A.bDg,A.bD_,A.bCF,A.bCj,A.bCk,A.bCl,A.bCv,A.bCw,A.bCx,A.bCy,A.bCz,A.bCA,A.bCB,A.bCT,A.bCU,A.bF6,A.bF7,A.bFi,A.bFq,A.bFy,A.bFA,A.bFr,A.bFs,A.bFz,A.bFt,A.bFu,A.bFv,A.bFw,A.bF8,A.bF9,A.bFa,A.bFb,A.bFc,A.bFd,A.bFe,A.bFf,A.bFg,A.bFh,A.bFj,A.bFk,A.bFl,A.bFm,A.bFn,A.bFo,A.bFp,A.bG1,A.bFS,A.bFT,A.bFR,A.bFW,A.bFX,A.bFQ,A.bFP,A.bF4,A.bEO,A.bEP,A.bEQ,A.bEX,A.bEY,A.bEZ,A.bF_,A.bF0,A.bF2,A.bF3,A.bER,A.bES,A.bET,A.bEU,A.bEV,A.bEW,A.bFB,A.bFC,A.bFD,A.bFH,A.bFI,A.bFJ,A.bFK,A.bFL,A.bFM,A.bFN,A.bFO,A.bFF,A.bFG,A.bGk,A.bGl,A.bG6,A.bG5,A.bG4,A.bG3,A.bGg,A.bG2,A.aGI,A.aGJ,A.aGP,A.aGA,A.aGz,A.aGK,A.aGL,A.aGE,A.aGQ,A.aGR,A.aGN,A.aGM,A.aGF,A.aGG,A.aGH,A.aGx,A.aGy,A.bR_,A.bR0,A.bR1,A.bRc,A.bRn,A.bRy,A.bRJ,A.bRK,A.bRL,A.bRM,A.bRN,A.bR2,A.bR3,A.bR4,A.bR5,A.bR6,A.bR7,A.bR8,A.bR9,A.bRa,A.bRb,A.bRd,A.bRe,A.bRf,A.bRg,A.bRh,A.bRi,A.bRj,A.bRk,A.bRl,A.bRm,A.bRo,A.bRp,A.bRq,A.bRr,A.bRs,A.bRt,A.bRu,A.bRv,A.bRw,A.bRx,A.bRz,A.bRA,A.bRB,A.bRC,A.bRD,A.bRE,A.bRF,A.bRG,A.bRH,A.bRI,A.bQY,A.bQZ,A.bQU,A.bRO,A.bRP,A.bQV,A.bQW,A.bT7,A.bW6,A.bVP,A.bX1,A.bX0,A.bW7,A.bW8,A.bW9,A.bWa,A.bWb,A.bWc,A.bWd,A.bWo,A.bWz,A.bWK,A.bWV,A.bWW,A.bWX,A.bWY,A.bWZ,A.bWe,A.bWf,A.bWg,A.bWh,A.bWi,A.bWj,A.bWk,A.bWl,A.bWm,A.bWn,A.bWp,A.bWq,A.bWr,A.bWs,A.bWt,A.bWu,A.bWv,A.bWw,A.bWx,A.bWy,A.bWA,A.bWB,A.bWC,A.bWD,A.bWE,A.bWF,A.bWG,A.bWH,A.bWI,A.bWJ,A.bWL,A.bWM,A.bWN,A.bWO,A.bWP,A.bWQ,A.bWR,A.bWS,A.bWT,A.bWU,A.bW4,A.bVQ,A.bVR,A.bVS,A.bVU,A.bVV,A.bVW,A.bVX,A.bW1,A.bW2,A.bVY,A.bVZ,A.bW_,A.bW0,A.bXH,A.bXQ,A.bXR,A.bX6,A.bXs,A.bX9,A.bXa,A.bXk,A.bX7,A.bXl,A.bXm,A.bXn,A.bXo,A.bXp,A.bXq,A.bXt,A.bXr,A.bXc,A.bXd,A.bXe,A.bXf,A.bXg,A.bXh,A.bXi,A.bXj,A.bXV,A.bXW,A.bXT,A.bXU,A.bXM,A.bXN,A.bXO,A.bXP,A.bXv,A.bXw,A.bXx,A.bXI,A.bXJ,A.bXK,A.bXL,A.bXF,A.bXG,A.bXE,A.bXD,A.bXz,A.bXy,A.bXC,A.bXA,A.bXB,A.c61,A.c62,A.c54,A.c55,A.c56,A.c5h,A.c5s,A.c5D,A.c5O,A.c5X,A.c5Y,A.c5Z,A.c6_,A.c57,A.c58,A.c59,A.c5a,A.c5b,A.c5c,A.c5d,A.c5e,A.c5f,A.c5g,A.c5i,A.c5j,A.c5k,A.c5l,A.c5m,A.c5n,A.c5o,A.c5p,A.c5q,A.c5r,A.c5t,A.c5u,A.c5v,A.c5w,A.c5x,A.c5y,A.c5z,A.c5A,A.c5B,A.c5C,A.c5E,A.c5F,A.c5G,A.c5H,A.c5I,A.c5J,A.c53,A.c5K,A.c5L,A.c5M,A.c5N,A.c5P,A.c5Q,A.c5R,A.c5S,A.c5T,A.c5U,A.c5V,A.c5W,A.c60,A.aGT,A.aH3,A.aH4,A.aHQ,A.aHR,A.aHS,A.aHt,A.aHv,A.aHw,A.aHu,A.aHx,A.aH6,A.aH7,A.aH8,A.aH9,A.aHa,A.aHz,A.aHM,A.aHA,A.aHB,A.aHN,A.aHO,A.aHP,A.aHE,A.aHF,A.aHG,A.aHI,A.aHy,A.aHJ,A.aHK,A.aGU,A.aGV,A.aGW,A.aGX,A.aGY,A.aGZ,A.aH_,A.aH0,A.aH1,A.aH2,A.aGS,A.aHc,A.aHd,A.aHe,A.aHk,A.aHl,A.aHm,A.aHn,A.aHo,A.aHb,A.aHp,A.aHq,A.aHr,A.aHf,A.aHg,A.aHh,A.aHi,A.aHj,A.cxE,A.aEp,A.aEn,A.cxJ,A.cvi,A.cv3,A.cvc,A.cv2])
w(B.lM,[A.cxs,A.cx2,A.cx3,A.cx4,A.cxf,A.cxi,A.cxj,A.cxk,A.cxl,A.cxm,A.cxn,A.cxo,A.cx5,A.cx6,A.cx7,A.cx9,A.cxa,A.cxb,A.cxc,A.cxd,A.cxe,A.cxg,A.cxh,A.csf,A.cql,A.cqm,A.cqn,A.cqy,A.cqJ,A.cqU,A.cr4,A.crf,A.crq,A.crB,A.crL,A.cqo,A.cq7,A.cqp,A.cqq,A.cq6,A.crM,A.cqr,A.cqs,A.cqt,A.aFK,A.aFN,A.c4f,A.c2m,A.c2n,A.c2o,A.c2q,A.c2r,A.c2s,A.c2t,A.c2U,A.c3i,A.c3j,A.c3k,A.c2G,A.c2H,A.c2B,A.c2D,A.c2E,A.c2I,A.c2J,A.c2K,A.c24,A.c25,A.c26,A.c27,A.c3B,A.bCG,A.bCJ,A.bCL,A.bF5,A.bFx,A.bFU,A.bFV,A.bFY,A.bFZ,A.bG_,A.bG0,A.bF1,A.bFE,A.bGj,A.bG7,A.bG8,A.bG9,A.bGb,A.bGc,A.bGd,A.bGe,A.bGf,A.bGh,A.bGi,A.bGa,A.aGD,A.aGB,A.aGO,A.bX_,A.bW5,A.bW3,A.bVT,A.bXS,A.bXb,A.bX8,A.aH5,A.aHs,A.aHH,A.aHL,A.aHC,A.aHD,A.aEo,A.cxI,A.cxH,A.cxy])
w(B.at,[A.q0,A.DD,A.aFt,A.aFJ,A.apW,A.kr,A.z6,A.c52,A.by,A.pZ,A.oH])
w(B.nI,[A.cli,A.aGC,A.bXu,A.cu4,A.cu3,A.cxG,A.cxF])
v(A.G1,E.qc)
v(A.Oa,E.pa)
v(A.t_,B.z7)})()
B.wr(b.typeUniverse,JSON.parse('{"G1":{"qc":[]},"Oa":{"pa":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a6
return{l:w("X<i,i>"),I:w("X<i,l>"),M:w("a1<i>"),F:w("by"),e:w("oH"),U:w("G<by>"),k:w("G<q0>"),g:w("G<A<by>>"),R:w("G<aK>"),O:w("G<ce>"),w:w("G<+(cN,i)>"),o:w("G<+(i,ce)>"),m:w("G<+(i,l)>"),c:w("G<+(u,A<l>)>"),f:w("G<+(l,i)>"),A:w("G<+(l,l,aK)>"),s:w("G<i>"),u:w("G<r>"),t:w("G<l>"),q:w("G<i?>"),B:w("qc"),v:w("bI<i,wd>"),C:w("au<i,i>"),X:w("i_<i>"),a:w("aK"),d:w("cA"),N:w("i"),i:w("n<aK>"),p:w("n<ce>"),D:w("ih<i>"),V:w("u"),S:w("l"),T:w("i?"),H:w("ek")}})();(function constants(){var w=a.makeConstList
D.ak=new A.t_(0,"word")
D.ake=new A.by(D.ak,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bU=new A.t_(2,"sep")
D.Fa=new A.by(D.bU,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uB=new A.by(D.ak,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Fb=new A.by(D.ak,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.akg=new A.by(D.ak,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fh=new A.t_(3,"fix")
D.akh=new A.by(D.fh,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Fc=new A.by(D.ak,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.aki=new A.by(D.ak,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Fd=new A.by(D.ak,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.akj=new A.by(D.ak,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a_=new A.t_(1,"num")
D.dO=new A.t_(4,"date")
D.iF=new A.t_(5,"rhythm")
D.xU=new A.t_(6,"pot")
D.dP=new A.t_(7,"cat")
D.cLg=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cIJ=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eth=new B.aP("account_balance_rounded",D.cLg,D.cIJ)
D.cXx=w(["bargeld","bar","cash","wallet"],x.s)
D.cAb=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eu8=new B.aP("mdi_cash",D.cXx,D.cAb)
D.cZJ=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cQw=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.etI=new B.aP("",D.cZJ,D.cQw)
D.cXc=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eta=new B.aP("",K.m9,D.cXc)
D.cxq=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.csR=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.etE=new B.aP("",D.cxq,D.csR)
D.daE=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cSe=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.etQ=new B.aP("",D.daE,D.cSe)
D.cxF=w([D.eth,D.eu8,D.etI,D.eta,D.etE,D.etQ],B.a6("G<+(i,A<i>,A<i>)>"))
D.akf=new A.by(D.ak,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cFF=w([D.uB,D.akf,D.Fb],x.U)
D.ch=w([],x.U)
D.O_=w(["first","second","third","fourth"],x.s)
D.akk=new A.by(D.ak,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dae=w([D.akk],x.U)
D.dIl={half:0,third:1,quarter:2,fifth:3}
D.kl=new B.X(D.dIl,[2,3,4,5],x.I)
D.dLu={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dAf=new B.X(D.dLu,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dHx={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fo=new B.X(D.dHx,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dJz={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dAZ=new B.X(D.dJz,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dLZ={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h6=new B.X(D.dLZ,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dHs={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.yY=new B.X(D.dHs,[20,30,40,40,50,60,70,80,90],x.I)
D.dLi={two:0,three:1}
D.dBe=new B.X(D.dLi,[2,3],x.I)
D.dHn={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dCJ=new B.X(D.dHn,[10,15,20,30,40,50,10,5,100],x.I)
D.dK8={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.VW=new B.X(D.dK8,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dGx={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dD8=new B.X(D.dGx,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dKm={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.W2=new B.X(D.dKm,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dHK={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.z2=new B.X(D.dHK,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dFW={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kq=new B.X(D.dFW,[1,2,3,4,5,6,7],x.I)
D.dGs={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.q7=new B.X(D.dGs,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dKQ={h:0,t:1,q:2,fo:3,fi:4}
D.W8=new B.X(D.dKQ,[2,3,4,4,5],x.I)
D.dI_={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dDw=new B.X(D.dI_,[G.kK,G.kL,G.kJ,G.f_,G.kI,G.kH,G.kM,G.f_],B.a6("X<i,+(e4,l)>"))
D.dHt={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Wb=new B.X(D.dHt,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dJf={two:0,three:1,four:2}
D.dDH=new B.X(D.dJf,[2,3,4],x.I)
D.dXC=new B.d("every month","")
D.dXK=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e2y=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.e4s=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.e4A=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.e5X=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.e6F=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.e72=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.ea0=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ebg=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.ee2=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.ee7=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.ef0=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.ef4=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.egI=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eh2=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.ehK=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.eip=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.elX=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.er7=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.es5=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dJN={"":0,and:1,my:2,the:3}
D.ez2=new B.a1(D.dJN,4,x.M)
D.dKZ={it:0,that:1,this:2,one:3,first:4,second:5}
D.ez5=new B.a1(D.dKZ,6,x.M)
D.dK3={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.ezd=new B.a1(D.dK3,14,B.a6("a1<at?>"))
D.dL4={savings:0,gov:1}
D.ezB=new B.a1(D.dL4,2,x.M)
D.dHJ={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.ezP=new B.a1(D.dHJ,11,x.M)
D.dHV={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eAG=new B.a1(D.dHV,7,x.M)
D.dHj={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eAV=new B.a1(D.dHj,35,x.M)
D.eBk=new B.eD([5,10,20,50,100,200],B.a6("eD<l>"))
D.dH1={says:0,said:1,thinks:2,remembers:3}
D.eC3=new B.a1(D.dH1,4,x.M)
D.dGD={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eCb=new B.a1(D.dGD,30,x.M)
D.dLB={cash:0,paypal:1,savings:2}
D.eCi=new B.a1(D.dLB,3,x.M)
D.dL2={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eCq=new B.a1(D.dL2,11,x.M)})();(function staticFields(){$.e8X=B.D(x.N,B.a6("oH?"))
$.dc8=!1
$.cUn=null
$.d87=!1
$.tY=!1
$.cUF=!1
$.d8E=B.D(x.N,B.a6("cN"))
$.dWP=B.aG(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eVR","awW",()=>{var v=D.h6.gcj()
return"(?:"+v.a8(v,"|")+")"})
w($,"eVr","dL4",()=>{var v,u,t,s=B.c([],B.a6("G<bC<i,oH>>"))
for(v=$.EJ().gdv(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.b.j(t," "))s.push(u)}return s})
w($,"eSm","cQ5",()=>{var v=B.a6("G<DD>")
return B.bp(["pets",B.c([A.nj("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nj("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nj("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nj("Birds","birds?|v\xf6gel","bird"),A.nj("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nj("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.nj("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nj("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nj("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nj("Parking","parking|parken","park")],v),"transit",B.c([A.nj("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nj("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.nj("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nj("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nj("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a6("A<DD>"))})
w($,"eOY","dFw",()=>{var v,u,t=B.c([],x.w)
for(v=D.dAf.gdv(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"eYw","dNM",()=>{var v,u,t=B.c([],x.w)
for(v=D.dD8.gdv(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"f_a","dPe",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"f0Z","dQT",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"ePO","dGi",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eTh","dJi",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"eWu","dLT",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"eX2","dMo",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"eiq","awd",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d0I().gdv().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.awe().aa(t)&&!D.z2.aa(t)&&t!=="bucks")r.p(0,t,u.b)}r.p(0,"franc",s)
r.p(0,"swiss franc",s)
r.p(0,"swiss franks",s)
r.p(0,"franken",s)
r.p(0,"zlotties","PLN")
r.p(0,"z\u0142","PLN")
r.p(0,"korunas","CZK")
r.p(0,"koruny","CZK")
r.p(0,"k\u010d","CZK")
r.p(0,"norwegian kroner","NOK")
r.p(0,"swedish kroner","SEK")
r.p(0,"kronor","SEK")
r.p(0,"krona","SEK")
r.p(0,"crowns","kr")
r.p(0,"kr","kr")
return r})
w($,"eiu","awe",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d0I().gdv().gH(0);v.k();){u=v.gu()
t=u.a
if(C.b.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.p(0,t,u.b)}return s})
w($,"eim","awc",()=>{var v=B.d49(D.z2.gcj(),!0,x.N)
C.c.C(v,$.awd().gcj())
return A.cRu(v)})
w($,"eit","cXq",()=>A.xj("(?<![a-z])("+A.cRu($.awe().gcj())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eil","deB",()=>A.xj("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cRu($.awe().gcj())+")(?!\\d)"))
w($,"eis","deG",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"eiv","cXr",()=>{var v=$.awc()
return A.xj("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"eio","deD",()=>A.xj("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eip","deE",()=>A.xj("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"eiw","deH",()=>A.xj("^\\s+(?:of\\s)"))
w($,"ein","deC",()=>A.xj("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.awc()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"eir","deF",()=>A.xj("^\\W*("+$.awc()+")\\s(\\d\\d)\\W*$"))
w($,"eiy","deJ",()=>{var v=D.q7.gcj()
return v.a8(v,"|")})
w($,"eix","deI",()=>{var v=$.deJ()
return A.xj("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.awc()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eNN","dEz",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eNR","dEC",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eNP","dEB",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eNH","dEu",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eNS","dED",()=>A.zt("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNO","dEA",()=>A.zt("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNz","dEo",()=>A.zt("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNJ","dEw",()=>A.zt("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eNM","dEy",()=>A.zt("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eNE","dEr",()=>A.zt("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eNG","dEt",()=>A.zt("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eNK","dEx",()=>A.zt("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eNC","dEq",()=>A.zt("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eNI","dEv",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eNL","a2c",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eND","cQ0",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eNT","dEE",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eNB","d_l",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eNQ","d_m",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eNF","dEs",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eNA","dEp",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eGy","dy5",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eGz","awI",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eGA","cPU",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eGH","cZQ",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eGI","dyc",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"eiC","deK",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eH8","awK",()=>A.v("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eHf","dyx",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.c([new B.d(A.v("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.d(A.v("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.d(A.v("\\bincome protection\\b"),"life"),new B.d(A.v("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.d(A.v("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.d(A.v("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.d(A.v("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.d(A.v("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.d(A.v("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.d(A.v("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.d(A.v("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.d(A.v("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.d(A.v("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.d(A.v("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.d(A.v("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.d(A.v("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.d(A.v("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.d(A.v("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.d(A.v("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.d(A.v("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.d(A.v("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.d(A.v("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.d(A.v("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.d(A.v("\\binterest[ -]free\\b"),v),new B.d(A.v("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.d(A.v("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.d(A.v("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.d(A.v("\\bkey deposit\\b"),t),new B.d(A.v("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.d(A.v("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.d(A.v("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.d(A.v("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.d(A.v("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.d(A.v("\\bovertime (?=parking\\b)"),""),new B.d(A.v("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.d(A.v(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.d(A.v("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.d(A.v("\\b(?:owed|owe|paid) the irs\\b"),u),new B.d(A.v("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eHi","dyy",()=>A.v("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eHd","cZY",()=>A.v("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eH_","dyk",()=>A.v("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eHj","dyz",()=>A.v("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eH7","dyr",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eH1","dym",()=>A.v("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eH3","awJ",()=>A.v("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eHc","dyv",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eHb","dyu",()=>A.v("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eHe","dyw",()=>B.c([new B.d(A.v("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bR_()),new B.d(A.v("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bR0()),new B.d(A.v("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bR1()),new B.d(A.v("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bRc()),new B.d(A.v("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRn()),new B.d(A.v("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRy()),new B.d(A.v("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRJ()),new B.d(A.v("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRK()),new B.d(A.v(y.a),new A.bRL()),new B.d(A.v("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bRM()),new B.d(A.v("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRN()),new B.d(A.v("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bR2()),new B.d(A.v("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bR3()),new B.d(A.v("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bR4()),new B.d(A.v("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bR5()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bR6()),new B.d(A.v("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bR7()),new B.d(A.v("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bR8()),new B.d(A.v("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bR9()),new B.d(A.v("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRa()),new B.d(A.v("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRb()),new B.d(A.v("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bRd()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRe()),new B.d(A.v("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bRf()),new B.d(A.v("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRg()),new B.d(A.v("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRh()),new B.d(A.v("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRi()),new B.d(A.v("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRj()),new B.d(A.v("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRk()),new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRl()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRm()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRo()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bRp()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRq()),new B.d(A.v("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRr()),new B.d(A.v("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRs()),new B.d(A.v("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bRt()),new B.d(A.v("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bRu()),new B.d(A.v("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bRv()),new B.d(A.v("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bRw()),new B.d(A.v("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bRx()),new B.d(A.v("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRz()),new B.d(A.v("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bRA()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bRB()),new B.d(A.v("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRC()),new B.d(A.v("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bRD()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bRE()),new B.d(A.v("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bRF()),new B.d(A.v("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bRG()),new B.d(A.v("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bRH()),new B.d(A.v("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bRI())],B.a6("G<+(cN,i(dT))>")))
w($,"eHk","dyA",()=>A.v("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eH5","dyp",()=>A.v("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eH4","dyo",()=>A.v("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eH9","dys",()=>A.v("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eHg","cZZ",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eHa","dyt",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eH6","dyq",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eH2","dyn",()=>A.v(y.a))
w($,"eHh","cPW",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eH0","dyl",()=>A.v("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eHs","dyH",()=>C.c.aU(C.b.bW("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bT7()).is(0))
w($,"eHo","dyD",()=>A.v("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eHn","dyC",()=>A.v("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eHu","dyJ",()=>A.v("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eHr","dyG",()=>A.v("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eHq","dyF",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eHp","dyE",()=>A.v("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eHt","dyI",()=>A.v("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eI5","dzk",()=>A.v("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eKf","dBl",()=>A.v("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eHR","dz5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIB","dzO",()=>A.v("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eL3","dC7",()=>A.v("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eI2","dzh",()=>A.v("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eIY","dA8",()=>A.v("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eJx","dAF",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eKr","dBw",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eKq","dBv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eHL","dz_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eIM","dzY",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eLb","dCf",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eKT","dBY",()=>A.v("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eIg","dzu",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eI6","dzl",()=>A.v("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eJc","d_5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eKc","dBi",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLe","dCi",()=>A.v("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eKg","dBm",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJj","dAs",()=>A.v("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eLq","dCu",()=>A.v("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eL5","dC9",()=>A.v("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJM","dAS",()=>A.v("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eIa","dzp",()=>A.v("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eId","dzs",()=>A.v("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eIC","dzP",()=>A.v("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eKP","dBU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eKo","dBt",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eKp","dBu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eIo","dzC",()=>A.v("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eJu","dAD",()=>A.v("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eJ1","dAc",()=>A.v("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eIu","dzI",()=>A.v("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eKu","dBz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eK3","dB9",()=>A.v("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eLr","dCv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eLp","dCt",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eIj","dzx",()=>A.v("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eJ4","dAf",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eL0","dC4",()=>A.v("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eJq","dAz",()=>A.v("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eIm","dzA",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eHE","dyT",()=>A.v("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eI3","dzi",()=>A.v("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIO","dA_",()=>A.v("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eKG","dBL",()=>A.v(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eKB","dBG",()=>A.v("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eIq","dzE",()=>A.v("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eJe","dAn",()=>A.v("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eLn","dCr",()=>A.v("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eHI","dyX",()=>A.v("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eKd","dBj",()=>A.v("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eJD","dAK",()=>A.v("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eJ8","dAj",()=>A.v("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eHU","dz8",()=>A.v("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eKH","dBM",()=>A.v("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eJG","dAN",()=>A.v("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eLi","dCm",()=>A.v("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eJl","dAu",()=>A.v("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJi","dAr",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eKX","dC1",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eLu","dCy",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eKb","dBh",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eJa","dAk",()=>A.v("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eIb","dzq",()=>A.v("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eJ_","dAa",()=>A.v("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eK0","dB6",()=>A.v("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eK7","dBd",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eKz","dBE",()=>A.v("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eIx","dzK",()=>A.v("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eJB","dAJ",()=>A.v("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eIX","dA7",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eKW","dC0",()=>A.v("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eLm","dCq",()=>A.v("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eLl","dCp",()=>A.v("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eHS","dz6",()=>A.v("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eJ5","dAg",()=>A.v("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eJd","dAm",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.v("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eJ2","dAd",()=>A.v("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eJ0","dAb",()=>A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eJv","d_6",()=>B.c([A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.v("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.v("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.v("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.v("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.v("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.v("\\b\\d (?:nil|to nothing|all)\\W*$"),A.v("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.v("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.v("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.v("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.v("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.v("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.v("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.v("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.v("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.v("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.v("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.v("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.v("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.v("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.v("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.v("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.v("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.v("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.v("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a6("G<cN>")))
w($,"eHZ","dzd",()=>B.c([A.v("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.v("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.v("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.v("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.v("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.v("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.v("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a6("G<cN>")))
w($,"eIZ","dA9",()=>A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eJQ","dAW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKa","dBg",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eLk","dCo",()=>A.v("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eK2","dB8",()=>A.v("\\b(?:each|per|a head|apiece)\\b"))
w($,"eIH","dzT",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJt","dAC",()=>A.v("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eHA","dyP",()=>A.v("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eJf","dAo",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eL1","dC5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eKh","dBn",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eLc","dCg",()=>A.v("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLw","dCA",()=>A.v("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eLv","dCz",()=>A.v("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eLo","dCs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eLs","dCw",()=>A.v("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKC","dBH",()=>A.v("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eKM","dBR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eIT","dA3",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eKD","dBI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eIF","d_2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eIA","dzN",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eI9","dzo",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eJo","dAx",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKO","dBT",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLd","dCh",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKZ","dC2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eLh","dCl",()=>A.v("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eIh","dzv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eIe","dzt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLj","dCn",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eHx","dyM",()=>A.v("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eJm","dAv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJn","dAw",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eKQ","dBV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eJk","dAt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eHB","dyQ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eKL","dBQ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eJS","dAY",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eKk","d_9",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKi","dBo",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eKE","dBJ",()=>A.v("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eK8","dBe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eKe","dBk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eKU","dBZ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eJs","dAB",()=>A.v("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eJO","dAU",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eJL","dAR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eKl","dBq",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIt","dzH",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eK1","dB7",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHv","dyK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eHD","dyS",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJ3","dAe",()=>A.v("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eI4","dzj",()=>A.v("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eHH","dyW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eII","dzU",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eKv","dBA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIS","d_3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKY","d_a",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eHM","dz0",()=>A.v("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eHJ","dyY",()=>A.v("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eJ6","dAh",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eIv","d_1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eJw","dAE",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eHQ","dz4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eLa","dCe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eKV","dC_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eL9","dCd",()=>A.v("^(?:electric|gas|heating|power|energy)"))
w($,"eHC","dyR",()=>A.v("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIy","dzL",()=>A.v("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eJC","d_7",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLf","dCj",()=>A.v("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHN","dz1",()=>A.v("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eJy","dAG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eIs","dzG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eIw","dzJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eLg","dCk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eJA","dAI",()=>A.v("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eIU","dA4",()=>A.v("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eKs","dBx",()=>A.v("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eIi","dzw",()=>A.v("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eK5","dBb",()=>A.v("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eJJ","d_8",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eJb","dAl",()=>A.v("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eHz","dyO",()=>A.v("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eHG","dyV",()=>A.v("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eJT","dAZ",()=>A.v("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eIW","dA6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eHF","dyU",()=>A.v("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eIf","d_0",()=>A.v("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eKR","dBW",()=>A.v("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eHV","dz9",()=>A.v("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eI7","dzm",()=>A.v("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eI8","dzn",()=>A.v("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eK9","dBf",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eJY","dB3",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eJW","dB1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJN","dAT",()=>A.v("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eIE","dzR",()=>A.v("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIG","dzS",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eLt","dCx",()=>A.v("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eJz","dAH",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eKK","dBP",()=>A.v("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eHw","dyL",()=>A.v("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eJK","dAQ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eI1","dzg",()=>A.v("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eIc","dzr",()=>A.v("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eKF","dBK",()=>A.v("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eJR","dAX",()=>A.v("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eHy","dyN",()=>A.v("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJh","dAq",()=>A.v("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eKN","dBS",()=>A.v("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eL8","dCc",()=>A.v("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eJU","dB_",()=>A.v("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eIJ","dzV",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eKI","dBN",()=>A.v("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eHX","dzb",()=>A.v("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eIl","dzz",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eIn","dzB",()=>A.v("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eJp","dAy",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eKx","dBC",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eIN","dzZ",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eI_","dze",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIr","dzF",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eI0","dzf",()=>A.v("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eKw","dBB",()=>A.v("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eKm","dBr",()=>A.v("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eL4","dC8",()=>A.v("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eL7","dCb",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eJr","dAA",()=>A.v("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eJ9","d_4",()=>A.v("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eKj","dBp",()=>A.v("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eL_","dC3",()=>A.v("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eKn","dBs",()=>A.v("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHT","dz7",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eID","dzQ",()=>A.v("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIL","dzX",()=>A.v("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eJZ","dB4",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eJP","dAV",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eIk","dzy",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eKA","dBF",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eK4","dBa",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eK6","dBc",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eHW","dza",()=>A.v("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eIR","dA2",()=>A.v("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eJX","dB2",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eKy","dBD",()=>A.v("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIK","dzW",()=>A.v("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHY","dzc",()=>A.v("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKt","dBy",()=>A.v("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIP","dA0",()=>A.v("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eK_","dB5",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.e4s,D.elX,D.ef4,D.e72,D.e2y,D.e4A,D.ea0,D.er7,D.ef0,D.ehK,D.es5,D.eh2,D.ee2,D.e6F,D.egI,D.ee7,D.ebg,D.dXK,D.e5X,D.eip],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.d(A.v(q+o.a+"\\W*$"),o.b))}m.push(new B.d(A.v("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.v("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.v("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.d(A.v("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eKJ","dBO",()=>A.v("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eIz","dzM",()=>A.v("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eIQ","dA1",()=>A.v("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eJV","dB0",()=>A.v("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eJH","dAO",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eJI","dAP",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eJE","dAL",()=>A.v("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eIV","dA5",()=>A.v("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eL6","dCa",()=>A.v("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eKS","dBX",()=>A.v("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eHP","dz3",()=>A.v("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eJ7","dAi",()=>A.v("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eIp","dzD",()=>A.v("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eL2","dC6",()=>A.v("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eJg","dAp",()=>A.v("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eHK","dyZ",()=>A.v("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eHO","dz2",()=>A.v("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eJF","dAM",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eLH","dCK",()=>A.v("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eNd","d_j",()=>A.v("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eMh","dDh",()=>A.v("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eMy","d_e",()=>A.v("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eMo","d_d",()=>A.v("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eM0","cPX",()=>A.v("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eNj","dEa",()=>A.v("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eLY","dD_",()=>A.v("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eMC","dDA",()=>A.v("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eN2","dDY",()=>A.v("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eNl","dEc",()=>A.v("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eM7","d_c",()=>A.v("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eLy","dCC",()=>A.v("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eMO","dDK",()=>A.v("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eMe","dDe",()=>A.v("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eLZ","dD0",()=>A.v("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eMp","dDo",()=>A.v("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eN0","dDW",()=>A.v("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eMj","dDj",()=>A.v("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eME","d_f",()=>A.v("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eNe","dE6",()=>A.v("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eLL","dCO",()=>A.v("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eMc","dDc",()=>A.v("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eMU","dDQ",()=>A.v("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eLW","dCY",()=>A.v("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eNo","dEf",()=>A.v("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eLJ","dCM",()=>A.v("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMr","dDq",()=>A.v("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eLP","dCS",()=>A.v("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNq","dEh",()=>A.v("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eM6","dD7",()=>A.v("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eLX","dCZ",()=>A.v("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eMl","dDl",()=>A.v("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eNu","dEl",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eNt","dEk",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eMw","dDv",()=>A.v("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eMd","dDd",()=>A.v("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eM8","dD8",()=>A.v("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eNc","d_i",()=>A.v("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eMR","dDN",()=>A.v("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eMD","dDB",()=>A.v("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMf","dDf",()=>A.v("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eMZ","dDU",()=>A.v("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eM1","dD2",()=>A.v("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eNp","dEg",()=>A.v("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eMF","dDC",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eLD","dCH",()=>A.v("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eMn","dDn",()=>A.v("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eM4","dD5",()=>A.v("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eLN","dCQ",()=>A.v("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eMG","dDD",()=>A.v("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eLx","dCB",()=>A.v("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eNk","dEb",()=>A.v("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMQ","dDM",()=>A.v("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eMz","dDx",()=>A.v("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eMs","dDr",()=>A.v("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eN6","dE1",()=>A.v("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eNm","dEd",()=>A.v("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eNa","d_h",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eMv","dDu",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eLK","dCN",()=>A.v("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eLM","dCP",()=>A.v("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eN_","dDV",()=>A.v("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eMM","dDI",()=>A.v("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eML","dDH",()=>A.v("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eM5","dD6",()=>A.v("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eN3","dDZ",()=>B.c([A.v("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.v("\\d # (?:a|per) head\\W*$"),A.v("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.v("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.v("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.v("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.v("\\bfound .* in # my "),A.v("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.v("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.v("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.v("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.v("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.v("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.v("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bice # cream\\b|^\\W*paid # with \\d"),A.v("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:first|second|third) class # ticket\\b"),A.v("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.v("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.v("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.v("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.v("\\bless than # (?:usual|normal|before)\\W*$"),A.v("\\bblack # friday\\b"),A.v("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.v("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.v("^\\W*size \\d+ # [a-z]"),A.v("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.v("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.v("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.v("\\blast (?:night|week|weekend)'?s # [a-z]"),A.v("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.v("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.v("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.v("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.v("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.v("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bthe day after # tomorrow\\b"),A.v("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category for # (?:it|that|this|them)\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.v("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.v("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.v("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.v("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.v("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.v("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.v("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.v("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.v("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.v("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.v("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.v("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.v("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.v("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.v("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.v("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.v("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.v("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.v("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.v("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.v("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.v("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.v("^\\W*half (?:of )?(?:the )?# "),A.v("\\bcategory for # (?:it|that)\\W*$"),A.v("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.v("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.v("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.v("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a6("G<cN>")))
w($,"eMK","dDG",()=>A.v("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eM3","dD4",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eN9","dE4",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMb","dDb",()=>A.v("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eN4","dE_",()=>A.v("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eMx","dDw",()=>A.v("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eNn","dEe",()=>A.v("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eLV","dCX",()=>A.v("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eLI","dCL",()=>A.v("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eM2","dD3",()=>A.v("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eMH","dDE",()=>A.v("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eNb","dE5",()=>A.v("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eM9","dD9",()=>A.v("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eMa","dDa",()=>A.v("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eLO","dCR",()=>A.v("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMg","dDg",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eMN","dDJ",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eMB","dDz",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eMm","dDm",()=>A.v("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMk","dDk",()=>A.v("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMq","dDp",()=>A.v("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eNg","dE8",()=>A.v("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eN5","dE0",()=>A.v("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eLC","dCG",()=>A.v("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eMX","d_g",()=>A.v("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eN1","dDX",()=>A.v("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eLF","dCI",()=>A.v("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eMV","dDR",()=>A.v("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eLU","a2b",()=>B.b("\\d",!0,!1))
w($,"eNh","dE9",()=>A.v("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eLQ","dCT",()=>A.v("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eLE","d_b",()=>A.v("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMu","dDt",()=>A.v("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eNi","d_k",()=>A.v("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eLB","dCF",()=>A.v("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eN8","dE3",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eN7","dE2",()=>A.v("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eLG","dCJ",()=>A.v("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eMP","dDL",()=>A.v("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eMJ","cPY",()=>A.v("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eLT","dCW",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eMW","dDS",()=>A.v("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eLA","dCE",()=>A.v("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eLz","dCD",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eMY","dDT",()=>A.v("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eNf","dE7",()=>A.v("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eMI","dDF",()=>A.v("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eMt","dDs",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eM_","dD1",()=>A.v("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eNs","dEj",()=>A.v("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eNr","dEi",()=>A.v("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eLR","dCU",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eLS","dCV",()=>A.v("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eMT","dDP",()=>A.v("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eMi","dDi",()=>A.v("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eMA","dDy",()=>A.v("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eMS","dDO",()=>A.v("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eO_","awL",()=>A.v("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eOb","dET",()=>A.v("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eO3","dEM",()=>A.v("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eNZ","dEI",()=>A.v("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eO1","dEK",()=>A.v("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eO4","dEN",()=>A.v("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eO5","dEO",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eOa","dES",()=>A.v("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eO9","dER",()=>A.v("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eO6","dEP",()=>A.v("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eO2","dEL",()=>A.v("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eOc","dEU",()=>A.v("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eO7","d_n",()=>A.v("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eO8","dEQ",()=>A.v("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eO0","dEJ",()=>A.v("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"eiG","pI",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"ejF","awg",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"ejx","dfq",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"ej3","df2",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"ejG","dfw",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"ejs","dfl",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"eiT","deT",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"ejw","dfp",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"eiR","cXv",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"ejj","dff",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"ejn","dfi",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"ej5","df4",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"ej0","df_",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"ej6","df5",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"eiO","deR",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"eiQ","deS",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"eji","dfe",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"eiW","deW",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"ej7","cXx",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"ejv","dfo",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"ejl","a1O",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"ejz","dfr",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"ejg","dfc",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"ejA","dfs",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"ejp","dfj",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"ejm","dfh",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"eiP","cXu",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"eiX","deX",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"eiU","deU",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"eiH","cP7",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"ejC","dfu",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"eiE","deL",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"ej_","deZ",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"ejE","dfv",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"ej2","df1",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"ej1","df0",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"ejB","dft",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eiD","cXs",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"ejd","cP8",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"ejc","dfa",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cP8().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"ejb","df9",()=>B.b($.cP8().a+"\\W*$",!1,!1))
w($,"ejt","dfm",()=>A.v("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"eiZ","deY",()=>A.v("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"ejy","cXA",()=>A.v("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ej8","df6",()=>A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"eiI","deN",()=>A.v("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"ejo","cXy",()=>A.v("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"ejD","cPa",()=>A.v("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"eju","dfn",()=>A.v("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"ejq","dfk",()=>A.v("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"ejh","dfd",()=>A.v("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"eiV","deV",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eiF","deM",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ej9","df7",()=>A.v("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ejf","dfb",()=>A.v("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"eje","cP9",()=>A.v("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"eiY","cXw",()=>A.v("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"eja","df8",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"eiJ","deO",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"ejk","dfg",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"eiM","cXt",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"eiL","deP",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"eiS","l4",()=>B.b("\\d",!0,!1))
w($,"eiK","awf",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"eiN","deQ",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"ej4","df3",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"ejr","cXz",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eVQ","a2f",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eQu","cQ2",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"eYn","dND",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"f38","EJ",()=>new A.cxG().$0())
w($,"f35","dSw",()=>{var v=$.EJ().gcj()
return v.cf(v,0,new A.cxy(),x.S)})
w($,"f36","dSx",()=>{var v,u,t=B.D(B.a6("cN"),x.N)
for(v=D.dAZ.gdv(),v=v.gH(v);v.k();){u=v.gu()
t.p(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"f32","dSu",()=>H.cVV("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"f33","iV",()=>H.cVV("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"f34","dSv",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"f37","dSy",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"f3a","d0I",()=>{var v,u="kr",t=x.N
t=B.iv($.d0k(),t,t)
t.p(0,"us$","USD")
t.p(0,"bucks","dollar")
t.p(0,"us dollars","USD")
t.p(0,"francs","CHF")
t.p(0,"swiss francs","CHF")
t.p(0,"kroner",u)
t.p(0,"kronor",u)
t.p(0,"krona",u)
t.p(0,"krone",u)
t.p(0,"koruna","CZK")
t.p(0,"rupee","INR")
t.p(0,"rupees","INR")
t.p(0,"shekels","ILS")
t.p(0,"liras","TRY")
t.p(0,"quid","GBP")
t.p(0,"british pounds","GBP")
t.p(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.dx("USD",B.c(["american"],v),F.e7,C.bh))
t.C(0,E.dx("AUD",B.c(["australian","aussie"],v),F.e7,C.bh))
t.C(0,E.dx("CAD",B.c(["canadian"],v),F.e7,C.bh))
t.C(0,E.dx("HKD",B.c(["hong kong"],v),F.e7,C.bh))
t.C(0,E.dx("NZD",B.c(["new zealand","kiwi"],v),F.e7,C.bh))
t.C(0,E.dx("SGD",B.c(["singapore"],v),F.e7,C.bh))
t.C(0,E.dx("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bh))
t.C(0,E.dx("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bh))
t.C(0,E.dx("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bh))
t.C(0,E.dx("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bh))
t.C(0,E.dx("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bh))
t.C(0,E.dx("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bh))
t.C(0,E.dx("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bh))
t.C(0,E.dx("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bh))
t.C(0,E.dx("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bh))
t.C(0,E.dx("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bh))
t.C(0,E.dx("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bh))
t.C(0,E.dx("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bh))
t.C(0,E.dx("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bh))
t.C(0,E.dx("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bh))
t.C(0,E.dx("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bh))
t.C(0,E.dx("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bh))
t.C(0,E.dx("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bh))
t.C(0,E.dx("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bh))
t.C(0,E.dx("THB",B.c(["thai"],v),B.c(["baht"],v),C.bh))
t.C(0,E.dx("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bh))
t.C(0,E.dx("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bh))
t.p(0,"euro","EUR")
t.p(0,"euros","EUR")
t.p(0,"\u20ac","EUR")
return t})})()};
(a=>{a["tJgjCpDrtc/jl7W90KtJyLyNbkc="]=a.current})($__dart_deferred_initializers__);