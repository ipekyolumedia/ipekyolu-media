(()=>{var z_=Object.defineProperty;var H_=(r,e,t)=>e in r?z_(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Ce=(r,e,t)=>H_(r,typeof e!="symbol"?e+"":e,t);function fr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Up(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Ki={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},to={duration:.5,overwrite:!1,delay:0},Wh,gi,zt,yn=1e8,Tt=1/yn,Uh=Math.PI*2,G_=Uh/4,V_=0,Op=Math.sqrt,W_=Math.cos,X_=Math.sin,ci=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},mr=function(e){return typeof e=="number"},Vl=function(e){return typeof e>"u"},qn=function(e){return typeof e=="object"},qi=function(e){return e!==!1},Xh=function(){return typeof window<"u"},kl=function(e){return Kt(e)||ci(e)},Fp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},wi=Array.isArray,Y_=/random\([^)]+\)/g,q_=/,\s*/g,Rp=/(?:-?\.?\d|\.)+/gi,Yh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ch=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,qh=/[+-]=-?[.\d]+/,K_=/[^,'"\[\]\s]+/gi,Z_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Gt,Xn,Oh,Kh,nn={},Ul={},Bp,zp=function(e){return(Ul=Zs(e,nn))&&Ti},Wl=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},io=function(e,t){return!t&&console.warn(e)},Hp=function(e,t){return e&&(nn[e]=t)&&Ul&&(Ul[e]=t)||nn},no=function(){return 0},J_={suppressEvents:!0,isStart:!0,kill:!1},Ll={suppressEvents:!0,kill:!1},$_={suppressEvents:!0},Zh={},Or=[],Fh={},Gp,Xi={},Ph={},Cp=30,Dl=[],Jh="",$h=function(e){var t=e[0],i,n;if(qn(t)||Kt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Dl.length;n--&&!Dl[n].targetTest(t););i=Dl[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new td(e[n],i)))||e.splice(n,1);return e},Fr=function(e){return e._gsap||$h(xn(e))[0]._gsap},Qh=function(e,t,i){return(i=e[t])&&Kt(i)?e[t]():Vl(i)&&e.getAttribute&&e.getAttribute(t)||i},Ni=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},Ht=function(e){return Math.round(e*1e7)/1e7||0},_s=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},Q_=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},Ol=function(){var e=Or.length,t=Or.slice(0),i,n;for(Fh={},Or.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},jh=function(e){return!!(e._initted||e._startAt||e.add)},Vp=function(e,t,i,n){Or.length&&!gi&&Ol(),e.render(t,i,n||!!(gi&&t<0&&jh(e))),Or.length&&!gi&&Ol()},Wp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(K_).length<2?t:ci(e)?e.trim():e},Xp=function(e){return e},rn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},j_=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Zs=function(e,t){for(var i in t)e[i]=t[i];return e},Pp=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=qn(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},Fl=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},Qa=function(e){var t=e.parent||Gt,i=e.keyframes?j_(wi(e.keyframes)):rn;if(qi(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},ey=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},Yp=function(e,t,i,n,s){i===void 0&&(i="_first"),n===void 0&&(n="_last");var a=e[n],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=a,t.parent=t._dp=e,t},Xl=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[n]===t&&(e[n]=s),t._next=t._prev=t.parent=null},Br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},fs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},ty=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Bh=function(e,t,i,n){return e._startAt&&(gi?e._startAt.revert(Ll):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},iy=function r(e){return!e||e._ts&&r(e.parent)},Ip=function(e){return e._repeat?Js(e._tTime,e=e.duration()+e._rDelay)*e:0},Js=function(e,t){var i=Math.floor(e=Ht(e/t));return e&&i===e?i-1:i},Bl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Yl=function(e){return e._end=Ht(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},ql=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ht(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Yl(e),i._dirty||fs(i,e)),e},qp=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Bl(e.rawTime(),t),(!t._dur||oo(0,t.totalDuration(),i)-t._tTime>Tt)&&t.render(i,!0)),fs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Tt}},Yn=function(e,t,i,n){return t.parent&&Br(t),t._start=Ht((mr(i)?i:!i&&zl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Gt?_n(e,i,t):e._time)+t._delay),t._end=Ht(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Yp(e,t,"_first","_last",e._sort?"_start":0),zl(t)||(e._recent=t),n||qp(e,t),e._ts<0&&ql(e,e._tTime),e},Kp=function(e,t){return(nn.ScrollTrigger||Wl("scrollTrigger",t))&&nn.ScrollTrigger.create(t,e)},Zp=function(e,t,i,n,s){if(rd(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!gi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Gp!==Yi.frame)return Or.push(e),e._lazy=[s,n],1},ny=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},zl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},ry=function(e,t,i,n){var s=e.ratio,a=t<0||!t&&(!e._start&&ny(e)&&!(!e._initted&&zl(e))||(e._ts<0||e._dp._ts<0)&&!zl(e))?0:1,o=e._rDelay,l=0,c,u,f;if(o&&e._repeat&&(l=oo(0,e._tDur,t),u=Js(l,o),e._yoyo&&u&1&&(a=1-a),u!==Js(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||gi||n||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&Zp(e,t,n,i,l))return;for(f=e._zTime,e._zTime=t||(i?Tt:0),i||(i=t&&!f),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Bh(e,t,i,!0),e._onUpdate&&!i&&tn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&tn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Br(e,1),!i&&!gi&&(tn(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},sy=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},$s=function(e,t,i,n){var s=e._repeat,a=Ht(t)||0,o=e._tTime/e._tDur;return o&&!n&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Ht(a*(s+1)+e._rDelay*s):a,o>0&&!n&&ql(e,e._tTime=e._tDur*o),e.parent&&Yl(e),i||fs(e.parent,e),e},kp=function(e){return e instanceof Mi?fs(e):$s(e,e._dur)},ay={_start:0,endTime:no,totalDuration:no},_n=function r(e,t,i){var n=e.labels,s=e._recent||ay,a=e.duration()>=yn?s.endTime(!1):e._dur,o,l,c;return ci(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(t in n||(n[t]=a),n[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&i&&(l=l/100*(wi(i)?i[0]:i).totalDuration()),o>1?r(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},ja=function(e,t,i){var n=mr(t[1]),s=(n?2:1)+(e<2?0:1),a=t[s],o,l;if(n&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=qi(l.vars.inherit)&&l.parent;a.immediateRender=qi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new jt(t[0],a,t[s+1])},zr=function(e,t){return e||e===0?t(e):t},oo=function(e,t,i){return i<e?e:i>t?t:i},_i=function(e,t){return!ci(e)||!(t=Z_.exec(e))?"":t[1]},oy=function(e,t,i){return zr(i,function(n){return oo(e,t,n)})},zh=[].slice,Jp=function(e,t){return e&&qn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&qn(e[0]))&&!e.nodeType&&e!==Xn},ly=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var s;return ci(n)&&!t||Jp(n,1)?(s=i).push.apply(s,xn(n)):i.push(n)})||i},xn=function(e,t,i){return zt&&!t&&zt.selector?zt.selector(e):ci(e)&&!i&&(Oh||!Qs())?zh.call((t||Kh).querySelectorAll(e),0):wi(e)?ly(e,i):Jp(e)?zh.call(e,0):e?[e]:[]},Hh=function(e){return e=xn(e)[0]||io("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return xn(t,i.querySelectorAll?i:i===e?io("Invalid scope")||Kh.createElement("div"):e)}},$p=function(e){return e.sort(function(){return .5-Math.random()})},Qp=function(e){if(Kt(e))return e;var t=qn(e)?e:{each:e},i=ps(t.ease),n=t.from||0,s=parseFloat(t.base)||0,a={},o=n>0&&n<1,l=isNaN(n)||o,c=t.axis,u=n,f=n;return ci(n)?u=f={center:.5,edges:.5,end:1}[n]||0:!o&&l&&(u=n[0],f=n[1]),function(d,h,g){var y=(g||t).length,p=a[y],_,x,E,v,T,S,m,w,P;if(!p){if(P=t.grid==="auto"?0:(t.grid||[1,yn])[1],!P){for(m=-yn;m<(m=g[P++].getBoundingClientRect().left)&&P<y;);P<y&&P--}for(p=a[y]=[],_=l?Math.min(P,y)*u-.5:n%P,x=P===yn?0:l?y*f/P-.5:n/P|0,m=0,w=yn,S=0;S<y;S++)E=S%P-_,v=x-(S/P|0),p[S]=T=c?Math.abs(c==="y"?v:E):Op(E*E+v*v),T>m&&(m=T),T<w&&(w=T);n==="random"&&$p(p),p.max=m-w,p.min=w,p.v=y=(parseFloat(t.amount)||parseFloat(t.each)*(P>y?y-1:c?c==="y"?y/P:P:Math.max(P,y/P))||0)*(n==="edges"?-1:1),p.b=y<0?s-y:s,p.u=_i(t.amount||t.each)||0,i=i&&y<0?Sy(i):i}return y=(p[d]-p.min)/p.max||0,Ht(p.b+(i?i(y):y)*p.v)+p.u}},Gh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Ht(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(mr(i)?0:_i(i))}},jp=function(e,t){var i=wi(e),n,s;return!i&&qn(e)&&(n=i=e.radius||yn,e.values?(e=xn(e.values),(s=!mr(e[0]))&&(n*=n)):e=Gh(e.increment)),zr(t,i?Kt(e)?function(a){return s=e(a),Math.abs(s-a)<=n?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=yn,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-o,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-o),d<c&&(c=d,u=f);return u=!n||c<=n?e[u]:a,s||u===a||mr(a)?u:u+_i(a)}:Gh(e))},em=function(e,t,i,n){return zr(wi(e)?!t:i===!0?!!(i=0):!n,function(){return wi(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},cy=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(s,a){return a(s)},n)}},uy=function(e,t){return function(i){return e(parseFloat(i))+(t||_i(i))}},hy=function(e,t,i){return im(e,t,0,1,i)},tm=function(e,t,i){return zr(i,function(n){return e[~~t(n)]})},dy=function r(e,t,i){var n=t-e;return wi(e)?tm(e,r(0,e.length),t):zr(i,function(s){return(n+(s-e)%n)%n+e})},fy=function r(e,t,i){var n=t-e,s=n*2;return wi(e)?tm(e,r(0,e.length-1),t):zr(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>n?s-a:a)})},js=function(e){return e.replace(Y_,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(q_);return em(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},im=function(e,t,i,n,s){var a=t-e,o=n-i;return zr(s,function(l){return i+((l-e)/a*o||0)})},py=function r(e,t,i,n){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=ci(e),o={},l,c,u,f,d;if(i===!0&&(n=1)&&(i=null),a)e={p:e},t={p:t};else if(wi(e)&&!wi(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(r(e[c-1],e[c]));f--,s=function(g){g*=f;var y=Math.min(d,~~g);return u[y](g-y)},i=t}else n||(e=Zs(wi(e)?[]:{},e));if(!u){for(l in t)id.call(o,e,l,"get",t[l]);s=function(g){return od(g,o)||(a?e.p:e)}}}return zr(i,s)},Lp=function(e,t,i){var n=e.labels,s=yn,a,o,l;for(a in n)o=n[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},tn=function(e,t,i){var n=e.vars,s=n[t],a=zt,o=e._ctx,l,c,u;if(s)return l=n[t+"Params"],c=n.callbackScope||e,i&&Or.length&&Ol(),o&&(zt=o),u=l?s.apply(c,l):s.call(c),zt=a,u},Ja=function(e){return Br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gi),e.progress()<1&&tn(e,"onInterrupt"),e},Ks,nm=[],rm=function(e){if(e)if(e=!e.name&&e.default||e,Xh()||e.headless){var t=e.name,i=Kt(e),n=t&&!i&&e.init?function(){this._props=[]}:e,s={init:no,render:od,add:id,kill:Iy,modifier:Py,rawVars:0},a={targetTest:0,get:0,getSetter:Kl,aliases:{},register:0};if(Qs(),e!==n){if(Xi[t])return;rn(n,rn(Fl(e,s),a)),Zs(n.prototype,Zs(s,Fl(e,a))),Xi[n.prop=t]=n,e.targetTest&&(Dl.push(n),Zh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Hp(t,n),e.register&&e.register(Ti,n,Ui)}else nm.push(e)},Ct=255,$a={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},Ih=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ct+.5|0},sm=function(e,t,i){var n=e?mr(e)?[e>>16,e>>8&Ct,e&Ct]:0:$a.black,s,a,o,l,c,u,f,d,h,g;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),$a[e])n=$a[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Ct,n&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(n=g=e.match(Rp),!t)l=+n[0]%360/360,c=+n[1]/100,u=+n[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,n.length>3&&(n[3]*=1),n[0]=Ih(l+1/3,s,a),n[1]=Ih(l,s,a),n[2]=Ih(l-1/3,s,a);else if(~e.indexOf("="))return n=e.match(Yh),i&&n.length<4&&(n[3]=1),n}else n=e.match(Rp)||$a.transparent;n=n.map(Number)}return t&&!g&&(s=n[0]/Ct,a=n[1]/Ct,o=n[2]/Ct,f=Math.max(s,a,o),d=Math.min(s,a,o),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(a-o)/h+(a<o?6:0):f===a?(o-s)/h+2:(s-a)/h+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},am=function(e){var t=[],i=[],n=-1;return e.split(pr).forEach(function(s){var a=s.match(gs)||[];t.push.apply(t,a),i.push(n+=a.length+1)}),t.c=i,t},Dp=function(e,t,i){var n="",s=(e+n).match(pr),a=t?"hsla(":"rgba(",o=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=sm(d,t,1))&&a+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=am(e),l=i.c,l.join(n)!==u.c.join(n)))for(c=e.replace(pr,"1").split(gs),f=c.length-1;o<f;o++)n+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(pr),f=c.length-1;o<f;o++)n+=c[o]+s[o];return n+c[f]},pr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in $a)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),my=/hsl[a]?\(/,ed=function(e){var t=e.join(" "),i;if(pr.lastIndex=0,pr.test(t))return i=my.test(t),e[1]=Dp(e[1],i),e[0]=Dp(e[0],i,am(e[1])),!0},ro,Yi=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,s=1e3/240,a=s,o=[],l,c,u,f,d,h,g=function y(p){var _=r()-n,x=p===!0,E,v,T,S;if((_>e||_<0)&&(i+=_-t),n+=_,T=n-i,E=T-a,(E>0||x)&&(S=++f.frame,d=T-f.time*1e3,f.time=T=T/1e3,a+=E+(E>=s?0:s-E),v=1),x||(l=c(y)),v)for(h=0;h<o.length;h++)o[h](T,d,S,p)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Bp&&(!Oh&&Xh()&&(Xn=Oh=window,Kh=Xn.document||{},nn.gsap=Ti,(Xn.gsapVersions||(Xn.gsapVersions=[])).push(Ti.version),zp(Ul||Xn.GreenSockGlobals||!Xn.gsap&&Xn||{}),nm.forEach(rm)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,a-f.time*1e3+1|0)},ro=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ro=0,c=no},lagSmoothing:function(p,_){e=p||1/0,t=Math.min(_||33,e)},fps:function(p){s=1e3/(p||240),a=f.time*1e3+s},add:function(p,_,x){var E=_?function(v,T,S,m){p(v,T,S,m),f.remove(E)}:p;return f.remove(p),o[x?"unshift":"push"](E),Qs(),E},remove:function(p,_){~(_=o.indexOf(p))&&o.splice(_,1)&&h>=_&&h--},_listeners:o},f})(),Qs=function(){return!ro&&Yi.wake()},ft={},gy=/^[\d.\-M][\d.\-,\s]/,_y=/["']/g,yy=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[n]=isNaN(c)?c.replace(_y,"").trim():+c,n=l.substr(o+1).trim();return t},xy=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},vy=function(e){var t=(e+"").split("("),i=ft[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[yy(t[1])]:xy(e).split(",").map(Wp)):ft._CE&&gy.test(e)?ft._CE("",e):i},Sy=function(e){return function(t){return 1-e(1-t)}},ps=function(e,t){return e&&(Kt(e)?e:ft[e]||vy(e))||t},ys=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:n},a;return Ni(e,function(o){ft[o]=nn[o]=s,ft[a=o.toLowerCase()]=i;for(var l in s)ft[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ft[o+"."+l]=s[l]}),s},om=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},kh=function r(e,t,i){var n=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/Uh*(Math.asin(1/n)||0),o=function(u){return u===1?1:n*Math.pow(2,-10*u)*X_((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:om(o);return s=Uh/s,l.config=function(c,u){return r(e,c,u)},l},Lh=function r(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},n=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:om(i);return n.config=function(s){return r(e,s)},n};Ni("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;ys(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});ft.Linear.easeNone=ft.none=ft.Linear.easeIn;ys("Elastic",kh("in"),kh("out"),kh());(function(r,e){var t=1/e,i=2*t,n=2.5*t,s=function(o){return o<t?r*o*o:o<i?r*Math.pow(o-1.5/e,2)+.75:o<n?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};ys("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);ys("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});ys("Circ",function(r){return-(Op(1-r*r)-1)});ys("Sine",function(r){return r===1?1:-W_(r*G_)+1});ys("Back",Lh("in"),Lh("out"),Lh());ft.SteppedEase=ft.steps=nn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),s=t?1:0,a=1-Tt;return function(o){return((n*oo(0,a,o)|0)+s)*i}}};to.ease=ft["quad.out"];Ni("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Jh+=r+","+r+"Params,"});var td=function(e,t){this.id=V_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Qh,this.set=t?t.getSetter:Kl},so=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,$s(this,+t.duration,1,1),this.data=t.data,zt&&(this._ctx=zt,zt.data.push(this)),ro||Yi.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,$s(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(Qs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ql(this,i),!s._dp||s.parent||qp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Yn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Vp(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Ip(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Ip(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?Js(this._tTime,s)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Bl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Tt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(oo(-Math.abs(this._delay),o,s),n!==!1),Yl(this),ty(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Qs(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Tt,a;if(s)for(this._tTime-=Tt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=n+Tt){s=!1;break}a=a._next}this.totalTime(n,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Ht(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Yn(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(qi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Bl(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=$_);var n=gi;return gi=i,jh(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),gi=n,this},e.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,kp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,kp(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(_n(this,i),qi(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,qi(n)),this._dur||(this._zTime=-Tt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-Tt)},e.eventCallback=function(i,n,s){var a=this.vars;return arguments.length>1?(n?(a[i]=n,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete a[i],this):a[i]},e.then=function(i){var n=this,s=n._prom;return new Promise(function(a){var o=Kt(i)?i:Xp,l=function(){var u=n.then;n.then=null,s&&s(),Kt(o)&&(o=o(n))&&(o.then||o===n)&&(n.then=u),a(o),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Ja(this)},r})();rn(so.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Mi=(function(r){Up(e,r);function e(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=qi(i.sortChildren),Gt&&Yn(i.parent||Gt,fr(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Kp(fr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(n,s,a){return ja(0,arguments,this),this},t.from=function(n,s,a){return ja(1,arguments,this),this},t.fromTo=function(n,s,a,o){return ja(2,arguments,this),this},t.set=function(n,s,a){return s.duration=0,s.parent=this,Qa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new jt(n,s,_n(this,a),1),this},t.call=function(n,s,a){return Yn(this,jt.delayedCall(0,n,s),a)},t.staggerTo=function(n,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new jt(n,a,_n(this,l)),this},t.staggerFrom=function(n,s,a,o,l,c,u){return a.runBackwards=1,Qa(a).immediateRender=qi(a.immediateRender),this.staggerTo(n,s,a,o,l,c,u)},t.staggerFromTo=function(n,s,a,o,l,c,u,f){return o.startAt=a,Qa(o).immediateRender=qi(o.immediateRender),this.staggerTo(n,s,o,l,c,u,f)},t.render=function(n,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=n<=0?0:Ht(n),f=this._zTime<0!=n<0&&(this._initted||!c),d,h,g,y,p,_,x,E,v,T,S,m;if(this!==Gt&&u>l&&n>=0&&(u=l),u!==this._tTime||a||f){if(o!==this._time&&c&&(u+=this._time-o,n+=this._time-o),d=u,v=this._start,E=this._ts,_=!E,f&&(c||(o=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(S=this._yoyo,p=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(p*100+n,s,a);if(d=Ht(u%p),u===l?(y=this._repeat,d=c):(T=Ht(u/p),y=~~T,y&&y===T&&(d=c,y--),d>c&&(d=c)),T=Js(this._tTime,p),!o&&this._tTime&&T!==y&&this._tTime-T*p-this._dur<=0&&(T=y),S&&y&1&&(d=c-d,m=1),y!==T&&!this._lock){var w=S&&T&1,P=w===(S&&y&1);if(y<T&&(w=!w),o=w?0:u%c?c:u,this._lock=1,this.render(o||(m?0:Ht(y*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&tn(this,"onRepeat"),this.vars.repeatRefresh&&!m&&(this.invalidate()._lock=1,T=y),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=w?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!m&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=sy(this,Ht(o),Ht(d)),x&&(u-=d-(d=x._start))),this._tTime=u,this._time=d,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,o=0),!o&&u&&c&&!s&&!T&&(tn(this,"onStart"),this._tTime!==u))return this;if(d>=o&&n>=0)for(h=this._first;h;){if(g=h._next,(h._act||d>=h._start)&&h._ts&&x!==h){if(h.parent!==this)return this.render(n,s,a);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,a),d!==this._time||!this._ts&&!_){x=0,g&&(u+=this._zTime=-Tt);break}}h=g}else{h=this._last;for(var A=n<0?n:d;h;){if(g=h._prev,(h._act||A<=h._end)&&h._ts&&x!==h){if(h.parent!==this)return this.render(n,s,a);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,a||gi&&jh(h)),d!==this._time||!this._ts&&!_){x=0,g&&(u+=this._zTime=A?-Tt:Tt);break}}h=g}}if(x&&!s&&(this.pause(),x.render(d>=o?0:-Tt)._zTime=d>=o?1:-1,this._ts))return this._start=v,Yl(this),this.render(n,s,a);this._onUpdate&&!s&&tn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(v===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Br(this,1),!s&&!(n<0&&!o)&&(u||o||!l)&&(tn(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,s){var a=this;if(mr(s)||(s=_n(this,s,n)),!(n instanceof so)){if(wi(n))return n.forEach(function(o){return a.add(o,s)}),this;if(ci(n))return this.addLabel(n,s);if(Kt(n))n=jt.delayedCall(0,n);else return this}return this!==n?Yn(this,n,s):this},t.getChildren=function(n,s,a,o){n===void 0&&(n=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-yn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof jt?s&&l.push(c):(a&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(n){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===n)return s[a]},t.remove=function(n){return ci(n)?this.removeLabel(n):Kt(n)?this.killTweensOf(n):(n.parent===this&&Xl(this,n),n===this._recent&&(this._recent=this._last),fs(this))},t.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ht(Yi.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},t.addLabel=function(n,s){return this.labels[n]=_n(this,s),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,s,a){var o=jt.delayedCall(0,s||no,a);return o.data="isPause",this._hasPause=1,Yn(this,o,_n(this,n))},t.removePause=function(n){var s=this._first;for(n=_n(this,n);s;)s._start===n&&s.data==="isPause"&&Br(s),s=s._next},t.killTweensOf=function(n,s,a){for(var o=this.getTweensOf(n,a),l=o.length;l--;)Ur!==o[l]&&o[l].kill(n,s);return this},t.getTweensOf=function(n,s){for(var a=[],o=xn(n),l=this._first,c=mr(s),u;l;)l instanceof jt?Q_(l._targets,o)&&(c?(!Ur||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(n,s){s=s||{};var a=this,o=_n(a,n),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,g=jt.to(a,rn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Tt,onStart:function(){if(a.pause(),!h){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&$s(g,p,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,f||[])}},s));return d?g.render(0):g},t.tweenFromTo=function(n,s,a){return this.tweenTo(s,rn({startAt:{time:_n(this,n)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),Lp(this,_n(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),Lp(this,_n(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(n,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(n=Ht(n);o;)o._start>=a&&(o._start+=n,o._end+=n),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=n);return fs(this)},t.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),fs(this)},t.totalDuration=function(n){var s=0,a=this,o=a._last,l=yn,c,u,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-n:n));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Yn(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=Ht(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;$s(a,a===Gt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(n){if(Gt._ts&&(Vp(Gt,Bl(n,Gt)),Gp=Yi.frame),Yi.frame>=Cp){Cp+=Ki.autoSleep||120;var s=Gt._first;if((!s||!s._ts)&&Ki.autoSleep&&Yi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Yi.sleep()}}},e})(so);rn(Mi.prototype,{_lock:0,_hasPause:0,_forcing:0});var by=function(e,t,i,n,s,a,o){var l=new Ui(this._pt,e,t,0,1,ad,null,s),c=0,u=0,f,d,h,g,y,p,_,x;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=js(n)),a&&(x=[i,n],a(x,e,t),i=x[0],n=x[1]),d=i.match(Ch)||[];f=Ch.exec(n);)g=f[0],y=n.substring(c,f.index),h?h=(h+1)%5:y.substr(-5)==="rgba("&&(h=1),g!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:y||u===1?y:",",s:p,c:g.charAt(1)==="="?_s(p,g)-p:parseFloat(g)-p,m:h&&h<4?Math.round:0},c=Ch.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=o,(qh.test(n)||_)&&(l.e=0),this._pt=l,l},id=function(e,t,i,n,s,a,o,l,c,u){Kt(n)&&(n=n(s||0,e,a));var f=e[t],d=i!=="get"?i:Kt(f)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Kt(f)?c?Ay:cm:sd,g;if(ci(n)&&(~n.indexOf("random(")&&(n=js(n)),n.charAt(1)==="="&&(g=_s(d,n)+(_i(d)||0),(g||g===0)&&(n=g))),!u||d!==n||Vh)return!isNaN(d*n)&&n!==""?(g=new Ui(this._pt,e,t,+d||0,n-(d||0),typeof f=="boolean"?Cy:um,0,h),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!f&&!(t in e)&&Wl(t,n),by.call(this,e,t,d,n,h,l||Ki.stringFilter,c))},My=function(e,t,i,n,s){if(Kt(e)&&(e=eo(e,s,t,i,n)),!qn(e)||e.style&&e.nodeType||wi(e)||Fp(e))return ci(e)?eo(e,s,t,i,n):e;var a={},o;for(o in e)a[o]=eo(e[o],s,t,i,n);return a},nd=function(e,t,i,n,s,a){var o,l,c,u;if(Xi[e]&&(o=new Xi[e]).init(s,o.rawVars?t[e]:My(t[e],n,s,a,i),i,n,a)!==!1&&(i._pt=l=new Ui(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Ks))for(c=i._ptLookup[i._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Ur,Vh,rd=function r(e,t,i){var n=e.vars,s=n.ease,a=n.startAt,o=n.immediateRender,l=n.lazy,c=n.onUpdate,u=n.runBackwards,f=n.yoyoEase,d=n.keyframes,h=n.autoRevert,g=e._dur,y=e._startAt,p=e._targets,_=e.parent,x=_&&_.data==="nested"?_.vars.targets:p,E=e._overwrite==="auto"&&!Wh,v=e.timeline,T=n.easeReverse||f,S,m,w,P,A,N,L,k,F,G,Y,U,K;if(v&&(!d||!s)&&(s="none"),e._ease=ps(s,to.ease),e._rEase=T&&(ps(T)||e._ease),e._from=!v&&!!n.runBackwards,e._from&&(e.ratio=1),!v||d&&!n.stagger){if(k=p[0]?Fr(p[0]).harness:0,U=k&&n[k.prop],S=Fl(n,Zh),y&&(y._zTime<0&&y.progress(1),t<0&&u&&o&&!h?y.render(-1,!0):y.revert(u&&g?Ll:J_),y._lazy=0),a){if(Br(e._startAt=jt.set(p,rn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!y&&qi(l),startAt:null,delay:0,onUpdate:c&&function(){return tn(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gi||!o&&!h)&&e._startAt.revert(Ll),o&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&g&&!y){if(t&&(o=!1),w=rn({overwrite:!1,data:"isFromStart",lazy:o&&!y&&qi(l),immediateRender:o,stagger:0,parent:_},S),U&&(w[k.prop]=U),Br(e._startAt=jt.set(p,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gi?e._startAt.revert(Ll):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&qi(l)||l&&!g,m=0;m<p.length;m++){if(A=p[m],L=A._gsap||$h(p)[m]._gsap,e._ptLookup[m]=G={},Fh[L.id]&&Or.length&&Ol(),Y=x===p?m:x.indexOf(A),k&&(F=new k).init(A,U||S,e,Y,x)!==!1&&(e._pt=P=new Ui(e._pt,A,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(V){G[V]=P}),F.priority&&(N=1)),!k||U)for(w in S)Xi[w]&&(F=nd(w,S,e,Y,A,x))?F.priority&&(N=1):G[w]=P=id.call(e,A,w,"get",S[w],Y,x,0,n.stringFilter);e._op&&e._op[m]&&e.kill(A,e._op[m]),E&&e._pt&&(Ur=e,Gt.killTweensOf(A,G,e.globalTime(t)),K=!e.parent,Ur=0),e._pt&&l&&(Fh[L.id]=1)}N&&ld(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!K,d&&t<=0&&v.render(yn,!0,!0)},wy=function(e,t,i,n,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Vh=1,e.vars[t]="+=0",rd(e,o),Vh=0,l?io(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(n||n===0)&&!s?n:u.s+(n||0)+a*u.c,u.c=i-u.s,f.e&&(f.e=Zt(i)+_i(f.e)),f.b&&(f.b=u.s+_i(f.b))},Ty=function(e,t){var i=e[0]?Fr(e[0]).harness:0,n=i&&i.aliases,s,a,o,l;if(!n)return t;s=Zs({},t);for(a in n)if(a in s)for(l=n[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},Ey=function(e,t,i,n){var s=t.ease||n||"power1.inOut",a,o;if(wi(t))o=i[e]||(i[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},eo=function(e,t,i,n,s){return Kt(e)?e.call(t,i,n,s):ci(e)&&~e.indexOf("random(")?js(e):e},Hl=Jh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",lm={};Ni(Hl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return lm[r]=1});Hl=Hl.split(",");var jt=(function(r){Up(e,r);function e(i,n,s,a){var o;typeof n=="number"&&(s.duration=n,n=s,s=null),o=r.call(this,a?n:Qa(n))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,g=l.keyframes,y=l.defaults,p=l.scrollTrigger,_=n.parent||Gt,x=(wi(i)||Fp(i)?mr(i[0]):"length"in n)?[i]:xn(i),E,v,T,S,m,w,P,A;if(o._targets=x.length?$h(x):io("GSAP target "+i+" not found. https://gsap.com",!Ki.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,g||d||kl(c)||kl(u)){n=o.vars;var N=n.easeReverse||n.yoyoEase;if(E=o.timeline=new Mi({data:"nested",defaults:y||{},targets:_&&_.data==="nested"?_.vars.targets:x}),E.kill(),E.parent=E._dp=fr(o),E._start=0,d||kl(c)||kl(u)){if(S=x.length,P=d&&Qp(d),qn(d))for(m in d)~Hl.indexOf(m)&&(A||(A={}),A[m]=d[m]);for(v=0;v<S;v++)T=Fl(n,lm),T.stagger=0,N&&(T.easeReverse=N),A&&Zs(T,A),w=x[v],T.duration=+eo(c,fr(o),v,w,x),T.delay=(+eo(u,fr(o),v,w,x)||0)-o._delay,!d&&S===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),E.to(w,T,P?P(v,w,x):0),E._ease=ft.none;E.duration()?c=u=0:o.timeline=0}else if(g){Qa(rn(E.vars.defaults,{ease:"none"})),E._ease=ps(g.ease||n.ease||"none");var L=0,k,F,G;if(wi(g))g.forEach(function(Y){return E.to(x,Y,">")}),E.duration();else{T={};for(m in g)m==="ease"||m==="easeEach"||Ey(m,g[m],T,g.easeEach);for(m in T)for(k=T[m].sort(function(Y,U){return Y.t-U.t}),L=0,v=0;v<k.length;v++)F=k[v],G={ease:F.e,duration:(F.t-(v?k[v-1].t:0))/100*c},G[m]=F.v,E.to(x,G,L),L+=G.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||o.duration(c=E.duration())}else o.timeline=0;return h===!0&&!Wh&&(Ur=fr(o),Gt.killTweensOf(x),Ur=0),Yn(_,fr(o),s),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(f||!c&&!g&&o._start===Ht(_._time)&&qi(f)&&iy(fr(o))&&_.data!=="nested")&&(o._tTime=-Tt,o.render(Math.max(0,-u)||0)),p&&Kp(fr(o),p),o}var t=e.prototype;return t.render=function(n,s,a){var o=this._time,l=this._tDur,c=this._dur,u=n<0,f=n>l-Tt&&!u?l:n<Tt?0:n,d,h,g,y,p,_,x,E;if(!c)ry(this,n,s,a);else if(f!==this._tTime||!n||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,E=this.timeline,this._repeat){if(y=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(y*100+n,s,a);if(d=Ht(f%y),f===l?(g=this._repeat,d=c):(p=Ht(f/y),g=~~p,g&&g===p?(d=c,g--):d>c&&(d=c)),_=this._yoyo&&g&1,_&&(d=c-d),p=Js(this._tTime,y),d===o&&!a&&this._initted&&g===p)return this._tTime=f,this;g!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==y&&this._initted&&(this._lock=a=1,this.render(Ht(y*g),!0).invalidate()._lock=0)}if(!this._initted){if(Zp(this,u?n:d,a,s,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(n,s,a)}if(this._rEase){var v=d<o;if(v!==this._inv){var T=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(v?-1:1)/T:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!p&&(tn(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(x,h.d),h=h._next;E&&E.render(n<0?n:E._dur*E._ease(d/this._dur),s,a)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(u&&Bh(this,n,s,a),tn(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&tn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Bh(this,n,!0,!0),(n||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Br(this,1),!s&&!(u&&!o)&&(f||o||_)&&(tn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,s,a,o,l){ro||Yi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||rd(this,c),u=this._ease(c/this._dur),wy(this,n,s,a,o,u,c,l)?this.resetTo(n,s,a,o,1):(ql(this,0),this.parent||Yp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ja(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gi),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,Ur&&Ur.vars.overwrite!==!0)._first||Ja(this),this.parent&&a!==this.timeline.totalDuration()&&$s(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=n?xn(n):o,c=this._ptLookup,u=this._pt,f,d,h,g,y,p,_;if((!s||s==="all")&&ey(o,l))return s==="all"&&(this._pt=0),Ja(this);for(f=this._op=this._op||[],s!=="all"&&(ci(s)&&(y={},Ni(s,function(x){return y[x]=1}),s=y),s=Ty(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],s==="all"?(f[_]=s,g=d,h={}):(h=f[_]=f[_]||{},g=s);for(y in g)p=d&&d[y],p&&((!("kill"in p.d)||p.d.kill(y)===!0)&&Xl(this,p,"_pt"),delete d[y]),h!=="all"&&(h[y]=1)}return this._initted&&!this._pt&&u&&Ja(this),this},e.to=function(n,s){return new e(n,s,arguments[2])},e.from=function(n,s){return ja(1,arguments)},e.delayedCall=function(n,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(n,s,a){return ja(2,arguments)},e.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(n,s)},e.killTweensOf=function(n,s,a){return Gt.killTweensOf(n,s,a)},e})(so);rn(jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ni("staggerTo,staggerFrom,staggerFromTo",function(r){jt[r]=function(){var e=new Mi,t=zh.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var sd=function(e,t,i){return e[t]=i},cm=function(e,t,i){return e[t](i)},Ay=function(e,t,i,n){return e[t](n.fp,i)},Ry=function(e,t,i){return e.setAttribute(t,i)},Kl=function(e,t){return Kt(e[t])?cm:Vl(e[t])&&e.setAttribute?Ry:sd},um=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Cy=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ad=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},od=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},Py=function(e,t,i,n){for(var s=this._pt,a;s;)a=s._next,s.p===n&&s.modifier(e,t,i),s=a},Iy=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Xl(this,t,"_pt"):t.dep||(i=1),t=n;return!i},ky=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},ld=function(e){for(var t=e._pt,i,n,s,a;t;){for(i=t._next,n=s;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:a)?t._prev._next=t:s=t,(t._next=n)?n._prev=t:a=t,t=i}e._pt=s},Ui=(function(){function r(t,i,n,s,a,o,l,c,u){this.t=i,this.s=s,this.c=a,this.p=n,this.r=o||um,this.d=l||this,this.set=c||sd,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=ky,this.m=i,this.mt=s,this.tween=n},r})();Ni(Jh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Zh[r]=1});nn.TweenMax=nn.TweenLite=jt;nn.TimelineLite=nn.TimelineMax=Mi;Gt=new Mi({sortChildren:!1,defaults:to,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ki.stringFilter=ed;var ms=[],Nl={},Ly=[],Np=0,Dy=0,Dh=function(e){return(Nl[e]||Ly).map(function(t){return t()})},ao=function(){var e=Date.now(),t=[];e-Np>2&&(Dh("matchMediaInit"),ms.forEach(function(i){var n=i.queries,s=i.conditions,a,o,l,c;for(o in n)a=Xn.matchMedia(n[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&t.push(i))}),Dh("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Np=e,Dh("matchMedia"))},hm=(function(){function r(t,i){this.selector=i&&Hh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Dy++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,s){Kt(i)&&(s=n,n=i,i=Kt);var a=this,o=function(){var c=zt,u=a.selector,f;return c&&c!==a&&c.data.push(a),s&&(a.selector=Hh(s)),zt=a,f=n.apply(a,arguments),Kt(f)&&a._r.push(f),zt=c,a.selector=u,a.isReverted=!1,f};return a.last=o,i===Kt?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var n=zt;zt=null,i(this),zt=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof jt&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var s=this;if(i?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Mi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof jt)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),n){for(var a=ms.length;a--;)ms[a].id===this.id&&ms.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(ao):o.removeEventListener("change",ao)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),Ny=(function(){function r(t){this.contexts=[],this.scope=t,zt&&zt.data.push(this)}var e=r.prototype;return e.add=function(i,n,s){qn(i)||(i={matches:i});var a=new hm(0,s||this.scope),o=a.conditions={},l,c,u;zt&&!a.selector&&(a.selector=zt.selector),this.contexts.push(a),n=a.add("onMatch",n),a.queries=i;for(c in i)c==="all"?u=1:(l=Xn.matchMedia(i[c]),l&&(ms.indexOf(a)<0&&ms.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(ao):l.addEventListener("change",ao),(a._mqs||(a._mqs=[])).push(l)));return u&&n(a,function(f){return a.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),Gl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return rm(n)})},timeline:function(e){return new Mi(e)},getTweensOf:function(e,t){return Gt.getTweensOf(e,t)},getProperty:function(e,t,i,n){ci(e)&&(e=xn(e)[0]);var s=Fr(e||{}).get,a=i?Xp:Wp;return i==="native"&&(i=""),e&&(t?a((Xi[t]&&Xi[t].get||s)(e,t,i,n)):function(o,l,c){return a((Xi[o]&&Xi[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,i){if(e=xn(e),e.length>1){var n=e.map(function(u){return Ti.quickSetter(u,t,i)}),s=n.length;return function(u){for(var f=s;f--;)n[f](u)}}e=e[0]||{};var a=Xi[t],o=Fr(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var f=new a;Ks._pt=0,f.init(e,i?u+i:u,Ks,0,[e]),f.render(1,f),Ks._pt&&od(1,Ks)}:o.set(e,l);return a?c:function(u){return c(e,l,i?u+i:u,o,1)}},quickTo:function(e,t,i){var n,s=Ti.to(e,rn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Gt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ps(e.ease,to.ease)),Pp(to,e||{})},config:function(e){return Pp(Ki,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,s=e.defaults,a=e.extendTimeline;(n||"").split(",").forEach(function(o){return o&&!Xi[o]&&!nn[o]&&io(t+" effect requires "+o+" plugin.")}),Ph[t]=function(o,l,c){return i(xn(o),rn(l||{},s),c)},a&&(Mi.prototype[t]=function(o,l,c){return this.add(Ph[t](o,qn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ft[e]=ps(t)},parseEase:function(e,t){return arguments.length?ps(e,t):ft},getById:function(e){return Gt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Mi(e),n,s;for(i.smoothChildTiming=qi(e.smoothChildTiming),Gt.remove(i),i._dp=0,i._time=i._tTime=Gt._time,n=Gt._first;n;)s=n._next,(t||!(!n._dur&&n instanceof jt&&n.vars.onComplete===n._targets[0]))&&Yn(i,n,n._start-n._delay),n=s;return Yn(Gt,i,0),i},context:function(e,t){return e?new hm(e,t):zt},matchMedia:function(e){return new Ny(e)},matchMediaRefresh:function(){return ms.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||ao()},addEventListener:function(e,t){var i=Nl[e]||(Nl[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Nl[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:dy,wrapYoyo:fy,distribute:Qp,random:em,snap:jp,normalize:hy,getUnit:_i,clamp:oy,splitColor:sm,toArray:xn,selector:Hh,mapRange:im,pipe:cy,unitize:uy,interpolate:py,shuffle:$p},install:zp,effects:Ph,ticker:Yi,updateRoot:Mi.updateRoot,plugins:Xi,globalTimeline:Gt,core:{PropTween:Ui,globals:Hp,Tween:jt,Timeline:Mi,Animation:so,getCache:Fr,_removeLinkedListItem:Xl,reverting:function(){return gi},context:function(e){return e&&zt&&(zt.data.push(e),e._ctx=zt),zt},suppressOverwrites:function(e){return Wh=e}}};Ni("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Gl[r]=jt[r]});Yi.add(Mi.updateRoot);Ks=Gl.to({},{duration:0});var Uy=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},Oy=function(e,t){var i=e._targets,n,s,a;for(n in t)for(s=i.length;s--;)a=e._ptLookup[s][n],a&&(a=a.d)&&(a._pt&&(a=Uy(a,n)),a&&a.modifier&&a.modifier(t[n],e,i[s],n))},Nh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,s,a){a._onInit=function(o){var l,c;if(ci(s)&&(l={},Ni(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Oy(o,s)}}}},Ti=Gl.registerPlugin({name:"attr",init:function(e,t,i,n,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],n,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)gi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Nh("roundProps",Gh),Nh("modifiers"),Nh("snap",jp))||Gl;jt.version=Mi.version=Ti.version="3.15.1";Bp=1;Xh()&&Qs();var Fy=ft.Power0,By=ft.Power1,zy=ft.Power2,Hy=ft.Power3,Gy=ft.Power4,Vy=ft.Linear,Wy=ft.Quad,Xy=ft.Cubic,Yy=ft.Quart,qy=ft.Quint,Ky=ft.Strong,Zy=ft.Elastic,Jy=ft.Back,$y=ft.SteppedEase,Qy=ft.Bounce,jy=ft.Sine,ex=ft.Expo,tx=ft.Circ;var dm,Hr,ta,pd,bs,ix,fm,md,nx=function(){return typeof window<"u"},_r={},Ss=180/Math.PI,ia=Math.PI/180,ea=Math.atan2,pm=1e8,gd=/([A-Z])/g,rx=/(left|right|width|margin|padding|x)/i,sx=/[\s,\(]\S/,Kn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ud=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ax=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ox=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},lx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},cx=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},bm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Mm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},ux=function(e,t,i){return e.style[t]=i},hx=function(e,t,i){return e.style.setProperty(t,i)},dx=function(e,t,i){return e._gsap[t]=i},fx=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},px=function(e,t,i,n,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},mx=function(e,t,i,n,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},Vt="transform",Zi=Vt+"Origin",gx=function r(e,t){var i=this,n=this.target,s=n.style,a=n._gsap;if(e in _r&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Kn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=gr(n,o)}):this.tfm[e]=a.x?a[e]:gr(n,e),e===Zi&&(this.tfm.zOrigin=a.zOrigin);else return Kn.transform.split(",").forEach(function(o){return r.call(i,o,t)});if(this.props.indexOf(Vt)>=0)return;a.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(Zi,t,"")),e=Vt}(s||t)&&this.props.push(e,t,s[e])},wm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},_x=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(gd,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)n[a]=this.tfm[a];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=md(),(!s||!s.isStart)&&!i[Vt]&&(wm(i),n.zOrigin&&i[Zi]&&(i[Zi]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},Tm=function(e,t){var i={target:e,props:[],revert:_x,save:gx};return e._gsap||Ti.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},Em,hd=function(e,t){var i=Hr.createElementNS?Hr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Hr.createElement(e);return i&&i.style?i:Hr.createElement(e)},sn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(gd,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,na(t)||t,1)||""},mm="O,Moz,ms,Ms,Webkit".split(","),na=function(e,t,i){var n=t||bs,s=n.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(mm[a]+e in s););return a<0?null:(a===3?"ms":a>=0?mm[a]:"")+e},dd=function(){nx()&&window.document&&(dm=window,Hr=dm.document,ta=Hr.documentElement,bs=hd("div")||{style:{}},ix=hd("div"),Vt=na(Vt),Zi=Vt+"Origin",bs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Em=!!na("perspective"),md=Ti.core.reverting,pd=1)},gm=function(e){var t=e.ownerSVGElement,i=hd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),s;n.style.display="block",i.appendChild(n),ta.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),ta.removeChild(i),s},_m=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Am=function(e){var t,i;try{t=e.getBBox()}catch{t=gm(e),i=1}return t&&(t.width||t.height)||i||(t=gm(e)),t&&!t.width&&!t.x&&!t.y?{x:+_m(e,["x","cx","x1"])||0,y:+_m(e,["y","cy","y1"])||0,width:0,height:0}:t},Rm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Am(e))},Vr=function(e,t){if(t){var i=e.style,n;t in _r&&t!==Zi&&(t=Vt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(gd,"-$1").toLowerCase())):i.removeAttribute(t)}},Gr=function(e,t,i,n,s,a){var o=new Ui(e._pt,t,i,0,1,a?Mm:bm);return e._pt=o,o.b=n,o.e=s,e._props.push(i),o},ym={deg:1,rad:1,turn:1},yx={grid:1,flex:1},Wr=function r(e,t,i,n){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=bs.style,l=rx.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=n==="px",h=n==="%",g,y,p,_;if(n===a||!s||ym[n]||ym[a])return s;if(a!=="px"&&!d&&(s=r(e,t,i,"px")),_=e.getCTM&&Rm(e),(h||a==="%")&&(_r[t]||~t.indexOf("adius")))return g=_?e.getBBox()[l?"width":"height"]:e[u],Zt(h?s/g*f:s/100*g);if(o[l?"width":"height"]=f+(d?a:n),y=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(y=(e.ownerSVGElement||{}).parentNode),(!y||y===Hr||!y.appendChild)&&(y=Hr.body),p=y._gsap,p&&h&&p.width&&l&&p.time===Yi.time&&!p.uncache)return Zt(s/p.width*f);if(h&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=f+n,g=e[u],x?e.style[t]=x:Vr(e,t)}else(h||a==="%")&&!yx[sn(y,"display")]&&(o.position=sn(e,"position")),y===e&&(o.position="static"),y.appendChild(bs),g=bs[u],y.removeChild(bs),o.position="absolute";return l&&h&&(p=Fr(y),p.time=Yi.time,p.width=y[u]),Zt(d?g*s/f:g&&s?f/g*s:0)},gr=function(e,t,i,n){var s;return pd||dd(),t in Kn&&t!=="transform"&&(t=Kn[t],~t.indexOf(",")&&(t=t.split(",")[0])),_r[t]&&t!=="transform"?(s=uo(e,n),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Jl(sn(e,Zi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=Zl[t]&&Zl[t](e,t,i)||sn(e,t)||Qh(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Wr(e,t,s,i)+i:s},xx=function(e,t,i,n){if(!i||i==="none"){var s=na(t,e,1),a=s&&sn(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=sn(e,"borderTopColor"))}var o=new Ui(this._pt,e.style,t,0,1,ad),l=0,c=0,u,f,d,h,g,y,p,_,x,E,v,T;if(o.b=i,o.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=sn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(y=e.style[t],e.style[t]=n,n=sn(e,t)||n,y?e.style[t]=y:Vr(e,t)),u=[i,n],ed(u),i=u[0],n=u[1],d=i.match(gs)||[],T=n.match(gs)||[],T.length){for(;f=gs.exec(n);)p=f[0],x=n.substring(l,f.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),p!==(y=d[c++]||"")&&(h=parseFloat(y)||0,v=y.substr((h+"").length),p.charAt(1)==="="&&(p=_s(h,p)+v),_=parseFloat(p),E=p.substr((_+"").length),l=gs.lastIndex-E.length,E||(E=E||Ki.units[t]||v,l===n.length&&(n+=E,o.e+=E)),v!==E&&(h=Wr(e,t,y,E)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:h,c:_-h,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<n.length?n.substring(l,n.length):""}else o.r=t==="display"&&n==="none"?Mm:bm;return qh.test(n)&&(o.e=0),this._pt=o,o},xm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vx=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=xm[i]||i,t[1]=xm[n]||n,t.join(" ")},Sx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,s=t.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],_r[o]&&(l=1,o=o==="transformOrigin"?Zi:Vt),Vr(i,o);l&&(Vr(i,Vt),a&&(a.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",uo(i,1),a.uncache=1,wm(n)))}},Zl={clearProps:function(e,t,i,n,s){if(s.data!=="isFromStart"){var a=e._pt=new Ui(e._pt,t,i,0,0,Sx);return a.u=n,a.pr=-10,a.tween=s,e._props.push(i),1}}},co=[1,0,0,1,0,0],Cm={},Pm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},vm=function(e){var t=sn(e,Vt);return Pm(t)?co:t.substr(7).match(Yh).map(Zt)},_d=function(e,t){var i=e._gsap||Fr(e),n=e.style,s=vm(e),a,o,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?co:s):(s===co&&!e.offsetParent&&e!==ta&&!i.svg&&(l=n.display,n.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,ta.appendChild(e)),s=vm(e),l?n.display=l:Vr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):ta.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},fd=function(e,t,i,n,s,a){var o=e._gsap,l=s||_d(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,h=l[0],g=l[1],y=l[2],p=l[3],_=l[4],x=l[5],E=t.split(" "),v=parseFloat(E[0])||0,T=parseFloat(E[1])||0,S,m,w,P;i?l!==co&&(m=h*p-g*y)&&(w=v*(p/m)+T*(-y/m)+(y*x-p*_)/m,P=v*(-g/m)+T*(h/m)-(h*x-g*_)/m,v=w,T=P):(S=Am(e),v=S.x+(~E[0].indexOf("%")?v/100*S.width:v),T=S.y+(~(E[1]||E[0]).indexOf("%")?T/100*S.height:T)),n||n!==!1&&o.smooth?(_=v-c,x=T-u,o.xOffset=f+(_*h+x*y)-_,o.yOffset=d+(_*g+x*p)-x):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=T,o.smooth=!!n,o.origin=t,o.originIsAbsolute=!!i,e.style[Zi]="0px 0px",a&&(Gr(a,o,"xOrigin",c,v),Gr(a,o,"yOrigin",u,T),Gr(a,o,"xOffset",f,o.xOffset),Gr(a,o,"yOffset",d,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+T)},uo=function(e,t){var i=e._gsap||new td(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=sn(e,Zi)||"0",u,f,d,h,g,y,p,_,x,E,v,T,S,m,w,P,A,N,L,k,F,G,Y,U,K,V,C,ce,ve,Fe,B,ae;return u=f=d=y=p=_=x=E=v=0,h=g=1,i.svg=!!(e.getCTM&&Rm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Vt]!=="none"?l[Vt]:"")),n.scale=n.rotate=n.translate="none"),m=_d(e,i.svg),i.svg&&(i.uncache?(K=e.getBBox(),c=i.xOrigin-K.x+"px "+(i.yOrigin-K.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),fd(e,U||c,!!U||i.originIsAbsolute,i.smooth!==!1,m)),T=i.xOrigin||0,S=i.yOrigin||0,m!==co&&(N=m[0],L=m[1],k=m[2],F=m[3],u=G=m[4],f=Y=m[5],m.length===6?(h=Math.sqrt(N*N+L*L),g=Math.sqrt(F*F+k*k),y=N||L?ea(L,N)*Ss:0,x=k||F?ea(k,F)*Ss+y:0,x&&(g*=Math.abs(Math.cos(x*ia))),i.svg&&(u-=T-(T*N+S*k),f-=S-(T*L+S*F))):(ae=m[6],Fe=m[7],C=m[8],ce=m[9],ve=m[10],B=m[11],u=m[12],f=m[13],d=m[14],w=ea(ae,ve),p=w*Ss,w&&(P=Math.cos(-w),A=Math.sin(-w),U=G*P+C*A,K=Y*P+ce*A,V=ae*P+ve*A,C=G*-A+C*P,ce=Y*-A+ce*P,ve=ae*-A+ve*P,B=Fe*-A+B*P,G=U,Y=K,ae=V),w=ea(-k,ve),_=w*Ss,w&&(P=Math.cos(-w),A=Math.sin(-w),U=N*P-C*A,K=L*P-ce*A,V=k*P-ve*A,B=F*A+B*P,N=U,L=K,k=V),w=ea(L,N),y=w*Ss,w&&(P=Math.cos(w),A=Math.sin(w),U=N*P+L*A,K=G*P+Y*A,L=L*P-N*A,Y=Y*P-G*A,N=U,G=K),p&&Math.abs(p)+Math.abs(y)>359.9&&(p=y=0,_=180-_),h=Zt(Math.sqrt(N*N+L*L+k*k)),g=Zt(Math.sqrt(Y*Y+ae*ae)),w=ea(G,Y),x=Math.abs(w)>2e-4?w*Ss:0,v=B?1/(B<0?-B:B):0),i.svg&&(U=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Pm(sn(e,Vt)),U&&e.setAttribute("transform",U))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(h*=-1,x+=y<=0?180:-180,y+=y<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=d+a,i.scaleX=Zt(h),i.scaleY=Zt(g),i.rotation=Zt(y)+o,i.rotationX=Zt(p)+o,i.rotationY=Zt(_)+o,i.skewX=x+o,i.skewY=E+o,i.transformPerspective=v+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[Zi]=Jl(c)),i.xOffset=i.yOffset=0,i.force3D=Ki.force3D,i.renderTransform=i.svg?Mx:Em?Im:bx,i.uncache=0,i},Jl=function(e){return(e=e.split(" "))[0]+" "+e[1]},cd=function(e,t,i){var n=_i(t);return Zt(parseFloat(t)+parseFloat(Wr(e,"x",i+"px",n)))+n},bx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Im(e,t)},xs="0deg",lo="0px",vs=") ",Im=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,d=i.skewX,h=i.skewY,g=i.scaleX,y=i.scaleY,p=i.transformPerspective,_=i.force3D,x=i.target,E=i.zOrigin,v="",T=_==="auto"&&e&&e!==1||_===!0;if(E&&(f!==xs||u!==xs)){var S=parseFloat(u)*ia,m=Math.sin(S),w=Math.cos(S),P;S=parseFloat(f)*ia,P=Math.cos(S),a=cd(x,a,m*P*-E),o=cd(x,o,-Math.sin(S)*-E),l=cd(x,l,w*P*-E+E)}p!==lo&&(v+="perspective("+p+vs),(n||s)&&(v+="translate("+n+"%, "+s+"%) "),(T||a!==lo||o!==lo||l!==lo)&&(v+=l!==lo||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+vs),c!==xs&&(v+="rotate("+c+vs),u!==xs&&(v+="rotateY("+u+vs),f!==xs&&(v+="rotateX("+f+vs),(d!==xs||h!==xs)&&(v+="skew("+d+", "+h+vs),(g!==1||y!==1)&&(v+="scale("+g+", "+y+vs),x.style[Vt]=v||"translate(0, 0)"},Mx=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,d=i.scaleY,h=i.target,g=i.xOrigin,y=i.yOrigin,p=i.xOffset,_=i.yOffset,x=i.forceCSS,E=parseFloat(a),v=parseFloat(o),T,S,m,w,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ia,c*=ia,T=Math.cos(l)*f,S=Math.sin(l)*f,m=Math.sin(l-c)*-d,w=Math.cos(l-c)*d,c&&(u*=ia,P=Math.tan(c-u),P=Math.sqrt(1+P*P),m*=P,w*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),T*=P,S*=P)),T=Zt(T),S=Zt(S),m=Zt(m),w=Zt(w)):(T=f,w=d,S=m=0),(E&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(E=Wr(h,"x",a,"px"),v=Wr(h,"y",o,"px")),(g||y||p||_)&&(E=Zt(E+g-(g*T+y*m)+p),v=Zt(v+y-(g*S+y*w)+_)),(n||s)&&(P=h.getBBox(),E=Zt(E+n/100*P.width),v=Zt(v+s/100*P.height)),P="matrix("+T+","+S+","+m+","+w+","+E+","+v+")",h.setAttribute("transform",P),x&&(h.style[Vt]=P)},wx=function(e,t,i,n,s){var a=360,o=ci(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Ss:1),c=l-n,u=n+c+"deg",f,d;return o&&(f=s.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*pm)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*pm)%a-~~(c/a)*a)),e._pt=d=new Ui(e._pt,t,i,n,c,ax),d.e=u,d.u="deg",e._props.push(i),d},Sm=function(e,t){for(var i in t)e[i]=t[i];return e},Tx=function(e,t,i){var n=Sm({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,u,f,d,h,g;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[Vt]=t,o=uo(i,1),Vr(i,Vt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Vt],a[Vt]=t,o=uo(i,1),a[Vt]=c);for(l in _r)c=n[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=_i(c),g=_i(u),f=h!==g?Wr(i,l,c,g):parseFloat(c),d=parseFloat(u),e._pt=new Ui(e._pt,o,l,f,d-f,ud),e._pt.u=g||0,e._props.push(l));Sm(o,n)};Ni("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",s="Left",a=(e<3?[t,i,n,s]:[t+s,t+i,n+i,n+s]).map(function(o){return e<2?r+o:"border"+o+r});Zl[e>1?"border"+r:r]=function(o,l,c,u,f){var d,h;if(arguments.length<4)return d=a.map(function(g){return gr(o,g,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},a.forEach(function(g,y){return h[g]=d[y]=d[y]||d[(y-1)/2|0]}),o.init(l,h,f)}});var yd={name:"css",register:dd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,s){var a=this._props,o=e.style,l=i.vars.startAt,c,u,f,d,h,g,y,p,_,x,E,v,T,S,m,w,P;pd||dd(),this.styles=this.styles||Tm(e),w=this.styles.props,this.tween=i;for(y in t)if(y!=="autoRound"&&(u=t[y],!(Xi[y]&&nd(y,t,i,n,e,s)))){if(h=typeof u,g=Zl[y],h==="function"&&(u=u.call(i,n,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=js(u)),g)g(this,e,y,u,i)&&(m=1);else if(y.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(y)+"").trim(),u+="",pr.lastIndex=0,pr.test(c)||(p=_i(c),_=_i(u),_?p!==_&&(c=Wr(e,y,c,_)+_):p&&(u+=p)),this.add(o,"setProperty",c,u,n,s,0,0,y),a.push(y),w.push(y,0,o[y]);else if(h!=="undefined"){if(l&&y in l?(c=typeof l[y]=="function"?l[y].call(i,n,e,s):l[y],ci(c)&&~c.indexOf("random(")&&(c=js(c)),_i(c+"")||c==="auto"||(c+=Ki.units[y]||_i(gr(e,y))||""),(c+"").charAt(1)==="="&&(c=gr(e,y))):c=gr(e,y),d=parseFloat(c),x=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),f=parseFloat(u),y in Kn&&(y==="autoAlpha"&&(d===1&&gr(e,"visibility")==="hidden"&&f&&(d=0),w.push("visibility",0,o.visibility),Gr(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),y!=="scale"&&y!=="transform"&&(y=Kn[y],~y.indexOf(",")&&(y=y.split(",")[0]))),E=y in _r,E){if(this.styles.save(y),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=sn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=sn(e,"perspective"),A?e.style.perspective=A:Vr(e,"perspective")}f=parseFloat(u)}if(v||(T=e._gsap,T.renderTransform&&!t.parseTransform||uo(e,t.parseTransform),S=t.smoothOrigin!==!1&&T.smooth,v=this._pt=new Ui(this._pt,o,Vt,0,1,T.renderTransform,T,0,-1),v.dep=1),y==="scale")this._pt=new Ui(this._pt,T,"scaleY",T.scaleY,(x?_s(T.scaleY,x+f):f)-T.scaleY||0,ud),this._pt.u=0,a.push("scaleY",y),y+="X";else if(y==="transformOrigin"){w.push(Zi,0,o[Zi]),u=vx(u),T.svg?fd(e,u,0,S,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==T.zOrigin&&Gr(this,T,"zOrigin",T.zOrigin,_),Gr(this,o,y,Jl(c),Jl(u)));continue}else if(y==="svgOrigin"){fd(e,u,1,S,0,this);continue}else if(y in Cm){wx(this,T,y,d,x?_s(d,x+u):u);continue}else if(y==="smoothOrigin"){Gr(this,T,"smooth",T.smooth,u);continue}else if(y==="force3D"){T[y]=u;continue}else if(y==="transform"){Tx(this,u,e);continue}}else y in o||(y=na(y)||y);if(E||(f||f===0)&&(d||d===0)&&!sx.test(u)&&y in o)p=(c+"").substr((d+"").length),f||(f=0),_=_i(u)||(y in Ki.units?Ki.units[y]:p),p!==_&&(d=Wr(e,y,c,_)),this._pt=new Ui(this._pt,E?T:o,y,d,(x?_s(d,x+f):f)-d,!E&&(_==="px"||y==="zIndex")&&t.autoRound!==!1?cx:ud),this._pt.u=_||0,E&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=lx):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=ox);else if(y in o)xx.call(this,e,y,c,x?x+u:u);else if(y in e)this.add(e,y,c||e[y],x?x+u:u,n,s);else if(y!=="parseTransform"){Wl(y,u);continue}E||(y in o?w.push(y,0,o[y]):typeof e[y]=="function"?w.push(y,2,e[y]()):w.push(y,1,c||e[y])),a.push(y)}}m&&ld(this)},render:function(e,t){if(t.tween._time||!md())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:gr,aliases:Kn,getSetter:function(e,t,i){var n=Kn[t];return n&&n.indexOf(",")<0&&(t=n),t in _r&&t!==Zi&&(e._gsap.x||gr(e,"x"))?i&&fm===i?t==="scale"?fx:dx:(fm=i||{})&&(t==="scale"?px:mx):e.style&&!Vl(e.style[t])?ux:~t.indexOf("-")?hx:Kl(e,t)},core:{_removeProperty:Vr,_getMatrix:_d}};Ti.utils.checkPrefix=na;Ti.core.getStyleSaver=Tm;(function(r,e,t,i){var n=Ni(r+","+e+","+t,function(s){_r[s]=1});Ni(e,function(s){Ki.units[s]="deg",Cm[s]=1}),Kn[n[13]]=r+","+e,Ni(i,function(s){var a=s.split(":");Kn[a[1]]=n[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ni("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Ki.units[r]="px"});Ti.registerPlugin(yd);var vn=Ti.registerPlugin(yd)||Ti,T1=vn.core.Tween;function km(r,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function Ex(r,e,t){return e&&km(r.prototype,e),t&&km(r,t),r}var yi,jl,Ax,Ji,Xr,Yr,sa,Dm,Ms,aa,Nm,yr,Ln,Um,Om=function(){return yi||typeof window<"u"&&(yi=window.gsap)&&yi.registerPlugin&&yi},Fm=1,ra=[],je=[],Dn=[],fo=Date.now,xd=function(e,t){return t},Rx=function(){var e=aa.core,t=e.bridge||{},i=e._scrollers,n=e._proxies;i.push.apply(i,je),n.push.apply(n,Dn),je=i,Dn=n,xd=function(a,o){return t[a](o)}},vr=function(e,t){return~Dn.indexOf(e)&&Dn[Dn.indexOf(e)+1][t]},po=function(e){return!!~Nm.indexOf(e)},Fi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:n!==!1,capture:!!s})},Oi=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},$l="scrollLeft",Ql="scrollTop",vd=function(){return yr&&yr.isPressed||je.cache++},ec=function(e,t){var i=function n(s){if(s||s===0){Fm&&Ji.history.scrollRestoration!=="manual"&&(Ji.history.scrollRestoration="manual");var a=yr&&yr.isPressed;s=n.v=Math.round(s)||(yr&&yr.iOS?1:0),e(s),n.cacheID=je.cache,a&&xd("ss",s)}else(t||je.cache!==n.cacheID||xd("ref"))&&(n.cacheID=je.cache,n.v=e());return n.v+n.offset};return i.offset=0,e&&i},Ei={s:$l,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ec(function(r){return arguments.length?Ji.scrollTo(r,ii.sc()):Ji.pageXOffset||Xr[$l]||Yr[$l]||sa[$l]||0})},ii={s:Ql,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ei,sc:ec(function(r){return arguments.length?Ji.scrollTo(Ei.sc(),r):Ji.pageYOffset||Xr[Ql]||Yr[Ql]||sa[Ql]||0})},Bi=function(e,t){return(t&&t._ctx&&t._ctx.selector||yi.utils.toArray)(e)[0]||(typeof e=="string"&&yi.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Cx=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},xr=function(e,t){var i=t.s,n=t.sc;po(e)&&(e=Xr.scrollingElement||Yr);var s=je.indexOf(e),a=n===ii.sc?1:2;!~s&&(s=je.push(e)-1),je[s+a]||Fi(e,"scroll",vd);var o=je[s+a],l=o||(je[s+a]=ec(vr(e,i),!0)||(po(e)?n:ec(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,o||(l.smooth=yi.getProperty(e,"scrollBehavior")==="smooth"),l},tc=function(e,t,i){var n=e,s=e,a=fo(),o=a,l=t||50,c=Math.max(500,l*3),u=function(g,y){var p=fo();y||p-a>l?(s=n,n=g,o=a,a=p):i?n+=g:n=s+(g-s)/(p-o)*(a-o)},f=function(){s=n=i?0:n,o=a=0},d=function(g){var y=o,p=s,_=fo();return(g||g===0)&&g!==n&&u(g),a===o||_-o>c?0:(n+(i?p:-p))/((i?_:a)-y)*1e3};return{update:u,reset:f,getVelocity:d}},ho=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Lm=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},Bm=function(){aa=yi.core.globals().ScrollTrigger,aa&&aa.core&&Rx()},zm=function(e){return yi=e||Om(),!jl&&yi&&typeof document<"u"&&document.body&&(Ji=window,Xr=document,Yr=Xr.documentElement,sa=Xr.body,Nm=[Ji,Xr,Yr,sa],Ax=yi.utils.clamp,Um=yi.core.context||function(){},Ms="onpointerenter"in sa?"pointer":"mouse",Dm=Jt.isTouch=Ji.matchMedia&&Ji.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ji||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ln=Jt.eventTypes=("ontouchstart"in Yr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Yr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Fm=0},500),jl=1),aa||Bm(),jl};Ei.op=ii;je.cache=0;var Jt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(i){jl||zm(yi)||console.warn("Please gsap.registerPlugin(Observer)"),aa||Bm();var n=i.tolerance,s=i.dragMinimum,a=i.type,o=i.target,l=i.lineHeight,c=i.debounce,u=i.preventDefault,f=i.onStop,d=i.onStopDelay,h=i.ignore,g=i.wheelSpeed,y=i.event,p=i.onDragStart,_=i.onDragEnd,x=i.onDrag,E=i.onPress,v=i.onRelease,T=i.onRight,S=i.onLeft,m=i.onUp,w=i.onDown,P=i.onChangeX,A=i.onChangeY,N=i.onChange,L=i.onToggleX,k=i.onToggleY,F=i.onHover,G=i.onHoverEnd,Y=i.onMove,U=i.ignoreCheck,K=i.isNormalizer,V=i.onGestureStart,C=i.onGestureEnd,ce=i.onWheel,ve=i.onEnable,Fe=i.onDisable,B=i.onClick,ae=i.scrollSpeed,me=i.capture,_e=i.allowClicks,oe=i.lockAxis,Se=i.onLockAxis;this.target=o=Bi(o)||Yr,this.vars=i,h&&(h=yi.utils.toArray(h)),n=n||1e-9,s=s||0,g=g||1,ae=ae||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Ji.getComputedStyle(sa).lineHeight)||22);var dt,Re,Be,Pe,ke,ot,Qe,Z=this,Je=0,Mt=0,gt=i.passive||!u&&i.passive!==!1,$e=xr(o,Ei),It=xr(o,ii),yt=$e(),O=It(),pt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ln[0]==="pointerdown",ct=po(o),Xe=o.ownerDocument||Xr,fe=[0,0,0],_t=[0,0,0],Ue=0,ze=function(){return Ue=fo()},R=function(he,j){return(Z.event=he)&&h&&Cx(he.target,h)||j&&pt&&he.pointerType!=="touch"||U&&U(he,j)},b=function(){Z._vx.reset(),Z._vy.reset(),Re.pause(),f&&f(Z)},z=function(){var he=Z.deltaX=Lm(fe),j=Z.deltaY=Lm(_t),ne=Math.abs(he)>=n,le=Math.abs(j)>=n;N&&(ne||le)&&N(Z,he,j,fe,_t),ne&&(T&&Z.deltaX>0&&T(Z),S&&Z.deltaX<0&&S(Z),P&&P(Z),L&&Z.deltaX<0!=Je<0&&L(Z),Je=Z.deltaX,fe[0]=fe[1]=fe[2]=0),le&&(w&&Z.deltaY>0&&w(Z),m&&Z.deltaY<0&&m(Z),A&&A(Z),k&&Z.deltaY<0!=Mt<0&&k(Z),Mt=Z.deltaY,_t[0]=_t[1]=_t[2]=0),(Pe||Be)&&(Y&&Y(Z),Be&&(p&&Be===1&&p(Z),x&&x(Z),Be=0),Pe=!1),ot&&!(ot=!1)&&Se&&Se(Z),ke&&(ce(Z),ke=!1),dt=0},re=function(he,j,ne){fe[ne]+=he,_t[ne]+=j,Z._vx.update(he),Z._vy.update(j),c?dt||(dt=requestAnimationFrame(z)):z()},te=function(he,j){oe&&!Qe&&(Z.axis=Qe=Math.abs(he)>Math.abs(j)?"x":"y",ot=!0),Qe!=="y"&&(fe[2]+=he,Z._vx.update(he,!0)),Qe!=="x"&&(_t[2]+=j,Z._vy.update(j,!0)),c?dt||(dt=requestAnimationFrame(z)):z()},pe=function(he){if(!R(he,1)){he=ho(he,u);var j=he.clientX,ne=he.clientY,le=j-Z.x,ee=ne-Z.y,xe=Z.isDragging;Z.x=j,Z.y=ne,(xe||(le||ee)&&(Math.abs(Z.startX-j)>=s||Math.abs(Z.startY-ne)>=s))&&(Be||(Be=xe?2:1),xe||(Z.isDragging=!0),te(le,ee))}},ge=Z.onPress=function(ie){R(ie,1)||ie&&ie.button||(Z.axis=Qe=null,Re.pause(),Z.isPressed=!0,ie=ho(ie),Je=Mt=0,Z.startX=Z.x=ie.clientX,Z.startY=Z.y=ie.clientY,Z._vx.reset(),Z._vy.reset(),Fi(K?o:Xe,Ln[1],pe,gt,!0),Z.deltaX=Z.deltaY=0,E&&E(Z))},W=Z.onRelease=function(ie){if(!R(ie,1)){Oi(K?o:Xe,Ln[1],pe,!0);var he=!isNaN(Z.y-Z.startY),j=Z.isDragging,ne=j&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),le=ho(ie);!ne&&he&&(Z._vx.reset(),Z._vy.reset(),u&&_e&&yi.delayedCall(.08,function(){if(fo()-Ue>300&&!ie.defaultPrevented){if(ie.target.click)ie.target.click();else if(Xe.createEvent){var ee=Xe.createEvent("MouseEvents");ee.initMouseEvent("click",!0,!0,Ji,1,le.screenX,le.screenY,le.clientX,le.clientY,!1,!1,!1,!1,0,null),ie.target.dispatchEvent(ee)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,f&&j&&!K&&Re.restart(!0),Be&&z(),_&&j&&_(Z),v&&v(Z,ne)}},Q=function(he){return he.touches&&he.touches.length>1&&(Z.isGesturing=!0)&&V(he,Z.isDragging)},de=function(){return(Z.isGesturing=!1)||C(Z)},Te=function(he){if(!R(he)){var j=$e(),ne=It();re((j-yt)*ae,(ne-O)*ae,1),yt=j,O=ne,f&&Re.restart(!0)}},I=function(he){if(!R(he)){he=ho(he,u),ce&&(ke=!0);var j=(he.deltaMode===1?l:he.deltaMode===2?Ji.innerHeight:1)*g;re(he.deltaX*j,he.deltaY*j,0),f&&!K&&Re.restart(!0)}},$=function(he){if(!R(he)){var j=he.clientX,ne=he.clientY,le=j-Z.x,ee=ne-Z.y;Z.x=j,Z.y=ne,Pe=!0,f&&Re.restart(!0),(le||ee)&&te(le,ee)}},se=function(he){Z.event=he,F(Z)},ue=function(he){Z.event=he,G(Z)},ye=function(he){return R(he)||ho(he,u)&&B(Z)};Re=Z._dc=yi.delayedCall(d||.25,b).pause(),Z.deltaX=Z.deltaY=0,Z._vx=tc(0,50,!0),Z._vy=tc(0,50,!0),Z.scrollX=$e,Z.scrollY=It,Z.isDragging=Z.isGesturing=Z.isPressed=!1,Um(this),Z.enable=function(ie){return Z.isEnabled||(Fi(ct?Xe:o,"scroll",vd),a.indexOf("scroll")>=0&&Fi(ct?Xe:o,"scroll",Te,gt,me),a.indexOf("wheel")>=0&&Fi(o,"wheel",I,gt,me),(a.indexOf("touch")>=0&&Dm||a.indexOf("pointer")>=0)&&(Fi(o,Ln[0],ge,gt,me),Fi(Xe,Ln[2],W),Fi(Xe,Ln[3],W),_e&&Fi(o,"click",ze,!0,!0),B&&Fi(o,"click",ye),V&&Fi(Xe,"gesturestart",Q),C&&Fi(Xe,"gestureend",de),F&&Fi(o,Ms+"enter",se),G&&Fi(o,Ms+"leave",ue),Y&&Fi(o,Ms+"move",$)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Pe=Be=!1,Z._vx.reset(),Z._vy.reset(),yt=$e(),O=It(),ie&&ie.type&&ge(ie),ve&&ve(Z)),Z},Z.disable=function(){Z.isEnabled&&(ra.filter(function(ie){return ie!==Z&&po(ie.target)}).length||Oi(ct?Xe:o,"scroll",vd),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),Oi(K?o:Xe,Ln[1],pe,!0)),Oi(ct?Xe:o,"scroll",Te,me),Oi(o,"wheel",I,me),Oi(o,Ln[0],ge,me),Oi(Xe,Ln[2],W),Oi(Xe,Ln[3],W),Oi(o,"click",ze,!0),Oi(o,"click",ye),Oi(Xe,"gesturestart",Q),Oi(Xe,"gestureend",de),Oi(o,Ms+"enter",se),Oi(o,Ms+"leave",ue),Oi(o,Ms+"move",$),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Fe&&Fe(Z))},Z.kill=Z.revert=function(){Z.disable();var ie=ra.indexOf(Z);ie>=0&&ra.splice(ie,1),yr===Z&&(yr=0)},ra.push(Z),K&&po(o)&&(yr=Z),Z.enable(y)},Ex(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Jt.version="3.15.1";Jt.create=function(r){return new Jt(r)};Jt.register=zm;Jt.getAll=function(){return ra.slice()};Jt.getById=function(r){return ra.filter(function(e){return e.vars.id===r})[0]};Om()&&yi.registerPlugin(Jt);var Ie,ua,rt,wt,ln,St,Dd,_c,Ao,So,go,ic,Ai,vc,Ad,Hi,Hm,Gm,ha,rg,Sd,sg,zi,Rd,ag,og,qr,Cd,Nd,da,Ud,Kr,Pd,bd,nc=1,Ri=Date.now,Md=Ri(),Mn=0,_o=0,Vm=function(e,t,i){var n=on(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=n,n?e.substr(6,e.length-7):e},Wm=function(e,t){return t&&(!on(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Px=function r(){return _o&&requestAnimationFrame(r)},Xm=function(){return vc=1},Ym=function(){return vc=0},Zn=function(e){return e},yo=function(e){return Math.round(e*1e5)/1e5||0},lg=function(){return typeof window<"u"},cg=function(){return Ie||lg()&&(Ie=window.gsap)&&Ie.registerPlugin&&Ie},Cs=function(e){return!!~Dd.indexOf(e)},ug=function(e){return(e==="Height"?Ud:rt["inner"+e])||ln["client"+e]||St["client"+e]},hg=function(e){return vr(e,"getBoundingClientRect")||(Cs(e)?function(){return gc.width=rt.innerWidth,gc.height=Ud,gc}:function(){return Sr(e)})},Ix=function(e,t,i){var n=i.d,s=i.d2,a=i.a;return(a=vr(e,"getBoundingClientRect"))?function(){return a()[n]}:function(){return(t?ug(s):e["client"+s])||0}},kx=function(e,t){return!t||~Dn.indexOf(e)?hg(e):function(){return gc}},Jn=function(e,t){var i=t.s,n=t.d2,s=t.d,a=t.a;return Math.max(0,(i="scroll"+n)&&(a=vr(e,i))?a()-hg(e)()[s]:Cs(e)?(ln[i]||St[i])-ug(n):e[i]-e["offset"+n])},rc=function(e,t){for(var i=0;i<ha.length;i+=3)(!t||~t.indexOf(ha[i+1]))&&e(ha[i],ha[i+1],ha[i+2])},on=function(e){return typeof e=="string"},Ci=function(e){return typeof e=="function"},xo=function(e){return typeof e=="number"},ws=function(e){return typeof e=="object"},mo=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},oa=function(e,t,i){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);n&&n.totalTime&&(e.callbackAnimation=n)}},la=Math.abs,dg="left",fg="top",Od="right",Fd="bottom",Es="width",As="height",bo="Right",Mo="Left",wo="Top",To="Bottom",ni="padding",Sn="margin",pa="Width",Bd="Height",ui="px",bn=function(e){return rt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Lx=function(e){var t=bn(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},qm=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Sr=function(e,t){var i=t&&bn(e)[Ad]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ie.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},yc=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},pg=function(e){var t=[],i=e.labels,n=e.duration(),s;for(s in i)t.push(i[s]/n);return t},Dx=function(e){return function(t){return Ie.utils.snap(pg(e),t)}},zd=function(e){var t=Ie.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(n,s){return n-s});return i?function(n,s,a){a===void 0&&(a=.001);var o;if(!s)return t(n);if(s>0){for(n-=a,o=0;o<i.length;o++)if(i[o]>=n)return i[o];return i[o-1]}else for(o=i.length,n+=a;o--;)if(i[o]<=n)return i[o];return i[0]}:function(n,s,a){a===void 0&&(a=.001);var o=t(n);return!s||Math.abs(o-n)<a||o-n<0==s<0?o:t(s<0?n-e:n+e)}},Nx=function(e){return function(t,i){return zd(pg(e))(t,i.direction)}},sc=function(e,t,i,n){return i.split(",").forEach(function(s){return e(t,s,n)})},mi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:!n,capture:!!s})},pi=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},ac=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},Km={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},oc={toggleActions:"play",anticipatePin:0},xc={top:0,left:0,center:.5,bottom:1,right:1},dc=function(e,t){if(on(e)){var i=e.indexOf("="),n=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(n*=t/100),e=e.substr(0,i-1)),e=n+(e in xc?xc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},lc=function(e,t,i,n,s,a,o,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,g=wt.createElement("div"),y=Cs(i)||vr(i,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,_=y?St:i.tagName==="IFRAME"?i.contentDocument.body:i,x=e.indexOf("start")!==-1,E=x?c:u,v="border-color:"+E+";font-size:"+f+";color:"+E+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&y?"fixed;":"absolute;"),(p||l||!y)&&(v+=(n===ii?Od:Fd)+":"+(a+parseFloat(d))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=x,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=v,g.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+n.op.d2],fc(g,0,n,x),g},fc=function(e,t,i,n){var s={display:"block"},a=i[n?"os2":"p2"],o=i[n?"p2":"os2"];e._isFlipped=n,s[i.a+"Percent"]=n?-100:0,s[i.a]=n?"1px":0,s["border"+a+pa]=1,s["border"+o+pa]=0,s[i.p]=t+"px",Ie.set(e,s)},nt=[],Id={},Ro,Zm=function(){return Ri()-Mn>34&&(Ro||(Ro=requestAnimationFrame(br)))},ca=function(){(!zi||!zi.isPressed||zi.startX>St.clientWidth)&&(je.cache++,zi?Ro||(Ro=requestAnimationFrame(br)):br(),Mn||Is("scrollStart"),Mn=Ri())},wd=function(){og=rt.innerWidth,ag=rt.innerHeight},vo=function(e){je.cache++,(e===!0||!Ai&&!sg&&!wt.fullscreenElement&&!wt.webkitFullscreenElement&&(!Rd||og!==rt.innerWidth||Math.abs(rt.innerHeight-ag)>rt.innerHeight*.25))&&_c.restart(!0)},Ps={},Ux=[],mg=function r(){return pi(qe,"scrollEnd",r)||Ts(!0)},Is=function(e){return Ps[e]&&Ps[e].map(function(t){return t()})||Ux},an=[],gg=function(e){for(var t=0;t<an.length;t+=5)(!e||an[t+4]&&an[t+4].query===e)&&(an[t].style.cssText=an[t+1],an[t].getBBox&&an[t].setAttribute("transform",an[t+2]||""),an[t+3].uncache=1)},_g=function(){je.cache++,je.forEach(function(e){return Ci(e)&&(e.rec=e())})},Hd=function(e,t){var i;for(Hi=0;Hi<nt.length;Hi++)i=nt[Hi],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));Kr=!0,t&&gg(t),t||Is("revert")},yg=function(e,t){je.cache++,(t||!Gi)&&je.forEach(function(i){return Ci(i)&&i.cacheID++&&(i.rec=0)}),on(e)&&(Nd=e,rt.history.scrollRestoration!==e&&(rt.history.scrollRestoration=e))},Gi,Rs=0,Jm,Ox=function(){if(Jm!==Rs){var e=Jm=Rs;requestAnimationFrame(function(){return e===Rs&&Ts(!0)})}},xg=function(){St.appendChild(da),Ud=!zi&&da.offsetHeight||rt.innerHeight,St.removeChild(da)},$m=function(e){return Ao(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ts=function(e,t){if(ln=wt.documentElement,St=wt.body,Dd=[rt,wt,ln,St],Mn&&!e&&!Kr){mi(qe,"scrollEnd",mg);return}xg(),Gi=qe.isRefreshing=!0,Kr||_g();var i=Is("refreshInit");rg&&qe.sort(),t||Hd(),je.forEach(function(n){Ci(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),nt.slice(0).forEach(function(n){return n.refresh()}),Kr=!1,nt.forEach(function(n){if(n._subPinOffset&&n.pin){var s=n.vars.horizontal?"offsetWidth":"offsetHeight",a=n.pin[s];n.revert(!0,1),n.adjustPinSpacing(n.pin[s]-a),n.refresh()}}),Pd=1,$m(!0),nt.forEach(function(n){var s=Jn(n.scroller,n._dir),a=n.vars.end==="max"||n._endClamp&&n.end>s,o=n._startClamp&&n.start>=s;(a||o)&&n.setPositions(o?s-1:n.start,a?Math.max(o?s:n.start+1,s):n.end,!0)}),$m(!1),Pd=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),je.forEach(function(n){Ci(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),yg(Nd,1),_c.pause(),Rs++,Gi=2,br(2),nt.forEach(function(n){return Ci(n.vars.onRefresh)&&n.vars.onRefresh(n)}),Gi=qe.isRefreshing=!1,Is("refresh")},kd=0,pc=1,Eo,br=function(e){if(e===2||!Gi&&!Kr){qe.isUpdating=!0,Eo&&Eo.update(0);var t=nt.length,i=Ri(),n=i-Md>=50,s=t&&nt[0].scroll();if(pc=kd>s?-1:1,Gi||(kd=s),n&&(Mn&&!vc&&i-Mn>200&&(Mn=0,Is("scrollEnd")),go=Md,Md=i),pc<0){for(Hi=t;Hi-- >0;)nt[Hi]&&nt[Hi].update(0,n);pc=1}else for(Hi=0;Hi<t;Hi++)nt[Hi]&&nt[Hi].update(0,n);qe.isUpdating=!1}Ro=0},Ld=[dg,fg,Fd,Od,Sn+To,Sn+bo,Sn+wo,Sn+Mo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],mc=Ld.concat([Es,As,"boxSizing","max"+pa,"max"+Bd,"position",Sn,ni,ni+wo,ni+bo,ni+To,ni+Mo]),Fx=function(e,t,i){fa(i);var n=e._gsap;if(n.spacerIsNative)fa(n.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Td=function(e,t,i,n){if(!e._gsap.swappedIn){for(var s=Ld.length,a=t.style,o=e.style,l;s--;)l=Ld[s],a[l]=i[l];a.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(a.display="inline-block"),o[Fd]=o[Od]="auto",a.flexBasis=i.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Es]=yc(e,Ei)+ui,a[As]=yc(e,ii)+ui,a[ni]=o[Sn]=o[fg]=o[dg]="0",fa(n),o[Es]=o["max"+pa]=i[Es],o[As]=o["max"+Bd]=i[As],o[ni]=i[ni],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Bx=/([A-Z])/g,fa=function(e){if(e){var t=e.t.style,i=e.length,n=0,s,a;for((e.t._gsap||Ie.core.getCache(e.t)).uncache=1;n<i;n+=2)a=e[n+1],s=e[n],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Bx,"-$1").toLowerCase())}},cc=function(e){for(var t=mc.length,i=e.style,n=[],s=0;s<t;s++)n.push(mc[s],i[mc[s]]);return n.t=e,n},zx=function(e,t,i){for(var n=[],s=e.length,a=i?8:0,o;a<s;a+=2)o=e[a],n.push(o,o in t?t[o]:e[a+1]);return n.t=e.t,n},gc={left:0,top:0},Qm=function(e,t,i,n,s,a,o,l,c,u,f,d,h,g){Ci(e)&&(e=e(l)),on(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?dc("0"+e.substr(3),i):0));var y=h?h.time():0,p,_,x;if(h&&h.seek(0),isNaN(e)||(e=+e),xo(e))h&&(e=Ie.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),o&&fc(o,i,n,!0);else{Ci(t)&&(t=t(l));var E=(e||"0").split(" "),v,T,S,m;x=Bi(t,l)||St,v=Sr(x)||{},(!v||!v.left&&!v.top)&&bn(x).display==="none"&&(m=x.style.display,x.style.display="block",v=Sr(x),m?x.style.display=m:x.style.removeProperty("display")),T=dc(E[0],v[n.d]),S=dc(E[1]||"0",i),e=v[n.p]-c[n.p]-u+T+s-S,o&&fc(o,S,n,i-S<20||o._isStart&&S>20),i-=i-S}if(g&&(l[g]=e||-.001,e<0&&(e=0)),a){var w=e+i,P=a._isStart;p="scroll"+n.d2,fc(a,w,n,P&&w>20||!P&&(f?Math.max(St[p],ln[p]):a.parentNode[p])<=w+1),f&&(c=Sr(o),f&&(a.style[n.op.p]=c[n.op.p]-n.op.m-a._offset+ui))}return h&&x&&(p=Sr(x),h.seek(d),_=Sr(x),h._caScrollDist=p[n.p]-_[n.p],e=e/h._caScrollDist*d),h&&h.seek(y),h?e:Math.round(e)},Hx=/(webkit|moz|length|cssText|inset)/i,jm=function(e,t,i,n){if(e.parentNode!==t){var s=e.style,a,o;if(t===St){e._stOrig=s.cssText,o=bn(e);for(a in o)!+a&&!Hx.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=i,s.left=n}else s.cssText=e._stOrig;Ie.core.getCache(e).uncache=1,t.appendChild(e)}},vg=function(e,t,i){var n=t,s=n;return function(a){var o=Math.round(e());return o!==n&&o!==s&&Math.abs(o-n)>3&&Math.abs(o-s)>3&&(a=o,i&&i()),s=n,n=Math.round(a),n}},uc=function(e,t,i){var n={};n[t.p]="+="+i,Ie.set(e,n)},eg=function(e,t){var i=xr(e,t),n="_scroll"+t.p2,s=function a(o,l,c,u,f){var d=a.tween,h=l.onComplete,g={};c=c||i();var y=vg(i,c,function(){d.kill(),a.tween=0});return f=u&&f||0,u=u||o-c,d&&d.kill(),l[n]=o,l.inherit=!1,l.modifiers=g,g[n]=function(){return y(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){je.cache++,a.tween&&br()},l.onComplete=function(){a.tween=0,h&&h.call(d)},d=a.tween=Ie.to(e,l),d};return e[n]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},mi(e,"wheel",i.wheelHandler),qe.isTouch&&mi(e,"touchmove",i.wheelHandler),s},qe=(function(){function r(t,i){ua||r.register(Ie)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Cd(this),this.init(t,i)}var e=r.prototype;return e.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!_o){this.update=this.refresh=this.kill=Zn;return}i=qm(on(i)||xo(i)||i.nodeType?{trigger:i}:i,oc);var s=i,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,g=s.pinSpacing,y=s.invalidateOnRefresh,p=s.anticipatePin,_=s.onScrubComplete,x=s.onSnapComplete,E=s.once,v=s.snap,T=s.pinReparent,S=s.pinSpacer,m=s.containerAnimation,w=s.fastScrollEnd,P=s.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Ei:ii,N=!f&&f!==0,L=Bi(i.scroller||rt),k=Ie.core.getCache(L),F=Cs(L),G=("pinType"in i?i.pinType:vr(L,"pinType")||F&&"fixed")==="fixed",Y=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],U=N&&i.toggleActions.split(" "),K="markers"in i?i.markers:oc.markers,V=F?0:parseFloat(bn(L)["border"+A.p2+pa])||0,C=this,ce=i.onRefreshInit&&function(){return i.onRefreshInit(C)},ve=Ix(L,F,A),Fe=kx(L,F),B=0,ae=0,me=0,_e=xr(L,A),oe,Se,dt,Re,Be,Pe,ke,ot,Qe,Z,Je,Mt,gt,$e,It,yt,O,pt,ct,Xe,fe,_t,Ue,ze,R,b,z,re,te,pe,ge,W,Q,de,Te,I,$,se,ue;if(C._startClamp=C._endClamp=!1,C._dir=A,p*=45,C.scroller=L,C.scroll=m?m.time.bind(m):_e,Re=_e(),Kr&&_e.rec==null&&(_e.rec=Re),C.vars=i,n=n||i.animation,"refreshPriority"in i&&(rg=1,i.refreshPriority===-9999&&(Eo=C)),k.tweenScroll=k.tweenScroll||{top:eg(L,ii),left:eg(L,Ei)},C.tweenTo=oe=k.tweenScroll[A.p],C.scrubDuration=function(ne){Q=xo(ne)&&ne,Q?W?W.duration(ne):W=Ie.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Q,paused:!0,onComplete:function(){return _&&_(C)}}):(W&&W.progress(1).kill(),W=0)},n&&(n.vars.lazy=!1,n._initted&&!C.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),C.animation=n.pause(),n.scrollTrigger=C,C.scrubDuration(f),pe=0,l||(l=n.vars.id)),v&&((!ws(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in St.style&&Ie.set(F?[St,ln]:L,{scrollBehavior:"auto"}),je.forEach(function(ne){return Ci(ne)&&ne.target===(F?wt.scrollingElement||ln:L)&&(ne.smooth=!1)}),dt=Ci(v.snapTo)?v.snapTo:v.snapTo==="labels"?Dx(n):v.snapTo==="labelsDirectional"?Nx(n):v.directional!==!1?function(ne,le){return zd(v.snapTo)(ne,Ri()-ae<500?0:le.direction)}:Ie.utils.snap(v.snapTo),de=v.duration||{min:.1,max:2},de=ws(de)?So(de.min,de.max):So(de,de),Te=Ie.delayedCall(v.delay||Q/2||.1,function(){var ne=_e(),le=Ri()-ae<500,ee=oe.tween;if((le||Math.abs(C.getVelocity())<10)&&!ee&&!vc&&B!==ne){var xe=(ne-Pe)/$e,it=n&&!N?n.totalProgress():xe,We=le?0:(it-ge)/(Ri()-go)*1e3||0,Ft=Ie.utils.clamp(-xe,1-xe,la(We/2)*We/.185),ei=xe+(v.inertia===!1?0:Ft),Bt,Et,vt=v,si=vt.onStart,At=vt.onInterrupt,vi=vt.onComplete;if(Bt=dt(ei,C),xo(Bt)||(Bt=ei),Et=Math.max(0,Math.round(Pe+Bt*$e)),ne<=ke&&ne>=Pe&&Et!==ne){if(ee&&!ee._initted&&ee.data<=la(Et-ne))return;v.inertia===!1&&(Ft=Bt-xe),oe(Et,{duration:de(la(Math.max(la(ei-it),la(Bt-it))*.185/We/.05||0)),ease:v.ease||"power3",data:la(Et-ne),onInterrupt:function(){return Te.restart(!0)&&At&&oa(C,At)},onComplete:function(){C.update(),B=_e(),n&&!N&&(W?W.resetTo("totalProgress",Bt,n._tTime/n._tDur):n.progress(Bt)),pe=ge=n&&!N?n.totalProgress():C.progress,x&&x(C),vi&&oa(C,vi)}},ne,Ft*$e,Et-ne-Ft*$e),si&&oa(C,si,oe.tween)}}else C.isActive&&B!==ne&&Te.restart(!0)}).pause()),l&&(Id[l]=C),d=C.trigger=Bi(d||h!==!0&&h),ue=d&&d._gsap&&d._gsap.stRevert,ue&&(ue=ue(C)),h=h===!0?d:Bi(h),on(o)&&(o={targets:d,className:o}),h&&(g===!1||g===Sn||(g=!g&&h.parentNode&&h.parentNode.style&&bn(h.parentNode).display==="flex"?!1:ni),C.pin=h,Se=Ie.core.getCache(h),Se.spacer?It=Se.pinState:(S&&(S=Bi(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),Se.spacerIsNative=!!S,S&&(Se.spacerState=cc(S))),Se.spacer=pt=S||wt.createElement("div"),pt.classList.add("pin-spacer"),l&&pt.classList.add("pin-spacer-"+l),Se.pinState=It=cc(h)),i.force3D!==!1&&Ie.set(h,{force3D:!0}),C.spacer=pt=Se.spacer,te=bn(h),ze=te[g+A.os2],Xe=Ie.getProperty(h),fe=Ie.quickSetter(h,A.a,ui),Td(h,pt,te),O=cc(h)),K){Mt=ws(K)?qm(K,Km):Km,Z=lc("scroller-start",l,L,A,Mt,0),Je=lc("scroller-end",l,L,A,Mt,0,Z),ct=Z["offset"+A.op.d2];var ye=Bi(vr(L,"content")||L);ot=this.markerStart=lc("start",l,ye,A,Mt,ct,0,m),Qe=this.markerEnd=lc("end",l,ye,A,Mt,ct,0,m),m&&(se=Ie.quickSetter([ot,Qe],A.a,ui)),!G&&!(Dn.length&&vr(L,"fixedMarkers")===!0)&&(Lx(F?St:L),Ie.set([Z,Je],{force3D:!0}),b=Ie.quickSetter(Z,A.a,ui),re=Ie.quickSetter(Je,A.a,ui))}if(m){var ie=m.vars.onUpdate,he=m.vars.onUpdateParams;m.eventCallback("onUpdate",function(){C.update(0,0,1),ie&&ie.apply(m,he||[])})}if(C.previous=function(){return nt[nt.indexOf(C)-1]},C.next=function(){return nt[nt.indexOf(C)+1]},C.revert=function(ne,le){if(!le)return C.kill(!0);var ee=ne!==!1||!C.enabled,xe=Ai;ee!==C.isReverted&&(ee&&(I=Math.max(_e(),C.scroll.rec||0),me=C.progress,$=n&&n.progress()),ot&&[ot,Qe,Z,Je].forEach(function(it){return it.style.display=ee?"none":"block"}),ee&&(Ai=C,C.update(ee)),h&&(!T||!C.isActive)&&(ee?Fx(h,pt,It):Td(h,pt,bn(h),R)),ee||C.update(ee),Ai=xe,C.isReverted=ee)},C.refresh=function(ne,le,ee,xe){if(!((Ai||!C.enabled)&&!le)){if(h&&ne&&Mn){mi(r,"scrollEnd",mg);return}!Gi&&ce&&ce(C),Ai=C,oe.tween&&!ee&&(oe.tween.kill(),oe.tween=0),W&&W.pause(),y&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(H){return H.vars.immediateRender&&H.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var it=ve(),We=Fe(),Ft=m?m.duration():Jn(L,A),ei=$e<=.01||!$e,Bt=0,Et=xe||0,vt=ws(ee)?ee.end:i.end,si=i.endTrigger||d,At=ws(ee)?ee.start:i.start||(i.start===0||!d?0:h?"0 0":"0 100%"),vi=C.pinnedContainer=i.pinnedContainer&&Bi(i.pinnedContainer,C),ji=d&&Math.max(0,nt.indexOf(C))||0,Xt=ji,ti,ai,en,qs,oi,Yt,gn,Za,Pl,Dr,M,D,J;for(K&&ws(ee)&&(D=Ie.getProperty(Z,A.p),J=Ie.getProperty(Je,A.p));Xt-- >0;)Yt=nt[Xt],Yt.end||Yt.refresh(0,1)||(Ai=C),gn=Yt.pin,gn&&(gn===d||gn===h||gn===vi)&&!Yt.isReverted&&(Dr||(Dr=[]),Dr.unshift(Yt),Yt.revert(!0,!0)),Yt!==nt[Xt]&&(ji--,Xt--);for(Ci(At)&&(At=At(C)),At=Vm(At,"start",C),Pe=Qm(At,d,it,A,_e(),ot,Z,C,We,V,G,Ft,m,C._startClamp&&"_startClamp")||(h?-.001:0),Ci(vt)&&(vt=vt(C)),on(vt)&&!vt.indexOf("+=")&&(~vt.indexOf(" ")?vt=(on(At)?At.split(" ")[0]:"")+vt:(Bt=dc(vt.substr(2),it),vt=on(At)?At:(m?Ie.utils.mapRange(0,m.duration(),m.scrollTrigger.start,m.scrollTrigger.end,Pe):Pe)+Bt,si=d)),vt=Vm(vt,"end",C),ke=Math.max(Pe,Qm(vt||(si?"100% 0":Ft),si,it,A,_e()+Bt,Qe,Je,C,We,V,G,Ft,m,C._endClamp&&"_endClamp"))||-.001,Bt=0,Xt=ji;Xt--;)Yt=nt[Xt]||{},gn=Yt.pin,gn&&Yt.start-Yt._pinPush<=Pe&&!m&&Yt.end>0&&(ti=Yt.end-(C._startClamp?Math.max(0,Yt.start):Yt.start),(gn===d&&Yt.start-Yt._pinPush<Pe||gn===vi)&&isNaN(At)&&(Bt+=ti*(1-Yt.progress)),gn===h&&(Et+=ti));if(Pe+=Bt,ke+=Bt,C._startClamp&&(C._startClamp+=Bt),C._endClamp&&!Gi&&(C._endClamp=ke||-.001,ke=Math.min(ke,Jn(L,A))),$e=ke-Pe||(Pe-=.01)&&.001,ei&&(me=Ie.utils.clamp(0,1,Ie.utils.normalize(Pe,ke,I))),C._pinPush=Et,ot&&Bt&&(ti={},ti[A.a]="+="+Bt,vi&&(ti[A.p]="-="+_e()),Ie.set([ot,Qe],ti)),h&&!(Pd&&C.end>=Jn(L,A)))ti=bn(h),qs=A===ii,en=_e(),_t=parseFloat(Xe(A.a))+Et,!Ft&&ke>1&&(M=(F?wt.scrollingElement||ln:L).style,M={style:M,value:M["overflow"+A.a.toUpperCase()]},F&&bn(St)["overflow"+A.a.toUpperCase()]!=="scroll"&&(M.style["overflow"+A.a.toUpperCase()]="scroll")),Td(h,pt,ti),O=cc(h),ai=Sr(h,!0),Za=G&&xr(L,qs?Ei:ii)(),g?(R=[g+A.os2,$e+Et+ui],R.t=pt,Xt=g===ni?yc(h,A)+$e+Et:0,Xt&&(R.push(A.d,Xt+ui),pt.style.flexBasis!=="auto"&&(pt.style.flexBasis=Xt+ui)),fa(R),vi&&nt.forEach(function(H){H.pin===vi&&H.vars.pinSpacing!==!1&&(H._subPinOffset=!0)}),G&&_e(I)):(Xt=yc(h,A),Xt&&pt.style.flexBasis!=="auto"&&(pt.style.flexBasis=Xt+ui)),G&&(oi={top:ai.top+(qs?en-Pe:Za)+ui,left:ai.left+(qs?Za:en-Pe)+ui,boxSizing:"border-box",position:"fixed"},oi[Es]=oi["max"+pa]=Math.ceil(ai.width)+ui,oi[As]=oi["max"+Bd]=Math.ceil(ai.height)+ui,oi[Sn]=oi[Sn+wo]=oi[Sn+bo]=oi[Sn+To]=oi[Sn+Mo]="0",oi[ni]=ti[ni],oi[ni+wo]=ti[ni+wo],oi[ni+bo]=ti[ni+bo],oi[ni+To]=ti[ni+To],oi[ni+Mo]=ti[ni+Mo],yt=zx(It,oi,T),Gi&&_e(0)),n?(Pl=n._initted,Sd(1),n.render(n.duration(),!0,!0),Ue=Xe(A.a)-_t+$e+Et,z=Math.abs($e-Ue)>1,G&&z&&yt.splice(yt.length-2,2),n.render(0,!0,!0),Pl||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Sd(0)):Ue=$e,M&&(M.value?M.style["overflow"+A.a.toUpperCase()]=M.value:M.style.removeProperty("overflow-"+A.a));else if(d&&_e()&&!m)for(ai=d.parentNode;ai&&ai!==St;)ai._pinOffset&&(Pe-=ai._pinOffset,ke-=ai._pinOffset),ai=ai.parentNode;Dr&&Dr.forEach(function(H){return H.revert(!1,!0)}),C.start=Pe,C.end=ke,Re=Be=Gi?I:_e(),!m&&!Gi&&!Kr&&(Re<I&&_e(I),C.scroll.rec=0),C.revert(!1,!0),ae=Ri(),Te&&(B=-1,Te.restart(!0)),Ai=0,n&&N&&(n._initted||$)&&n.progress()!==$&&n.progress($||0,!0).render(n.time(),!0,!0),(ei||me!==C.progress||m||y||n&&!n._initted)&&(n&&!N&&(n._initted||me||n.vars.immediateRender!==!1)&&n.totalProgress(m&&Pe<-.001&&!me?Ie.utils.normalize(Pe,ke,0):me,!0),C.progress=ei||(Re-Pe)/$e===me?0:me),h&&g&&(pt._pinOffset=Math.round(C.progress*Ue)),W&&W.invalidate(),isNaN(D)||(D-=Ie.getProperty(Z,A.p),J-=Ie.getProperty(Je,A.p),uc(Z,A,D),uc(ot,A,D-(xe||0)),uc(Je,A,J),uc(Qe,A,J-(xe||0))),ei&&!Gi&&C.update(),u&&!Gi&&!gt&&(gt=!0,u(C),gt=!1)}},C.getVelocity=function(){return(_e()-Be)/(Ri()-go)*1e3||0},C.endAnimation=function(){mo(C.callbackAnimation),n&&(W?W.progress(1):n.paused()?N||mo(n,C.direction<0,1):mo(n,n.reversed()))},C.labelToScroll=function(ne){return n&&n.labels&&(Pe||C.refresh()||Pe)+n.labels[ne]/n.duration()*$e||0},C.getTrailing=function(ne){var le=nt.indexOf(C),ee=C.direction>0?nt.slice(0,le).reverse():nt.slice(le+1);return(on(ne)?ee.filter(function(xe){return xe.vars.preventOverlaps===ne}):ee).filter(function(xe){return C.direction>0?xe.end<=Pe:xe.start>=ke})},C.update=function(ne,le,ee){if(!(m&&!ee&&!ne)){var xe=Gi===!0?I:C.scroll(),it=ne?0:(xe-Pe)/$e,We=it<0?0:it>1?1:it||0,Ft=C.progress,ei,Bt,Et,vt,si,At,vi,ji;if(le&&(Be=Re,Re=m?_e():xe,v&&(ge=pe,pe=n&&!N?n.totalProgress():We)),p&&h&&!Ai&&!nc&&Mn&&(!We&&Pe<xe+(xe-Be)/(Ri()-go)*p?We=1e-4:We===1&&ke>xe+(xe-Be)/(Ri()-go)*p&&(We=.9999)),We!==Ft&&C.enabled){if(ei=C.isActive=!!We&&We<1,Bt=!!Ft&&Ft<1,At=ei!==Bt,si=At||!!We!=!!Ft,C.direction=We>Ft?1:-1,C.progress=We,si&&!Ai&&(Et=We&&!Ft?0:We===1?1:Ft===1?2:3,N&&(vt=!At&&U[Et+1]!=="none"&&U[Et+1]||U[Et],ji=n&&(vt==="complete"||vt==="reset"||vt in n))),P&&(At||ji)&&(ji||f||!n)&&(Ci(P)?P(C):C.getTrailing(P).forEach(function(en){return en.endAnimation()})),N||(W&&!Ai&&!nc?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",We,n._tTime/n._tDur):(W.vars.totalProgress=We,W.invalidate().restart())):n&&n.totalProgress(We,!!(Ai&&(ae||ne)))),h){if(ne&&g&&(pt.style[g+A.os2]=ze),!G)fe(yo(_t+Ue*We));else if(si){if(vi=!ne&&We>Ft&&ke+1>xe&&xe+1>=Jn(L,A),T)if(!ne&&(ei||vi)){var Xt=Sr(h,!0),ti=xe-Pe;jm(h,St,Xt.top+(A===ii?ti:0)+ui,Xt.left+(A===ii?0:ti)+ui)}else jm(h,pt);fa(ei||vi?yt:O),z&&We<1&&ei||fe(_t+(We===1&&!vi?Ue:0))}}v&&!oe.tween&&!Ai&&!nc&&Te.restart(!0),o&&(At||E&&We&&(We<1||!bd))&&Ao(o.targets).forEach(function(en){return en.classList[ei||E?"add":"remove"](o.className)}),a&&!N&&!ne&&a(C),si&&!Ai?(N&&(ji&&(vt==="complete"?n.pause().totalProgress(1):vt==="reset"?n.restart(!0).pause():vt==="restart"?n.restart(!0):n[vt]()),a&&a(C)),(At||!bd)&&(c&&At&&oa(C,c),Y[Et]&&oa(C,Y[Et]),E&&(We===1?C.kill(!1,1):Y[Et]=0),At||(Et=We===1?1:3,Y[Et]&&oa(C,Y[Et]))),w&&!ei&&Math.abs(C.getVelocity())>(xo(w)?w:2500)&&(mo(C.callbackAnimation),W?W.progress(1):mo(n,vt==="reverse"?1:!We,1))):N&&a&&!Ai&&a(C)}if(re){var ai=m?xe/m.duration()*(m._caScrollDist||0):xe;b(ai+(Z._isFlipped?1:0)),re(ai)}se&&se(-xe/m.duration()*(m._caScrollDist||0))}},C.enable=function(ne,le){C.enabled||(C.enabled=!0,mi(L,"resize",vo),F||mi(L,"scroll",ca),ce&&mi(r,"refreshInit",ce),ne!==!1&&(C.progress=me=0,Re=Be=B=_e()),le!==!1&&C.refresh())},C.getTween=function(ne){return ne&&oe?oe.tween:W},C.setPositions=function(ne,le,ee,xe){if(m){var it=m.scrollTrigger,We=m.duration(),Ft=it.end-it.start;ne=it.start+Ft*ne/We,le=it.start+Ft*le/We}C.refresh(!1,!1,{start:Wm(ne,ee&&!!C._startClamp),end:Wm(le,ee&&!!C._endClamp)},xe),C.update()},C.adjustPinSpacing=function(ne){if(R&&ne){var le=R.indexOf(A.d)+1;R[le]=parseFloat(R[le])+ne+ui,R[1]=parseFloat(R[1])+ne+ui,fa(R)}},C.disable=function(ne,le){if(ne!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,le||W&&W.pause(),I=0,Se&&(Se.uncache=1),ce&&pi(r,"refreshInit",ce),Te&&(Te.pause(),oe.tween&&oe.tween.kill()&&(oe.tween=0)),!F)){for(var ee=nt.length;ee--;)if(nt[ee].scroller===L&&nt[ee]!==C)return;pi(L,"resize",vo),F||pi(L,"scroll",ca)}},C.kill=function(ne,le){C.disable(ne,le),W&&!le&&W.kill(),l&&delete Id[l];var ee=nt.indexOf(C);ee>=0&&nt.splice(ee,1),ee===Hi&&pc>0&&Hi--,ee=0,nt.forEach(function(xe){return xe.scroller===C.scroller&&(ee=1)}),ee||Gi||Kr||(C.scroll.rec=0),n&&(n.scrollTrigger=null,ne&&n.revert({kill:!1}),le||n.kill()),ot&&[ot,Qe,Z,Je].forEach(function(xe){return xe.parentNode&&xe.parentNode.removeChild(xe)}),Eo===C&&(Eo=0),h&&(Se&&(Se.uncache=1),ee=0,nt.forEach(function(xe){return xe.pin===h&&ee++}),ee||(Se.spacer=0)),i.onKill&&i.onKill(C)},nt.push(C),C.enable(!1,!1),ue&&ue(C),n&&n.add&&!$e){var j=C.update;C.update=function(){C.update=j,je.cache++,Pe||ke||C.refresh()},Ie.delayedCall(.01,C.update),$e=.01,Pe=ke=0}else C.refresh();h&&Ox()},r.register=function(i){return ua||(Ie=i||cg(),lg()&&window.document&&r.enable(),ua=_o),ua},r.defaults=function(i){if(i)for(var n in i)oc[n]=i[n];return oc},r.disable=function(i,n){_o=0,nt.forEach(function(a){return a[n?"kill":"disable"](i)}),pi(rt,"wheel",ca),pi(wt,"scroll",ca),clearInterval(ic),pi(wt,"touchcancel",Zn),pi(St,"touchstart",Zn),sc(pi,wt,"pointerdown,touchstart,mousedown",Xm),sc(pi,wt,"pointerup,touchend,mouseup",Ym),_c.kill(),rc(pi);for(var s=0;s<je.length;s+=3)ac(pi,je[s],je[s+1]),ac(pi,je[s],je[s+2])},r.enable=function(){if(rt=window,wt=document,ln=wt.documentElement,St=wt.body,Ie){if(Ao=Ie.utils.toArray,So=Ie.utils.clamp,Cd=Ie.core.context||Zn,Sd=Ie.core.suppressOverwrites||Zn,Nd=rt.history.scrollRestoration||"auto",kd=rt.pageYOffset||0,Ie.core.globals("ScrollTrigger",r),St){_o=1,da=document.createElement("div"),da.style.height="100vh",da.style.position="absolute",xg(),Px(),Jt.register(Ie),r.isTouch=Jt.isTouch,qr=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Rd=Jt.isTouch===1,mi(rt,"wheel",ca),Dd=[rt,wt,ln,St],Ie.matchMedia?(r.matchMedia=function(u){var f=Ie.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Ie.addEventListener("matchMediaInit",function(){_g(),Hd()}),Ie.addEventListener("matchMediaRevert",function(){return gg()}),Ie.addEventListener("matchMedia",function(){Ts(0,1),Is("matchMedia")}),Ie.matchMedia().add("(orientation: portrait)",function(){return wd(),wd})):console.warn("Requires GSAP 3.11.0 or later"),wd(),mi(wt,"scroll",ca);var i=St.hasAttribute("style"),n=St.style,s=n.borderTopStyle,a=Ie.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Sr(St),ii.m=Math.round(o.top+ii.sc())||0,Ei.m=Math.round(o.left+Ei.sc())||0,s?n.borderTopStyle=s:n.removeProperty("border-top-style"),i||(St.setAttribute("style",""),St.removeAttribute("style")),ic=setInterval(Zm,250),Ie.delayedCall(.5,function(){return nc=0}),mi(wt,"touchcancel",Zn),mi(St,"touchstart",Zn),sc(mi,wt,"pointerdown,touchstart,mousedown",Xm),sc(mi,wt,"pointerup,touchend,mouseup",Ym),Ad=Ie.utils.checkPrefix("transform"),mc.push(Ad),ua=Ri(),_c=Ie.delayedCall(.2,Ts).pause(),ha=[wt,"visibilitychange",function(){var u=rt.innerWidth,f=rt.innerHeight;wt.hidden?(Hm=u,Gm=f):(Hm!==u||Gm!==f)&&vo()},wt,"DOMContentLoaded",Ts,rt,"load",Ts,rt,"resize",vo],rc(mi),nt.forEach(function(u){return u.enable(0,1)}),l=0;l<je.length;l+=3)ac(pi,je[l],je[l+1]),ac(pi,je[l],je[l+2])}else if(wt){var c=function u(){r.enable(),wt.removeEventListener("DOMContentLoaded",u)};wt.addEventListener("DOMContentLoaded",c)}}},r.config=function(i){"limitCallbacks"in i&&(bd=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(ic)||(ic=n)&&setInterval(Zm,n),"ignoreMobileResize"in i&&(Rd=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(rc(pi)||rc(mi,i.autoRefreshEvents||"none"),sg=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,n){var s=Bi(i),a=je.indexOf(s),o=Cs(s);~a&&je.splice(a,o?6:2),n&&(o?Dn.unshift(rt,n,St,n,ln,n):Dn.unshift(s,n))},r.clearMatchMedia=function(i){nt.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},r.isInViewport=function(i,n,s){var a=(on(i)?Bi(i):i).getBoundingClientRect(),o=a[s?Es:As]*n||0;return s?a.right-o>0&&a.left+o<rt.innerWidth:a.bottom-o>0&&a.top+o<rt.innerHeight},r.positionInViewport=function(i,n,s){on(i)&&(i=Bi(i));var a=i.getBoundingClientRect(),o=a[s?Es:As],l=n==null?o/2:n in xc?xc[n]*o:~n.indexOf("%")?parseFloat(n)*o/100:parseFloat(n)||0;return s?(a.left+l)/rt.innerWidth:(a.top+l)/rt.innerHeight},r.killAll=function(i){if(nt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var n=Ps.killAll||[];Ps={},n.forEach(function(s){return s()})}},r})();qe.version="3.15.1";qe.saveStyles=function(r){return r?Ao(r).forEach(function(e){if(e&&e.style){var t=an.indexOf(e);t>=0&&an.splice(t,5),an.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ie.core.getCache(e),Cd())}}):an};qe.revert=function(r,e){return Hd(!r,e)};qe.create=function(r,e){return new qe(r,e)};qe.refresh=function(r){return r?vo(!0):(ua||qe.register())&&Ts(!0)};qe.update=function(r){return++je.cache&&br(r===!0?2:0)};qe.clearScrollMemory=yg;qe.maxScroll=function(r,e){return Jn(r,e?Ei:ii)};qe.getScrollFunc=function(r,e){return xr(Bi(r),e?Ei:ii)};qe.getById=function(r){return Id[r]};qe.getAll=function(){return nt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};qe.isScrolling=function(){return!!Mn};qe.snapDirectional=zd;qe.addEventListener=function(r,e){var t=Ps[r]||(Ps[r]=[]);~t.indexOf(e)||t.push(e)};qe.removeEventListener=function(r,e){var t=Ps[r],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};qe.batch=function(r,e){var t=[],i={},n=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var f=[],d=[],h=Ie.delayedCall(n,function(){u(f,d),f=[],d=[]}).pause();return function(g){f.length||h.restart(!0),f.push(g.trigger),d.push(g),s<=f.length&&h.progress(1)}},o;for(o in e)i[o]=o.substr(0,2)==="on"&&Ci(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Ci(s)&&(s=s(),mi(qe,"refresh",function(){return s=e.batchMax()})),Ao(r).forEach(function(l){var c={};for(o in i)c[o]=i[o];c.trigger=l,t.push(qe.create(c))}),t};var tg=function(e,t,i,n){return t>n?e(n):t<0&&e(0),i>n?(n-t)/(i-t):i<0?t/(t-i):1},Ed=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===ln&&r(St,t)},hc={auto:1,scroll:1},Gx=function(e){var t=e.event,i=e.target,n=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Ie.core.getCache(s),o=Ri(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==St&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(hc[(l=bn(s)).overflowY]||hc[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==i&&!Cs(s)&&(hc[(l=bn(s)).overflowY]||hc[l.overflowX]),a._isScrollT=o}(a._isScroll||n==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Sg=function(e,t,i,n){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&Gx,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&mi(wt,Jt.eventTypes[0],ng,!1,!0)},onDisable:function(){return pi(wt,Jt.eventTypes[0],ng,!0)}})},Vx=/(input|label|select|textarea)/i,ig,ng=function(e){var t=Vx.test(e.target.tagName);(t||ig)&&(e._gsapAllow=!0,ig=t)},Wx=function(e){ws(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,n=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Bi(e.target)||ln,u=Ie.core.globals().ScrollSmoother,f=u&&u.get(),d=qr&&(e.content&&Bi(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=xr(c,ii),g=xr(c,Ei),y=1,p=(Jt.isTouch&&rt.visualViewport?rt.visualViewport.scale*rt.visualViewport.width:rt.outerWidth)/rt.innerWidth,_=0,x=Ci(n)?function(){return n(o)}:function(){return n||2.8},E,v,T=Sg(c,e.type,!0,s),S=function(){return v=!1},m=Zn,w=Zn,P=function(){l=Jn(c,ii),w=So(qr?1:0,l),i&&(m=So(0,Jn(c,Ei))),E=Rs},A=function(){d._gsap.y=yo(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(v){requestAnimationFrame(S);var K=yo(o.deltaY/2),V=w(h.v-K);if(d&&V!==h.v+h.offset){h.offset=V-h.v;var C=yo((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",d._gsap.y=C+"px",h.cacheID=je.cache,br()}return!0}h.offset&&A(),v=!0},L,k,F,G,Y=function(){P(),L.isActive()&&L.vars.scrollY>l&&(h()>l?L.progress(1)&&h(l):L.resetTo("scrollY",l))};return d&&Ie.set(d,{y:"+=0"}),e.ignoreCheck=function(U){return qr&&U.type==="touchmove"&&N(U)||y>1.05&&U.type!=="touchstart"||o.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){v=!1;var U=y;y=yo((rt.visualViewport&&rt.visualViewport.scale||1)/p),L.pause(),U!==y&&Ed(c,y>1.01?!0:i?!1:"x"),k=g(),F=h(),P(),E=Rs},e.onRelease=e.onGestureStart=function(U,K){if(h.offset&&A(),!K)G.restart(!0);else{je.cache++;var V=x(),C,ce;i&&(C=g(),ce=C+V*.05*-U.velocityX/.227,V*=tg(g,C,ce,Jn(c,Ei)),L.vars.scrollX=m(ce)),C=h(),ce=C+V*.05*-U.velocityY/.227,V*=tg(h,C,ce,Jn(c,ii)),L.vars.scrollY=w(ce),L.invalidate().duration(V).play(.01),(qr&&L.vars.scrollY>=l||C>=l-1)&&Ie.to({},{onUpdate:Y,duration:V})}a&&a(U)},e.onWheel=function(){L._ts&&L.pause(),Ri()-_>1e3&&(E=0,_=Ri())},e.onChange=function(U,K,V,C,ce){if(Rs!==E&&P(),K&&i&&g(m(C[2]===K?k+(U.startX-U.x):g()+K-C[1])),V){h.offset&&A();var ve=ce[2]===V,Fe=ve?F+U.startY-U.y:h()+V-ce[1],B=w(Fe);ve&&Fe!==B&&(F+=B-Fe),h(B)}(V||K)&&br()},e.onEnable=function(){Ed(c,i?!1:"x"),qe.addEventListener("refresh",Y),mi(rt,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),T.enable()},e.onDisable=function(){Ed(c,!0),pi(rt,"resize",Y),qe.removeEventListener("refresh",Y),T.kill()},e.lockAxis=e.lockAxis!==!1,o=new Jt(e),o.iOS=qr,qr&&!h()&&h(1),qr&&Ie.ticker.add(Zn),G=o._dc,L=Ie.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:vg(h,h(),function(){return L.pause()})},onUpdate:br,onComplete:G.vars.onComplete}),o};qe.sort=function(r){if(Ci(r))return nt.sort(r);var e=rt.pageYOffset||0;return qe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+rt.innerHeight}),nt.sort(r||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};qe.observe=function(r){return new Jt(r)};qe.normalizeScroll=function(r){if(typeof r>"u")return zi;if(r===!0&&zi)return zi.enable();if(r===!1){zi&&zi.kill(),zi=r;return}var e=r instanceof Jt?r:Wx(r);return zi&&zi.target===e.target&&zi.kill(),Cs(e.target)&&(zi=e),e};qe.core={_getVelocityProp:tc,_inputObserver:Sg,_scrollers:je,_proxies:Dn,bridge:{ss:function(){Mn||Is("scrollStart"),Mn=Ri()},ref:function(){return Ai}}};cg()&&Ie.registerPlugin(qe);var bg="1.3.32";function Ag(r,e,t){return Math.max(r,Math.min(e,t))}function Xx(r,e,t){return(1-t)*r+t*e}function Yx(r,e,t,i){return Xx(r,e,1-Math.exp(-t*i))}function Mg(r,e){return(r%e+e)%e}var qx=.05,Kx=class{constructor(){Ce(this,"isRunning",!1);Ce(this,"value",0);Ce(this,"from",0);Ce(this,"to",0);Ce(this,"currentTime",0);Ce(this,"lerp");Ce(this,"duration");Ce(this,"easing");Ce(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=Ag(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Yx(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<qx&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:i,easing:n,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=a}};function Zx(r,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,i)},e)}}var Jx=class{constructor(r,e,{autoResize:t=!0,debounce:i=250}={}){Ce(this,"wrapper");Ce(this,"content");Ce(this,"width",0);Ce(this,"height",0);Ce(this,"scrollHeight",0);Ce(this,"scrollWidth",0);Ce(this,"debouncedResize");Ce(this,"wrapperResizeObserver");Ce(this,"contentResizeObserver");Ce(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ce(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ce(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=Zx(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Rg=class{constructor(){Ce(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},wg=40,$x=.875,Qx=new Set(["button","checkbox","image","reset","submit"]);function jx(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&Qx.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function ev({key:r,shiftKey:e},t,i,n){if(e&&r!==" ")return;let s=t*$x;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:wg};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:wg,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-i};if(r==="End")return{deltaX:0,deltaY:n-i}}var tv=100/6,Zr={passive:!1};function Tg(r,e){return r===1?tv:r===2?e:1}var iv=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Ce(this,"element");Ce(this,"options");Ce(this,"touchStart",{x:0,y:0});Ce(this,"lastDelta",{x:0,y:0});Ce(this,"window",{width:0,height:0});Ce(this,"emitter",new Rg);Ce(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Ce(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:r})});Ce(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Ce(this,"onWheel",r=>{let{deltaMode:e}=r,{deltaX:t,deltaY:i}=r,n=Tg(e,this.window.width),s=Tg(e,this.window.height);t*=n,i*=s,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:r})});Ce(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Zr),this.element.addEventListener("touchstart",this.onTouchStart,Zr),this.element.addEventListener("touchmove",this.onTouchMove,Zr),this.element.addEventListener("touchend",this.onTouchEnd,Zr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Zr),this.element.removeEventListener("touchstart",this.onTouchStart,Zr),this.element.removeEventListener("touchmove",this.onTouchMove,Zr),this.element.removeEventListener("touchend",this.onTouchEnd,Zr)}},Eg=r=>Math.min(1,1.001-2**(-10*r)),Co=new WeakMap,Cg=class Pg{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:h=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:y=1,autoResize:p=!0,prevent:_,virtualScroll:x,overscroll:E=!0,autoRaf:v=!1,anchors:T=!1,autoToggle:S=!1,allowNestedScroll:m=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:P=w,stopInertiaOnNavigate:A=!1,respectReducedMotion:N=!0,smoothKeyboard:L=!1}={}){Ce(this,"_isScrolling",!1);Ce(this,"_isStopped",!1);Ce(this,"_isLocked",!1);Ce(this,"_isManuallyLocked",!1);Ce(this,"_preventNextNativeScrollEvent",!1);Ce(this,"_resetVelocityTimeout",null);Ce(this,"_rafId",null);Ce(this,"_isDraggingSelection",!1);Ce(this,"_pressedNode",null);Ce(this,"nestedInstances",new Set);Ce(this,"_nestedSweepFrame",0);Ce(this,"_adopter",null);Ce(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ce(this,"isTouching");Ce(this,"isIos");Ce(this,"time",0);Ce(this,"userData",{});Ce(this,"lastVelocity",0);Ce(this,"velocity",0);Ce(this,"direction",0);Ce(this,"options");Ce(this,"targetScroll");Ce(this,"animatedScroll");Ce(this,"animate",new Kx);Ce(this,"emitter",new Rg);Ce(this,"dimensions");Ce(this,"virtualScroll");Ce(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ce(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ce(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ce(this,"onClick",e=>{let t=e.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(n){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=n,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Ce(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ce(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Ce(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ce(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(jx(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let s=i;s;s=s.parentNode??s.host??null)t.push(s)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let n=ev(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Mg(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:e},t)});Ce(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:n,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let a=s.type.includes("touch"),o=s.type.includes("wheel"),l=s.type==="keydown";if(a&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&a&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,f=this.options.allowNestedScroll==="smooth";if(c||u&&!f)return;let d=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let h=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,y=S=>typeof g=="function"&&g?.(S)||S.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||a&&S.hasAttribute?.("data-lenis-prevent-touch")||o&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),p=h.find(S=>S instanceof HTMLElement&&(y(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:i,deltaY:n})));if(p){f&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!h.slice(h.indexOf(p)).some(S=>S instanceof HTMLElement&&y(S))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;let _=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,x=!_&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!x){s.cancelable&&s.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let E=n;this.options.gestureOrientation==="both"?E=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(E=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:n)>0||this.animatedScroll===this.limit&&(this._adopter?E:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let v=a&&this.options.syncTouch,T=a&&s.type==="touchend";T&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...v?{lerp:T?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ce(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ce(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=bg,window.lenis||(window.lenis={}),window.lenis.version=bg,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Eg:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:h,orientation:d,touchMultiplier:g,wheelMultiplier:y,autoResize:p,prevent:_,virtualScroll:x,overscroll:E,autoRaf:v,anchors:T,autoToggle:S,allowNestedScroll:m,naiveDimensions:P,stopInertiaOnNavigate:A,respectReducedMotion:N,smoothKeyboard:L},this.dimensions=new Jx(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new iv(i,{touchMultiplier:g,wheelMultiplier:y}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Co.set(this.rootElement,this)}static get(e){return Co.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Co.get(this.rootElement)===this&&Co.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let s=n[0],a=n[n.length-1],o=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=o,c=Math.hypot(i.clientX-a.right,i.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?i=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let h=e,g=t;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let y=null;if(typeof h=="string"?(y=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),y||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(y=h),y){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?T.left:T.top}let p=y.getBoundingClientRect(),_=getComputedStyle(y),x=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),E=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);h=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(v)?0:v)}}if(typeof h=="number"){if(h+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let y=h-this.animatedScroll;y>this.limit/2?h-=this.limit:y<-this.limit/2&&(h+=this.limit)}}else h=Ag(0,h,this.limit);if(h===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=d??{},i){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=h),typeof o=="number"&&typeof l!="function"?l=Eg:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,h,{duration:o,easing:l,lerp:a,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(y,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=y-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=y,this.setScroll(this.scroll),s&&(this.targetScroll=y),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Co.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,a=n&&!s?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Pg({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let s=e._lenis,a,o,l,c,u,f,d,h,g,y;if(n-(s.time??0)>2e3){s.time=Date.now();let m=window.getComputedStyle(e);if(s.computedStyle=m,a=["auto","overlay","scroll"].includes(m.overflowX),o=["auto","overlay","scroll"].includes(m.overflowY),u=["auto"].includes(m.overscrollBehaviorX),f=["auto"].includes(m.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,h=e.scrollHeight,g=e.clientWidth,y=e.clientHeight,l=d>g,c=h>y,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=h,s.clientWidth=g,s.clientHeight=y,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=f}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,d=s.scrollWidth,h=s.scrollHeight,g=s.clientWidth,y=s.clientHeight,u=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",_,x,E,v,T,S;if(p==="horizontal")_=Math.round(e.scrollLeft),x=d-g,E=t,v=a,T=l,S=u;else if(p==="vertical")_=Math.round(e.scrollTop),x=h-y,E=i,v=o,T=c,S=f;else return!1;return!S&&(_>=x||_<=0)?!0:(E>0?_<x:_>0)&&v&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Mg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var a0=0,xf=1,o0=2;var ll=1,l0=2,Fa=3,as=0,xi=1,or=2,Bs=0,Ba=1,vf=2,Sf=3,bf=4,c0=5;var zs=100,u0=101,h0=102,d0=103,f0=104,p0=200,m0=201,g0=202,_0=203,Mf=204,wf=205,y0=206,x0=207,v0=208,S0=209,b0=210,M0=211,w0=212,T0=213,E0=214,Zc=0,Jc=1,$c=2,Pa=3,Qc=4,jc=5,eu=6,tu=7,Eu=0,A0=1,R0=2,Rn=0,Tf=1,Ef=2,Af=3,Rf=4,Cf=5,Pf=6,If=7;var kf=300,kr=301,os=302,cl=303,ul=304,iu=1e3,jn=1001,nu=1002,Wt=1003,Au=1004;var Lf=1005;var Vi=1006,C0=1007;var Hs=1008;var Qi=1009,Df=1010,Nf=1011,za=1012,Ru=1013,zn=1014,mn=1015,Hn=1016,Cu=1017,Pu=1018,Gs=1020,Uf=35902,Of=35899,Ff=1021,Bf=1022,Gn=1023,er=1026,lr=1027,Iu=1028,ku=1029,ls=1030,Lu=1031;var Du=1033,hl=33776,dl=33777,fl=33778,pl=33779,Nu=35840,Uu=35841,Ou=35842,Fu=35843,Bu=36196,zu=37492,Hu=37496,Gu=37488,Vu=37489,ml=37490,Wu=37491,Xu=37808,Yu=37809,qu=37810,Ku=37811,Zu=37812,Ju=37813,$u=37814,Qu=37815,ju=37816,eh=37817,th=37818,ih=37819,nh=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,gl=36285,uh=36286;var Fo=2300,ru=2301,qc=2302,hf=2303,df=2400,ff=2401,pf=2402;var P0=3200;var _l=0,I0=1,Lr="",hn="srgb",Bo="srgb-linear",zo="linear",bt="srgb";var Kc=7680;var k0=519,L0=512,D0=513,N0=514,zf=515,U0=516,O0=517,Hf=518,Gf=519,F0=35044,Vf=35048;var Wf="300 es",Tn=2e3,Ia=2001;function nv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var rv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rv.Float16Array=Float16Array);function sv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ho(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function B0(){let r=Ho("canvas");return r.style.display="block",r}var Ig={},ka=null;function Xf(...r){let e="THREE."+r.shift();ka?ka("log",e,...r):console.log(e,...r)}function z0(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ge(...r){r=z0(r);let e="THREE."+r.shift();if(ka)ka("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function He(...r){r=z0(r);let e="THREE."+r.shift();if(ka)ka("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function En(...r){let e=r.join(" ");e in Ig||(Ig[e]=!0,Ge(...r))}function H0(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var G0={[Zc]:Zc,[$c]:eu,[Qc]:Qc,[Pa]:jc,[Jc]:Jc,[eu]:$c,[tu]:tu,[jc]:Pa},tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kg=1234567,Uo=Math.PI/180,La=180/Math.PI;function Ha(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pi[r&255]+Pi[r>>8&255]+Pi[r>>16&255]+Pi[r>>24&255]+"-"+Pi[e&255]+Pi[e>>8&255]+"-"+Pi[e>>16&15|64]+Pi[e>>24&255]+"-"+Pi[t&63|128]+Pi[t>>8&255]+"-"+Pi[t>>16&255]+Pi[t>>24&255]+Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]).toLowerCase()}function at(r,e,t){return Math.max(e,Math.min(t,r))}function Yf(r,e){return(r%e+e)%e}function av(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function ov(r,e,t){return r!==e?(t-r)/(e-r):0}function Oo(r,e,t){return(1-t)*r+t*e}function lv(r,e,t,i){return Oo(r,e,1-Math.exp(-t*i))}function cv(r,e=1){return e-Math.abs(Yf(r,e*2)-e)}function uv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function hv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function dv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function fv(r,e){return r+Math.random()*(e-r)}function pv(r){return r*(.5-Math.random())}function mv(r){r!==void 0&&(kg=r);let e=kg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gv(r){return r*Uo}function _v(r){return r*La}function yv(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function xv(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function yl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function vv(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),f=s((e-i)/2),d=a((e-i)/2),h=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":r.set(o*u,l*f,l*d,o*c);break;case"YZY":r.set(l*d,o*u,l*f,o*c);break;case"ZXZ":r.set(l*f,l*d,o*u,o*c);break;case"XZX":r.set(o*u,l*g,l*h,o*c);break;case"YXY":r.set(l*h,o*u,l*g,o*c);break;case"ZYZ":r.set(l*g,l*h,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function qf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V0(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=qf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function W0(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=qf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Kf={DEG2RAD:Uo,RAD2DEG:La,generateUUID:Ha,clamp:at,euclideanModulo:Yf,mapLinear:av,inverseLerp:ov,lerp:Oo,damp:lv,pingpong:cv,smoothstep:uv,smootherstep:hv,randInt:dv,randFloat:fv,randFloatSpread:pv,seededRandom:mv,degToRad:gv,radToDeg:_v,isPowerOfTwo:yv,ceilPowerOfTwo:xv,floorPowerOfTwo:yl,setQuaternionFromProperEuler:vv,normalize:W0,denormalize:V0},jf=class jf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jf.prototype.isVector2=!0;var et=jf,ir=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],f=i[n+3],d=s[a+0],h=s[a+1],g=s[a+2],y=s[a+3];if(f!==y||l!==d||c!==h||u!==g){let p=l*d+c*h+u*g+f*y;p<0&&(d=-d,h=-h,g=-g,y=-y,p=-p);let _=1-o;if(p<.9995){let x=Math.acos(p),E=Math.sin(x);_=Math.sin(_*x)/E,o=Math.sin(o*x)/E,l=l*_+d*o,c=c*_+h*o,u=u*_+g*o,f=f*_+y*o}else{l=l*_+d*o,c=c*_+h*o,u=u*_+g*o,f=f*_+y*o;let x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],f=s[a],d=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*h-c*d,e[t+1]=l*g+u*d+c*f-o*h,e[t+2]=c*g+u*h+o*d-l*f,e[t+3]=u*g-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),f=o(s/2),d=l(i/2),h=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-n)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(n+a)/h,this._z=(s+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(s-c)/h,this._x=(n+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-n)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+n*c-s*l,this._y=n*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ep=class ep{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),u=2*(o*t-s*n),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=n+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ep.prototype.isVector3=!0;var q=ep,Gd=new q,Lg=new ir,tp=class tp{constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],y=n[0],p=n[3],_=n[6],x=n[1],E=n[4],v=n[7],T=n[2],S=n[5],m=n[8];return s[0]=a*y+o*x+l*T,s[3]=a*p+o*E+l*S,s[6]=a*_+o*v+l*m,s[1]=c*y+u*x+f*T,s[4]=c*p+u*E+f*S,s[7]=c*_+u*v+f*m,s[2]=d*y+h*x+g*T,s[5]=d*p+h*E+g*S,s[8]=d*_+h*v+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,h=c*s-a*l,g=t*f+i*d+n*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(n*c-u*i)*y,e[2]=(o*i-n*a)*y,e[3]=d*y,e[4]=(u*t-n*l)*y,e[5]=(n*s-o*t)*y,e[6]=h*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vd.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vd.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tp.prototype.isMatrix3=!0;var Ye=tp,Vd=new Ye,Dg=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ng=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let r={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(n.r=Cr(n.r),n.g=Cr(n.g),n.b=Cr(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(n.r=Ca(n.r),n.g=Ca(n.g),n.b=Ca(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Lr?zo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Bo]:{primaries:e,whitePoint:i,transfer:zo,toXYZ:Dg,fromXYZ:Ng,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Dg,fromXYZ:Ng,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),r}var ht=Sv();function Cr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ca(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ma,su=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ma===void 0&&(ma=Ho("canvas")),ma.width=e.width,ma.height=e.height;let n=ma.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ma}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Cr(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cr(t[i]/255)*255):t[i]=Cr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bv=0,Da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Ha(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Wd(n[a].image)):s.push(Wd(n[a]))}else s=Wd(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Wd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?su.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Mv=0,Xd=new q,$i=class r extends tr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=jn,n=jn,s=Vi,a=Hs,o=Gn,l=Qi,c=r.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Ha(),this.name="",this.source=new Da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case iu:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case nu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case iu:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case nu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$i.DEFAULT_IMAGE=null;$i.DEFAULT_MAPPING=kf;$i.DEFAULT_ANISOTROPY=1;var ip=class ip{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],y=l[2],p=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(h+1)/2,T=(_+1)/2,S=(u+d)/4,m=(f+y)/4,w=(g+p)/4;return E>v&&E>T?E<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(E),n=S/i,s=m/i):v>T?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=S/n,s=w/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=m/s,n=w/s),this.set(i,n,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-y)/x,this.z=(d-u)/x,this.w=Math.acos((c+h+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ip.prototype.isVector4=!0;var Lt=ip,au=class extends tr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new $i({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Da(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends au{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends $i{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ou=class extends $i{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tu=class Tu{constructor(e,t,i,n,s,a,o,l,c,u,f,d,h,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,u,f,d,h,g,y,p)}set(e,t,i,n,s,a,o,l,c,u,f,d,h,g,y,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=d,_[3]=h,_[7]=g,_[11]=y,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/ga.setFromMatrixColumn(e,0).length(),s=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*u,h=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,g=c*u,y=c*f;t[0]=d+y*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,g=c*u,y=c*f;t[0]=d-y*o,t[4]=-a*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=g*c-h,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-d*f,t[8]=g*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,h=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=a*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wv,e,Tv)}lookAt(e,t,i){let n=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Jr.crossVectors(i,cn),Jr.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Jr.crossVectors(i,cn)),Jr.normalize(),Sc.crossVectors(cn,Jr),n[0]=Jr.x,n[4]=Sc.x,n[8]=cn.x,n[1]=Jr.y,n[5]=Sc.y,n[9]=cn.y,n[2]=Jr.z,n[6]=Sc.z,n[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],y=i[6],p=i[10],_=i[14],x=i[3],E=i[7],v=i[11],T=i[15],S=n[0],m=n[4],w=n[8],P=n[12],A=n[1],N=n[5],L=n[9],k=n[13],F=n[2],G=n[6],Y=n[10],U=n[14],K=n[3],V=n[7],C=n[11],ce=n[15];return s[0]=a*S+o*A+l*F+c*K,s[4]=a*m+o*N+l*G+c*V,s[8]=a*w+o*L+l*Y+c*C,s[12]=a*P+o*k+l*U+c*ce,s[1]=u*S+f*A+d*F+h*K,s[5]=u*m+f*N+d*G+h*V,s[9]=u*w+f*L+d*Y+h*C,s[13]=u*P+f*k+d*U+h*ce,s[2]=g*S+y*A+p*F+_*K,s[6]=g*m+y*N+p*G+_*V,s[10]=g*w+y*L+p*Y+_*C,s[14]=g*P+y*k+p*U+_*ce,s[3]=x*S+E*A+v*F+T*K,s[7]=x*m+E*N+v*G+T*V,s[11]=x*w+E*L+v*Y+T*C,s[15]=x*P+E*k+v*U+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],y=e[7],p=e[11],_=e[15],x=l*h-c*d,E=o*h-c*f,v=o*d-l*f,T=a*h-c*u,S=a*d-l*u,m=a*f-o*u;return t*(y*x-p*E+_*v)-i*(g*x-p*T+_*S)+n*(g*E-y*T+_*m)-s*(g*v-y*S+p*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],y=e[13],p=e[14],_=e[15],x=t*o-i*a,E=t*l-n*a,v=t*c-s*a,T=i*l-n*o,S=i*c-s*o,m=n*c-s*l,w=u*y-f*g,P=u*p-d*g,A=u*_-h*g,N=f*p-d*y,L=f*_-h*y,k=d*_-h*p,F=x*k-E*L+v*N+T*A-S*P+m*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return e[0]=(o*k-l*L+c*N)*G,e[1]=(n*L-i*k-s*N)*G,e[2]=(y*m-p*S+_*T)*G,e[3]=(d*S-f*m-h*T)*G,e[4]=(l*A-a*k-c*P)*G,e[5]=(t*k-n*A+s*P)*G,e[6]=(p*v-g*m-_*E)*G,e[7]=(u*m-d*v+h*E)*G,e[8]=(a*L-o*A+c*w)*G,e[9]=(i*A-t*L-s*w)*G,e[10]=(g*S-y*v+_*x)*G,e[11]=(f*v-u*S-h*x)*G,e[12]=(o*P-a*N-l*w)*G,e[13]=(t*N-i*P+n*w)*G,e[14]=(y*E-g*T-p*x)*G,e[15]=(u*T-f*E+d*x)*G,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,d=s*c,h=s*u,g=s*f,y=a*u,p=a*f,_=o*f,x=l*c,E=l*u,v=l*f,T=i.x,S=i.y,m=i.z;return n[0]=(1-(y+_))*T,n[1]=(h+v)*T,n[2]=(g-E)*T,n[3]=0,n[4]=(h-v)*S,n[5]=(1-(d+_))*S,n[6]=(p+x)*S,n[7]=0,n[8]=(g+E)*m,n[9]=(p-x)*m,n[10]=(1-(d+y))*m,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ga.set(n[0],n[1],n[2]).length(),o=ga.set(n[4],n[5],n[6]).length(),l=ga.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Nn.copy(this);let c=1/a,u=1/o,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=Tn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-n),d=(t+e)/(t-e),h=(i+n)/(i-n),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===Tn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Ia)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Tn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-n),d=-(t+e)/(t-e),h=-(i+n)/(i-n),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===Tn)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===Ia)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Tu.prototype.isMatrix4=!0;var Pt=Tu,ga=new q,Nn=new Pt,wv=new q(0,0,0),Tv=new q(1,1,1),Jr=new q,Sc=new q,cn=new q,Ug=new Pt,Og=new ir,nr=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],f=n[2],d=n[6],h=n[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ug.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ug,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Og.setFromEuler(this),this.setFromQuaternion(Og,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nr.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ev=0,Fg=new q,_a=new ir,Mr=new Pt,bc=new q,Po=new q,Av=new q,Rv=new ir,Bg=new q(1,0,0),zg=new q(0,1,0),Hg=new q(0,0,1),Gg={type:"added"},Cv={type:"removed"},ya={type:"childadded",child:null},Yd={type:"childremoved",child:null},qd=!0,Kd=!0,Wi=class r extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new q,t=new nr,i=new ir,n=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Ye}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=qd,this.matrixWorldAutoUpdate=Kd,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(Bg,e)}rotateY(e){return this.rotateOnAxis(zg,e)}rotateZ(e){return this.rotateOnAxis(Hg,e)}translateOnAxis(e,t){return Fg.copy(e).applyQuaternion(this.quaternion),this.position.add(Fg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bg,e)}translateY(e){return this.translateOnAxis(zg,e)}translateZ(e){return this.translateOnAxis(Hg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bc.copy(e):bc.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Po,bc,this.up):Mr.lookAt(bc,Po,this.up),this.quaternion.setFromRotationMatrix(Mr),n&&(Mr.extractRotation(n.matrixWorld),_a.setFromRotationMatrix(Mr),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gg),ya.child=e,this.dispatchEvent(ya),ya.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cv),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gg),ya.child=e,this.dispatchEvent(ya),ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,Av),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Rv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kd=e}};Wi.DEFAULT_UP=new q(0,1,0);var Rr=class extends Wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),_=this._getHandJoint(c,y);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Zd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=ht.workingColorSpace){if(e=Yf(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Zd(a,s,e+1/3),this.g=Zd(a,s,e),this.b=Zd(a,s,e-1/3)}return ht.colorSpaceToWorking(this,n),this}setStyle(e,t=hn){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=X0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ht.workingToColorSpace(Ii.copy(this),e),Math.round(at(Ii.r*255,0,255))*65536+Math.round(at(Ii.g*255,0,255))*256+Math.round(at(Ii.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Ii.copy(this),t);let i=Ii.r,n=Ii.g,s=Ii.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Ii.copy(this),t),e.r=Ii.r,e.g=Ii.g,e.b=Ii.b,e}getStyle(e=hn){ht.workingToColorSpace(Ii.copy(this),e);let t=Ii.r,i=Ii.g,n=Ii.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(ks),Un.s===0&&(Un.h=ks.h),ks.s===0&&(ks.h=Un.h);let i=Oo(Un.h,ks.h,t),n=Oo(Un.s,ks.s,t),s=Oo(Un.l,ks.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new Ke;Ke.NAMES=X0;var Os=class extends Wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new q,wr=new q,Jd=new q,Tr=new q,xa=new q,va=new q,Vg=new q,$d=new q,Qd=new q,jd=new q,ef=new Lt,tf=new Lt,nf=new Lt,Wo=class r{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),On.subVectors(e,t),n.cross(On);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){On.subVectors(n,t),wr.subVectors(i,t),Jd.subVectors(e,t);let a=On.dot(On),o=On.dot(wr),l=On.dot(Jd),c=wr.dot(wr),u=wr.dot(Jd),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Tr)===null?!1:Tr.x>=0&&Tr.y>=0&&Tr.x+Tr.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tr.x),l.addScaledVector(a,Tr.y),l.addScaledVector(o,Tr.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,t),tf.fromBufferAttribute(e,i),nf.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ef,s.x),a.addScaledVector(tf,s.y),a.addScaledVector(nf,s.z),a}static isFrontFacing(e,t,i,n){return On.subVectors(i,t),wr.subVectors(e,t),On.cross(wr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),On.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;xa.subVectors(n,i),va.subVectors(s,i),$d.subVectors(e,i);let l=xa.dot($d),c=va.dot($d);if(l<=0&&c<=0)return t.copy(i);Qd.subVectors(e,n);let u=xa.dot(Qd),f=va.dot(Qd);if(u>=0&&f<=u)return t.copy(n);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(xa,a);jd.subVectors(e,s);let h=xa.dot(jd),g=va.dot(jd);if(g>=0&&h<=g)return t.copy(s);let y=h*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(va,o);let p=u*g-h*f;if(p<=0&&f-u>=0&&h-g>=0)return Vg.subVectors(s,n),o=(f-u)/(f-u+(h-g)),t.copy(n).addScaledVector(Vg,o);let _=1/(p+y+d);return a=y*_,o=d*_,t.copy(i).addScaledVector(xa,a).addScaledVector(va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rr=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(s,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Io),wc.subVectors(this.max,Io),Sa.subVectors(e.a,Io),ba.subVectors(e.b,Io),Ma.subVectors(e.c,Io),!rf(Iv,Sa,ba,Ma,wc)))return!1;$r.subVectors(ba,Sa),Qr.subVectors(Ma,ba),Ls.subVectors(Sa,Ma);let t=[0,-$r.z,$r.y,0,-Qr.z,Qr.y,0,-Ls.z,Ls.y,$r.z,0,-$r.x,Qr.z,0,-Qr.x,Ls.z,0,-Ls.x,-$r.y,$r.x,0,-Qr.y,Qr.x,0,-Ls.y,Ls.x,0];return rf(t,Sa,ba,Ma,wc)?(Tc.crossVectors($r,Qr),t=[Tc.x,Tc.y,Tc.z],rf(t,Sa,ba,Ma,wc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Er=[new q,new q,new q,new q,new q,new q,new q,new q],Fn=new q,Mc=new rr,Sa=new q,ba=new q,Ma=new q,$r=new q,Qr=new q,Ls=new q,Io=new q,wc=new q,Tc=new q,Ds=new q,Iv=[1,0,0,0,1,0,0,0,1];function rf(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Ds.fromArray(r,s);let o=n.x*Math.abs(Ds.x)+n.y*Math.abs(Ds.y)+n.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=i.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ri=new q,Ec=new et,kv=0,dn=class extends tr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=F0,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?qf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXY(t,Ec.x,Ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix3(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):W0(e,this.array)}};var Xo=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yo=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var An=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lv=new rr,ko=new q,sf=new q,es=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lv.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ko,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(sf)),this.expandByPoint(ko.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dv=0,wn=new Pt,af=new Wi,wa=new q,un=new rr,Lo=new rr,$n=new q,Ac=new q,Rc=new q,sr=class r extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nv(e)?Yo:Xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new An(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,un.min),Rc.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Lo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ac.addVectors(un.min,Lo.min),Rc.addVectors(un.max,Lo.max),un.expandByPoint(Ac),un.expandByPoint(Rc)):(un.expandByPoint(Lo.min),un.expandByPoint(Lo.max))}un.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)$n.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared($n));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$n.fromBufferAttribute(o,c),l&&(wa.fromBufferAttribute(e,c),$n.add(wa)),n=Math.max(n,i.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new q,l[P]=new q;let u=new q,f=new q,d=new q,h=new et,g=new et,y=new et,p=new q,_=new q;function x(P,A,N){c[P]=c[A]=c[N]=1,u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,N),h.fromBufferAttribute(s,P),g.fromBufferAttribute(s,A),y.fromBufferAttribute(s,N),f.sub(u),d.sub(u),g.sub(h),y.sub(h);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(L),_.copy(d).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(L),o[P].add(p),o[A].add(p),o[N].add(p),l[P].add(_),l[A].add(_),l[N].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let N=E[P],L=N.start,k=N.count;for(let F=L,G=Math.min(e.count,L+k);F<G;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new q,T=new q,S=new q,m=new q;function w(P){S.fromBufferAttribute(n,P),m.copy(S);let A=o[P];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),T.crossVectors(m,A);let L=T.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,A=i.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let n=new q,s=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,s),f.subVectors(n,s),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(n,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let _=0;_<u;_++)d[g++]=c[h++]}return new dn(d,u,f)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var of=new q,Nv=new q,Uv=new Ye,Bn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=of.subVectors(i,t).cross(Nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(of),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Uv.getNormalMatrix(e),n=this.coplanarPoint(of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ov=0,Pr=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=Ba,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mf,this.blendDst=wf,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=k0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kc,this.stencilZFail=Kc,this.stencilZPass=Kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ar=new q,lf=new q,Cc=new q,Pc=new q,lu=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ar.copy(this.origin).addScaledVector(this.direction,t),Ar.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){lf.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Pc.copy(this.origin).sub(lf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Cc),o=Pc.dot(this.direction),l=-Pc.dot(Cc),c=Pc.lengthSq(),u=Math.abs(1-a*a),f,d,h,g;if(u>0)if(f=a*l-o,d=a*o-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let y=1/u;f*=y,d*=y,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(lf).addScaledVector(Cc,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ar.subVectors(e.center,this.origin);let i=Ar.dot(this.direction),n=Ar.dot(Ar)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ar)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,_=i.x-a.x,x=i.y-a.y,E=i.z-a.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(u),m,w,P,A,N,L,k,F,G,Y,U,K;if(v>=T&&v>=S?(P=l,L=f,G=g,K=_,l>=0?(m=c,w=u,A=d,N=h,k=y,F=p,Y=x,U=E):(m=u,w=c,A=h,N=d,k=p,F=y,Y=E,U=x)):T>=S?(P=c,L=d,G=y,K=x,c>=0?(m=u,w=l,A=h,N=f,k=p,F=g,Y=E,U=_):(m=l,w=u,A=f,N=h,k=g,F=p,Y=_,U=E)):(P=u,L=h,G=p,K=E,u>=0?(m=l,w=c,A=f,N=d,k=g,F=y,Y=_,U=x):(m=c,w=l,A=d,N=f,k=y,F=g,Y=x,U=_)),P===0)return null;let V=m/P,C=w/P,ce=1/P,ve=A-V*L,Fe=N-C*L,B=k-V*G,ae=F-C*G,me=Y-V*K,_e=U-C*K,oe=me*ae-_e*B,Se=ve*_e-Fe*me,dt=B*Fe-ae*ve;if(n){if(oe<0||Se<0||dt<0)return null}else if((oe<0||Se<0||dt<0)&&(oe>0||Se>0||dt>0))return null;let Re=oe+Se+dt;if(Re===0)return null;let Be=ce*(oe*L+Se*G+dt*K);return(Re>0?Be<0:Be>0)?null:this.at(Be/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cu=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wg=new Pt,Ns=new lu,Ic=new es,Xg=new q,kc=new q,Lc=new q,Dc=new q,Yg=new q,qg=new q,Kg=new q,Nc=new et,Uc=new et,Oc=new et,cf=new Lt,Fc=new Lt,Zg=new q,Bc=new q,$t=class extends Wi{constructor(e=new sr,t=new cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,s=n.attributes[e],a=n.morphAttributes[e],o=n.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Fc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(cf.fromBufferAttribute(a[c],t),o?Fc.addScaledVector(cf,f):Fc.addScaledVector(cf.sub(i),f))}i.add(Fc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(s),Ns.copy(e.ray).recast(e.near),!(Ic.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ic,Xg)===null||Ns.origin.distanceToSquared(Xg)>(e.far-e.near)**2))&&(Wg.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(Wg),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],_=a[p.materialIndex],x=Math.max(p.start,h.start),E=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let v=x,T=E;v<T;v+=3){let S=o.getX(v),m=o.getX(v+1),w=o.getX(v+2);n=zc(this,_,e,i,c,u,f,S,m,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let g=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let p=g,_=y;p<_;p+=3){let x=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);n=zc(this,a,e,i,c,u,f,x,E,v),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],_=a[p.materialIndex],x=Math.max(p.start,h.start),E=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let v=x,T=E;v<T;v+=3){let S=v,m=v+1,w=v+2;n=zc(this,_,e,i,c,u,f,S,m,w),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let p=g,_=y;p<_;p+=3){let x=p,E=p+1,v=p+2;n=zc(this,a,e,i,c,u,f,x,E,v),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function Fv(r,e,t,i,n,s,a,o){let l;if(e.side===xi?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===as,o),l===null)return null;Bc.copy(o),Bc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Bc);return c<t.near||c>t.far?null:{distance:c,point:Bc.clone(),object:r}}function zc(r,e,t,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,kc),r.getVertexAttribute("position",l,Lc),r.getVertexAttribute("position",c,Dc);let u=Fv(r,e,t,i,kc,Lc,Dc,Zg);if(u){let f=new q;Wo.getBarycoord(Zg,kc,Lc,Dc,f),n&&(r.getVertexAttribute("uv",o,Nc),r.getVertexAttribute("uv",l,Uc),r.getVertexAttribute("uv",c,Oc),u.uv=new et().addScaledVector(Nc,f.x).addScaledVector(Uc,f.y).addScaledVector(Oc,f.z)),s&&(r.getVertexAttribute("uv1",o,Nc),r.getVertexAttribute("uv1",l,Uc),r.getVertexAttribute("uv1",c,Oc),u.uv1=new et().addScaledVector(Nc,f.x).addScaledVector(Uc,f.y).addScaledVector(Oc,f.z)),a&&(r.getVertexAttribute("normal",o,Yg),r.getVertexAttribute("normal",l,qg),r.getVertexAttribute("normal",c,Kg),u.normal=new q().addScaledVector(Yg,f.x).addScaledVector(qg,f.y).addScaledVector(Kg,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new q,materialIndex:0};Wo.getNormal(kc,Lc,Dc,d.normal),u.face=d,u.barycoord=f}return u}var qo=class extends $i{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Wt,u=Wt,f,d){super(null,a,o,l,c,u,n,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=class extends dn{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ta=new Pt,Jg=new Pt,Hc=[],$g=new rr,Bv=new Pt,Do=new $t,No=new es,Zo=class extends $t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Bv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ta),$g.copy(e.boundingBox).applyMatrix4(Ta),this.boundingBox.union($g)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ta),No.copy(e.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),e.ray.intersectsSphere(No)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ta),Jg.multiplyMatrices(i,Ta),Do.matrixWorld=Jg,Do.raycast(e,Hc);for(let a=0,o=Hc.length;a<o;a++){let l=Hc[a];l.instanceId=s,l.object=this,t.push(l)}Hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(n*this.count),n,this.count,Iu,mn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new es,zv=new et(.5,.5),Gc=new q,ts=class{constructor(e=new Bn,t=new Bn,i=new Bn,n=new Bn,s=new Bn,a=new Bn){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],y=s[9],p=s[10],_=s[11],x=s[12],E=s[13],v=s[14],T=s[15];if(n[0].setComponents(c-a,h-u,_-g,T-x).normalize(),n[1].setComponents(c+a,h+u,_+g,T+x).normalize(),n[2].setComponents(c+o,h+f,_+y,T+E).normalize(),n[3].setComponents(c-o,h-f,_-y,T-E).normalize(),i)n[4].setComponents(l,d,p,v).normalize(),n[5].setComponents(c-l,h-d,_-p,T-v).normalize();else if(n[4].setComponents(c-l,h-d,_-p,T-v).normalize(),t===Tn)n[5].setComponents(c+l,h+d,_+p,T+v).normalize();else if(t===Ia)n[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=zv.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Gc.x=n.normal.x>0?e.max.x:e.min.x,Gc.y=n.normal.y>0?e.max.y:e.min.y,Gc.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qg=new Pt,uu=class r{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Qg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ts),i[n].setFromProjectionMatrix(Qg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new ts),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Jo=class extends $i{constructor(e=[],t=kr,i,n,s,a,o,l,c,u){super(e,t,i,n,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ir=class extends $i{constructor(e,t,i=zn,n,s,a,o=Wt,l=Wt,c,u=er,f=1){if(u!==er&&u!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,n,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends Ir{constructor(e,t=zn,i=kr,n,s,a=Wt,o=Wt,l,c=er){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,n,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qo=class extends $i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},is=class r extends sr{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(f,2));function g(y,p,_,x,E,v,T,S,m,w,P){let A=v/m,N=T/w,L=v/2,k=T/2,F=S/2,G=m+1,Y=w+1,U=0,K=0,V=new q;for(let C=0;C<Y;C++){let ce=C*N-k;for(let ve=0;ve<G;ve++){let Fe=ve*A-L;V[y]=Fe*x,V[p]=ce*E,V[_]=F,c.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[_]=S>0?1:-1,u.push(V.x,V.y,V.z),f.push(ve/m),f.push(1-C/w),U+=1}}for(let C=0;C<w;C++)for(let ce=0;ce<m;ce++){let ve=d+ce+G*C,Fe=d+ce+G*(C+1),B=d+(ce+1)+G*(C+1),ae=d+(ce+1)+G*C;l.push(ve,Fe,ae),l.push(Fe,B,ae),K+=6}o.addGroup(h,K,P),h+=K,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var jo=class r extends sr{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,f=e/o,d=t/l,h=[],g=[],y=[],p=[];for(let _=0;_<u;_++){let x=_*d-a;for(let E=0;E<c;E++){let v=E*f-s;g.push(v,-x,0),y.push(0,0,1),p.push(E/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<o;x++){let E=x+c*_,v=x+c*(_+1),T=x+1+c*(_+1),S=x+1+c*_;h.push(E,v,S),h.push(v,T,S)}this.setIndex(h),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(y,3)),this.setAttribute("uv",new An(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};function Vs(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(jg(n))n.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(jg(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Li(r){let e={};for(let t=0;t<r.length;t++){let i=Vs(r[t]);for(let n in i)e[n]=i[n]}return e}function jg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Hv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Zf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Y0={clone:Vs,merge:Li},Gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ar=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gv,this.fragmentShader=Vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new q().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hu=class extends ar{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fs=class extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},el=class extends Fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var tl=class extends Pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Eu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},du=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fu=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Vc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ns=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pu=class extends ns{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ff:s=e,o=2*t-i;break;case pf:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:a=e,l=2*i-t;break;case pf:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(n-t),y=g*g,p=y*g,_=-d*p+2*d*y-d*g,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,E=(-1-h)*p+(1.5+h)*y+.5*g,v=h*p-h*y;for(let T=0;T!==o;++T)s[T]=_*a[u+T]+x*a[c+T]+E*a[l+T]+v*a[f+T];return s}},mu=class extends ns{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(n-t),f=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*f+a[l+d]*u;return s}},gu=class extends ns{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},_u=class extends ns{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-t)/(n-t),y=1-g;for(let p=0;p!==o;++p)s[p]=a[c+p]*y+a[l+p]*g;return s}let d=o*2,h=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],_=h*d+g*2,x=f[_],E=f[_+1],v=e*d+g*2,T=u[v],S=u[v+1],m=Xv(i,t,x,T,n);s[g]=q0(m,y,E,S,p)}return s}};function q0(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function Wv(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function Xv(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=q0(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Wv(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var pn=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Vc(e.settings)&&(i.settings={inTangents:Ea(e.settings.inTangents,Array),outTangents:Ea(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _u(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fo:t=this.InterpolantFactoryMethodDiscrete;break;case ru:t=this.InterpolantFactoryMethodLinear;break;case qc:t=this.InterpolantFactoryMethodSmooth;break;case hf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return ru;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Vc(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Vc(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&sv(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===qc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(n)l=!0;else{let f=o*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Vc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function e0(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function t0(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ru;var rs=class extends pn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Fo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}};yu.prototype.ValueTypeName="color";var xu=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}};xu.prototype.ValueTypeName="number";var vu=class extends ns{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let u=c+o;c!==u;c+=4)ir.slerpFlat(s,0,a,c-o,a,c,l);return s}},il=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends pn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Fo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}};Su.prototype.ValueTypeName="vector";var bu=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&n.onStart!==void 0&&n.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},K0=new bu,Mu=class{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=class extends Wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var uf=new Pt,i0=new q,n0=new q,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),n0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(n0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(uf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Ia||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wc=new q,Xc=new ir,Qn=new q,sl=class extends Wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wc,Xc,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Wc,Xc,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,Qn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},jr=new q,r0=new et,s0=new et,ki=class extends sl{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,s0),t.subVectors(s0,r0)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mf=class extends rl{constructor(){super(new ki(90,1,.5,500)),this.isPointLightShadow=!0}},al=class extends nl{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ol=class extends sl{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends rl{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wi.DEFAULT_UP),this.updateMatrix(),this.target=new Wi,this.shadow=new gf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Aa=-90,Ra=1,Oa=class extends Wi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ki(Aa,Ra,e,t);n.layers=this.layers,this.add(n);let s=new ki(Aa,Ra,e,t);s.layers=this.layers,this.add(s);let a=new ki(Aa,Ra,e,t);a.layers=this.layers,this.add(a);let o=new ki(Aa,Ra,e,t);o.layers=this.layers,this.add(o);let l=new ki(Aa,Ra,e,t);l.layers=this.layers,this.add(l);let c=new ki(Aa,Ra,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wu=class extends ki{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jf="\\[\\]\\.:\\/",Yv=new RegExp("["+Jf+"]","g"),$f="[^"+Jf+"]",qv="[^"+Jf.replace("\\.","")+"]",Kv=/((?:WC+[\/:])*)/.source.replace("WC",$f),Zv=/(WCOD+)?/.source.replace("WCOD",qv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),Qv=new RegExp("^"+Kv+Zv+Jv+$v+"$"),jv=["material","materials","bones","map"],Yc=["__proto__","constructor","prototype"],_f=class{constructor(e,t,i){let n=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yv,"")}static parseTrackName(e){let t=Qv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);jv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yc.includes(i)||Yc.includes(t.objectIndex)||Yc.includes(n)||Yc.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=_f;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var np=class np{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};np.prototype.isMatrix2=!0;var yf=np;function Qf(r,e,t,i){let n=eS(i);switch(t){case Ff:return r*e;case Iu:return r*e/n.components*n.byteLength;case ku:return r*e/n.components*n.byteLength;case ls:return r*e*2/n.components*n.byteLength;case Lu:return r*e*2/n.components*n.byteLength;case Bf:return r*e*3/n.components*n.byteLength;case Gn:return r*e*4/n.components*n.byteLength;case Du:return r*e*4/n.components*n.byteLength;case hl:case dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fl:case pl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uu:case Fu:return Math.max(r,16)*Math.max(e,8)/4;case Nu:case Ou:return Math.max(r,8)*Math.max(e,8)/2;case Bu:case zu:case Gu:case Vu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Hu:case ml:case Wu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $u:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ju:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case sh:case ah:case oh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case lh:case ch:return Math.ceil(r/4)*Math.ceil(e/4)*8;case gl:case uh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eS(r){switch(r){case Qi:case Df:return{byteLength:1,components:1};case za:case Nf:case Hn:return{byteLength:2,components:1};case Cu:case Pu:return{byteLength:2,components:4};case zn:case Ru:case mn:return{byteLength:4,components:1};case Uf:case Of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function g_(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function iS(r){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=r.HALF_FLOAT;else if(u instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=r.SHORT;else if(u instanceof Uint32Array)g=r.UNSIGNED_INT;else if(u instanceof Int32Array)g=r.INT;else if(u instanceof Int8Array)g=r.BYTE;else if(u instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(r.bindBuffer(u,l),d.length===0)r.bufferSubData(u,0,f);else{d.sort(n);let h=0;for(let g=1;g<d.length;g++){let y=d[h],p=d[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++h,d[h]=p)}d.length=h+1;for(let g=0,y=d.length;g<y;g++){let p=d[g];r.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var nS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,uS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_S=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,MS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ES=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,AS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,RS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kS="gl_FragColor = linearToOutputTexel( gl_FragColor );",LS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,DS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,NS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,US=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,OS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,BS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,GS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,WS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,XS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,KS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ZS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$S=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,eb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ib=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ub=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,db=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ib=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$b=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_M=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,SM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,MM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,AM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,IM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,DM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,NM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:nS,alphahash_pars_fragment:rS,alphamap_fragment:sS,alphamap_pars_fragment:aS,alphatest_fragment:oS,alphatest_pars_fragment:lS,aomap_fragment:cS,aomap_pars_fragment:uS,batching_pars_vertex:hS,batching_vertex:dS,begin_vertex:fS,beginnormal_vertex:pS,bsdfs:mS,iridescence_fragment:gS,bumpmap_pars_fragment:_S,clipping_planes_fragment:yS,clipping_planes_pars_fragment:xS,clipping_planes_pars_vertex:vS,clipping_planes_vertex:SS,color_fragment:bS,color_pars_fragment:MS,color_pars_vertex:wS,color_vertex:TS,common:ES,defaultnormal_vertex:AS,displacementmap_pars_vertex:RS,displacementmap_vertex:CS,emissivemap_fragment:PS,emissivemap_pars_fragment:IS,colorspace_fragment:kS,colorspace_pars_fragment:LS,envmap_fragment:DS,envmap_common_pars_fragment:NS,envmap_pars_fragment:US,envmap_pars_vertex:OS,envmap_physical_pars_fragment:KS,envmap_vertex:FS,fog_vertex:BS,fog_pars_vertex:zS,fog_fragment:HS,fog_pars_fragment:GS,gradientmap_pars_fragment:VS,lightmap_pars_fragment:WS,lights_lambert_fragment:XS,lights_lambert_pars_fragment:YS,lights_pars_begin:qS,lights_toon_fragment:ZS,lights_toon_pars_fragment:JS,lights_phong_fragment:$S,lights_phong_pars_fragment:QS,lights_physical_fragment:jS,lights_physical_pars_fragment:eb,lights_fragment_begin:tb,lights_fragment_maps:ib,lights_fragment_end:nb,lightprobes_pars_fragment:rb,logdepthbuf_fragment:sb,logdepthbuf_pars_fragment:ab,logdepthbuf_pars_vertex:ob,logdepthbuf_vertex:lb,map_fragment:cb,map_pars_fragment:ub,map_particle_fragment:hb,map_particle_pars_fragment:db,metalnessmap_fragment:fb,metalnessmap_pars_fragment:pb,morphinstance_vertex:mb,morphcolor_vertex:gb,morphnormal_vertex:_b,morphtarget_pars_vertex:yb,morphtarget_vertex:xb,normal_fragment_begin:vb,normal_fragment_maps:Sb,normal_pars_fragment:bb,normal_pars_vertex:Mb,normal_vertex:wb,normalmap_pars_fragment:Tb,clearcoat_normal_fragment_begin:Eb,clearcoat_normal_fragment_maps:Ab,clearcoat_pars_fragment:Rb,iridescence_pars_fragment:Cb,opaque_fragment:Pb,packing:Ib,premultiplied_alpha_fragment:kb,project_vertex:Lb,dithering_fragment:Db,dithering_pars_fragment:Nb,roughnessmap_fragment:Ub,roughnessmap_pars_fragment:Ob,shadowmap_pars_fragment:Fb,shadowmap_pars_vertex:Bb,shadowmap_vertex:zb,shadowmask_pars_fragment:Hb,skinbase_vertex:Gb,skinning_pars_vertex:Vb,skinning_vertex:Wb,skinnormal_vertex:Xb,specularmap_fragment:Yb,specularmap_pars_fragment:qb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Zb,transmission_fragment:Jb,transmission_pars_fragment:$b,uv_pars_fragment:Qb,uv_pars_vertex:jb,uv_vertex:eM,worldpos_vertex:tM,background_vert:iM,background_frag:nM,backgroundCube_vert:rM,backgroundCube_frag:sM,cube_vert:aM,cube_frag:oM,depth_vert:lM,depth_frag:cM,distance_vert:uM,distance_frag:hM,equirect_vert:dM,equirect_frag:fM,linedashed_vert:pM,linedashed_frag:mM,meshbasic_vert:gM,meshbasic_frag:_M,meshlambert_vert:yM,meshlambert_frag:xM,meshmatcap_vert:vM,meshmatcap_frag:SM,meshnormal_vert:bM,meshnormal_frag:MM,meshphong_vert:wM,meshphong_frag:TM,meshphysical_vert:EM,meshphysical_frag:AM,meshtoon_vert:RM,meshtoon_frag:CM,points_vert:PM,points_frag:IM,shadow_vert:kM,shadow_frag:LM,sprite_vert:DM,sprite_frag:NM},Sl=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Jo(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new is(5,5,5),s=new ar({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:Bs});s.uniforms.tEquirect.value=t;let a=new $t(n,s),o=t.minFilter;return t.minFilter===Hs&&(t.minFilter=Vi),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},fh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new $t(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===kr||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Z0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ph(r,e,t){return new Sl(r,{minFilter:Hs,generateMipmaps:e,type:Hn,colorSpace:Bo,depthBuffer:t})}function Wa(r,e,t){return new ar({name:r,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:xi,blending:Bs,depthTest:!1,depthWrite:!1})}function Z0(r){return Wa(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function J0(r){return Wa(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var UM=256,$0=256,OM=512,ap=class{constructor(e){this._cubeMapGenerator=new fh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(yl(6/s),16),UM),o=Math.min(2*a,$0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ph(a,!1,!1),i.texture.minFilter=Vi);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=FM());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===kr||e.mapping===os?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(yl(n),$0),OM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function FM(){return Wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ur={basic:{uniforms:Li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Li([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Li([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Li([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Li([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Li([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Li([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Li([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Li([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Li([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Li([Ee.common,Ee.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Li([Ee.lights,Ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ur.physical={uniforms:Li([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var hh={r:0,b:0,g:0},BM=new Pt,__=new Ye;__.set(-1,0,0,0,1,0,0,0,1);function zM(r,e,t,i,n,s){let a=new Ke(0),o=n===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,g=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let m=S.mapping;(m===kr||m===os||m===cl||m===ul)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(T):S=e.get(S)}return S}function p(T){let S=T.background,m=h.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},h.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==w){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new ap(r)),m.renderTarget=g.fromTexture(S,w,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function _(T){let S=!1,m=y(T);m===null?E(a,o):m&&m.isColor&&(E(m,1),S=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(T,S){let m=y(S);m&&m.isCubeTexture?(c===void 0&&(c=new $t(new is(1,1,1),new ar({name:"BackgroundCubeMaterial",uniforms:Vs(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(BM.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(__),c.material.toneMapped=ht.getTransfer(m.colorSpace)!==bt,(u!==m||f!==m.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=m,f=m.version,d=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new $t(new jo(2,2),new ar({name:"BackgroundMaterial",uniforms:Vs(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ht.getTransfer(m.colorSpace)!==bt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=m,f=m.version,d=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,S){T.getRGB(hh,Zf(r)),t.buffers.color.setClear(hh.r,hh.g,hh.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:_,addToRenderList:x,dispose:v}}function HM(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(N,L,k,F,G){let Y=!1,U=f(N,F,k,L);s!==U&&(s=U,c(s.object)),Y=h(N,F,k,G),Y&&g(N,F,k,G),G!==null&&e.update(G,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(N,L,k,F),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function u(N){return r.deleteVertexArray(N)}function f(N,L,k,F){let G=F.wireframe===!0,Y=i[L.id];Y===void 0&&(Y={},i[L.id]=Y);let U=N.isInstancedMesh===!0?N.id:0,K=Y[U];K===void 0&&(K={},Y[U]=K);let V=K[k.id];V===void 0&&(V={},K[k.id]=V);let C=V[G];return C===void 0&&(C=d(l()),V[G]=C),C}function d(N){let L=[],k=[],F=[];for(let G=0;G<t;G++)L[G]=0,k[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:F,object:N,attributes:{},index:null}}function h(N,L,k,F){let G=s.attributes,Y=L.attributes,U=0,K=k.getAttributes();for(let V in K)if(K[V].location>=0){let ce=G[V],ve=Y[V];if(ve===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),ce===void 0||ce.attribute!==ve||ve&&ce.data!==ve.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function g(N,L,k,F){let G={},Y=L.attributes,U=0,K=k.getAttributes();for(let V in K)if(K[V].location>=0){let ce=Y[V];ce===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor));let ve={};ve.attribute=ce,ce&&ce.data&&(ve.data=ce.data),G[V]=ve,U++}s.attributes=G,s.attributesNum=U,s.index=F}function y(){let N=s.newAttributes;for(let L=0,k=N.length;L<k;L++)N[L]=0}function p(N){_(N,0)}function _(N,L){let k=s.newAttributes,F=s.enabledAttributes,G=s.attributeDivisors;k[N]=1,F[N]===0&&(r.enableVertexAttribArray(N),F[N]=1),G[N]!==L&&(r.vertexAttribDivisor(N,L),G[N]=L)}function x(){let N=s.newAttributes,L=s.enabledAttributes;for(let k=0,F=L.length;k<F;k++)L[k]!==N[k]&&(r.disableVertexAttribArray(k),L[k]=0)}function E(N,L,k,F,G,Y,U){U===!0?r.vertexAttribIPointer(N,L,k,G,Y):r.vertexAttribPointer(N,L,k,F,G,Y)}function v(N,L,k,F){y();let G=F.attributes,Y=k.getAttributes(),U=L.defaultAttributeValues;for(let K in Y){let V=Y[K];if(V.location>=0){let C=G[K];if(C===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(C=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(C=N.instanceColor)),C!==void 0){let ce=C.normalized,ve=C.itemSize,Fe=e.get(C);if(Fe===void 0)continue;let B=Fe.buffer,ae=Fe.type,me=Fe.bytesPerElement,_e=ae===r.INT||ae===r.UNSIGNED_INT||C.gpuType===Ru;if(C.isInterleavedBufferAttribute){let oe=C.data,Se=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,dt=C.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Re=0;Re<V.locationSize;Re++)_(V.location+Re,oe.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<V.locationSize;Re++)p(V.location+Re);r.bindBuffer(r.ARRAY_BUFFER,B);for(let Re=0;Re<V.locationSize;Re++)E(V.location+Re,ve/V.locationSize,ae,ce,Se*me,(dt+ve/V.locationSize*Re)*me,_e)}else{if(C.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)_(V.location+oe,C.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let oe=0;oe<V.locationSize;oe++)p(V.location+oe);r.bindBuffer(r.ARRAY_BUFFER,B);for(let oe=0;oe<V.locationSize;oe++)E(V.location+oe,ve/V.locationSize,ae,ce,ve*me,ve/V.locationSize*oe*me,_e)}}else if(U!==void 0){let ce=U[K];if(ce!==void 0)switch(ce.length){case 2:r.vertexAttrib2fv(V.location,ce);break;case 3:r.vertexAttrib3fv(V.location,ce);break;case 4:r.vertexAttrib4fv(V.location,ce);break;default:r.vertexAttrib1fv(V.location,ce)}}}}x()}function T(){P();for(let N in i){let L=i[N];for(let k in L){let F=L[k];for(let G in F){let Y=F[G];for(let U in Y)u(Y[U].object),delete Y[U];delete F[G]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let L=i[N.id];for(let k in L){let F=L[k];for(let G in F){let Y=F[G];for(let U in Y)u(Y[U].object),delete Y[U];delete F[G]}}delete i[N.id]}function m(N){for(let L in i){let k=i[L];for(let F in k){let G=k[F];if(G[N.id]===void 0)continue;let Y=G[N.id];for(let U in Y)u(Y[U].object),delete Y[U];delete G[N.id]}}}function w(N){for(let L in i){let k=i[L],F=N.isInstancedMesh===!0?N.id:0,G=k[F];if(G!==void 0){for(let Y in G){let U=G[Y];for(let K in U)u(U[K].object),delete U[K];delete G[Y]}delete k[F],Object.keys(k).length===0&&delete i[L]}}}function P(){A(),a=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function GM(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function VM(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==Gn&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Qi&&m!==mn&&!w&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,maxSamples:T,samples:S}}function WM(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Bn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||n;return n=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,_=r.get(f);if(!n||g===null||g.length===0||s&&!p)s?u(null):c();else{let x=s?0:i,E=x*4,v=_.clippingState||null;l.value=v,v=u(g,d,E,h);for(let T=0;T!==E;++T)v[T]=t[T];_.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let _=h+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<_)&&(p=new Float32Array(_));for(let E=0,v=h;E!==y;++E,v+=4)a.copy(f[E]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Q0=256,XM=3,YM=20,y_=256,x_=16,qM=3,KM=new q,ZM=new Ke,Va=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=KM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ZM));let p=new Oa(i,n,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Q0,yl(e))}_fromTexture(e,t){e.mapping===kr||e.mapping===os?this._setSize(e.image.length===0?Q0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ph(e,!1,!1),i=Math.log2(e)-XM;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ph(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=JM(),this._integrationMaterial=$M());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/x_);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-qM)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(y_*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=QM());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function JM(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $M(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function QM(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${YM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jM(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,h=!1){return d==null?null:h?a(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===cl||h===ul)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Sl(g.height);return y.fromEquirectangularTexture(r,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,g=h===cl||h===ul,y=h===kr||h===os;if(g||y){let p=t.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Va(r)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Va(r)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,h){return h===cl?d.mapping=kr:h===ul&&(d.mapping=os),d}function l(d){let h=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&h++;return h===g}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function ew(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&En("WebGLRenderer: "+i+" extension not supported."),n}}}function tw(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let p in y)e.update(y[p],r.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let x=y!==null?y.count:p.count-1,E=p.count>=65535?Yo:Xo,v=new E(Math.ceil(x/3)*6,1),T=v.array;if(y!==null){let m=y.array;_=y.version;for(let w=0,P=0;w<x;w+=3){let A=m[w+0],N=m[w+1],L=m[w+2];T[P++]=A,T[P++]=N,T[P++]=N,T[P++]=L,T[P++]=L,T[P++]=A}}else{_=p.version;for(let m=0,w=0;m<x;m+=3){let P=m+0,A=m+1,N=m+2;T[w++]=P,T[w++]=A,T[w++]=A,T[w++]=N,T[w++]=N,T[w++]=P}}v.version=_;let S=s.get(g);S&&e.remove(S),s.set(g,v)}function d(g){let y=s.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return s.get(g)}function h(){for(let g in n){let y=n[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function iw(r,e,t){let i;function n(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(i,d,s,f*a),t.update(d,i,1)}function c(f,d,h){h!==0&&(r.drawElementsInstanced(i,d,s,f*a,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,h);let y=0;for(let p=0;p<h;p++)y+=d[p];t.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function nw(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function rw(r,e,t){let i=new WeakMap,n=new Lt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let P=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;h===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let v=o.attributes.position.count*E,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*f),m=new Go(S,v,T,f);m.type=mn,m.needsUpdate=!0;let w=E*4;for(let A=0;A<f;A++){let N=p[A],L=_[A],k=x[A],F=v*T*4*A;for(let G=0;G<N.count;G++){let Y=G*w;h===!0&&(n.fromBufferAttribute(N,G),S[F+Y+0]=n.x,S[F+Y+1]=n.y,S[F+Y+2]=n.z,S[F+Y+3]=0),g===!0&&(n.fromBufferAttribute(L,G),S[F+Y+4]=n.x,S[F+Y+5]=n.y,S[F+Y+6]=n.z,S[F+Y+7]=0),y===!0&&(n.fromBufferAttribute(k,G),S[F+Y+8]=n.x,S[F+Y+9]=n.y,S[F+Y+10]=n.z,S[F+Y+11]=k.itemSize===4?n.w:1)}}d={count:f,texture:m,size:new et(v,T)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function sw(r,e,t,i,n){let s=new WeakMap;function a(c){let u=n.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var aw={[Tf]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Af]:"CINEON_TONE_MAPPING",[Rf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[If]:"NEUTRAL_TONE_MAPPING",[Cf]:"CUSTOM_TONE_MAPPING"};function ow(r,e,t,i,n,s){let a=new fn(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new sr;u.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new An([0,2,0,0,2,0],2));let f=new hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new $t(u,f),h=new ol(-1,1,1,-1,0,1),g=null,y=null,p=!1,_,x=null,E=[],v=!1,T=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let w=0;w<E.length;w++){let P=E[w];P.setSize&&P.setSize(S,m)}},this.setEffects=function(S){E=S,v=E.length>0&&E[0].isRenderPass===!0;let m=a.width,w=a.height;E.length>0&&o===null&&(o=new fn(m,w,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(m,w,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ir(m,w),s===!0&&(c.format=lr,c.type=Gs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(m,w),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,m){if(p||S.toneMapping===Rn&&E.length===0)return!1;if(x=m,m!==null){let w=m.width,P=m.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return v===!1&&S.setRenderTarget(a),_=S.toneMapping,S.toneMapping=Rn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=_,p=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let P=a,A=o;for(let N=0;N<E.length;N++){let L=E[N];L.enabled!==!1&&(L.render(S,A,P,w),L.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,f.defines={},ht.getTransfer(g)===bt&&(f.defines.SRGB_TRANSFER="");let N=aw[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(x),S.render(d,h),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var v_=new $i,S_=new Ir(1,1),b_=new $o(1),M_=new Go,w_=new ou,T_=new Jo,j0=[],e_=[],t_=new Float32Array(16),i_=new Float32Array(9),n_=new Float32Array(4);function Xa(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=j0[n];if(s===void 0&&(s=new Float32Array(n),j0[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function hi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function di(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function gh(r,e){let t=e_[e];t===void 0&&(t=new Int32Array(e),e_[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function lw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function cw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;r.uniform2fv(this.addr,e),di(t,e)}}function uw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hi(t,e))return;r.uniform3fv(this.addr,e),di(t,e)}}function hw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;r.uniform4fv(this.addr,e),di(t,e)}}function dw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),di(t,e)}else{if(hi(t,i))return;n_.set(i),r.uniformMatrix2fv(this.addr,!1,n_),di(t,i)}}function fw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),di(t,e)}else{if(hi(t,i))return;i_.set(i),r.uniformMatrix3fv(this.addr,!1,i_),di(t,i)}}function pw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),di(t,e)}else{if(hi(t,i))return;t_.set(i),r.uniformMatrix4fv(this.addr,!1,t_),di(t,i)}}function mw(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function gw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;r.uniform2iv(this.addr,e),di(t,e)}}function _w(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;r.uniform3iv(this.addr,e),di(t,e)}}function yw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;r.uniform4iv(this.addr,e),di(t,e)}}function xw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function vw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;r.uniform2uiv(this.addr,e),di(t,e)}}function Sw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;r.uniform3uiv(this.addr,e),di(t,e)}}function bw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;r.uniform4uiv(this.addr,e),di(t,e)}}function _h(r){return r.version===0&&(r.compareFunction=Gf,r.needsUpdate=!0),r}function Mw(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=_h(S_):s=v_,t.setTexture2D(e||s,n)}function ww(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||w_,n)}function Tw(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=_h(b_):s=T_,t.setTextureCube(e||s,n)}function Ew(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||M_,n)}function Aw(r){switch(r){case 5126:return lw;case 35664:return cw;case 35665:return uw;case 35666:return hw;case 35674:return dw;case 35675:return fw;case 35676:return pw;case 5124:case 35670:return mw;case 35667:case 35671:return gw;case 35668:case 35672:return _w;case 35669:case 35673:return yw;case 5125:return xw;case 36294:return vw;case 36295:return Sw;case 36296:return bw;case 35678:case 36198:case 36298:case 36306:case 35682:return Mw;case 35679:case 36299:case 36307:return ww;case 35680:case 36300:case 36308:case 36293:return Tw;case 36289:case 36303:case 36311:case 36292:return Ew}}function Rw(r,e){r.uniform1fv(this.addr,e)}function Cw(r,e){let t=Xa(e,this.size,2);r.uniform2fv(this.addr,t)}function Pw(r,e){let t=Xa(e,this.size,3);r.uniform3fv(this.addr,t)}function Iw(r,e){let t=Xa(e,this.size,4);r.uniform4fv(this.addr,t)}function kw(r,e){let t=Xa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Lw(r,e){let t=Xa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Dw(r,e){let t=Xa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Nw(r,e){r.uniform1iv(this.addr,e)}function Uw(r,e){r.uniform2iv(this.addr,e)}function Ow(r,e){r.uniform3iv(this.addr,e)}function Fw(r,e){r.uniform4iv(this.addr,e)}function Bw(r,e){r.uniform1uiv(this.addr,e)}function zw(r,e){r.uniform2uiv(this.addr,e)}function Hw(r,e){r.uniform3uiv(this.addr,e)}function Gw(r,e){r.uniform4uiv(this.addr,e)}function Vw(r,e,t){let i=this.cache,n=e.length,s=gh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),di(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=_h(S_):a=v_;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function Ww(r,e,t){let i=this.cache,n=e.length,s=gh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),di(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||w_,s[a])}function Xw(r,e,t){let i=this.cache,n=e.length,s=gh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),di(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=_h(b_):a=T_;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function Yw(r,e,t){let i=this.cache,n=e.length,s=gh(t,n);hi(i,s)||(r.uniform1iv(this.addr,s),di(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||M_,s[a])}function qw(r){switch(r){case 5126:return Rw;case 35664:return Cw;case 35665:return Pw;case 35666:return Iw;case 35674:return kw;case 35675:return Lw;case 35676:return Dw;case 5124:case 35670:return Nw;case 35667:case 35671:return Uw;case 35668:case 35672:return Ow;case 35669:case 35673:return Fw;case 5125:return Bw;case 36294:return zw;case 36295:return Hw;case 36296:return Gw;case 35678:case 36198:case 36298:case 36306:case 35682:return Vw;case 35679:case 36299:case 36307:return Ww;case 35680:case 36300:case 36308:case 36293:return Xw;case 36289:case 36303:case 36311:case 36292:return Yw}}var op=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Aw(t.type)}},lp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qw(t.type)}},cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},rp=/(\w+)(\])?(\[|\.)?/g;function r_(r,e){r.seq.push(e),r.map[e.id]=e}function Kw(r,e,t){let i=r.name,n=i.length;for(rp.lastIndex=0;;){let s=rp.exec(i),a=rp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){r_(t,c===void 0?new op(o,r,e):new lp(o,r,e));break}else{let f=t.map[o];f===void 0&&(f=new cp(o),r_(t,f)),t=f}}}var Ga=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Kw(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function s_(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Zw=37297,Jw=0;function $w(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var a_=new Ye;function Qw(r){ht._getMatrix(a_,ht.workingColorSpace,r);let e=`mat3( ${a_.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(r)){case zo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function o_(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$w(r.getShaderSource(e),o)}else return s}function jw(r,e){let t=Qw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eT={[Tf]:"Linear",[Ef]:"Reinhard",[Af]:"Cineon",[Rf]:"ACESFilmic",[Pf]:"AgX",[If]:"Neutral",[Cf]:"Custom"};function tT(r,e){let t=eT[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dh=new q;function iT(){ht.getLuminanceCoefficients(dh);let r=dh.x.toFixed(4),e=dh.y.toFixed(4),t=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function rT(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sT(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function vl(r){return r!==""}function l_(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aT=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(r){return r.replace(aT,oT)}function oT(r,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(t)}var lT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u_(r){return r.replace(lT,cT)}function cT(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function h_(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var uT={[ll]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function hT(r){return uT[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dT={[os]:"ENVMAP_MODE_REFRACTION"};function fT(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":dT[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pT={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[A0]:"ENVMAP_BLENDING_MIX",[R0]:"ENVMAP_BLENDING_ADD"};function mT(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":pT[r.combine]||"ENVMAP_BLENDING_NONE"}function gT(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=hT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fT(t),f=mT(t),d=nT(t),h=rT(s),g=n.createProgram(),y,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vl).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vl).join(`
`),p.length>0&&(p+=`
`)):(y=[h_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),p=[h_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Rn?tT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,jw("linearToOutputTexel",t.outputColorSpace),iT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),a=up(a),a=l_(a,t),a=c_(a,t),o=up(o),o=l_(o,t),o=c_(o,t),a=u_(a),o=u_(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=_+y+a,E=_+p+o,v=s_(n,n.VERTEX_SHADER,x),T=s_(n,n.FRAGMENT_SHADER,E);n.attachShader(g,v),n.attachShader(g,T),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function S(A){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",L=n.getShaderInfoLog(v)||"",k=n.getShaderInfoLog(T)||"",F=N.trim(),G=L.trim(),Y=k.trim(),U=!0,K=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,v,T);else{let V=o_(n,v,"vertex"),C=o_(n,T,"fragment");He("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+V+`
`+C)}else F!==""?Ge("WebGLProgram: Program Info Log:",F):(G===""||Y==="")&&(K=!1);K&&(A.diagnostics={runnable:U,programLog:F,vertexShader:{log:G,prefix:y},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(v),n.deleteShader(T),m=new Ga(n,g),w=sT(n,g)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(g,Zw)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var _T=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dp(e),t.set(e,i)),i}},dp=class{constructor(e){this.id=_T++,this.code=e,this.usedTimes=0}};function yT(r){return r===ls||r===ml||r===gl}function xT(r,e,t,i,n,s){let a=new Vo,o=new hp,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,w,P,A,N,L){let k=A.fog,F=N.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,U=e.get(m.envMap||G,Y),K=d[m.type],V=i.precision;m.precision!==null&&(V=i.getMaxPrecision(m.precision),V!==m.precision&&Ge("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let C=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ce=C!==void 0?C.length:0,ve=0;F.morphAttributes.position!==void 0&&(ve=1),F.morphAttributes.normal!==void 0&&(ve=2),F.morphAttributes.color!==void 0&&(ve=3);let Fe,B,ae,me;if(K){let ee=ur[K];Fe=ee.vertexShader,B=ee.fragmentShader}else{Fe=m.vertexShader,B=m.fragmentShader;let ee=o.getVertexShaderStage(m),xe=o.getFragmentShaderStage(m);o.update(m,ee,xe),ae=ee.id,me=xe.id}let _e=r.getRenderTarget(),oe=r.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,Re=!!m.map,Be=!!m.matcap,Pe=!!U,ke=Pe&&U.isPMREMTexture===!0,ot=!!m.aoMap,Qe=!!m.lightMap,Z=!!m.bumpMap&&m.wireframe===!1,Je=!!m.normalMap,Mt=!!m.displacementMap,gt=!!m.emissiveMap,$e=!!m.metalnessMap,It=!!m.roughnessMap,yt=m.anisotropy>0,O=m.clearcoat>0,pt=m.diffuseRoughness>0,ct=m.dispersion>0,Xe=m.retroreflectivity>0,fe=m.iridescence>0,_t=m.sheen>0,Ue=m.transmission>0,ze=yt&&!!m.anisotropyMap,R=O&&!!m.clearcoatMap,b=O&&!!m.clearcoatNormalMap,z=O&&!!m.clearcoatRoughnessMap,re=pt&&!!m.diffuseRoughnessMap,te=fe&&!!m.iridescenceMap,pe=fe&&!!m.iridescenceThicknessMap,ge=_t&&!!m.sheenColorMap,W=_t&&!!m.sheenRoughnessMap,Q=!!m.specularMap,de=!!m.specularColorMap,Te=!!m.specularIntensityMap,I=Ue&&!!m.transmissionMap,$=Ue&&!!m.thicknessMap,se=!!m.gradientMap,ue=!!m.alphaMap,ye=m.alphaTest>0,ie=!!m.alphaHash,he=!!m.extensions,j=Rn;m.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(j=r.toneMapping);let ne=ke?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,le={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:Fe,fragmentShader:B,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:_e===null?r.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Re,matcap:Be,envMap:Pe,envMapMode:Pe&&U.mapping,envMapPMREM:ke,envMapMaxLod:ke?ne.length-1:null,envMapSize:ke?ne[0].width:null,aoMap:ot,lightMap:Qe,bumpMap:Z,normalMap:Je,displacementMap:Mt,emissiveMap:gt,normalMapObjectSpace:Je&&m.normalMapType===I0,normalMapTangentSpace:Je&&m.normalMapType===_l,packedNormalMap:Je&&m.normalMapType===_l&&yT(m.normalMap.format),metalnessMap:$e,roughnessMap:It,anisotropy:yt,anisotropyMap:ze,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:pt,diffuseRoughnessMap:re,dispersion:ct,retroreflection:Xe,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:_t,sheenColorMap:ge,sheenRoughnessMap:W,specularMap:Q,specularColorMap:de,specularIntensityMap:Te,transmission:Ue,transmissionMap:I,thicknessMap:$,gradientMap:se,opaque:m.transparent===!1&&m.blending===Ba&&m.alphaToCoverage===!1,alphaMap:ue,alphaTest:ye,alphaHash:ie,combine:m.combine,mapUv:Re&&h(m.map.channel),aoMapUv:ot&&h(m.aoMap.channel),lightMapUv:Qe&&h(m.lightMap.channel),bumpMapUv:Z&&h(m.bumpMap.channel),normalMapUv:Je&&h(m.normalMap.channel),displacementMapUv:Mt&&h(m.displacementMap.channel),emissiveMapUv:gt&&h(m.emissiveMap.channel),metalnessMapUv:$e&&h(m.metalnessMap.channel),roughnessMapUv:It&&h(m.roughnessMap.channel),anisotropyMapUv:ze&&h(m.anisotropyMap.channel),clearcoatMapUv:R&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:W&&h(m.sheenRoughnessMap.channel),specularMapUv:Q&&h(m.specularMap.channel),specularColorMapUv:de&&h(m.specularColorMap.channel),specularIntensityMapUv:Te&&h(m.specularIntensityMap.channel),transmissionMapUv:I&&h(m.transmissionMap.channel),thicknessMapUv:$&&h(m.thicknessMap.channel),alphaMapUv:ue&&h(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Je||yt),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Re||ue),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&Je===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ve,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ee=>ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:j,decodeVideoTexture:Re&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===bt,decodeVideoTextureEmissive:gt&&m.emissiveMap.isVideoTexture===!0&&ht.getTransfer(m.emissiveMap.colorSpace)===bt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===or,flipSided:m.side===xi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:he&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&m.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)w.push(P),w.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(p(w,m),_(w,m)),w.push(m.customProgramCacheKey),w.join()}function p(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function _(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){let w=d[m.type],P;if(w){let A=ur[w];P=Y0.clone(A.uniforms)}else P=m.uniforms;return P}function E(m,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new gT(r,w,m,n),c.push(P),u.set(w,P)),P}function v(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function vT(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function ST(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function d_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function f_(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,y,p,_){let x=r[e];return x===void 0?(x={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:_},r[e]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=g,x.materialVariant=a(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=p,x.group=_),e++,x}function l(d,h,g,y,p,_,x){x.reversedDepth===!0&&(p=-p);let E=o(d,h,g,y,p,_);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):t.push(E)}function c(d,h,g,y,p,_){let x=o(d,h,g,y,p,_);g.transmission>0?i.unshift(x):g.transparent===!0?n.unshift(x):t.unshift(x)}function u(d,h){t.length>1&&t.sort(d||ST),i.length>1&&i.sort(h||d_),n.length>1&&n.sort(h||d_)}function f(){for(let d=e,h=r.length;d<h;d++){let g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:u}}function bT(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new f_,r.set(i,[a])):n>=s.length?(a=new f_,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function MT(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ke};break;case"SpotLight":t={position:new q,direction:new q,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new q,halfWidth:new q,halfHeight:new q};break}return r[e.id]=t,t}}}function wT(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var TT=0;function ET(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function AT(r){let e=new MT,t=wT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new q,s=new Pt,a=new Pt;function o(c){let u=0,f=0,d=0,h=0,g=0,y=0,p=0,_=0,x=0,E=0,v=0,T=0,S=0,m=0,w=0,P=0;c.sort(ET);for(let N=0,L=c.length;N<L;N++){let k=c[N],F=k.color,G=k.intensity,Y=k.distance,U=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ls?U=k.shadow.map.texture:U=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=F.r*G,f+=F.g*G,d+=F.b*G;else if(k.isSunLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,C=t.get(k);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=C,i.sunShadowMap[g]=U;let ce=V.getViewportCount();for(let ve=0;ve<ce;ve++)i.sunShadowMatrix[y+ve]=V.getMatrix(ve),i.sunShadowCascade[y+ve]=V._cascadeData[ve];y+=ce,g++}i.sun[h]=K,h++}else if(k.isDirectionalLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,C=t.get(k);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize=V.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=k.shadow.matrix,T++}i.directional[p]=K,p++}else if(k.isSpotLight){let K=e.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy(F).multiplyScalar(G),K.distance=Y,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,i.spot[x]=K;let V=k.shadow;if(k.map&&(i.spotLightMap[w]=k.map,w++,V.updateMatrices(k),k.castShadow&&P++),i.spotLightMatrix[x]=V.matrix,k.castShadow){let C=t.get(k);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize=V.mapSize,i.spotShadow[x]=C,i.spotShadowMap[x]=U,m++}x++}else if(k.isRectAreaLight){let K=e.get(k);K.color.copy(F).multiplyScalar(G),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),i.rectArea[E]=K,E++}else if(k.isPointLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),K.distance=k.distance,K.decay=k.decay,k.castShadow){let V=k.shadow,C=t.get(k);C.shadowIntensity=V.intensity,C.shadowBias=V.bias,C.shadowNormalBias=V.normalBias,C.shadowRadius=V.radius,C.shadowMapSize=V.mapSize,C.shadowCameraNear=V.camera.near,C.shadowCameraFar=V.camera.far,i.pointShadow[_]=C,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=k.shadow.matrix,S++}i.point[_]=K,_++}else if(k.isHemisphereLight){let K=e.get(k);K.skyColor.copy(k.color).multiplyScalar(G),K.groundColor.copy(k.groundColor).multiplyScalar(G),i.hemi[v]=K,v++}}E>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.sunLength!==h||A.directionalLength!==p||A.pointLength!==_||A.spotLength!==x||A.rectAreaLength!==E||A.hemiLength!==v||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==m||A.numSpotMaps!==w)&&(i.sun.length=h,i.directional.length=p,i.spot.length=x,i.rectArea.length=E,i.point.length=_,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,A.sunLength=h,A.directionalLength=p,A.pointLength=_,A.spotLength=x,A.rectAreaLength=E,A.hemiLength=v,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=m,A.numSpotMaps=w,i.version=TT++)}function l(c,u){let f=0,d=0,h=0,g=0,y=0,p=0,_=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let v=c[x];if(v.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(_),f++}else if(v.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(_),d++}else if(v.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(_),g++}else if(v.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),a.identity(),s.copy(v.matrixWorld),s.premultiply(_),a.extractRotation(s),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(_),h++}else if(v.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:i}}function p_(r){let e=new AT(r),t=[],i=[],n=[];function s(f){u.camera=f,t.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),n.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RT(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new p_(r),e.set(n,[o])):s>=a.length?(o=new p_(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var CT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,IT=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],kT=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],m_=new Pt,xl=new q,sp=new q;function LT(r,e,t){let i=new ts,n=new et,s=new et,a=new Lt,o=new du,l=new fu,c={},u=t.maxTextureSize,f={[as]:xi,[xi]:as,[or]:or},d=new ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:CT,fragmentShader:PT}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new sr;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $t(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let _=this.type;this.render=function(S,m,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===l0&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ll);let P=r.getRenderTarget(),A=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Bs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=_!==this.type;k&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=S.length;F<G;F++){let Y=S[F],U=Y.shadow;if(U===void 0){Ge("WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let K=U.getFrameExtents();n.multiply(K),s.copy(U.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/K.x),n.x=s.x*K.x,U.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/K.y),n.y=s.y*K.y,U.mapSize.y=s.y));let V=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Fa){if(Y.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new fn(n.x,n.y,{format:ls,type:Hn,minFilter:Vi,magFilter:Vi,generateMipmaps:!1}),U.map.texture.name=Y.name+".shadowMap",U.map.depthTexture=new Ir(n.x,n.y,mn),U.map.depthTexture.name=Y.name+".shadowMapDepth",U.map.depthTexture.format=er,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Wt,U.map.depthTexture.magFilter=Wt}else Y.isPointLight?(U.map=new Sl(n.x),U.map.depthTexture=new $o(n.x,zn)):(U.map=new fn(n.x,n.y),U.map.depthTexture=new Ir(n.x,n.y,zn)),U.map.depthTexture.name=Y.name+".shadowMap",U.map.depthTexture.format=er,this.type===ll?(U.map.depthTexture.compareFunction=V?Hf:zf,U.map.depthTexture.minFilter=Vi,U.map.depthTexture.magFilter=Vi):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Wt,U.map.depthTexture.magFilter=Wt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let C=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Y.isPointLight!==!0&&U.updateMatrices(Y,w);let ce=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let ve=0;ve<C;ve++){let Fe=U.getCamera(ve);if(Y.isPointLight){let B=U.camera,ae=U.matrix,me=Y.distance||B.far;me!==B.far&&(B.far=me,B.updateProjectionMatrix()),xl.setFromMatrixPosition(Y.matrixWorld),B.position.copy(xl),sp.copy(B.position),sp.add(IT[ve]),B.up.copy(kT[ve]),B.lookAt(sp),B.updateMatrixWorld(),ae.makeTranslation(-xl.x,-xl.y,-xl.z),m_.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),U._frustum.setFromProjectionMatrix(m_,B.coordinateSystem,B.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ve),r.clear();else{ve===0&&(r.setRenderTarget(U.map),r.clear());let B=U.getViewport(ve);a.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),L.viewport(a)}i=U.getFrustum(ve),v(m,w,Fe,Y,ce,this.type)}U.isPointLightShadow!==!0&&this.type===Fa&&x(U,w),U.needsUpdate=!1}_=this.type,p.needsUpdate=!1,r.setRenderTarget(P,A,N)};function x(S,m){let w=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(n.x,n.y,{format:ls,type:Hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(m,null,w,d,y,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(m,null,w,h,y,null)}function E(S,m,w,P){let A=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?l:o,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=A.uuid,k=m.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let G=F[k];G===void 0&&(G=A.clone(),F[k]=G,m.addEventListener("dispose",T)),A=G}if(A.visible=m.visible,A.wireframe=m.wireframe,P===Fa?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:f[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=r.properties.get(A);L.light=w}return A}function v(S,m,w,P,A,N){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Fa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let F=e.update(S),G=S.material;if(Array.isArray(G)){let Y=F.groups;for(let U=0,K=Y.length;U<K;U++){let V=Y[U],C=G[V.materialIndex];if(C&&C.visible){let ce=E(S,C,P,N);S.onBeforeShadow(r,S,m,w,F,ce,V),r.renderBufferDirect(w,null,F,ce,S,V),S.onAfterShadow(r,S,m,w,F,ce,V)}}}else if(G.visible){let Y=E(S,G,P,N);S.onBeforeShadow(r,S,m,w,F,Y,null),r.renderBufferDirect(w,null,F,Y,S,null),S.onAfterShadow(r,S,m,w,F,Y,null)}}let k=S.children;for(let F=0,G=k.length;F<G;F++)v(k[F],m,w,P,A,N)}function T(S){S.target.removeEventListener("dispose",T);for(let w in c){let P=c[w],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function DT(r,e){function t(){let I=!1,$=new Lt,se=null,ue=new Lt(0,0,0,0);return{setMask:function(ye){se!==ye&&!I&&(r.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){I=ye},setClear:function(ye,ie,he,j,ne){ne===!0&&(ye*=j,ie*=j,he*=j),$.set(ye,ie,he,j),ue.equals($)===!1&&(r.clearColor(ye,ie,he,j),ue.copy($))},reset:function(){I=!1,se=null,ue.set(-1,0,0,0)}}}function i(){let I=!1,$=!1,se=null,ue=null,ye=null;return{setReversed:function(ie){if($!==ie){let he=e.get("EXT_clip_control");ie?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),$=ie;let j=ye;ye=null,this.setClear(j)}},getReversed:function(){return $},setTest:function(ie){ie?oe(r.DEPTH_TEST):Se(r.DEPTH_TEST)},setMask:function(ie){se!==ie&&!I&&(r.depthMask(ie),se=ie)},setFunc:function(ie){if($&&(ie=G0[ie]),ue!==ie){switch(ie){case Zc:r.depthFunc(r.NEVER);break;case Jc:r.depthFunc(r.ALWAYS);break;case $c:r.depthFunc(r.LESS);break;case Pa:r.depthFunc(r.LEQUAL);break;case Qc:r.depthFunc(r.EQUAL);break;case jc:r.depthFunc(r.GEQUAL);break;case eu:r.depthFunc(r.GREATER);break;case tu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ue=ie}},setLocked:function(ie){I=ie},setClear:function(ie){ye!==ie&&(ye=ie,$&&(ie=1-ie),r.clearDepth(ie))},reset:function(){I=!1,se=null,ue=null,ye=null,$=!1}}}function n(){let I=!1,$=null,se=null,ue=null,ye=null,ie=null,he=null,j=null,ne=null;return{setTest:function(le){I||(le?oe(r.STENCIL_TEST):Se(r.STENCIL_TEST))},setMask:function(le){$!==le&&!I&&(r.stencilMask(le),$=le)},setFunc:function(le,ee,xe){(se!==le||ue!==ee||ye!==xe)&&(r.stencilFunc(le,ee,xe),se=le,ue=ee,ye=xe)},setOp:function(le,ee,xe){(ie!==le||he!==ee||j!==xe)&&(r.stencilOp(le,ee,xe),ie=le,he=ee,j=xe)},setLocked:function(le){I=le},setClear:function(le){ne!==le&&(r.clearStencil(le),ne=le)},reset:function(){I=!1,$=null,se=null,ue=null,ye=null,ie=null,he=null,j=null,ne=null}}}let s=new t,a=new i,o=new n,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,g=[],y=null,p=!1,_=null,x=null,E=null,v=null,T=null,S=null,m=null,w=new Ke(0,0,0),P=0,A=!1,N=null,L=null,k=null,F=null,G=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=K>=2);let C=null,ce={},ve=r.getParameter(r.SCISSOR_BOX),Fe=r.getParameter(r.VIEWPORT),B=new Lt().fromArray(ve),ae=new Lt().fromArray(Fe);function me(I,$,se,ue){let ye=new Uint8Array(4),ie=r.createTexture();r.bindTexture(I,ie),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let he=0;he<se;he++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,ue,0,r.RGBA,r.UNSIGNED_BYTE,ye):r.texImage2D($+he,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ye);return ie}let _e={};_e[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),_e[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_e[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(r.DEPTH_TEST),a.setFunc(Pa),Je(!1),Mt(xf),oe(r.CULL_FACE),Qe(Bs);function oe(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function Se(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function dt(I,$){return I===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===$&&d[r.READ_FRAMEBUFFER]===$?!1:(r.bindFramebuffer(r.FRAMEBUFFER,$),d[r.DRAW_FRAMEBUFFER]=$,d[r.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(r.bindFramebuffer(I,$),d[I]=$,!0)}function Re(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),d[I]||null}function Be(I,$){let se=g,ue=!1;if(I){se=h.get($),se===void 0&&(se=[],h.set($,se));let ye=I.textures;if(se.length!==ye.length||se[0]!==r.COLOR_ATTACHMENT0){for(let ie=0,he=ye.length;ie<he;ie++)se[ie]=r.COLOR_ATTACHMENT0+ie;se.length=ye.length,ue=!0}}else se[0]!==r.BACK&&(se[0]=r.BACK,ue=!0);ue&&r.drawBuffers(se)}function Pe(I){return y!==I?(r.useProgram(I),y=I,!0):!1}let ke={[zs]:r.FUNC_ADD,[u0]:r.FUNC_SUBTRACT,[h0]:r.FUNC_REVERSE_SUBTRACT};ke[d0]=r.MIN,ke[f0]=r.MAX;let ot={[p0]:r.ZERO,[m0]:r.ONE,[g0]:r.SRC_COLOR,[Mf]:r.SRC_ALPHA,[b0]:r.SRC_ALPHA_SATURATE,[v0]:r.DST_COLOR,[y0]:r.DST_ALPHA,[_0]:r.ONE_MINUS_SRC_COLOR,[wf]:r.ONE_MINUS_SRC_ALPHA,[S0]:r.ONE_MINUS_DST_COLOR,[x0]:r.ONE_MINUS_DST_ALPHA,[M0]:r.CONSTANT_COLOR,[w0]:r.ONE_MINUS_CONSTANT_COLOR,[T0]:r.CONSTANT_ALPHA,[E0]:r.ONE_MINUS_CONSTANT_ALPHA};function Qe(I,$,se,ue,ye,ie,he,j,ne,le){if(I===Bs){p===!0&&(Se(r.BLEND),p=!1);return}if(p===!1&&(oe(r.BLEND),p=!0),I!==c0){if(I!==_||le!==A){if((x!==zs||T!==zs)&&(r.blendEquation(r.FUNC_ADD),x=zs,T=zs),le)switch(I){case Ba:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vf:r.blendFunc(r.ONE,r.ONE);break;case Sf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case Ba:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vf:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Sf:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}E=null,v=null,S=null,m=null,w.set(0,0,0),P=0,_=I,A=le}return}ye=ye||$,ie=ie||se,he=he||ue,($!==x||ye!==T)&&(r.blendEquationSeparate(ke[$],ke[ye]),x=$,T=ye),(se!==E||ue!==v||ie!==S||he!==m)&&(r.blendFuncSeparate(ot[se],ot[ue],ot[ie],ot[he]),E=se,v=ue,S=ie,m=he),(j.equals(w)===!1||ne!==P)&&(r.blendColor(j.r,j.g,j.b,ne),w.copy(j),P=ne),_=I,A=!1}function Z(I,$){I.side===or?Se(r.CULL_FACE):oe(r.CULL_FACE);let se=I.side===xi;$&&(se=!se),Je(se),I.blending===Ba&&I.transparent===!1?Qe(Bs):Qe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$e(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Se(r.SAMPLE_ALPHA_TO_COVERAGE)}function Je(I){N!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),N=I)}function Mt(I){I!==a0?(oe(r.CULL_FACE),I!==L&&(I===xf?r.cullFace(r.BACK):I===o0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Se(r.CULL_FACE),L=I}function gt(I){I!==k&&(U&&r.lineWidth(I),k=I)}function $e(I,$,se){I?(oe(r.POLYGON_OFFSET_FILL),(F!==$||G!==se)&&(F=$,G=se,a.getReversed()&&($=-$,se=-se),r.polygonOffset($,se))):Se(r.POLYGON_OFFSET_FILL)}function It(I){I?oe(r.SCISSOR_TEST):Se(r.SCISSOR_TEST)}function yt(I){I===void 0&&(I=r.TEXTURE0+Y-1),C!==I&&(r.activeTexture(I),C=I)}function O(I,$,se){se===void 0&&(C===null?se=r.TEXTURE0+Y-1:se=C);let ue=ce[se];ue===void 0&&(ue={type:void 0,texture:void 0},ce[se]=ue),(ue.type!==I||ue.texture!==$)&&(C!==se&&(r.activeTexture(se),C=se),r.bindTexture(I,$||_e[I]),ue.type=I,ue.texture=$)}function pt(){let I=ce[C];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ct(){try{r.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Xe(){try{r.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function fe(){try{r.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function _t(){try{r.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Ue(){try{r.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function ze(){try{r.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function R(){try{r.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function b(){try{r.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function z(){try{r.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function re(){try{r.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function te(I){return f[I]!==void 0?f[I]:r.getParameter(I)}function pe(I,$){f[I]!==$&&(r.pixelStorei(I,$),f[I]=$)}function ge(I){B.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),B.copy(I))}function W(I){ae.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),ae.copy(I))}function Q(I,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let ue=se.get(I);ue===void 0&&(ue=r.getUniformBlockIndex($,I.name),r.uniformBlockBinding($,ue,ue),se.set(I,ue))}function de(I,$,se){let ye=c.get($).get(I);l[ye]!==se&&(r.bindBufferBase(r.UNIFORM_BUFFER,ye,se),l[ye]=se)}function Te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},C=null,ce={},d={},l={},h=new WeakMap,g=[],y=null,p=!1,_=null,x=null,E=null,v=null,T=null,S=null,m=null,w=new Ke(0,0,0),P=0,A=!1,N=null,L=null,k=null,F=null,G=null,B.set(0,0,r.canvas.width,r.canvas.height),ae.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:Se,bindFramebuffer:dt,getBoundFramebuffer:Re,drawBuffers:Be,useProgram:Pe,setBlending:Qe,setMaterial:Z,setFlipSided:Je,setCullFace:Mt,setLineWidth:gt,setPolygonOffset:$e,setScissorTest:It,activeTexture:yt,bindTexture:O,unbindTexture:pt,compressedTexImage2D:ct,compressedTexImage3D:Xe,texImage2D:z,texImage3D:re,pixelStorei:pe,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:R,texStorage3D:b,texSubImage2D:fe,texSubImage3D:_t,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ze,scissor:ge,viewport:W,reset:Te}}function NT(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,f=new Set,d,h=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return p?new OffscreenCanvas(R,b):Ho("canvas")}function x(R,b,z){let re=1,te=ze(R);if((te.width>z||te.height>z)&&(re=z/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pe=Math.floor(re*te.width),ge=Math.floor(re*te.height);d===void 0&&(d=_(pe,ge));let W=b?_(pe,ge):d;return W.width=pe,W.height=ge,W.getContext("2d").drawImage(R,0,0,pe,ge),Ge("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+ge+")."),W}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function E(R){return R.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){r.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(R,b,z,re,te,pe=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=b;if(b===r.RED&&(z===r.FLOAT&&(W=r.R32F),z===r.HALF_FLOAT&&(W=r.R16F),z===r.UNSIGNED_BYTE&&(W=r.R8),z===r.UNSIGNED_SHORT&&ge&&(W=ge.R16_EXT),z===r.SHORT&&ge&&(W=ge.R16_SNORM_EXT)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(W=r.R8UI),z===r.UNSIGNED_SHORT&&(W=r.R16UI),z===r.UNSIGNED_INT&&(W=r.R32UI),z===r.BYTE&&(W=r.R8I),z===r.SHORT&&(W=r.R16I),z===r.INT&&(W=r.R32I)),b===r.RG&&(z===r.FLOAT&&(W=r.RG32F),z===r.HALF_FLOAT&&(W=r.RG16F),z===r.UNSIGNED_BYTE&&(W=r.RG8),z===r.UNSIGNED_SHORT&&ge&&(W=ge.RG16_EXT),z===r.SHORT&&ge&&(W=ge.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(W=r.RG8UI),z===r.UNSIGNED_SHORT&&(W=r.RG16UI),z===r.UNSIGNED_INT&&(W=r.RG32UI),z===r.BYTE&&(W=r.RG8I),z===r.SHORT&&(W=r.RG16I),z===r.INT&&(W=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(W=r.RGB8UI),z===r.UNSIGNED_SHORT&&(W=r.RGB16UI),z===r.UNSIGNED_INT&&(W=r.RGB32UI),z===r.BYTE&&(W=r.RGB8I),z===r.SHORT&&(W=r.RGB16I),z===r.INT&&(W=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),z===r.UNSIGNED_INT&&(W=r.RGBA32UI),z===r.BYTE&&(W=r.RGBA8I),z===r.SHORT&&(W=r.RGBA16I),z===r.INT&&(W=r.RGBA32I)),b===r.RGB&&(z===r.UNSIGNED_SHORT&&ge&&(W=ge.RGB16_EXT),z===r.SHORT&&ge&&(W=ge.RGB16_SNORM_EXT),z===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(W=r.R11F_G11F_B10F)),b===r.RGBA){let Q=pe?zo:ht.getTransfer(te);z===r.FLOAT&&(W=r.RGBA32F),z===r.HALF_FLOAT&&(W=r.RGBA16F),z===r.UNSIGNED_BYTE&&(W=Q===bt?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT&&ge&&(W=ge.RGBA16_EXT),z===r.SHORT&&ge&&(W=ge.RGBA16_SNORM_EXT),z===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function m(R,b){let z;return R?b===null||b===zn||b===Gs?z=r.DEPTH24_STENCIL8:b===mn?z=r.DEPTH32F_STENCIL8:b===za&&(z=r.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===Gs?z=r.DEPTH_COMPONENT24:b===mn?z=r.DEPTH_COMPONENT32F:b===za&&(z=r.DEPTH_COMPONENT16),z}function w(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==Vi?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),y.register(R,b,b)}function A(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function N(R){k(R.target)}function L(R){F(R.target)}function k(R){R.removeEventListener("dispose",N),A(R),Y(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",L),A(R),K(R)}function G(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):k(b))}g.clear(),f.clear()}function Y(R){let b=i.get(R);if(b.__webglInit===void 0)return;let z=R.source,re=h.get(z);if(re){let te=re[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&U(R),Object.keys(re).length===0&&h.delete(z)}i.remove(R)}function U(R){let b=i.get(R);r.deleteTexture(b.__webglTexture);let z=R.source,re=h.get(z);delete re[b.__cacheKey],a.memory.textures--}function K(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&k(z),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let pe=0;pe<b.__webglFramebuffer[te].length;pe++)r.deleteFramebuffer(b.__webglFramebuffer[te][pe]);else r.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)r.deleteFramebuffer(b.__webglFramebuffer[te]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=R.textures;for(let te=0,pe=re.length;te<pe;te++){let ge=i.get(re[te]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(re[te])}i.remove(R)}let V=0;function C(){V=0}function ce(){return V}function ve(R){V=R}function Fe(){let R=V;return R>=n.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,R}function B(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ae(R,b){let z=i.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let re=R.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function me(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Qe(z,R,b);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function _e(R,b){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Qe(z,R,b);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function oe(R,b){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Z(z,R,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}let Se={[iu]:r.REPEAT,[jn]:r.CLAMP_TO_EDGE,[nu]:r.MIRRORED_REPEAT},dt={[Wt]:r.NEAREST,[Au]:r.NEAREST_MIPMAP_NEAREST,[Lf]:r.NEAREST_MIPMAP_LINEAR,[Vi]:r.LINEAR,[C0]:r.LINEAR_MIPMAP_NEAREST,[Hs]:r.LINEAR_MIPMAP_LINEAR},Re={[L0]:r.NEVER,[Gf]:r.ALWAYS,[D0]:r.LESS,[zf]:r.LEQUAL,[N0]:r.EQUAL,[Hf]:r.GEQUAL,[U0]:r.GREATER,[O0]:r.NOTEQUAL};function Be(R,b){let z=b.magFilter,re=b.minFilter;if(b.type===mn&&b.format!==er&&b.format!==lr&&e.has("OES_texture_float_linear")===!1&&((z!==Wt||re!==Wt&&re!==Au)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Wt,re=re!==Wt&&re!==Vi&&b.mipmaps.length>0?Au:Wt),r.texParameteri(R,r.TEXTURE_WRAP_S,Se[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Se[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Se[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,dt[z]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,dt[re]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==Lf&&b.minFilter!==Hs||b.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),P(b));let re=b.source,te=h.get(re);te===void 0&&(te={},h.set(re,te));let pe=B(b);if(pe!==R.__cacheKey){te[pe]===void 0&&(te[pe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[pe].usedTimes++;let ge=te[R.__cacheKey];ge!==void 0&&(te[R.__cacheKey].usedTimes--,ge.usedTimes===0&&U(b)),R.__cacheKey=pe,R.__webglTexture=te[pe].texture}return z}function ke(R,b,z){return Math.floor(Math.floor(R/z)/b)}function ot(R,b,z,re){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,z,re,b.data);else{pe.sort((Te,I)=>Te.start-I.start);let ge=0;for(let Te=1;Te<pe.length;Te++){let I=pe[ge],$=pe[Te],se=I.start+I.count,ue=ke($.start,b.width,4),ye=ke(I.start,b.width,4);$.start<=se+1&&ue===ye&&ke($.start+$.count-1,b.width,4)===ue?I.count=Math.max(I.count,$.start+$.count-I.start):(++ge,pe[ge]=$)}pe.length=ge+1;let W=t.getParameter(r.UNPACK_ROW_LENGTH),Q=t.getParameter(r.UNPACK_SKIP_PIXELS),de=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let Te=0,I=pe.length;Te<I;Te++){let $=pe[Te],se=Math.floor($.start/4),ue=Math.ceil($.count/4),ye=se%b.width,ie=Math.floor(se/b.width),he=ue,j=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(r.UNPACK_SKIP_ROWS,ie),t.texSubImage2D(r.TEXTURE_2D,0,ye,ie,he,j,z,re,b.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,W),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(r.UNPACK_SKIP_ROWS,de)}}function Qe(R,b,z){let re=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=r.TEXTURE_3D);let te=Pe(R,b),pe=b.source;t.bindTexture(re,R.__webglTexture,r.TEXTURE0+z);let ge=i.get(pe);if(pe.version!==ge.__version||te===!0){if(t.activeTexture(r.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let j=ht.getPrimaries(ht.workingColorSpace),ne=b.colorSpace===Lr?null:ht.getPrimaries(b.colorSpace),le=b.colorSpace===Lr||j===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=x(b.image,!1,n.maxTextureSize);Q=Ue(b,Q);let de=s.convert(b.format,b.colorSpace),Te=s.convert(b.type),I=S(b.internalFormat,de,Te,b.normalized,b.colorSpace,b.isVideoTexture);Be(re,b);let $,se=b.mipmaps,ue=b.isVideoTexture!==!0,ye=ge.__version===void 0||te===!0,ie=pe.dataReady,he=w(b,Q);if(b.isDepthTexture)I=m(b.format===lr,b.type),ye&&(ue?t.texStorage2D(r.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,I,Q.width,Q.height,0,de,Te,null));else if(b.isDataTexture)if(se.length>0){ue&&ye&&t.texStorage2D(r.TEXTURE_2D,he,I,se[0].width,se[0].height);for(let j=0,ne=se.length;j<ne;j++)$=se[j],ue?ie&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,$.width,$.height,de,Te,$.data):t.texImage2D(r.TEXTURE_2D,j,I,$.width,$.height,0,de,Te,$.data);b.generateMipmaps=!1}else ue?(ye&&t.texStorage2D(r.TEXTURE_2D,he,I,Q.width,Q.height),ie&&ot(b,Q,de,Te)):t.texImage2D(r.TEXTURE_2D,0,I,Q.width,Q.height,0,de,Te,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ue&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,I,se[0].width,se[0].height,Q.depth);for(let j=0,ne=se.length;j<ne;j++)if($=se[j],b.format!==Gn)if(de!==null)if(ue){if(ie)if(b.layerUpdates.size>0){let le=Qf($.width,$.height,b.format,b.type);for(let ee of b.layerUpdates){let xe=$.data.subarray(ee*le/$.data.BYTES_PER_ELEMENT,(ee+1)*le/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,ee,$.width,$.height,1,de,xe)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,$.width,$.height,Q.depth,de,$.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,I,$.width,$.height,Q.depth,0,$.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,$.width,$.height,Q.depth,de,Te,$.data):t.texImage3D(r.TEXTURE_2D_ARRAY,j,I,$.width,$.height,Q.depth,0,de,Te,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ue&&ye&&t.texStorage2D(r.TEXTURE_2D,he,I,se[0].width,se[0].height);for(let j=0,ne=se.length;j<ne;j++)$=se[j],b.format!==Gn?de!==null?ue?ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(r.TEXTURE_2D,j,I,$.width,$.height,0,$.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ie&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,$.width,$.height,de,Te,$.data):t.texImage2D(r.TEXTURE_2D,j,I,$.width,$.height,0,de,Te,$.data)}else if(b.isDataArrayTexture)if(ue){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,I,Q.width,Q.height,Q.depth),ie)if(b.layerUpdates.size>0){let j=Qf(Q.width,Q.height,b.format,b.type);for(let ne of b.layerUpdates){let le=Q.data.subarray(ne*j/Q.data.BYTES_PER_ELEMENT,(ne+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,Q.width,Q.height,1,de,Te,le)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,Te,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,de,Te,Q.data);else if(b.isData3DTexture)ue?(ye&&t.texStorage3D(r.TEXTURE_3D,he,I,Q.width,Q.height,Q.depth),ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,Te,Q.data)):t.texImage3D(r.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,de,Te,Q.data);else if(b.isFramebufferTexture){if(ye)if(ue)t.texStorage2D(r.TEXTURE_2D,he,I,Q.width,Q.height);else{let j=Q.width,ne=Q.height;for(let le=0;le<he;le++)t.texImage2D(r.TEXTURE_2D,le,I,j,ne,0,de,Te,null),j>>=1,ne>>=1}}else if(b.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let j=r.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==j){j.appendChild(Q),f.add(b),j.onpaint=xe=>{let it=xe.changedElements;for(let We of f)it.includes(We.image)&&(We.needsUpdate=!0)},j.requestPaint();return}let ne;try{ne=j.getElementImageDefaultSize(Q)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;j.requestPaint();return}let le=Math.ceil(ne.width),ee=Math.ceil(ne.height);if(le===0||ee===0)return;(ye||R.__width!==le||R.__height!==ee)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,le,ee,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=le,R.__height=ee),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Q,{width:le,height:ee}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&ye){let j=ze(se[0]);t.texStorage2D(r.TEXTURE_2D,he,I,j.width,j.height)}for(let j=0,ne=se.length;j<ne;j++)$=se[j],ue?ie&&t.texSubImage2D(r.TEXTURE_2D,j,0,0,de,Te,$):t.texImage2D(r.TEXTURE_2D,j,I,de,Te,$);b.generateMipmaps=!1}else if(ue){if(ye){let j=ze(Q);t.texStorage2D(r.TEXTURE_2D,he,I,j.width,j.height)}ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de,Te,Q)}else t.texImage2D(r.TEXTURE_2D,0,I,de,Te,Q);E(b)&&b.mipmapsAutoUpdate===!0&&v(re),ge.__version=pe.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Z(R,b,z){if(b.image.length!==6)return;let re=Pe(R,b),te=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+z);let pe=i.get(te);if(te.version!==pe.__version||re===!0){t.activeTexture(r.TEXTURE0+z);let ge=ht.getPrimaries(ht.workingColorSpace),W=b.colorSpace===Lr?null:ht.getPrimaries(b.colorSpace),Q=b.colorSpace===Lr||ge===W?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,I=[];for(let ee=0;ee<6;ee++)!de&&!Te?I[ee]=x(b.image[ee],!0,n.maxCubemapSize):I[ee]=Te?b.image[ee].image:b.image[ee],I[ee]=Ue(b,I[ee]);let $=I[0],se=s.convert(b.format,b.colorSpace),ue=s.convert(b.type),ye=S(b.internalFormat,se,ue,b.normalized,b.colorSpace),ie=b.isVideoTexture!==!0,he=pe.__version===void 0||re===!0,j=te.dataReady,ne=w(b,$);Be(r.TEXTURE_CUBE_MAP,b);let le;if(b.isDepthTexture){if(ye=m(b.format===lr,b.type),he)if(ie)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ye,$.width,$.height);else for(let ee=0;ee<6;ee++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ye,$.width,$.height,0,se,ue,null)}else if(de){ie&&he&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ye,$.width,$.height);for(let ee=0;ee<6;ee++){le=I[ee].mipmaps;for(let xe=0;xe<le.length;xe++){let it=le[xe];b.format!==Gn?se!==null?ie?j&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,it.width,it.height,se,it.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,ye,it.width,it.height,0,it.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,it.width,it.height,se,ue,it.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,ye,it.width,it.height,0,se,ue,it.data)}}}else{if(le=b.mipmaps,ie&&he){le.length>0&&ne++;let ee=ze(I[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ye,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Te){ie?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,I[ee].width,I[ee].height,se,ue,I[ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ye,I[ee].width,I[ee].height,0,se,ue,I[ee].data);for(let xe=0;xe<le.length;xe++){let We=le[xe].image[ee].image;ie?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,We.width,We.height,se,ue,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,ye,We.width,We.height,0,se,ue,We.data)}}else{ie?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,se,ue,I[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ye,se,ue,I[ee]);for(let xe=0;xe<le.length;xe++){let it=le[xe];ie?j&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,se,ue,it.image[ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,ye,se,ue,it.image[ee])}}}E(b)&&b.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),pe.__version=te.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Je(R,b,z,re,te,pe){let ge=s.convert(z.format,z.colorSpace),W=s.convert(z.type),Q=S(z.internalFormat,ge,W,z.normalized,z.colorSpace),de=i.get(b),Te=i.get(z);if(Te.__renderTarget=b,!de.__hasExternalTextures){let I=Math.max(1,b.width>>pe),$=Math.max(1,b.height>>pe);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,pe,Q,I,$,b.depth,0,ge,W,null):t.texImage2D(te,pe,Q,I,$,0,ge,W,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),fe(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,te,Te.__webglTexture,0,Xe(b)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,te,Te.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(R,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){let re=b.depthTexture,te=re&&re.isDepthTexture?re.type:null,pe=m(b.stencilBuffer,te),ge=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;fe(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xe(b),pe,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe(b),pe,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,pe,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,R)}else{let re=b.textures;for(let te=0;te<re.length;te++){let pe=re[te],ge=s.convert(pe.format,pe.colorSpace),W=s.convert(pe.type),Q=S(pe.internalFormat,ge,W,pe.normalized,pe.colorSpace);fe(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xe(b),Q,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe(b),Q,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Q,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function gt(R,b,z){let re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(b.depthTexture);te.__renderTarget=b;let pe=re?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||pe.width!==b.width||pe.height!==b.height)&&(pe.width=b.width,pe.height=b.height,b.depthTexture.needsUpdate=!0),re?oe(b.depthTexture,0):ae(b.depthTexture,0);let ge=te.__webglTexture,W=Xe(b),Q=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+z:r.TEXTURE_2D,de=b.depthTexture.format===lr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===er)fe(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Q,ge,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,de,Q,ge,0);else if(b.depthTexture.format===lr)fe(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Q,ge,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,de,Q,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(R){let b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=re}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)gt(b.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?gt(b.__webglFramebuffer[0],R,0):gt(b.__webglFramebuffer,R,0);else if(z){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=r.createRenderbuffer(),Mt(b.__webglDepthbuffer[re],R,!1);else{let te=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Mt(b.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,te,r.RENDERBUFFER,pe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function It(R,b,z){let re=i.get(R);b!==void 0&&Je(re.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&$e(R)}function yt(R){let b=R.texture,z=i.get(R),re=i.get(b);R.addEventListener("dispose",L),P(R);let te=R.textures,pe=R.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=b.version,a.memory.textures++),pe){z.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps.length>0){z.__webglFramebuffer[W]=[];for(let Q=0;Q<b.mipmaps.length;Q++)z.__webglFramebuffer[W][Q]=r.createFramebuffer()}else z.__webglFramebuffer[W]=r.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)z.__webglFramebuffer[W]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(ge)for(let W=0,Q=te.length;W<Q;W++){let de=i.get(te[W]);de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let W=0;W<te.length;W++){let Q=te[W];z.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[W]);let de=s.convert(Q.format,Q.colorSpace),Te=s.convert(Q.type),I=S(Q.internalFormat,de,Te,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=Xe(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,I,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,z.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),Mt(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),Be(r.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Je(z.__webglFramebuffer[W][Q],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q);else Je(z.__webglFramebuffer[W],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);E(b)?v(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let W=0,Q=te.length;W<Q;W++){let de=te[W],Te=i.get(de),I=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,Te.__webglTexture),Be(I,de),Je(z.__webglFramebuffer,R,de,r.COLOR_ATTACHMENT0+W,I,0),E(de)&&v(I)}t.unbindTexture()}else{let W=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(W=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(W,re.__webglTexture),Be(W,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Je(z.__webglFramebuffer[Q],R,b,r.COLOR_ATTACHMENT0,W,Q);else Je(z.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,W,0);E(b)?v(W):b.mipmaps.length>0&&r.texParameteri(W,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&$e(R)}function O(R){let b=R.textures;for(let z=0,re=b.length;z<re;z++){let te=b[z];if(E(te)&&te.mipmapsAutoUpdate===!0){let pe=T(R),ge=i.get(te).__webglTexture;t.bindTexture(pe,ge),v(pe),t.unbindTexture()}}}let pt=[];function ct(R){if(R.samples>0){if(fe(R)===!1){let b=R.textures,z=R.width,re=R.height,te=r.COLOR_BUFFER_BIT,pe=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=i.get(R),W=b.length>1;if(W)for(let de=0;de<b.length;de++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<b.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let Te=i.get(b[de]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Te,0)}r.blitFramebuffer(0,0,z,re,0,0,z,re,te,r.NEAREST),l===!0&&(pt.length=0,pt.push(r.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pt.push(pe),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let de=0;de<b.length;de++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let Te=i.get(b[de]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,Te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Xe(R){return Math.min(n.maxSamples,R.samples)}function fe(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Ue(R,b){let z=R.colorSpace,re=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Bo&&z!==Lr&&(ht.getTransfer(z)===bt?(re!==Gn||te!==Qi)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",z)),b}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=C,this.getTextureUnits=ce,this.setTextureUnits=ve,this.setTexture2D=ae,this.setTexture2DArray=me,this.setTexture3D=_e,this.setTextureCube=oe,this.rebindTextures=It,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=fe,this.dispose=G}function UT(r,e){function t(i,n=Lr){let s,a=ht.getTransfer(n);if(i===Qi)return r.UNSIGNED_BYTE;if(i===Cu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Pu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Uf)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Df)return r.BYTE;if(i===Nf)return r.SHORT;if(i===za)return r.UNSIGNED_SHORT;if(i===Ru)return r.INT;if(i===zn)return r.UNSIGNED_INT;if(i===mn)return r.FLOAT;if(i===Hn)return r.HALF_FLOAT;if(i===Ff)return r.ALPHA;if(i===Bf)return r.RGB;if(i===Gn)return r.RGBA;if(i===er)return r.DEPTH_COMPONENT;if(i===lr)return r.DEPTH_STENCIL;if(i===Iu)return r.RED;if(i===ku)return r.RED_INTEGER;if(i===ls)return r.RG;if(i===Lu)return r.RG_INTEGER;if(i===Du)return r.RGBA_INTEGER;if(i===hl||i===dl||i===fl||i===pl)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nu||i===Uu||i===Ou||i===Fu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bu||i===zu||i===Hu||i===Gu||i===Vu||i===ml||i===Wu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bu||i===zu)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gu)return s.COMPRESSED_R11_EAC;if(i===Vu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ml)return s.COMPRESSED_RG11_EAC;if(i===Wu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xu||i===Yu||i===qu||i===Ku||i===Zu||i===Ju||i===$u||i===Qu||i===ju||i===eh||i===th||i===ih||i===nh||i===rh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ku)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ju)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$u)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ju)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ih)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===ah||i===oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sh)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lh||i===ch||i===gl||i===uh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var OT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ar({vertexShader:OT,fragmentShader:FT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new jo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pp=class extends tr{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null,y=typeof XRWebGLBinding<"u",p=new fp,_={},x=t.getContextAttributes(),E=null,v=null,T=[],S=[],m=new et,w=null,P=null,A=new ki;A.viewport=new Lt;let N=new ki;N.viewport=new Lt;let L=[A,N],k=new wu,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let ae=T[B];return ae===void 0&&(ae=new Na,T[B]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(B){let ae=T[B];return ae===void 0&&(ae=new Na,T[B]=ae),ae.getGripSpace()},this.getHand=function(B){let ae=T[B];return ae===void 0&&(ae=new Na,T[B]=ae),ae.getHandSpace()};function Y(B){let ae=S.indexOf(B.inputSource);if(ae===-1)return;let me=T[ae];me!==void 0&&(me.update(B.inputSource,B.frame,c||a),me.dispatchEvent({type:B.type,data:B.inputSource}))}function U(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",K);for(let B=0;B<T.length;B++){let ae=S[B];ae!==null&&(S[B]=null,T[B].disconnect(ae))}F=null,G=null,p.reset();for(let B in _)delete _[B];if(e.setRenderTarget(E),h=null,d=null,f=null,n=null,v=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),P!==null){let B=P.camera;B.fov=P.fov,B.zoom=P.zoom,B.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(n,t)),f},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(B){if(n=B,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",U),n.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,_e=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=x.stencil?lr:er,_e=x.stencil?Gs:zn);let Se={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Se),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new fn(d.textureWidth,d.textureHeight,{format:Gn,type:Qi,depthTexture:new Ir(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(n,t,me),n.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new fn(h.framebufferWidth,h.framebufferHeight,{format:Gn,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Fe.setContext(n),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(B){for(let ae=0;ae<B.removed.length;ae++){let me=B.removed[ae],_e=S.indexOf(me);_e>=0&&(S[_e]=null,T[_e].disconnect(me))}for(let ae=0;ae<B.added.length;ae++){let me=B.added[ae],_e=S.indexOf(me);if(_e===-1){for(let Se=0;Se<T.length;Se++)if(Se>=S.length){S.push(me),_e=Se;break}else if(S[Se]===null){S[Se]=me,_e=Se;break}if(_e===-1)break}let oe=T[_e];oe&&oe.connect(me)}}function V(B,ae){ae===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(ae.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(n===null)return;let ae=B.near,me=B.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(me=p.depthFar)),k.near=N.near=A.near=ae,k.far=N.far=A.far=me,(F!==k.near||G!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,G=k.far),k.layers.mask=B.layers.mask|6,A.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let _e=B.parent,oe=k.cameras;V(k,_e);for(let Se=0;Se<oe.length;Se++)V(oe[Se],_e);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&B.isPerspectiveCamera&&(P={camera:B,fov:B.fov,zoom:B.zoom}),C(B,k,_e)};function C(B,ae,me){me===null?B.matrix.copy(ae.matrixWorld):(B.matrix.copy(me.matrixWorld),B.matrix.invert(),B.matrix.multiply(ae.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(ae.projectionMatrix),B.projectionMatrixInverse.copy(ae.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=La*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(B){return _[B]};let ce=null;function ve(B,ae){if(u=ae.getViewerPose(c||a),g=ae,u!==null){let me=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let _e=!1;me.length!==k.cameras.length&&(k.cameras.length=0,_e=!0);for(let Re=0;Re<me.length;Re++){let Be=me[Re],Pe=null;if(h!==null)Pe=h.getViewport(Be);else{let ot=f.getViewSubImage(d,Be);Pe=ot.viewport,Re===0&&(e.setRenderTargetTextures(v,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(v))}let ke=L[Re];ke===void 0&&(ke=new ki,ke.layers.enable(Re),ke.viewport=new Lt,L[Re]=ke),ke.matrix.fromArray(Be.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Be.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Re===0&&(k.matrix.copy(ke.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),_e===!0&&k.cameras.push(ke)}let oe=n.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Re=f.getDepthInformation(me[0]);Re&&Re.isValid&&Re.texture&&p.init(Re,n.renderState)}if(oe&&oe.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Re=0;Re<me.length;Re++){let Be=me[Re].camera;if(Be){let Pe=_[Be];Pe||(Pe=new Qo,_[Be]=Pe);let ke=f.getCameraImage(Be);Pe.sourceTexture=ke}}}}for(let me=0;me<T.length;me++){let _e=S[me],oe=T[me];_e!==null&&oe!==void 0&&oe.update(_e,ae,c||a)}ce&&ce(B,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Fe=new g_;Fe.setAnimationLoop(ve),this.setAnimationLoop=function(B){ce=B},this.dispose=function(){}}},BT=new Pt,E_=new Ye;E_.set(-1,0,0,0,1,0,0,0,1);function zT(r,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function i(p,_){_.color.getRGB(p.fogColor.value,Zf(r)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function n(p,_,x,E,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(p,_):_.isMeshLambertMaterial?(s(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(p,_),f(p,_)):_.isMeshPhongMaterial?(s(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(p,_),d(p,_),_.isMeshPhysicalMaterial&&h(p,_,v)):_.isMeshMatcapMaterial?(s(p,_),g(p,_)):_.isMeshDepthMaterial?s(p,_):_.isMeshDistanceMaterial?(s(p,_),y(p,_)):_.isMeshNormalMaterial?s(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,x,E):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===xi&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===xi&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let x=e.get(_),E=x.envMap,v=x.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(BT.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(E_),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,x,E){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*x,p.scale.value=E*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function h(p,_,x){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===xi&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function y(p,_){let x=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function HT(r,e,t,i){let n={},s={};function a(x,E){let v=E.program;i.uniformBlockBinding(x,v,n[x.id])}function o(x,E){let v=n[x.id];v===void 0&&(g(x),v=l(x),n[x.id]=v,x.addEventListener("dispose",p));let T=E.program;i.updateUBOMapping(x,T);let S=e.render.frame;s[x.id]!==S&&(c(x),s[x.id]=S)}function l(x){let E=r.createBuffer(),v=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,v,T),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function c(x){let E=n[x.id],v=x.uniforms,T=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let S=0,m=v.length;S<m;S++){let w=v[S];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)u(w[P],S,P,T);else u(w,S,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(x,E,v,T){if(d(x,E,v,T)===!0){let S=x.__offset,m=x.value;if(Array.isArray(m)){let w=0;for(let P=0;P<m.length;P++){let A=m[P],N=y(A,!0);f(A,x.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,x.__data)}}function f(x,E,v){typeof x=="number"||typeof x=="boolean"?E[v]=x:x.isMatrix3?(E[v]=x.elements[0],E[v+1]=x.elements[1],E[v+2]=x.elements[2],E[v+3]=0,E[v+4]=x.elements[3],E[v+5]=x.elements[4],E[v+6]=x.elements[5],E[v+7]=0,E[v+8]=x.elements[6],E[v+9]=x.elements[7],E[v+10]=x.elements[8],E[v+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-v),v):x.toArray(E,v)}function d(x,E,v,T){let S=x.value,m=E+"_"+v;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);let w=T[m],P=!1;for(let A=0;A<S.length;A++)h(S[A],w,A)===!0&&(P=!0);return P}return h(S,T,m)}function h(x,E,v){if(E[v]===void 0)return typeof x=="number"||typeof x=="boolean"?E[v]=x:ArrayBuffer.isView(x)?E[v]=x.slice():E[v]=x.clone(),!0;{let T=E[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return E[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let E=x.uniforms,v=0,T=16;for(let m=0,w=E.length;m<w;m++){let P=Array.isArray(E[m])?E[m]:[E[m]];for(let A=0,N=P.length;A<N;A++){let L=P[A],k=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(E[m])||Array.isArray(L.value),G=v;for(let U=0,K=k.length;U<K;U++){let V=k[U],C=y(V,F),ce=v%T,ve=ce%C.boundary,Fe=ce+ve;v+=ve,Fe!==0&&T-Fe<C.storage&&(v+=T-Fe),U===0&&(G=v),v+=C.storage}let Y=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Y((v-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let S=v%T;return S>0&&(v+=T-S),x.__size=v,x.__cache={},this}function y(x,E){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let E=x.target;E.removeEventListener("dispose",p),r.deleteBuffer(n[E.id]),delete n[E.id],delete s[E.id]}function _(){for(let x in n)r.deleteBuffer(n[x]);n={},s={}}return{bind:a,update:o,dispose:_}}var GT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;function VT(){return cr===null&&(cr=new qo(GT,16,16,ls,Hn),cr.name="DFG_LUT",cr.minFilter=Vi,cr.magFilter=Vi,cr.wrapS=jn,cr.wrapT=jn,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var mh=class{constructor(e={}){let{canvas:t=B0(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Qi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=h,p=new Set([Du,Lu,ku]),_=new Set([Qi,zn,za,Gs,Cu,Pu]),x=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,m=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,L=null,k=null,F=null,G=null;this._outputColorSpace=hn;let Y=0,U=0,K=null,V=-1,C=null,ce=new Lt,ve=new Lt,Fe=null,B=new Ke(0),ae=0,me=t.width,_e=t.height,oe=1,Se=null,dt=null,Re=new Lt(0,0,me,_e),Be=new Lt(0,0,me,_e),Pe=!1,ke=new ts,ot=new uu,Qe=!1,Z=!1,Je=new Pt,Mt=new q,gt=new Lt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function yt(){return K===null?oe:1}let O=i;function pt(M,D){return t.getContext(M,D)}let ct,Xe,fe,_t,Ue,ze,R,b,z,re,te,pe,ge,W,Q,de,Te,I,$,se,ue,ye,ie;try{let M={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",ee,!1),O===null){let D="webgl2";if(O=pt(D,M),O===null)throw pt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(M){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),He("WebGLRenderer: "+M.message),M}function he(){ct=new ew(O),ct.init(),ue=new UT(O,ct),Xe=new VM(O,ct,e,ue),fe=new DT(O,ct),Xe.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),k=O.createFramebuffer(),F=O.createFramebuffer(),G=O.createFramebuffer(),_t=new nw(O),Ue=new vT,ze=new NT(O,ct,fe,Ue,Xe,ue,_t),R=new jM(A),b=new iS(O),ye=new HM(O,b),z=new tw(O,b,_t,ye),re=new sw(O,z,b,ye,_t),I=new rw(O,Xe,ze),Q=new WM(Ue),te=new xT(A,R,ct,Xe,ye,Q),pe=new zT(A,Ue),ge=new bT,W=new RT(ct),Te=new zM(A,R,fe,re,g,l),de=new LT(A,re,Xe),ie=new HT(O,_t,Xe,fe),$=new GM(O,ct,_t),se=new iw(O,ct,_t),_t.programs=te.programs,A.capabilities=Xe,A.extensions=ct,A.properties=Ue,A.renderLists=ge,A.shadowMap=de,A.state=fe,A.info=_t}y!==Qi&&(P=new ow(y,t.width,t.height,o,n,s));let j=new pp(A,O);this.xr=j,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=ct.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ct.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(M){M===void 0||M===oe||(oe=M,this.setSize(me,_e,!1))},this.getSize=function(M){return M.set(me,_e)},this.setSize=function(M,D,J=!0){if(j.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}me=M,_e=D,t.width=Math.floor(M*oe),t.height=Math.floor(D*oe),J===!0&&(t.style.width=M+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(me*oe,_e*oe).floor()},this.setDrawingBufferSize=function(M,D,J){me=M,_e=D,oe=J,t.width=Math.floor(M*J),t.height=Math.floor(D*J),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(y===Qi){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ce)},this.getViewport=function(M){return M.copy(Re)},this.setViewport=function(M,D,J,H){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,D,J,H),fe.viewport(ce.copy(Re).multiplyScalar(yt()).round())},this.getScissor=function(M){return M.copy(Be)},this.setScissor=function(M,D,J,H){M.isVector4?Be.set(M.x,M.y,M.z,M.w):Be.set(M,D,J,H),fe.scissor(ve.copy(Be).multiplyScalar(yt()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(M){fe.setScissorTest(Pe=M)},this.setOpaqueSort=function(M){Se=M},this.setTransparentSort=function(M){dt=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,J=!0){let H=0;if(M){let X=!1;if(K!==null){let be=K.texture.format;X=p.has(be)}if(X){let be=K.texture.type,Le=_.has(be),Me=Te.getClearColor(),Ae=Te.getClearAlpha(),Oe=Me.r,Ve=Me.g,ut=Me.b;Le?(x[0]=Oe,x[1]=Ve,x[2]=ut,x[3]=Ae,O.clearBufferuiv(O.COLOR,0,x)):(E[0]=Oe,E[1]=Ve,E[2]=ut,E[3]=Ae,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}D&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),P!==null&&P.dispose(),Te.dispose(),ge.dispose(),W.dispose(),ze.dispose(),Ue.dispose(),R.dispose(),re.dispose(),z.dispose(),ye.dispose(),ie.dispose(),te.dispose(),j.dispose(),j.removeEventListener("sessionstart",Et),j.removeEventListener("sessionend",vt),si.stop()};function ne(M){M.preventDefault(),Xf("WebGLRenderer: Context Lost."),N=!0}function le(){Xf("WebGLRenderer: Context Restored."),N=!1;let M=_t.autoReset,D=de.enabled,J=de.autoUpdate,H=de.needsUpdate,X=de.type;he(),_t.autoReset=M,de.enabled=D,de.autoUpdate=J,de.needsUpdate=H,de.type=X}function ee(M){He("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function xe(M){let D=M.target;D.removeEventListener("dispose",xe),it(D)}function it(M){We(M),Ue.remove(M)}function We(M){let D=Ue.get(M).programs;D!==void 0&&(D.forEach(function(J){te.releaseProgram(J)}),(M.isShaderMaterial||M.isNodeMaterial)&&te.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,J,H,X,be){D===null&&(D=$e);let Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=gn(M,D,J,H,X);fe.setMaterial(H,Le);let Ae=J.index,Oe=1;if(H.wireframe===!0){if(Ae=z.getWireframeAttribute(J),Ae===void 0)return;Oe=2}let Ve=J.drawRange,ut=J.attributes.position,Ne=Ve.start*Oe,st=(Ve.start+Ve.count)*Oe;be!==null&&(Ne=Math.max(Ne,be.start*Oe),st=Math.min(st,(be.start+be.count)*Oe)),Ae!==null?(Ne=Math.max(Ne,0),st=Math.min(st,Ae.count)):ut!=null&&(Ne=Math.max(Ne,0),st=Math.min(st,ut.count));let qt=st-Ne;if(qt<0||qt===1/0)return;ye.setup(X,H,Me,J,Ae);let kt,Rt=$;if(Ae!==null&&(kt=b.get(Ae),Rt=se,Rt.setIndex(kt)),X.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*yt()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if(X.isLine){let Si=H.linewidth;Si===void 0&&(Si=1),fe.setLineWidth(Si*yt()),X.isLineSegments?Rt.setMode(O.LINES):X.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else X.isPoints?Rt.setMode(O.POINTS):X.isSprite&&Rt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Si=X._multiDrawStarts,De=X._multiDrawCounts,Di=X._multiDrawCount,xt=Ae?b.get(Ae).bytesPerElement:1,hs=Ue.get(H).currentProgram.getUniforms();for(let bi=0;bi<Di;bi++)hs.setValue(O,"_gl_DrawID",bi),Rt.render(Si[bi]/xt,De[bi])}else if(X.isInstancedMesh)Rt.renderInstances(Ne,qt,X.count);else if(J.isInstancedBufferGeometry){let Si=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,De=Math.min(J.instanceCount,Si);Rt.renderInstances(Ne,qt,De)}else Rt.render(Ne,qt)};function Ft(M,D,J,H){L!==null&&M.isNodeMaterial&&L.setObject(H,M),Qe===!0&&Q.setState(M,J,!1),M.transparent===!0&&M.side===or&&M.forceSinglePass===!1?(M.side=xi,M.needsUpdate=!0,en(M,D,H),M.side=as,M.needsUpdate=!0,en(M,D,H),M.side=or):en(M,D,H)}this.compile=function(M,D,J=null){J===null&&(J=M),L!==null&&L.renderStart(M,D,J),S=W.get(J),S.init(D),w.push(S),J.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==J&&M.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Z=this.localClippingEnabled,Qe=Q.init(this.clippingPlanes,Z),Qe===!0&&Q.setGlobalState(this.clippingPlanes,D),L!==null&&de.render(S.state.shadowsArray,J,D);let H=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){let Me=be[Le];Ft(Me,J,D,X),H.add(Me)}else Ft(be,J,D,X),H.add(be)}),S=w.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(M,D,J=null){let H=this.compile(M,D,J);return new Promise(X=>{function be(){if(H.forEach(function(Le){let Ae=Ue.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Le)}),H.size===0){X(M);return}setTimeout(be,10)}ct.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ei=null;function Bt(M){ei&&ei(M)}function Et(){si.stop()}function vt(){si.start()}let si=new g_;si.setAnimationLoop(Bt),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(M){ei=M,j.setAnimationLoop(M),M===null?si.stop():si.start()},j.addEventListener("sessionstart",Et),j.addEventListener("sessionend",vt),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(M,D);let J=j.enabled===!0&&j.isPresenting===!0,H=P!==null&&(K===null||J)&&P.begin(A,K);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(D),D=j.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,D,K),S=W.get(M,w.length),S.init(D),S.state.textureUnits=ze.getTextureUnits(),w.push(S),Je.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ot.setFromArrayCamera(D):ke.setFromProjectionMatrix(Je,Tn,D.reversedDepth),Z=this.localClippingEnabled,Qe=Q.init(this.clippingPlanes,Z),T=ge.get(M,m.length),T.init(),m.push(T),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Le=A.xr.getDepthSensingMesh();Le!==null&&At(Le,D,-1/0,A.sortObjects)}At(M,D,0,A.sortObjects),T.finish(),L!==null&&L.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Se,dt),It=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,It&&Te.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&Q.beginShadows();let X=S.state.shadowsArray;if(de.render(X,M,D),Qe===!0&&Q.endShadows(),(H&&P.hasRenderPass())===!1){let Le=T.opaque,Me=T.transmissive;if(S.setupLights(),D.isArrayCamera){let Ae=D.cameras;if(Me.length>0)for(let Oe=0,Ve=Ae.length;Oe<Ve;Oe++){let ut=Ae[Oe];ji(Le,Me,M,ut)}It&&Te.render(M);for(let Oe=0,Ve=Ae.length;Oe<Ve;Oe++){let ut=Ae[Oe];vi(T,M,ut,ut.viewport)}}else Me.length>0&&ji(Le,Me,M,D),It&&Te.render(M),vi(T,M,D)}K!==null&&U===0&&(ze.updateMultisampleRenderTarget(K),ze.updateRenderTargetMipmap(K)),H&&P.end(A),M.isScene===!0&&M.onAfterRender(A,M,D),ye.resetDefaultState(),V=-1,C=null,w.pop(),w.length>0?(S=w[w.length-1],ze.setTextureUnits(S.state.textureUnits),Qe===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,L!==null&&L.renderEnd()};function At(M,D,J,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Le=D.isArrayCamera?ot:ke;if(!M.frustumCulled||M.intersectsFrustum(Le)){H&&gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Je);let Me=re.update(M),Ae=M.material;Ae.visible&&T.push(M,Me,Ae,J,gt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Le=D.isArrayCamera?ot:ke;if(!M.frustumCulled||M.intersectsFrustum(Le)){let Me=re.update(M),Ae=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),gt.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),gt.copy(Me.boundingSphere.center)),gt.applyMatrix4(M.matrixWorld).applyMatrix4(Je)),Array.isArray(Ae)){let Oe=Me.groups;for(let Ve=0,ut=Oe.length;Ve<ut;Ve++){let Ne=Oe[Ve],st=Ae[Ne.materialIndex];st&&st.visible&&T.push(M,Me,st,J,gt.z,Ne,D)}}else Ae.visible&&T.push(M,Me,Ae,J,gt.z,null,D)}}}let be=M.children;for(let Le=0,Me=be.length;Le<Me;Le++)At(be[Le],D,J,H)}function vi(M,D,J,H){let{opaque:X,transmissive:be,transparent:Le}=M;S.setupLightsView(J),Qe===!0&&Q.setGlobalState(A.clippingPlanes,J),H&&fe.viewport(ce.copy(H)),X.length>0&&Xt(X,D,J),be.length>0&&Xt(be,D,J),Le.length>0&&Xt(Le,D,J),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function ji(M,D,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ne=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new fn(1,1,{generateMipmaps:!0,type:Ne?Hn:Qi,minFilter:Hs,samples:Math.max(4,Xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let be=S.state.transmissionRenderTarget[H.id],Le=H.viewport||ce;be.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Ae=A.getActiveCubeFace(),Oe=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(B),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),It&&Te.render(J);let Ve=A.toneMapping;A.toneMapping=Rn;let ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Qe===!0&&Q.setGlobalState(A.clippingPlanes,H),Xt(M,J,H),ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let st=0,qt=D.length;st<qt;st++){let kt=D[st],{object:Rt,geometry:Si,material:De,group:Di}=kt;if(De.side===or&&Rt.layers.test(H.layers)){let xt=De.side;De.side=xi,De.needsUpdate=!0,ti(Rt,J,H,Si,De,Di),De.side=xt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be))}A.setRenderTarget(Me,Ae,Oe),A.setClearColor(B,ae),ut!==void 0&&(H.viewport=ut),A.toneMapping=Ve}function Xt(M,D,J){let H=D.isScene===!0?D.overrideMaterial:null;for(let X=0,be=M.length;X<be;X++){let Le=M[X],{object:Me,geometry:Ae,group:Oe}=Le,Ve=Le.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),Me.layers.test(J.layers)&&ti(Me,D,J,Ae,Ve,Oe)}}function ti(M,D,J,H,X,be){L!==null&&X.isNodeMaterial&&L.setObject(M,X),M.onBeforeRender(A,D,J,H,X,be),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(A,D,J,H,M,be),X.transparent===!0&&X.side===or&&X.forceSinglePass===!1?(X.side=xi,X.needsUpdate=!0,A.renderBufferDirect(J,D,H,X,M,be),X.side=as,X.needsUpdate=!0,A.renderBufferDirect(J,D,H,X,M,be),X.side=or):A.renderBufferDirect(J,D,H,X,M,be),M.onAfterRender(A,D,J,H,X,be)}function ai(M){let D=0;for(let J of M)J.texture!==null&&D++;return D}function en(M,D,J){D.isScene!==!0&&(D=$e);let H=Ue.get(M),X=S.state.lights,be=S.state.shadowsArray,Le=X.state.version,Me=te.getParameters(M,X.state,be,D,J,S.state.lightProbeGridArray),Ae=te.getProgramCacheKey(Me),Oe=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ve=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=R.get(M.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Oe===void 0&&(M.addEventListener("dispose",xe),Oe=new Map,H.programs=Oe,H.programVariants=new Map);let ut=Oe.get(Ae);if(ut!==void 0){if(H.currentProgram===ut&&H.lightsStateVersion===Le)return Yt(M,Me),ut}else Me.uniforms=te.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,J,Me),M.onBeforeCompile(Me,A),ut=te.acquireProgram(Me,Ae),Oe.set(Ae,ut),H.uniforms=Me.uniforms;let Ne=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Yt(M,Me),H.needsLights=Pl(M),H.lightsStateVersion=Le,H.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=ai(S.state.lightProbeGridArray),H.currentProgram=ut,H.uniformsList=null,ut}function qs(M,D,J,H,X){let be=Ue.get(M),Le=be.currentProgram.id+","+H+","+X,Me=be.programVariants.get(Le);return Me===void 0?(Me=en(M,D,J),be.programVariants.set(Le,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=H,be.toneMapping=X),Me}function oi(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ga.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Yt(M,D){let J=Ue.get(M);J.outputColorSpace=D.outputColorSpace,J.batching=D.batching,J.batchingColor=D.batchingColor,J.instancing=D.instancing,J.instancingColor=D.instancingColor,J.instancingMorph=D.instancingMorph,J.skinning=D.skinning,J.morphTargets=D.morphTargets,J.morphNormals=D.morphNormals,J.morphColors=D.morphColors,J.morphTargetsCount=D.morphTargetsCount,J.numClippingPlanes=D.numClippingPlanes,J.numIntersection=D.numClipIntersection,J.vertexAlphas=D.vertexAlphas,J.vertexTangents=D.vertexTangents,J.toneMapping=D.toneMapping}function gn(M,D,J,H,X){D.isScene!==!0&&(D=$e),ze.resetTextureUnits();let be=D.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,Me=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ht.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Oe=R.get(H.envMap||Le,Ae),Ve=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ut=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,qt=!!J.morphAttributes.color,kt=Rn;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(kt=A.toneMapping);let Rt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Si=Rt!==void 0?Rt.length:0,De=Ue.get(H),Di=S.state.lights;if(Qe===!0&&(Z===!0||M!==C)){let Nt=M===C&&H.id===V;Q.setState(H,M,Nt)}let xt=!1,hs=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==Di.state.version||X.isBatchedMesh&&De.batching===!1||!X.isBatchedMesh&&De.batching===!0||X.isBatchedMesh&&De.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&De.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&De.instancing===!1||!X.isInstancedMesh&&De.instancing===!0||X.isSkinnedMesh&&De.skinning===!1||!X.isSkinnedMesh&&De.skinning===!0||X.isInstancedMesh&&De.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&De.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&De.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&De.instancingMorph===!1&&X.morphTexture!==null||De.envMap!==Oe||H.fog===!0&&De.fog!==be||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==Ve||De.vertexTangents!==ut||De.morphTargets!==Ne||De.morphNormals!==st||De.morphColors!==qt||De.morphTargetsCount!==Si||De.numLightProbeGrids!==ai(S.state.lightProbeGridArray)?xt=!0:(De.outputColorSpace!==Me||De.toneMapping!==kt)&&(hs=!0):(xt=!0,De.__version=H.version);let bi=De.currentProgram;(xt===!0||hs===!0)&&(bi=hs===!0?qs(H,D,X,Me,kt):en(H,D,X),L&&H.isNodeMaterial&&L.onUpdateProgram(H,bi,De));let Il=!1,Nr=!1,ds=!1,mt=bi.getUniforms(),fi=De.uniforms;if(fe.useProgram(bi.program)&&(Il=!0,Nr=!0,ds=!0),H.id!==V&&(V=H.id,Nr=!0),Il||C!==M){fe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),mt.setValue(O,"projectionMatrix",M.projectionMatrix),mt.setValue(O,"viewMatrix",M.matrixWorldInverse);let li=mt.map.cameraPosition;li!==void 0&&li.setValue(O,Mt.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&mt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),C!==M&&(C=M,Nr=!0,ds=!0)}if(De.needsLights&&(Di.state.sunShadowMap.length>0&&mt.setValue(O,"sunShadowMap",Di.state.sunShadowMap,ze),Di.state.directionalShadowMap.length>0&&mt.setValue(O,"directionalShadowMap",Di.state.directionalShadowMap,ze),Di.state.spotShadowMap.length>0&&mt.setValue(O,"spotShadowMap",Di.state.spotShadowMap,ze),Di.state.pointShadowMap.length>0&&mt.setValue(O,"pointShadowMap",Di.state.pointShadowMap,ze)),X.isSkinnedMesh){mt.setOptional(O,X,"bindMatrix"),mt.setOptional(O,X,"bindMatrixInverse");let Nt=X.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(O,"boneTexture",Nt.boneTexture,ze))}X.isBatchedMesh&&(mt.setOptional(O,X,"batchingTexture"),mt.setValue(O,"batchingTexture",X._matricesTexture,ze),mt.setOptional(O,X,"batchingIdTexture"),mt.setValue(O,"batchingIdTexture",X._indirectTexture,ze),mt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(O,"batchingColorTexture",X._colorsTexture,ze));let kn=J.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&I.update(X,J,bi),(Nr||De.receiveShadow!==X.receiveShadow)&&(De.receiveShadow=X.receiveShadow,mt.setValue(O,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(fi.envMapIntensity.value=D.environmentIntensity),fi.dfgLUT!==void 0&&(fi.dfgLUT.value=VT()),Nr){if(mt.setValue(O,"toneMappingExposure",A.toneMappingExposure),De.needsLights&&Za(fi,ds),be&&H.fog===!0&&pe.refreshFogUniforms(fi,be),pe.refreshMaterialUniforms(fi,H,oe,_e,S.state.transmissionRenderTarget[M.id]),De.needsLights&&De.numLightProbeGrids>0){let Nt=v,li=0;for(let Wn of S.state.lightProbeGridArray)Wn.texture!==null&&(Nt.textures[li]=Wn.texture,Nt.min[li]=Wn.boundingBox.min,Nt.max[li]=Wn.boundingBox.max,Nt.resolution[li]=Wn.resolution,Nt.intensity[li]=Wn.intensity,li++);for(let Wn in Nt)Nt[Wn].length=li;fi.probesSH.value=Nt.textures,fi.probesMin.value=Nt.min,fi.probesMax.value=Nt.max,fi.probesResolution.value=Nt.resolution,fi.probesIntensity.value=Nt.intensity}Ga.upload(O,oi(De),fi,ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ga.upload(O,oi(De),fi,ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(O,"center",X.center),mt.setValue(O,"modelViewMatrix",X.modelViewMatrix),mt.setValue(O,"normalMatrix",X.normalMatrix),mt.setValue(O,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Nt=H.uniformsGroups;for(let li=0,Wn=Nt.length;li<Wn;li++){let Ap=Nt[li];ie.update(Ap,bi),ie.bind(Ap,bi)}}return bi}function Za(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Pl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(M,D,J){let H=Ue.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ue.get(M.texture).__webglTexture=D,Ue.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let J=Ue.get(M);J.__webglFramebuffer=D,J.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,J=0){K=M,Y=D,U=J;let H=null,X=!1,be=!1;if(M){let Me=Ue.get(M);if(Me.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,Me.__webglFramebuffer),ce.copy(M.viewport),ve.copy(M.scissor),Fe=M.scissorTest,fe.viewport(ce),fe.scissor(ve),fe.setScissorTest(Fe),V=-1;return}else if(Me.__webglFramebuffer===void 0)ze.setupRenderTarget(M);else if(Me.__hasExternalTextures)ze.rebindTextures(M,Ue.get(M.texture).__webglTexture,Ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ve=M.depthTexture;if(Me.__boundDepthTexture!==Ve){if(Ve!==null&&Ue.has(Ve)&&(M.width!==Ve.image.width||M.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(M)}}let Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(be=!0);let Oe=Ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Oe[D])?H=Oe[D][J]:H=Oe[D],X=!0):M.samples>0&&ze.useMultisampledRTT(M)===!1?H=Ue.get(M).__webglMultisampledFramebuffer:Array.isArray(Oe)?H=Oe[J]:H=Oe,ce.copy(M.viewport),ve.copy(M.scissor),Fe=M.scissorTest}else ce.copy(Re).multiplyScalar(oe).round(),ve.copy(Be).multiplyScalar(oe).round(),Fe=Pe;if(J!==0&&(H=k),fe.bindFramebuffer(O.FRAMEBUFFER,H)&&fe.drawBuffers(M,H),fe.viewport(ce),fe.scissor(ve),fe.setScissorTest(Fe),X){let Me=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,J)}else if(be){let Me=D;for(let Ae=0;Ae<M.textures.length;Ae++){let Oe=Ue.get(M.textures[Ae]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ae,Oe.__webglTexture,J,Me)}}else if(M!==null&&J!==0){let Me=Ue.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,J)}V=-1};function Dr(M){let D=Ue.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=Xe.textureFormatReadable(M.format),D.__typeReadable=Xe.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,J,H,X,be,Le,Me=0){if(!(M&&M.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Oe=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);try{let Ve=M.textures[Me],ut=Ve.format,Ne=Ve.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let st=Dr(Ve);if(st.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&J>=0&&J<=M.height-X&&O.readPixels(D,J,H,X,ue.convert(ut),ue.convert(Ne),be)}finally{fe.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(M,D,J,H,X,be,Le,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(D>=0&&D<=M.width-H&&J>=0&&J<=M.height-X){let Oe=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);let Ve=M.textures[Me],ut=Ve.format,Ne=Ve.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let st=Dr(Ve);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(D,J,H,X,ue.convert(ut),ue.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);let kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await H0(O,kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(qt),O.deleteSync(kt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,J=0){let H=Math.pow(2,-J),X=Math.floor(M.image.width*H),be=Math.floor(M.image.height*H),Le=D!==null?D.x:0,Me=D!==null?D.y:0;ze.setTexture2D(M,0),fe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Le,Me,X,be),fe.unbindTexture()},this.copyTextureToTexture=function(M,D,J=null,H=null,X=0,be=0){let Le,Me,Ae,Oe,Ve,ut,Ne,st,qt,kt=M.isCompressedTexture?M.mipmaps[be]:M.image;if(J!==null)Le=J.max.x-J.min.x,Me=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,Oe=J.min.x,Ve=J.min.y,ut=J.isBox3?J.min.z:0;else{let mt=Math.pow(2,-X);Le=Math.floor(M.width*mt),Me=Math.floor(M.height*mt),M.isDataArrayTexture?Ae=kt.depth:M.isData3DTexture?Ae=Math.floor(kt.depth*mt):Ae=1,Oe=0,Ve=0,ut=0}H!==null?(Ne=H.x,st=H.y,qt=H.z):(Ne=0,st=0,qt=0);let Rt=ue.convert(D.format),Si=ue.convert(D.type),De;D.isData3DTexture?(ze.setTexture3D(D,0),De=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ze.setTexture2DArray(D,0),De=O.TEXTURE_2D_ARRAY):(ze.setTexture2D(D,0),De=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let Di=fe.getParameter(O.UNPACK_ROW_LENGTH),xt=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),hs=fe.getParameter(O.UNPACK_SKIP_PIXELS),bi=fe.getParameter(O.UNPACK_SKIP_ROWS),Il=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,kt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,ut);let Nr=M.isDataArrayTexture||M.isData3DTexture,ds=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let mt=Ue.get(M),fi=Ue.get(D),kn=Ue.get(mt.__renderTarget),Nt=Ue.get(fi.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let li=0;li<Ae;li++)Nr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(M).__webglTexture,X,ut+li),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(D).__webglTexture,be,qt+li)),O.blitFramebuffer(Oe,Ve,Oe+Le,Ve+Me,Ne,st,Ne+Le,st+Me,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ue.has(M)){let mt=Ue.get(M),fi=Ue.get(D);fe.bindFramebuffer(O.READ_FRAMEBUFFER,F),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let kn=0;kn<Ae;kn++)Nr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.__webglTexture,X,ut+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,X),ds?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fi.__webglTexture,be,qt+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fi.__webglTexture,be),X!==0?O.blitFramebuffer(Oe,Ve,Oe+Le,Ve+Me,Ne,st,Ne+Le,st+Me,O.COLOR_BUFFER_BIT,O.NEAREST):ds?O.copyTexSubImage3D(De,be,Ne,st,qt+kn,Oe,Ve,Le,Me):O.copyTexSubImage2D(De,be,Ne,st,Oe,Ve,Le,Me);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ds?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(De,be,Ne,st,qt,Le,Me,Ae,Rt,Si,kt.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(De,be,Ne,st,qt,kt.width,kt.height,Ae,Rt,kt.data):O.texSubImage3D(De,be,Ne,st,qt,Le,Me,Ae,Rt,Si,kt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,Ne,st,Le,Me,Rt,Si,kt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,Ne,st,kt.width,kt.height,Rt,kt.data):O.texSubImage2D(O.TEXTURE_2D,be,Ne,st,Le,Me,Rt,Si,kt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Di),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,hs),fe.pixelStorei(O.UNPACK_SKIP_ROWS,bi),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,Il),be===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(M){Ue.get(M).__webglFramebuffer===void 0&&ze.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ze.setTextureCube(M,0):M.isData3DTexture?ze.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ze.setTexture2DArray(M,0):ze.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){Y=0,U=0,K=null,fe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var yh=class extends Os{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new is;e.deleteAttribute("uv");let t=new Fs({side:xi}),i=new Fs,n=new al(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let s=new $t(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Zo(e,i,6),o=new Wi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new $t(e,Ya(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $t(e,Ya(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new $t(e,Ya(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new $t(e,Ya(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new $t(e,Ya(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new $t(e,Ya(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ya(r){return new tl({color:0,emissive:16777215,emissiveIntensity:r})}var xh=960,hr=9,XT=30,YT=1.25,mp=2*Math.PI*YT;function A_(r,e){let t=new mh({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Rn;let i=new Os,n=new ki(35,1,.1,50);n.position.z=8;let s=new Va(t);i.environment=s.fromScene(new yh,.04).texture,i.environmentIntensity=.42;let a=new Ua(16777215,1.9);a.position.set(-3,5,6),i.add(a);let o=new Ua(11045887,1.1);o.position.set(4,-3,-4),i.add(o);let l=(xh+1)*hr,c=new Float32Array(l*3),u=new Float32Array(l*3),f=new Float32Array(l*3),d=[];for(let B=0;B<xh;B++)for(let ae=0;ae<hr;ae++){let me=B*hr+ae,_e=B*hr+(ae+1)%hr,oe=me+hr,Se=_e+hr;d.push(me,_e,oe,_e,Se,oe)}let h=new sr,g=B=>new dn(B,3).setUsage(Vf);h.setAttribute("position",g(c)),h.setAttribute("normal",g(u)),h.setAttribute("color",g(f)),h.setIndex(d);let y=new el({vertexColors:!0,roughness:.28,metalness:.12,clearcoat:1,clearcoatRoughness:.18}),p=new $t(h,y);p.frustumCulled=!1;let _=new Rr;_.add(p),i.add(_);let x=e.map(B=>new Ke(B)),E=new Ke("#2f2360"),v={k:1,x:0,y:0,o:.4,rx:-.5,ry:.3,rz:0,kay:0,sonuk:0,goster:1},T=new Float32Array(6),S=-1,m=0,w=1,P=1,A=0,N=0,L=0,k=0,F=new q,G=new q,Y=new q,U=new q,K=new q,V=new Ke;function C(B,ae,me,_e,oe){let Se=Math.max(v.k,1e-4),dt=Se*2*Math.PI*(B-.5),Re=mp/(2*Math.PI*Se),Be=Math.cos(dt),Pe=Math.sin(dt),ke=Re*Pe,ot=Re*(1-Be)-(Se>.02?mp*Se*.1592*Se:0),Qe=B*XT*2*Math.PI+me*.35,Z=Math.cos(Qe),Je=Math.sin(Qe),Mt=-Pe*Z,gt=Be*Z,$e=Je;oe.set(Mt,gt,$e),_e.set(ke+Mt*ae,ot+gt*ae,$e*ae)}function ce(B,ae){let me=0;for(let _e=0;_e<6;_e++){let oe=(_e+.5)/6,Se=Math.abs(B-oe);v.k>.5&&(Se=Math.min(Se,1-Se)),me+=T[_e]*Math.exp(-Se*Se*150)}return .36*(1+me*(.34+m*.5*(1+.5*Math.sin(ae*11+B*60))))+.012*Math.sin(ae*1.3+B*18)}function ve(B){if(v.goster<.01){t.clear();return}for(let oe=0;oe<6;oe++)T[oe]+=((oe===S?1:0)-T[oe])*.09;A+=(L-A)*.05,N+=(k-N)*.05;for(let oe=0;oe<=xh;oe++){let Se=oe/xh;C(Se,ce(Se,B),B,F,U);let dt=Se+8e-4;C(dt,ce(dt,B),B,G,K),Y.subVectors(G,F).normalize(),U.addScaledVector(Y,-U.dot(Y)).normalize(),K.crossVectors(Y,U);let Re=Se*6-.5,Be=Math.floor(Re),Pe=Kf.smoothstep(Re-Be,.36,.64),ke=(Be+6)%6,ot=(Be+1)%6;V.copy(x[ke]).lerp(x[ot],Pe);let Qe=T[ke]*(1-Pe)+T[ot]*Pe;V.lerp(E,v.sonuk*(1-Math.min(1,Qe)));let Z=v.k<.98?Math.min(1,Math.min(Se,1-Se)*160):1,Je=.05*Z;for(let Mt=0;Mt<hr;Mt++){let gt=Mt/hr*2*Math.PI,$e=Math.cos(gt),It=Math.sin(gt),yt=(oe*hr+Mt)*3,O=U.x*$e+K.x*It,pt=U.y*$e+K.y*It,ct=U.z*$e+K.z*It;u[yt]=O,u[yt+1]=pt,u[yt+2]=ct,c[yt]=F.x+O*Je,c[yt+1]=F.y+pt*Je,c[yt+2]=F.z+ct*Je,f[yt]=V.r,f[yt+1]=V.g,f[yt+2]=V.b}}h.attributes.position.needsUpdate=h.attributes.normal.needsUpdate=h.attributes.color.needsUpdate=!0;let ae=16*Math.tan(17.5*Math.PI/180),me=ae*w/P,_e=v.o*Math.min(me,ae*1.15)/2.9;_.scale.setScalar(_e),p.position.x=v.kay*mp*(1-v.k),_.position.set(v.x*me/2,v.y*ae/2,0),_.rotation.set(v.rx+N*.18,v.ry+A*.28+Math.sin(B*.3)*.06,v.rz+(v.k>.5?B*.07:0)),t.render(i,n)}function Fe(){w=innerWidth,P=r.clientHeight||innerHeight,t.setPixelRatio(Math.min(devicePixelRatio||1,w<800?1.75:2)),t.setSize(w,P,!1),n.aspect=w/P,n.updateProjectionMatrix()}return addEventListener("pointermove",B=>{B.pointerType==="mouse"&&(L=B.clientX/innerWidth*2-1,k=B.clientY/innerHeight*2-1)},{passive:!0}),Fe(),{d:v,ciz:ve,boyut:Fe,sec:B=>{S=B},ses:B=>{m+=(B-m)*.25}}}var Vn={mudur:{ad:"Müdür",unvan:"Stüdyo Müdürü",is:"Günü özetler, işi dağıtır",renk:"#FF5A36"},program:{ad:"Program",unvan:"Ders Programı",is:"Rezervasyon, iptal, boş yer",renk:"#4C7DFF"},deneme:{ad:"Deneme",unvan:"Deneme Dersleri",is:"Yeni gelenleri takip eder",renk:"#FFB627"},uyelik:{ad:"Üyelik",unvan:"Üyelik",is:"Paket, yenileme, devamsızlık",renk:"#1FC98B"},kasa:{ad:"Kasa",unvan:"Kasa",is:"Ödeme, gider, hakediş",renk:"#A66BFF"},sosyal:{ad:"Sosyal",unvan:"Sosyal Medya",is:"İçerik, kampanya, yorum",renk:"#FF6FB1"}},Ze=r=>["liste",r],Cn=r=>["sayi",r],cs=(r,e)=>["cubuk",r,e||""],R_=r=>["program",r],we=(r,e,t,i,n,s)=>({a:r,id:e,o:t.split("|"),s:i,g:n,t:s}),qT=[["09.00","Ece",4],["10.00","Ece",5],["11.00","Ece",4],["13.00","Ece",2],["14.00","Derya",2],["17.00","Derya",5],["18.00","Derya",4],["19.00","Mert",5],["20.00","Mert",5]],KT=[["09.00","Ece",4],["10.00","Ece",5],["11.00","Ece",3],["13.00","Derya",2],["14.00","Derya",3],["17.00","Derya",5],["18.00","Mert",5],["19.00","Mert",5]],ZT=[["Cem B.","4.200 TL"],["Arzu K.","4.200 TL"],["Seda K.","4.200 TL"],["Fulya Ş.","4.200 TL"],["Gizem O.","4.200 TL"],["Serkan D.","4.200 TL"],["Esra V.","4.200 TL"],["Dilek O.","4.200 TL"]],C_="Merhaba Cem Bey, bu ayki paket ödemeniz görünmüyor. Gözünüzden kaçmış olabilir diye hatırlatmak istedik.",P_="Merhaba Ayşe Hanım, paketinizde 1 ders kaldı. Aynı gün ve saatinizi korumak için yenileyelim mi?",gp="Merhaba Naz Hanım, bugün 18.00 reformer dersinde bir yer açıldı. Sizi yazalım mı?",I_="Merhaba Sevgi Hanım, sizi derslerde özledik. Bu hafta size uygun bir saat ayarlayalım mı?",k_="Merhaba Buse Hanım, deneme dersinizde sizi ağırlamak güzeldi. 19.00 grubumuzda yer açılınca ilk size haber verelim mi?",dr=[we("mudur","ozet","bugün durum ne|bugün nasıl gidiyor|günün özetini ver|bana özet geç|stüdyoda neler var|neler oluyor|son durum nedir|bugün ne var ne yok|rapor ver|günlük rapor","Bugün 9 ders var, 45 yerin 36'sı dolu. İki iptal geldi, birinin yerine bekleyen var. Bir de geciken 8 ödeme duruyor.",Cn([["Ders","9"],["Dolu yer","36 / 45"],["İptal","2"],["Geciken ödeme","8"]])),we("mudur","oncelik","bugün önce ne yapmalıyım|yapmam gereken işler neler|bugün acil ne var|acil işler neler|en önemli iş ne|önce ne yapayım|ilk ne yapayım|bugün ne yapmam lazım|önce hangi işe bakayım|nereden başlayayım|yapılacaklar listesi|bugünkü işlerim neler|acil bir şey var mı|görevlerim ne|önceliğim ne olmalı","Üç iş var. Akşam 18.00'deki boş yere Naz Hanım'ı alalım, karar veremeyen 6 deneme öğrencisini arayın, hazırladığım ödeme hatırlatmalarına da bir göz atın.",Ze([["1. iş","18.00 dersine Naz T."],["2. iş","6 deneme öğrencisini ara"],["3. iş","8 hatırlatmayı onayla"]])),we("mudur","dun","dün nasıl geçti|dünkü durum neydi|dün kaç kişi geldi|dün ne yaptık|dünün özeti|dün ne kadar kazandık|dün kaç ders oldu","Dün güzel geçti. 9 derse 38 kişi geldi, 5 kişi paketini yeniledi, kasaya 21.000 TL girdi.",Cn([["Ders","9"],["Katılım","38"],["Yenilenen paket","5"],["Tahsilat","21.000 TL"]])),we("mudur","kacan","neyi gözden kaçırıyorum|bir sorun var mı|eksiklerimiz neler|nerede hata yapıyoruz|dikkat etmem gereken bir şey var mı|unuttuğum bir şey var mı|neyi düzeltmeliyim|en zayıf noktamız ne|nasıl geliştirebilirim işi","İki şey gözüme çarpıyor. Öğlen 13.00 ve 14.00 dersleri boş kalıyor, 9 üye de iki haftadır uğramadı. Önce bu ikisine bakalım.",Ze([["Öğlen boş kalan yer","6"],["2 haftadır gelmeyen","9 üye"]])),we("mudur","hafta","geçen haftaya göre nasılız|salı günü kaç ders var|pazartesi nasıl geçti|perşembe dolu mu|geçen hafta nasıldı|bu hafta nasıl geçti|bu hafta nasıldı|haftalık rapor|haftanın özeti|bu haftayı özetle|bu hafta kaç ders oldu","Bu hafta iyi gidiyor, ortalama doluluk %81. En dolu gün perşembe, en sakin gün cuma.",cs([["Pzt",82],["Sal",88],["Çar",79],["Per",90],["Cum",71],["Cmt",76]],"%")),we("mudur","ay","bu ay geçen aydan iyi miyiz|geçen aya göre nasılız|bu ay nasıl gidiyor|aylık rapor|ayın özeti|bu ay geçen aya göre nasılız|geçen ayla karşılaştır|büyüyor muyuz|işler nasıl|işler iyi mi","Geçen aydan iyiyiz. Aktif üye 116'dan 118'e, tahsilat 252.000'den 268.800 TL'ye çıktı.",Ze([["Üye","116'dan 118'e"],["Tahsilat","252.000'den 268.800 TL'ye"],["Doluluk","%74'ten %78'e"]])),we("mudur","ekip","ekipte kimler var|takımda kimler var|kaç ajan var|sizde kim ne yapıyor|neler yapabiliyorsun|ne işe yarıyorsun|bana nasıl yardımcı olursun|sana ne sorabilirim|hangi soruları sorabilirim|yardım","Benimle birlikte altı kişiyiz: program, deneme dersleri, üyelik, kasa ve sosyal medya. Siz bana sorun, ben doğru kişiye veririm.",Ze([["Program","Rezervasyon, iptal, boş yer"],["Deneme","Yeni gelenler"],["Üyelik","Paket, devamsızlık"],["Kasa","Ödeme, gider, hakediş"],["Sosyal","İçerik, kampanya, yorum"]])),we("mudur","ekipman","sipariş vermemiz gereken malzeme var mı|malzeme siparişi|reformer bakımı ne zaman|aletlerin bakımı|bozuk alet var mı|yaylar ne zaman değişecek|ekipman durumu|malzeme eksiği var mı|stokta ne eksik|çorap kaldı mı|temizlik malzemesi bitti mi|kaç reformer var","5 reformerımız var, 3 numaranın yay kontrolü bu cuma. Kaymaz çorap da azalmış, 6 çift kalmış, sipariş verelim.",Ze([["Reformer","5"],["3 numaranın bakımı","Cuma"],["Kaymaz çorap","6 çift kaldı"]])),we("mudur","buyume","ikinci şube açmalı mıyım|büyümek istiyorum ne yapmalıyım|yeni reformer alsam mı|yeni eğitmen almalı mıyım|kapasiteyi artıralım mı|daha çok kazanmak için ne yapayım|daha fazla müşteri nasıl gelir|müşteri sayısını nasıl artırırım|yeni üye nasıl bulurum","Yeni yatırımdan önce elimizdekine bakalım. Akşamlar dolu ama öğlen günde 6 yer boş, 6 deneme öğrencisi de karar bekliyor. Önce bunları doldurmak daha ucuz.",Ze([["Akşam doluluğu","%97"],["Öğlen doluluğu","%44"],["Karar bekleyen","6 kişi"]])),we("program","bugunders","bu akşam kim ders veriyor|akşam hangi hoca var|bugün hangi eğitmen var|bugün kimler geliyor|bugün kaç kişi gelecek|bugünkü derslere kimler katılacak|bugün hangi dersler var|bugünkü program|bugün kaç ders var|ders programını göster|bugün derse kimler geliyor|bugünkü dersleri söyle|bugün saat kaçta ders var|program nasıl bugün","Bugün 9 ders var. Sabah Ece'yle başlıyoruz, son ders 20.00'de Mert'te.",R_(qT)),we("program","iptal","bugünkü iptalleri söyle|iptal var mı|kim iptal etti|bugün kim gelmiyor|kimler derse gelemiyor|iptal eden kimler|dersini iptal edenler|kim vazgeçti|gelemeyen var mı bugün","Bugün iki iptal var. 11.00'de Selin Hanım, 18.00'de Burcu Hanım gelemiyor. 18.00 için bekleyen var, Naz Hanım'a yazalım mı?",Ze([["11.00","Selin K."],["18.00","Burcu A."]]),gp),we("program","ayiptal","bu ay kaç iptal oldu|iptaller artıyor mu|en çok kim iptal ediyor|iptal oranı ne|bu ayki iptal sayısı|sürekli iptal eden var mı","Bu ay 21 iptal oldu, geçen ay 26'ydı. En çok iptal pazartesi sabahlarında geliyor.",Cn([["Bu ay","21"],["Geçen ay","26"],["En sık","Pzt sabah"]])),we("program","bosyer","saat 18 dersinde yer açıldı mı|yer açıldı mı|bugün akşam yer var mı|bugün nerede boş yer var|bugün müsait saat var mı|boş kontenjan var mı|hangi derste yer var|bugün yer var mı|boş reformer var mı|hangi saatler boş|bugün kaç kişilik yer kaldı|akşam yer var mı","Bugün 9 boş yer var. En rahatı öğlen, 13.00 ve 14.00'te üçer kişilik yer duruyor. Akşam sadece 18.00'de 1 yer var.",Ze([["09.00","1 yer"],["11.00","1 yer"],["13.00","3 yer"],["14.00","3 yer"],["18.00","1 yer"]])),we("program","yarin","yarın eğitmenlerden kim çalışıyor|yarın kim çalışıyor|yarın program nasıl|yarın kaç ders var|yarınki dersler neler|yarın kim ders veriyor|yarın ne var|yarınki program|yarın durum ne","Yarın 8 ders var. Üçü Ece'de, üçü Derya'da, ikisi Mert'te.",R_(KT)),we("program","yarinbos","yarın boş yer var mı|yarın müsait saat|yarın hangi saatte yer var|yarına yer ayırabilir miyiz|yarın kontenjan var mı","Yarın 8 boş yer var. Sabah 3, öğlen 5. Akşam dersleri tamamen dolu.",Ze([["09.00","1 yer"],["11.00","2 yer"],["13.00","3 yer"],["14.00","2 yer"]])),we("program","bekleme","iptal edenlerin yerine kimi alalım|boşalan yere kimi alalım|iptalin yerine kim gelir|bekleme listesinde kim var|sırada bekleyen var mı|kaç kişi bekliyor|yedekte kim var|yer bekleyenler kimler|bekleme listesi","5 kişi bekliyor. 18.00 için iki, 19.00 için üç kişi. Akşama bir ders daha açsak dolar gibi.",Ze([["18.00","Naz T., Ayla D."],["19.00","Pınar S., Hande Y., Ceren B."]]),gp),we("program","telafi","telafi hakkı olanlar kim|telafi dersi bekleyen var mı|kimin telafisi var|telafileri göster|kaç telafi var|telafi dersi ne zaman yapalım","6 kişinin toplam 8 telafi dersi duruyor. Öğlen boşluklarına yerleştirirsek hem onlar memnun olur hem saatler dolar.",Ze([["Selin K.","1 ders"],["Burcu A.","1 ders"],["Gizem O.","2 ders"],["Tuğba E.","1 ders"],["Melis R.","1 ders"],["Esra V.","2 ders"]])),we("program","izin","yarın hoca eksiğimiz var mı|bu hafta sonu kim çalışıyor|hafta sonu hangi hoca var|eğitmenim hasta oldu ne yapacağım|hoca gelemiyor kim girsin|hoca eksiği var mı|cumartesi derse kim girecek|cumartesi hangi hoca var|eğitmen açığımız var mı|izinli eğitmen var mı|yarın kim izinli|bu hafta hangi hoca yok|eğitmen izinleri|hoca hastalanırsa kim bakar|yerine kim girebilir|hangi hoca izinde","Bugün ve yarın izinli yok. Cumartesi Derya izinli, 11.00 dersine Ece girebilir, o saati boş.",Ze([["Bugün","İzinli yok"],["Yarın","İzinli yok"],["Cumartesi","Derya izinli"]])),we("program","siradaki","sıradaki ders ne|bir sonraki ders ne zaman|şimdi kim derste|birazdan hangi ders var|sonraki ders kaçta","Demo saatine göre sıradaki ders 17.00'de, Derya'yla. 5 kişilik yer tamamen dolu.",Ze([["Saat","17.00"],["Eğitmen","Derya"],["Dolu yer","5 / 5"]])),we("program","doluluk","en kalabalık saatimiz|derslerimiz doluyor mu|doluluk oranı nedir|dersler ne kadar dolu|doluluk ne durumda|en dolu saat hangisi|en çok hangi saat tercih ediliyor|en popüler ders hangisi|en yoğun saatimiz ne","Akşamlar çok dolu. En yoğun saat 19.00, doluluğu %98. Bu ayın ortalaması %78.",cs([["09",85],["10",90],["11",84],["13",45],["14",42],["17",88],["18",96],["19",98]],"%")),we("program","ensakin","hangi saatler boş geçiyor|öğle saatleri niye boş|neden boş kalıyor|boş kalan dersler neden boş|en boş saatim hangisi|hangi saatler boş kalıyor|en sakin gün hangisi|hangi ders tutmuyor|en az tercih edilen saat|öğlen neden boş|hangi dersi kapatayım","En boş saat 14.00, doluluğu %42. Hemen ardından 13.00 geliyor. Kapatmadan önce iki haftalık bir kampanya deneyelim derim.",cs([["13",45],["14",42],["11",84],["09",85]],"%")),we("program","yeniders","akşam için yeni bir ders koysak|akşama ders eklesek|yeni bir saat koyalım|yeni ders açalım mı|yeni saat ekleyelim mi|ek ders açsak dolar mı|akşama grup açalım mı|yeni grup açmak istiyorum","Akşam için açılır. 18.00 ve 19.00'da 5 kişi bekliyor, bir ders 5 kişilik. 21.00'i kimin verebileceğini Mert'e soralım.",Ze([["Bekleyen","5 kişi"],["Bir ders","5 kişilik"],["Önerilen saat","21.00"]])),we("program","rezervasyon","birini derse yaz|randevu oluştur|bana rezervasyon yap|yeni kayıt ekle derse|birine yer ayır|dersi başka güne al|randevu değiştir|saat değişikliği yapmak istiyorum","Olur. Bugün 13.00 ve 14.00 en rahat saatler. Kurulumda kişinin adını ve saati söylersiniz, ben takvime yazmadan önce size onaylatırım.",Ze([["13.00","3 yer"],["14.00","3 yer"],["18.00","1 yer"]])),we("program","ozelders","bugün özel ders var mı|birebir dersler ne zaman|özel ders kaç tane|birebir ders alan var mı|özel ders programı","Bugün özel ders yok. Bu hafta iki tane var, perşembe 12.00 ve cumartesi 10.00.",Ze([["Perşembe 12.00","Ece"],["Cumartesi 10.00","Mert"]])),we("deneme","denemeay","deneme dersi yapanları listele|deneme dersi yapanlar|deneme yapanlar kim|deneme dersine gelenler|deneme derslerini göster|bu ayki deneme derslerini çıkar|bana bu ay yapılan deneme derslerini çıkart|kaç deneme dersi yaptık|deneme dersleri nasıl gidiyor|bu ay kaç kişi denemeye geldi|deneme dersi raporu|deneme dersi sayısı","Bu ay 14 deneme dersi yazıldı, 11 kişi geldi. 5'i üye oldu, 6'sı hâlâ düşünüyor. O altısını kaçırmayalım.",Cn([["Yazılan","14"],["Gelen","11"],["Üye olan","5"],["Düşünen","6"]])),we("deneme","denemeuye","deneme dersinden kaç kişi kayıt yaptırdı|stüdyoya yeni gelenleri göster|yeni katılanlar|bu ay kaç yeni üye kazandık|yeni üye var mı|bu ay kimler başladı|yeni başlayanlar kimler|denemeden kimler üye oldu|deneme dersinden sonra kim kaydoldu|bu ay kimler yeni üye oldu|yeni üyeler kimler|yeni kayıtlar|kim kayıt oldu|bu ay kaç yeni üye geldi","Beş kişi üye oldu: İrem, Sibel, Defne, Oya ve Kerem. Üçü akşam saatlerini seçti.",Ze([["İrem A.","Akşam"],["Sibel N.","Sabah"],["Defne U.","Akşam"],["Oya P.","Sabah"],["Kerem L.","Akşam"]])),we("deneme","aranacak","kimleri aramam lazım bugün|deneme yapıp dönmeyenler|deneme sonrası haber vermeyenler|dönüş yapmayan kim|kimi aramam gerekiyor|bugün kime telefon edeyim|kimi aramalıyım|bugün kimleri arayayım|karar veremeyenler kim|düşünen kimler var|kararsız kalanları göster|deneme yapıp üye olmayanlar|deneme dersine gelip kaydolmayan|kimi takip etmeliyim|sıcak müşteri var mı|potansiyel müşteriler kim","6 kişi karar veremedi. Ben Buse Hanım'dan başlardım. Dersten çok memnun çıktı, sadece akşam saatini soruyordu.",Ze([["Buse K.","Akşam saati sordu"],["Nihal C.","Fiyat sordu"],["Elif T.","Eşine danışacak"],["Zeynep G.","Haftaya dönecek"],["Aslı M.","Cevap yok"],["Onur F.","Cevap yok"]]),k_),we("deneme","denemegelmeyen","denemeyi eken oldu mu|denemeye söz verip gelmeyenler|denemeye kim gelmedi|deneme dersine gelmeyenler|deneme randevusuna gelmeyen var mı|denemeyi kaçıranlar|deneme dersini ekenler","Üç kişi gelmedi: Gül, Sinem ve Tolga. Kırmadan, yeni bir gün öneren kısa bir mesaj hazırladım.",Ze([["Gül H.","Gelmedi"],["Sinem B.","Gelmedi"],["Tolga Ş.","Gelmedi"]]),"Merhaba Gül Hanım, geçen günkü deneme dersinde görüşemedik. Size uygun başka bir gün ayarlayalım mı?"),we("deneme","denemehafta","haftaya deneme var mı|gelecek deneme dersleri|yaklaşan deneme dersi var mı|önümüzdeki hafta kaç deneme var|deneme dersi ne zaman|kimler denemeye gelecek","Haftaya 4 deneme dersi var. İkisi salı, biri perşembe, biri cumartesi. Hepsine bir gün önceden hatırlatma hazırlayacağım.",Ze([["Salı 10.00","Yasemin D."],["Salı 13.00","Filiz A."],["Perşembe 14.00","Cansu İ."],["Cumartesi 11.00","Emre K."]])),we("deneme","donusum","deneme dersinden üyeliğe dönüş oranı|denemelerin kaçı üye oluyor|dönüşüm oranımız ne|neden üye olmuyorlar|denemeler işe yarıyor mu|satış oranımız","Gelen 11 kişinin 5'i üye oldu, yani %45. Olmayanların çoğu ya akşam saati ya fiyat soruyor.",Cn([["Gelen","11"],["Üye olan","5"],["Oran","%45"]])),we("deneme","kaynak","müşteriler bizi nereden buluyor|yeni gelenler nereden geliyor|en çok nereden müşteri geliyor|instagramdan kaç kişi geldi|bizi nasıl duymuşlar|google dan gelen var mı","Bu ayki 14 denemenin 6'sı Instagram'dan, 4'ü Google'dan, 4'ü arkadaş tavsiyesiyle geldi.",cs([["Instagram",6],["Google",4],["Tavsiye",4]])),we("deneme","denemefiyat","deneme dersi ücreti ne kadar|deneme dersi ücretli mi|deneme dersi kaç para|ilk ders bedava mı","Deneme dersi 350 TL. Aynı gün paket alırsa bu tutarı paketten düşüyoruz.",Ze([["Deneme dersi","350 TL"],["Aynı gün üye olursa","Paketten düşülür"]])),we("uyelik","biten","yenileme yapması gerekenler kim|kimler yenileme yapacak|yenilemesi gelen üyeler|yenilemesi yaklaşanlar|bu hafta kimin paketi bitiyor|paketi bitenleri söyle|üyeliği dolanlar kim|kimlerin dersi az kaldı|yenileme zamanı gelenler|kimin üyeliği bitiyor|paketi yenilenecekler|süresi dolan üyeler","Bu hafta 7 kişinin paketi bitiyor. Yenileme mesajlarını hazırladım, uygunsa onaylayın.",Ze([["Ayşe D.","1 ders kaldı"],["Merve S.","1 ders kaldı"],["Hülya T.","1 ders kaldı"],["Seda K.","2 ders kaldı"],["Berna Ç.","2 ders kaldı"],["Gökhan A.","2 ders kaldı"],["Nur E.","2 ders kaldı"]]),P_),we("uyelik","gelmeyen","çoktandır görünmeyen üyeler|çoktandır gelmeyen|bir süredir görünmeyenler|hiç gelmeyen üye var mı|uzun süredir kim gelmiyor|kimler dersi bıraktı|gelmeyen üyeler|devamsızlık yapanlar|kim ortadan kayboldu|hangi üyeleri kaybediyoruz|iki haftadır gelmeyenler|kimler aksatıyor|uzun zamandır uğramayanlar|kopmak üzere olan üyeler|üyelerden gelmeyen var mı","9 üye en az iki haftadır gelmiyor. En uzunu Sevgi Hanım, 30 gün olmuş. Bir halini hatırını soralım derim.",Ze([["Sevgi Y.","30 gün"],["Cem B.","26 gün"],["Dilek O.","24 gün"],["Arzu K.","21 gün"],["Bahar T.","20 gün"],["Fulya Ş.","18 gün"],["Serkan D.","17 gün"],["İpek M.","15 gün"],["Leyla G.","14 gün"]]),I_),we("uyelik","donduran","üyeliğini donduran var mı|kim dondurdu|ara veren üyeler|donmuş üyelikler|dondurulan paketler|ne zaman dönecekler","4 kişi dondurmuş durumda. İkisi ay başında dönüyor, saatlerini şimdiden ayıralım.",Ze([["Pelin A.","Ay başında dönüyor"],["Hakan S.","Ay başında dönüyor"],["Rana V.","2 ay"],["Çiğdem N.","2 ay"]])),we("uyelik","uyesayi","üye sayımız kaça çıktı|kaç aktif üye var şu an|kaç üyem var|toplam üye sayısı|aktif üye kaç|kaç öğrencimiz var|üye sayısı arttı mı|kaç müşterimiz var|kaç kişi kayıtlı|üye durumumuz ne","118 aktif üyeniz var. Bu ay 5 kişi katıldı, 3 kişi ayrıldı. Geçen aydan 2 kişi öndeyiz.",Cn([["Aktif üye","118"],["Yeni","5"],["Ayrılan","3"],["Geçen ay","116"]])),we("uyelik","ayrilan","niye üye kaybediyoruz|neden üye kaybediyoruz|üyeler neden gidiyor|giden üyeler kim|kaybettiğimiz üyeler|bu ay kim ayrıldı|üyeliği bırakanlar|neden ayrıldılar|kaç üye kaybettik|üyeliğini iptal eden kim|kim bıraktı","Bu ay 3 kişi ayrıldı. Biri taşındı, biri saatler uymadı dedi, biri sebep yazmadı. Saat sorunu için yeni bir akşam dersi çözüm olabilir.",Ze([["Taşındı","1 kişi"],["Saat uymadı","1 kişi"],["Sebep yazmadı","1 kişi"]])),we("uyelik","dogum","bugün doğan üyemiz var mı|kimin yaş günü|doğum günü olan var mı|bu hafta kimin doğum günü|kimi kutlayalım|doğum günleri|özel günü olan üye","Bu hafta iki doğum günü var. Çarşamba Merve Hanım, cumartesi Cem Bey. Küçük bir kutlama mesajı hazırladım.",Ze([["Çarşamba","Merve S."],["Cumartesi","Cem B."]]),"Merve Hanım, doğum gününüz kutlu olsun! Bu haftaki dersinize bir arkadaşınızı da getirin, misafirimiz olsun."),we("uyelik","sadik","en sadık üyelerimiz kim|bu ay en çok kim geldi|en çok kim geliyor|en çok gelen üye|en eski üyeler|en düzenli gelen kim|en aktif üye|ödül vereceğimiz üye","Bu ay en düzenli gelen Hülya Hanım, 8 dersin 8'ine de geldi. Ardından Merve ve Nur Hanım geliyor.",Ze([["Hülya T.","8 ders"],["Merve S.","7 ders"],["Nur E.","7 ders"]])),we("uyelik","yenileme","yenileme oranımız kaç|üyelerin yüzde kaçı yeniliyor|kaç kişi yeniledi|paketini yenileyenler|kaç kişi devam ediyor|üyeler neden yenilemiyor","Bu ay paketi biten 66 kişinin 59'u yeniledi. Oran %89, geçen ay %86'ydı.",Cn([["Paketi biten","66"],["Yenileyen","59"],["Oran","%89"]])),we("uyelik","paketler","paket fiyatlarımız ne|paketler kaç para|aylık ücret ne kadar|fiyat listesi|ders ücretleri|tek ders ne kadar|8 derslik paket ne kadar|özel ders fiyatı|kaç çeşit paket var|zam yapmalı mıyız|fiyatları artırsam mı","8 derslik paket 4.200 TL, bu ayki satışların hepsi bu pakette. Fiyatı değiştirmeden önce çevredeki stüdyolarla karşılaştıralım.",Ze([["Tek ders","650 TL"],["8 derslik","4.200 TL"],["12 derslik","5.700 TL"],["Özel ders","1.500 TL"]])),we("uyelik","memnuniyet","üyeler memnun mu|şikayet var mı|müşteri memnuniyeti|kimse şikayet etti mi|üyeler ne diyor","Genel olarak memnunlar. Bu ay iki şikâyet geldi, biri park yeri, biri soyunma odasının serin olması.",Ze([["Park yeri","1 şikâyet"],["Soyunma odası serin","1 şikâyet"]])),we("kasa","odeyen","parayı kimler yatırdı|en son hangi üyeler paket aldı|son paket alanlar|parayı yatıranlar|bu ay kimler ödedi|ödeme yapanları söyle|kim ödeme yaptı|parasını yatıranlar|ödemesini yapanlar|bugün ödeyen var mı|son ödemeler|kaç kişi ödedi","Bu ay 64 kişi ödedi, toplam 268.800 TL girdi. Son ödeyenler Merve, Oya, Kerem ve Hülya.",Ze([["Ödeyen","64 kişi"],["Merve S.","4.200 TL"],["Oya P.","4.200 TL"],["Kerem L.","4.200 TL"],["Hülya T.","4.200 TL"]])),we("kasa","geciken","kimin ödemesi eksik|eksik ödemeler|kimin parası eksik|hatırlatma yapmam gereken ödemeler|ödeme hatırlatması yaz|ödemeyenlere mesaj at|ödeme alamadıklarım|ödemesi geciken var mı|kim ödemedi|ödemeyenler kim|borcu olanlar|kimden alacağım var|tahsil edemediğimiz paralar|ödemesini yapmayanlar|kim borçlu|toplam alacağım ne kadar|parasını vermeyen kim","8 kişi gecikti, toplam 33.600 TL. Çoğu unutmuştur, nazik bir hatırlatma yeter.",Ze(ZT),C_),we("kasa","gelir","bu ay ne kadar gelir geldi|bu ay ciro ne kadar|kasaya ne kadar para girdi|bu ay ne kadar girdi|ne kadar kazandık|bu ay ne kadar tahsilat yaptık|toplam gelir|hasılat ne kadar","Bu ay 268.800 TL girdi. Geçen ay 252.000 TL'ydi, yani 16.800 TL öndeyiz.",Cn([["Bu ay","268.800 TL"],["Geçen ay","252.000 TL"],["Fark","+16.800 TL"]])),we("kasa","kar","cebime ne kalıyor|bana ne kaldı bu ay|kâra geçtik mi|bu ay ne kaldı|kârımız ne kadar|elimde ne kadar para kaldı|gelir gider durumu|net kazanç|zarar mı ediyoruz|kasada ne kadar var|masrafları çıkınca ne kalıyor|kasa durumu","268.800 TL girdi, 168.800 TL çıktı. Elimizde 100.000 TL kaldı. Vergiler bunun içinde yok, onu mali müşavirinizle netleştirelim.",Cn([["Gelir","268.800 TL"],["Gider","168.800 TL"],["Kalan","100.000 TL"]])),we("kasa","gider","giderlerimiz neler|en çok paramız nereye gidiyor|bu ay ne kadar harcadık|masraflar ne kadar|harcamaları göster|nereden tasarruf ederim|en büyük gider ne","Bu ay 168.800 TL gider var. En büyük kalem eğitmen hakedişi, sonra kira.",Ze([["Eğitmenler","96.000 TL"],["Kira","45.000 TL"],["Faturalar","11.500 TL"],["Temizlik","9.000 TL"],["Diğer","7.300 TL"]])),we("kasa","hakedis","eğitmenlerin parası ne kadar tuttu|hocalara ne kadar ödeme çıkıyor|eğitmenlere ne ödeyeceğim|hocaların maaşı ne kadar|hakedişler|eğitmen ücretleri|personel ödemeleri|kim kaç ders verdi|hangi hoca en çok ders verdi|maaşlar ne kadar tutuyor","Bu ay 240 ders verildi, toplam 96.000 TL. En çok dersi Ece verdi, 96 ders.",Ze([["Ece, 96 ders","38.400 TL"],["Derya, 84 ders","33.600 TL"],["Mert, 60 ders","24.000 TL"]])),we("kasa","haftaodeme","bu hafta ne ödemem var|yaklaşan ödemelerim|faturaları ne zaman ödeyeceğim|kira ne zaman|hangi faturalar geldi|elektrik faturası ne kadar|ödenecek ne var|ödeme takvimi","Bu hafta iki ödeme var. Çarşamba elektrik, cuma kira. Toplam 48.200 TL.",Ze([["Çarşamba, elektrik","3.200 TL"],["Cuma, kira","45.000 TL"]])),we("kasa","bugunkasa","bugün kimler ödeme yaptı|bugün ödeme geldi mi|bugün ne kadar para girdi|bugünkü ciro|bugün kasaya ne girdi|bugün kaç para kazandık|bugünkü tahsilat","Bugün şu ana kadar 3 kişi ödedi, 12.600 TL girdi. İkisi havale, biri kart.",Ze([["Merve S.","4.200 TL, kart"],["Oya P.","4.200 TL, havale"],["Kerem L.","4.200 TL, havale"]])),we("kasa","odemeyontem","ödemeler nakit mi kart mı|havale yapan kaç kişi|kartla ödeyenler|nakit ne kadar|ödeme yöntemleri","Bu ayki 64 ödemenin 34'ü kartla, 25'i havaleyle, 5'i nakit geldi.",cs([["Kart",34],["Havale",25],["Nakit",5]])),we("kasa","muhasebe","muhasebeciye ne göndereceğim|muhasebeye gidecek evrakları topla|mali müşavir için dosya hazırla|fatura kesmem gerekenler|muhasebe dosyası|vergi ne kadar çıkar|excel olarak ver|gelir gider tablosu hazırla","Gelir ve gider dökümünü mali müşavirinize gidecek şekilde hazırlarım. Vergiyi ben hesaplamam, onu müşaviriniz söyler.",Ze([["Gelir dökümü","64 ödeme"],["Gider dökümü","5 kalem"],["Kapsam","Bu ay"]])),we("sosyal","paylasim","bu hafta ne paylaşalım|instagramda ne paylaşalım|bugün ne paylaşayım|içerik planı hazırla|sosyal medya planı|haftalık içerik|post fikri ver|hikayeye ne atayım|story fikri|instagram için ne yapalım","Üç paylaşım yeter. Salı kısa bir hareket videosu, perşembe Ece'yi tanıtalım, cumartesi öğlen derslerini duyuralım.",Ze([["Salı","Reels: masa başı çalışanlar için 1 hareket"],["Perşembe","Eğitmen tanıtımı: Ece"],["Cumartesi","Öğlen dersleri duyurusu"]])),we("sosyal","reels","reels fikri ver|video fikri|ne çekelim|nasıl bir video çekelim|kısa video önerisi|reels için senaryo yaz|tiktok videosu",'Şöyle açalım: kamera reformerın altında, yay takılınca ders başlasın. Ekrana "Hangi yay sana göre?" yazalım, sonunda denemeye davet edelim.',Ze([["Açılış","Yayın takılma sesi"],["Orta","3 yay, 3 farklı zorluk"],["Son","Deneme dersine davet"]])),we("sosyal","kampanya","öğlen dersleri dolmuyor ne yapalım|dersler dolmuyor|boş saatler için kampanya yaz|kampanya önerin var mı|indirim yapalım mı|öğlen saatlerini nasıl doldururum|boş dersleri nasıl doldururuz|kampanya metni yaz|arkadaşını getir kampanyası|reklam metni yaz|duyuru hazırla","İndirim yerine arkadaşını getir kampanyası öneririm. Fiyatı düşürmeden öğlen saatlerini doldururuz. Metni hazırladım.",Ze([["Saat","13.00 ve 14.00"],["Süre","2 hafta"],["Boş yer","Günde 6"]]),"Öğle aranı reformerda geçir. Bu iki hafta 13.00 ve 14.00 derslerine bir arkadaşını getir, onun ilk dersi bizden."),we("sosyal","yorum","googledan yeni değerlendirme geldi mi|yeni değerlendirme var mı|google değerlendirmeleri|yeni yorum gelmiş mi|google yorumlarına bak|yorumlara cevap yaz|puanımız kaç|google puanı|kötü yorum var mı|müşteri yorumları|yıldızımız kaç|google da kaçıncı sıradayız","İki yeni Google yorumu var. Biri çok memnun, diğeri park yerinden dert yanmış. Puanımız 4,8. İkisine de cevap hazırladım.",Ze([["5 yıldız","Ece Hoca çok ilgili"],["3 yıldız","Park yeri bulmak zor"],["Ortalama","4,8"]]),"Geri bildiriminiz için teşekkür ederiz. Park konusunda haklısınız, derse gelmeden bize yazın, en yakın otoparkı tarif edelim."),we("sosyal","baslik","pilates için güzel bir başlık yaz|gönderi için açıklama yaz|caption yaz|slogan bul|etiket öner|hashtag öner","Şunu öneririm. Kısa, davet eden ve abartmayan bir dil kullandım.",null,"Masa başında geçen bir haftanın üstüne 50 dakika sadece sana ait. Bu hafta hangi gün geliyorsun?"),we("mudur","yokken","ben tatildeyken kim bakacak|ben yokken ne olacak|tatile çıkıyorum|bir hafta yokum","Ben her sabah özeti hazırlamaya devam ederim. Onay bekleyen mesajları telefonunuzdan görür, uygun olanları gönderirsiniz.",null),we("sosyal","istatistik","en çok ne izlendi|hangi paylaşım tuttu|en iyi gönderimiz hangisi|instagram istatistikleri|hangi video iyi gitti|etkileşim nasıl|en çok beğenilen","En çok Mert'in bel hareketi izlendi, 4.200 kişi. Altından üç kişi de deneme dersi sordu. Bunun devamını çekelim.",cs([["Bel hareketi",4200],["Stüdyo turu",1900],["Haftalık program",600]])),we("sosyal","takipci","kaç takipçimiz var|takipçi sayısı arttı mı|takipçi nasıl artar|instagram hesabı nasıl büyür","3.140 takipçimiz var, bu ay 120 arttı. En çok takipçiyi kısa hareket videoları getiriyor.",Cn([["Takipçi","3.140"],["Bu ay","+120"]])),we("sosyal","dm","instagramdan yazan olmuş mu|fiyat soran birine ne cevap vereyim|fiyat sorana ne yazayım|soranlara cevap yaz|bize yazan var mı|mesaj atan var mı|instagramdan kim yazmış|instagramdan mesaj gelmiş mi|cevap bekleyen mesaj var mı|dm lere bak|mesajlara cevap ver|kim ne sormuş|whatsapp mesajları|gelen mesajlar","4 mesaj cevap bekliyor. İkisi fiyat, biri akşam saati, biri konum soruyor. Fiyat cevabını hazırladım.",Ze([["Fiyat","2 mesaj"],["Akşam saati","1 mesaj"],["Konum","1 mesaj"]]),"Merhaba, ilginiz için teşekkürler. 8 derslik paketimiz 4.200 TL. Önce bir deneme dersiyle tanışmak ister misiniz?"),we("sosyal","rakip","rakipler ne kadar alıyor|çevredeki stüdyoların fiyatı|rakip analizi|diğer stüdyolar ne yapıyor|pazar araştırması yap|rakiplerimiz kim|bizden ucuz olan var mı|piyasa fiyatları","Yakındaki 3 örnek stüdyoda 8 derslik paket 3.900 ile 4.800 TL arasında. Biz 4.200 ile ortadayız.",cs([["Stüdyo A",3900],["Biz",4200],["Stüdyo B",4500],["Stüdyo C",4800]]," TL")),we("sosyal","reklam","reklam verelim mi|instagram reklamı|reklam bütçesi ne olmalı|google reklamı işe yarar mı|reklama ne kadar harcadık","Önce küçük deneyelim. Öğlen kampanyasını bir hafta, sadece çevredeki mahallelere gösterelim. Deneme dersi getiriyorsa devam ederiz.",Ze([["Hedef","Çevredeki mahalleler"],["Süre","1 hafta"],["Ölçü","Gelen deneme dersi"]])),we("sosyal","website","site üzerinden başvuru geldi mi|siteden form dolduran|web sitemiz nasıl gidiyor|siteye kaç kişi girdi|site ziyaretçisi|web sitesinden randevu geldi mi|siteyi güncelle|online randevu alan var mı","Bu ay siteye 640 kişi girdi, 9 kişi form doldurdu. En çok fiyat sayfasına bakılıyor.",Cn([["Ziyaretçi","640"],["Form","9"],["En çok bakılan","Fiyatlar"]])),we("mudur","saglik","belim ağrıyor ne yapmalıyım|sırtım ağrıyor|bel ağrısı|ameliyat oldum derse gelebilir miyim|bel fıtığım var hangi hareketi yapayım|hamileyim pilates yapabilir miyim|dizim ağrıyor derse geleyim mi|ağrısı olan üye ne yapmalı|sakatlığı olan üyeye hangi hareket|boyun ağrısı için hareket öner","Sağlıkla ilgili konuda ben yön vermem. Önce doktoruna danışsın, sonra eğitmeniyle birlikte uygun hareketleri konuşsunlar.",null),we("mudur","saatler","kaça kadar açıksınız|çalışma saatleri ne|stüdyo kaçta açılıyor|kaçta kapanıyor|pazar günü açık mı|hafta sonu açık mıyız","Hafta içi 09.00'da açılıyor, son ders 20.00'de başlıyor. Cumartesi 14.00'e kadar açık, pazar kapalı.",Ze([["Hafta içi","09.00 - 21.00"],["Cumartesi","09.00 - 14.00"],["Pazar","Kapalı"]])),we("mudur","hedef","bu ayki hedefimiz ne|hedefe ne kadar kaldı|hedefi tutturur muyuz|kaç üyeye ulaşmalıyız|gelecek ay hedefi ne olsun","Hedef 125 üye, 118'deyiz, 7 kişi kaldı. Karar bekleyen 6 deneme öğrencisi bu yolun çoğunu kapatır.",Cn([["Hedef","125"],["Şu an","118"],["Kalan","7"]])),we("uyelik","tatil","bayram için kapalıyız mesajı hazırla|bayram mesajı yaz|yarın kapalıyız diye mesaj at|bayramda kapalıyız duyuru yaz|tatil duyurusu hazırla|yılbaşında kapalı olduğumuzu üyelere haber ver|kapalı olacağımız günü duyur|toplu mesaj hazırla|üyelere duyuru yap","Hazırladım. Tarihi siz söyleyin, ben yerine koyup onayınıza sunayım.",null,"Sevgili üyelerimiz, [tarih] günü stüdyomuz kapalı olacak. O güne denk gelen dersleriniz için telafi saatinizi birlikte ayarlayacağız."),we("sosyal","kurumsal","şirketlerle anlaşma yapabilir miyiz|firmalarla anlaşma|çevredeki ofislere teklif götürelim|şirketlere teklif hazırla|kurumsal anlaşma yapalım mı|firmalarla nasıl çalışırız|çalışanlar için kurumsal paket|iş birliği yapabileceğimiz yerler","Öğlen saatleri kurumsal için biçilmiş kaftan. Yakındaki ofislere 13.00 dersi için küçük bir teklif hazırladım.",Ze([["Saat","13.00"],["Kişi","Ders başına 5"],["İlk adım","Ücretsiz tanışma dersi"]]),"Merhaba, stüdyomuz ofisinize yakın. Ekibiniz için 13.00'te 5 kişilik bir tanışma dersi düzenlemek isteriz. Size uygun bir gün var mı?"),we("mudur","ilan","yeni eğitmen ilanı yaz|hoca arıyoruz ilan hazırla|iş ilanı hazırla|eğitmen nasıl bulurum","İlanı hazırladım. Akşam saatlerini öne koydum, çünkü asıl ihtiyaç orada.",null,"Reformer pilates eğitmeni arıyoruz. Hafta içi akşam saatlerinde çalışabilecek, sertifikalı ve küçük grupla çalışmayı seven ekip arkadaşı arıyoruz. Bize özgeçmişinizi gönderin."),we("program","egitmenpuan","en çok hangi hoca seviliyor|en iyi eğitmenimiz kim|hangi hocanın dersi daha dolu|eğitmen performansı|hocalar nasıl gidiyor|üyeler hangi eğitmeni istiyor","Üçü de iyi. Mert'in akşam dersleri en dolusu, yorumlarda da en çok Ece'nin adı geçiyor.",cs([["Mert",97],["Ece",80],["Derya",76]],"%")),we("mudur","selam","merhaba|selam|günaydın|iyi günler|iyi akşamlar|hey|selamun aleyküm|alo","Merhaba, hoş geldiniz. Bugün 9 ders var, iki iptal geldi. Neye bakalım?",null),we("mudur","nasilsin","nasılsın|naber|ne haber|keyifler nasıl|iyi misin","İyiyim, teşekkür ederim. Stüdyo da iyi, bugün 45 yerin 36'sı dolu. Siz nasılsınız, neye bakalım?",null),we("mudur","tesekkur","teşekkürler|sağ ol|çok iyi|harika|süper|eyvallah|tamamdır|tamam|güzel|bravo","Rica ederim. Başka bir şeye bakmamı isterseniz buradayım.",null),we("mudur","gorusuruz","görüşürüz|hoşça kal|iyi geceler|kapat|bay bay","Görüşürüz. Akşam 18.00'deki boş yeri unutmayalım.",null),we("mudur","kimsin","sen kimsin|adın ne|robot musun|yapay zeka mısın|insan mısın|gerçek misin|kiminle konuşuyorum","Ben Dijital Kadrom'un müdürüyüm. İnsan değilim, stüdyonun işini takip eden bir yapay zekâ ekibinin başındayım.",null),we("mudur","demomu","bu gerçek mi|bu veriler gerçek mi|bu demo mu|isimler gerçek mi|bunlar kimin bilgisi","Hayır, burası demo. İsimler ve rakamlar uydurma, cevaplar da önceden hazırlandı. Kurulumda kendi stüdyonuzun kayıtlarıyla çalışır.",null),we("mudur","urunfiyat","bu sistemin fiyatı ne kadar|dijital kadrom kaç para|dijital kadro ne kadar|dijital takım kaç para|bu ürünü nasıl satın alırım|kurulum ücreti ne|bunu almak istiyorum|siz ne kadar alıyorsunuz bu iş için|aylık kaç para bu sistem|dijital kadrom istiyorum|dijital takım istiyorum","Fiyat stüdyonuzun ihtiyacına göre değişiyor. Aşağıdaki WhatsApp düğmesinden yazın, kaç eğitmen ve kaç üyeniz olduğunu söyleyin, net konuşalım.",null),we("mudur","nasilkurulur","bu sistem nasıl kuruluyor|kurulum nasıl oluyor|benim stüdyomda nasıl çalışacak|hangi programa bağlanıyor|bilgisayarıma mı kuracaksınız|telefondan kullanabilir miyim|claude nedir|bu nasıl çalışıyor|eğitim veriyor musunuz","Adınıza bir Claude hesabı açılıyor, takviminiz ve tablolarınız bağlanıyor, ekip onları okuyor. Kurulumu ve eğitimi İpekyolu Media yapıyor.",null),we("mudur","veri","bilgilerim güvende mi|verilerimi kim görüyor|kvkk uyumlu mu|üye bilgileri nereye gidiyor|verilerim nerede saklanıyor|sesimi kaydediyor musunuz","Bu demoda hiçbir bilginiz kaydedilmiyor. Gerçek kurulumda kayıtlar sizin hesabınızda durur. KVKK tarafını da kurulumdan önce birlikte netleştiririz.",null),we("mudur","otomatik","mesajları kendin mi gönderiyorsun|otomatik mesaj atıyor mu|benim yerime mesaj gönderir misin|bana sormadan bir şey yapar mısın|whatsapp a bağlanıyor mu|sen gönder","Mesajı ben hazırlarım, göndermeye siz karar verirsiniz. Size sormadan kimseye yazmam.",null)],Ot=(r,e,t,i,n,s)=>({ad:r,h:e,a:t,s:i,g:Ze(n),t:s}),_p=[Ot("Ayşe","Hanım","uyelik","Ayşe Hanım'ın paketinde 1 ders kalmış. Yenileme mesajı hazır.",[["Paket","1 ders kaldı"]],P_),Ot("Merve","Hanım","uyelik","Merve Hanım bu ay 7 derse geldi, ödemesi tamam, paketinde 1 ders kaldı. Çarşamba da doğum günü.",[["Bu ay","7 ders"],["Ödeme","Tamam"],["Paket","1 ders kaldı"],["Doğum günü","Çarşamba"]]),Ot("Hülya","Hanım","uyelik","Hülya Hanım en düzenli üyemiz, bu ay 8 dersin 8'ine geldi. Ödemesi tamam, paketinde 1 ders kaldı.",[["Bu ay","8 ders"],["Ödeme","Tamam"],["Paket","1 ders kaldı"]]),Ot("Seda","Hanım","kasa","Seda Hanım'ın bu ayki ödemesi gecikti. Paketinde de 2 ders kalmış, ikisini birlikte konuşabilirsiniz.",[["Ödeme","4.200 TL gecikti"],["Paket","2 ders kaldı"]]),Ot("Berna","Hanım","uyelik","Berna Hanım'ın paketinde 2 ders kalmış.",[["Paket","2 ders kaldı"]]),Ot("Gökhan","Bey","uyelik","Gökhan Bey'in paketinde 2 ders kalmış.",[["Paket","2 ders kaldı"]]),Ot("Nur","Hanım","uyelik","Nur Hanım bu ay 7 derse geldi, paketinde 2 ders kaldı.",[["Bu ay","7 ders"],["Paket","2 ders kaldı"]]),Ot("Sevgi","Hanım","uyelik","Sevgi Hanım 30 gündür gelmiyor. Önce halini hatırını soralım.",[["Son geliş","30 gün önce"]],I_),Ot("Cem","Bey","kasa","Cem Bey 26 gündür gelmiyor, bu ayki ödemesi de gecikti. Cumartesi doğum günü, önce kutlayarak başlamak iyi olur.",[["Son geliş","26 gün önce"],["Ödeme","4.200 TL gecikti"],["Doğum günü","Cumartesi"]],C_),...[["Dilek","Hanım",24],["Arzu","Hanım",21],["Fulya","Hanım",18],["Serkan","Bey",17]].map(([r,e,t])=>Ot(r,e,"kasa",`${r} ${e} ${t} gündür gelmiyor, bu ayki ödemesi de gecikti.`,[["Son geliş",t+" gün önce"],["Ödeme","4.200 TL gecikti"]])),...[["Bahar",20],["İpek",15],["Leyla",14]].map(([r,e])=>Ot(r,"Hanım","uyelik",`${r} Hanım ${e} gündür derse gelmiyor. Kısa bir mesajla hatırını soralım.`,[["Son geliş",e+" gün önce"]])),...[["Gizem"],["Esra"]].map(([r])=>Ot(r,"Hanım","kasa",`${r} Hanım'ın bu ayki ödemesi gecikti. Bir de 2 telafi dersi duruyor.`,[["Ödeme","4.200 TL gecikti"],["Telafi","2 ders"]])),Ot("Selin","Hanım","program","Selin Hanım bugünkü 11.00 dersini iptal etti. 1 telafi hakkı var.",[["Bugün","11.00 iptal"],["Telafi","1 ders"]]),Ot("Burcu","Hanım","program","Burcu Hanım bugünkü 18.00 dersini iptal etti. 1 telafi hakkı var.",[["Bugün","18.00 iptal"],["Telafi","1 ders"]]),...["Tuğba","Melis"].map(r=>Ot(r,"Hanım","program",`${r} Hanım'ın 1 telafi dersi duruyor.`,[["Telafi","1 ders"]])),...[["Naz","18.00",gp],["Ayla","18.00"],["Pınar","19.00"],["Hande","19.00"],["Ceren","19.00"]].map(([r,e,t])=>Ot(r,"Hanım","program",`${r} Hanım ${e} dersi için bekleme listesinde.`,[["Beklediği ders",e]],t)),...[["İrem","akşam","Hanım"],["Sibel","sabah","Hanım"],["Defne","akşam","Hanım"],["Oya","sabah","Hanım"],["Kerem","akşam","Bey"]].map(([r,e,t])=>Ot(r,t,"deneme",`${r} ${t} bu ay deneme dersinden sonra üye oldu, ${e} saatlerinde geliyor.`,[["Durum","Yeni üye"],["Saat",e]])),Ot("Buse","Hanım","deneme","Buse Hanım deneme dersinden memnun ayrıldı, akşam saati soruyor. 19.00 dolu, yer açılınca ilk ona haber verelim.",[["Deneme","Geldi"],["Sorusu","Akşam saati"]],k_),...[["Nihal","fiyatı sordu","Hanım"],["Elif","eşine danışacağını söyledi","Hanım"],["Zeynep","haftaya döneceğini söyledi","Hanım"],["Aslı","henüz cevap vermedi","Hanım"],["Onur","henüz cevap vermedi","Bey"]].map(([r,e,t])=>Ot(r,t,"deneme",`${r} ${t} deneme dersine geldi, ${e}. Bugün bir arayalım.`,[["Deneme","Geldi"],["Durum","Karar bekliyor"]])),...[["Gül","Hanım"],["Sinem","Hanım"],["Tolga","Bey"]].map(([r,e])=>Ot(r,e,"deneme",`${r} ${e} deneme dersine gelmedi. Yeni bir gün önerelim.`,[["Deneme","Gelmedi"]])),...[["Yasemin","salı 10.00","Hanım"],["Filiz","salı 13.00","Hanım"],["Cansu","perşembe 14.00","Hanım"],["Emre","cumartesi 11.00","Bey"]].map(([r,e,t])=>Ot(r,t,"deneme",`${r} ${t} haftaya ${e}'${e.endsWith("13.00")||e.endsWith("14.00")?"te":"de"} deneme dersine geliyor.`,[["Deneme","Haftaya "+e]])),...[["Pelin","ay başında dönüyor","Hanım"],["Hakan","ay başında dönüyor","Bey"],["Rana","2 ay ara verdi","Hanım"],["Çiğdem","2 ay ara verdi","Hanım"]].map(([r,e,t])=>Ot(r,t,"uyelik",`${r} ${t} üyeliğini dondurmuş, ${e}.`,[["Durum","Dondurulmuş"]])),Ot("Ece","","program","Ece bugün 4 ders veriyor, 09.00'dan 13.00'e kadar. Bu ay 96 dersle en çok ders veren eğitmen, hakedişi 38.400 TL.",[["Bugün","09, 10, 11, 13"],["Bu ay","96 ders"],["Hakediş","38.400 TL"]]),Ot("Derya","","program","Derya bugün 14.00, 17.00 ve 18.00 derslerinde. Cumartesi izinli. Bu ay 84 ders verdi, hakedişi 33.600 TL.",[["Bugün","14, 17, 18"],["İzin","Cumartesi"],["Bu ay","84 ders"],["Hakediş","33.600 TL"]]),Ot("Mert","","program","Mert bugün 19.00 ve 20.00 derslerinde. Bu ay 60 ders verdi, hakedişi 24.000 TL.",[["Bugün","19, 20"],["Bu ay","60 ders"],["Hakediş","24.000 TL"]])];_p.forEach(r=>r.id="kisi-"+r.ad.toLocaleLowerCase("tr").replace(/[ığüşöçi̇]/g,e=>({ı:"i",ğ:"g",ü:"u",ş:"s",ö:"o",ç:"c"})[e]||e));var Ws=r=>r.toLocaleLowerCase("tr").replace(/[âîû]/g,e=>({â:"a",î:"i",û:"u"})[e]).replace(/[ığüşöç]/g,e=>({ı:"i",ğ:"g",ü:"u",ş:"s",ö:"o",ç:"c"})[e]).replace(/['’]/g," ").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim(),JT=[[/\b(yeni )?(musteri|uye|kisi)\w* (daha )?(nasil )?(cek|bul|artir|getir|kazan|gelir)\w*|\bbuyu\w*|\bsube\w*/g," BUYUME "],[/\b(kart|nakit|havale|eft)\w*/g," YONTEM "],[/\bbos (gec|kal)(iyor|en|an)\w*/g," SAKIN "],[/\bdoldur\w*|\bdolmuyor\w*|\bdolmayan\w*/g," DOLDUR "],[/\binsta\w*/g," INSTAGRAM "],[/\bara(yay|yip|yal|yac|mal|sam)\w*|\btelefon et\w*/g," ARAMA "],[/\b(is|gorev)(ler\w*|im|lerim)?\b|\byapmam\b|\byapilacak\w*|\boncelik\w*|\bacil\w*/g," GOREV "],[/\bkac(a|tan) (sat|ver)\w*/g," NEKADAR "],[/\bgec (kalan|kaldi|kalmis|odeyen|ode)\w*( odeme\w*)?|\b(odeme|para)(si|sini|yi|lar\w*)? (yapma\w+|verme\w+|gecik\w*)|\bodeme(yen|di|mis|yip)\w*|\bgecik\w*|\bborc\w*|\balaca[gk]\w*|\bodenme(yen|di|mis)\w*|\btahsil edeme\w*|\bvermeyen\w*/g," GECIK "],[/\bodeme\w* yap(an|ti|mis)\w*|\bodeyen\w*|\bode(di|mis)\w*|\byatir(an|di|mis)\w*/g," ODEDI "],[/\bodeyece\w*|\bodenece\w*|\bodemem\b|\bodemelerim\w*|\bfatura\w*|\bkira(yi|m|miz|si|nin)?\b/g," ODENECEK "],[/\b(uzun|kac|iki|2|haftadir|zamandir|suredir)\w*( \w+)? (gelmeyen|gelmiyor|ugrama)\w*|\bortadan kayb\w*|\bkaybol\w*|\baksat\w*|\bdevamsiz\w*|\bugrama\w*|\bkop(an|mak|uyor)\w*/g," DEVAMSIZ "],[/\bgeleme\w*|\biptal\w*|\bvazgec\w*/g," IPTAL "],[/\bgelme(yen|di|mis|yece)\w*|\bgelmiyor\w*|\beken\w*|\bkacir(an|di)\w*/g," GELMEDI "],[/\bdeneme\w*|\bdeneyen\w*|\bilk ders\w*|\btanisma ders\w*/g," DENEME "],[/\bkararsiz\w*|\bkarar vereme\w*|\bdusunen\w*|\bpotansiyel\w*|\bkaydolmayan\w*|\b(uye|kayit) olma(yan|di|mis)\w*/g," KARARSIZ "],[/\buye ol(du|an|mus)\w*|\bkaydol\w*|\bkayit ol\w*|\byeni uye\w*|\byeni kayit\w*|\byeni gelen\w*/g," YENIUYE "],[/\btelafi\w*/g," TELAFI "],[/\bbekle(yen|me|yenler|iyor)\w*|\bbekliyor\w*|\bsirada\b|\byedek\w*/g," BEKLEME "],[/\bizin\w*|\byerine kim\w*|\bhastalan\w*/g," IZIN "],[/\bhoca\w*|\begitmen\w*|\bogretmen\w*|\bantrenor\w*|\bpersonel\w*|\bcalisan\w*/g," EGITMEN "],[/\bmaas\w*|\bhakedis\w*|\bprim\w*/g," HAKEDIS "],[/\bdondur\w*|\bdonmus\w*|\bara ver\w*/g," DONDUR "],[/\bdogum gun\w*|\bkutla\w*/g," DOGUM "],[/\b(ayril|birak)\w*|\bkaybet\w*|\bterk\w*/g," AYRILAN "],[/\buyelig\w*|\buyelik\w*|\bpaket\w*/g," PAKET "],[/\bbit(iyor|en|ecek|ti|mek)\w*|\bdolan\w*|\bdoluyor\w*|\baz kal\w*|\bsuresi dol\w*|\byenileme zaman\w*|\byenilenece\w*/g," BITEN "],[/\byenile\w*/g," YENILE "],[/\buye\w*|\bogrenci\w*|\bmusteri\w*|\bdanisan\w*/g," UYE "],[/\bmusait\w*|\bbos\w*|\bkontenjan\w*|\byer (var|kal|aci|ayir)\w*|\bacik yer\w*/g," BOS "],[/\bkalabalik\w*|\bdolu\w*|\byogun\w*|\bpopuler\w*|\btercih\w*/g," DOLU "],[/\bsakin\w*|\btutmuyor\w*/g," SAKIN "],[/\bcevre\w*( studyo\w*)?|\brakip\w*|\bdiger studyo\w*|\bbaska studyo\w*|\bcevredeki studyo\w*|\bpiyasa\w*|\bpazar\b/g," RAKIP "],[/\bkar(imiz|im|i|li|dayiz)?\b|\belimde\w*|\bnet\b|\bzarar\w*|\bne kal(di|iyor)\w*|\bgelir gider\w*/g," KAR "],[/\bgider(ler\w*|imiz|i)?\b|\bmasraf\w*|\bharc[ai]\w*|\btasarruf\w*/g," GIDER "],[/\bciro\w*|\bgelir(imiz|im|ler\w*)?\b|\bkazan\w*|\bhasilat\w*|\btahsilat\w*|\bpara gir\w*|\bkasaya\b/g," GELIR "],[/\breels\w*|\bvideo\w*|\bcekelim\w*|\btiktok\w*/g," VIDEO "],[/\bpaylas\w*|\bpost\w*|\bicerik\w*|\bstory\w*|\bhikaye\w*|\bgonderi\w*/g," PAYLAS "],[/\byorum\w*|\bpuan\w*|\byildiz\w*/g," YORUM "],[/\bizlen\w*|\btuttu\b|\bbegenil\w*|\betkilesim\w*|\bistatistik\w*/g," IZLENME "],[/\btakipci\w*/g," TAKIPCI "],[/\bkampanya\w*|\bindirim\w*|\bpromosyon\w*|\bduyuru\w*/g," KAMPANYA "],[/\breklam\w*/g," REKLAM "],[/\bbugun\w*/g," BUGUN "],[/\byarin\w*/g," YARIN "],[/\bdun(ku|un)?\b/g," DUN "],[/\bhaftaya\b|\bgelecek hafta\w*|\bonumuzdeki hafta\w*/g," HAFTAYA "],[/\bfiyat\w*|\bucret\w*|\bkac para\b|\bne kadar(a|dir)?\b|\bkac lira\b|\bkac tl\b/g," NEKADAR "],[/\bders\w*|\bseans\w*|\bgrup\w*/g," DERS "],[/\brandevu\w*|\brezervasyon\w*/g," RANDEVU "],[/\bstudyo\w*/g," STUDYO "]],$T=new Set("biraz bana bize bir bi su bu o da de mi mu misin musun lutfen soyle soyler goster gosterir ver verir misiniz musunuz var ve ile icin icinde ya hani acaba peki sen siz ben biz benim bizim cok daha tane olan olarak listele cikar cikart bak bakar bilgi hakkinda istiyorum isterim ne hangi hangisi nedir neler".split(" ")),QT=new Set("kac kim kimler kimin kimi nasil neden nerede ne zaman hafta ay saat gun en toplam".split(" ")),bl=null,jT=(r,e)=>{if(Math.abs(r.length-e.length)>1||r===e)return!1;let t=0;for(;t<r.length&&r[t]===e[t];)t++;let i=r.slice(t),n=e.slice(t);return i.slice(1)===n||i===n.slice(1)||i.slice(1)===n.slice(1)||i[0]===n[1]&&i[1]===n[0]&&i.slice(2)===n.slice(2)},e1=/^(merhaba\w*|selam\w*|gunaydin|iyi (gunler|aksamlar)|alo|hey|peki|ya|tamam)( |$)/;function yp(r){let e=Ws(r),t=e.replace(e1,"");t.length>5&&(e=t),bl&&(e=e.split(" ").map(s=>s.length<4||bl.has(s)?s:[...bl].find(a=>a.length>3&&a[0]===s[0]&&jT(s,a))||s).join(" "));let i=" "+e+" ";JT.forEach(([s,a])=>{i=i.replace(s,a)});let n=new Map;return i.trim().split(/\s+/).forEach(s=>{if(!s||$T.has(s))return;let a=/^[A-Z]/.test(s),o=a?s:s.slice(0,5),l=a?2.4:QT.has(s)?.55:1;n.set(o,Math.max(n.get(o)||0,l))}),n}var L_=r=>{let e="  "+Ws(r)+" ",t=new Set;for(let i=0;i<e.length-2;i++)t.add(e.slice(i,i+3));return t},Ml=new Map,xp=[];dr.forEach(r=>{r.o.forEach(t=>xp.push({b:r,v:yp(t),u:L_(t),d:Ws(t)}));let e=new Set;r.o.forEach(t=>yp(t).forEach((i,n)=>e.add(n))),e.forEach(t=>Ml.set(t,(Ml.get(t)||0)+1))});bl=new Set;xp.forEach(r=>r.d.split(" ").forEach(e=>bl.add(e)));Ml.forEach((r,e)=>Ml.set(e,Math.log(1+dr.length/r)));var vh=r=>Ml.get(r)??3.2;function t1(r,e){let t=0,i=0,n=0;return r.forEach((s,a)=>{let o=s*vh(a);i+=o*o,e.has(a)&&(t+=o*e.get(a)*vh(a))}),e.forEach((s,a)=>{let o=s*vh(a);n+=o*o}),i&&n?t/Math.sqrt(i*n):0}function i1(r,e){let t=0,i=0;return r.forEach((n,s)=>{let a=n*vh(s);i+=a,e.has(s)&&(t+=a)}),i?t/i:0}var n1=(r,e)=>{let t=0;return r.forEach(i=>e.has(i)&&t++),2*t/(r.size+e.size)},r1="(in|un|nin|nun|i|u|yi|yu|si|a|e|ya|ye|da|de|dan|den|ta|te|la|le|yla|yle|ne|na)?",s1=_p.map(r=>[new RegExp("\\b"+Ws(r.ad)+r1+"\\b"),r]);function a1(r){let e=Ws(r);if(/ipek ?yolu|gecen ayla/.test(e))return null;let t=s1.find(([i])=>i.test(e));return t?t[1]:null}function o1(r,e){let t=yp(r),i=L_(r),n=Ws(r),s=new Map;return xp.forEach(a=>{let o=a.d===n?2:(.74*t1(t,a.v)+.26*n1(i,a.u))*(i1(t,a.v)<.42?.72:1);e&&a.b.a===e&&(o+=.02),o>(s.get(a.b)?.p||0)&&s.set(a.b,{b:a.b,p:o})}),[...s.values()].sort((a,o)=>o.p-a.p)}function vp(r,e={}){let t=Ws(r),i=e.son;if(!t)return null;if(i&&i.t&&/^(tamam |evet |olur |ona |onlara |hadi )*(mesaj\w* )?(yaz\w*|gonder\w*|at\w*|onayla\w*|hazirla\w*)( mesaj\w*)?$|^(evet|olur|yazalim|gonderelim)( \w+)?$|^(ona|onlara) \w*( ?mesaj)? ?\w+$/.test(t))return{tip:"mesaj",c:i};let n=/^(peki |ya )*(yarin|dun|bugun|bu hafta|haftaya|bu ay)( nasil| ne| durum ne| neler var)?$/.exec(t);if(n&&i){let o=i.a==="program"||i.a==="mudur",l={yarin:i.id==="bosyer"?"yarinbos":"yarin",dun:"dun",bugun:o?i.id==="yarinbos"?"bosyer":"bugunders":i.a==="kasa"?"bugunkasa":"ozet","bu hafta":i.a==="kasa"?"haftaodeme":"hafta",haftaya:"denemehafta","bu ay":i.a==="kasa"?"gelir":i.a==="deneme"?"denemeay":i.id==="iptal"?"ayiptal":"ay"}[n[2]];return{tip:"cevap",c:dr.find(c=>c.id===l)}}let s=a1(r);if(s)return{tip:"cevap",c:s};if(/\b(hava (nasil|durumu)|mac\w*|(dolar|euro) (kac|ne|kuru)\w*|altin (kac|fiyat)|secim\w*|siyaset\w*|fikra\w*|saka\b|pizza\w*|yemek tarif\w*|burc\w*|film\w*|sarki\w*)\b/.test(t))return{tip:"yok",disi:!0,oneri:["ozet","iptal","geciken"].map(o=>dr.find(l=>l.id===o)),p:0};let a=o1(r,e.ajan);return a[0]&&a[0].p>=.48?{tip:"cevap",c:a[0].b,p:a[0].p}:a[0]&&a[0].p>=.33?{tip:"yakin",c:a[0].b,oneri:a.slice(0,3).map(o=>o.b),p:a[0].p}:{tip:"yok",oneri:["ozet","iptal","geciken"].map(o=>dr.find(l=>l.id===o)),p:a[0]?.p||0}}vn.registerPlugin(qe);var Dt=r=>document.getElementById(r),lt=(r,e,t)=>{let i=document.createElement(r);return e&&(i.className=e),t!=null&&(i.textContent=t),i},Tp=!1,In=matchMedia("(prefers-reduced-motion: reduce)").matches,Pn=matchMedia("(min-width:1000px)").matches,Rl=Object.keys(Vn),N_=r=>dr.find(e=>e.id===r),Qt=null;try{Qt=A_(Dt("tuval"),Rl.map(r=>Vn[r].renk))}catch{document.documentElement.classList.add("uc-yok")}var us=null;In||(us=new Cg({lerp:.11,anchors:!1}),us.on("scroll",qe.update),vn.ticker.lagSmoothing(0));var Ys=0,U_=()=>{},l1=Pn?{k:1,x:.02,y:-.3,o:.5,rx:-.7,ry:.3}:{k:1,x:0,y:-.075,o:.76*Math.min(1,innerHeight/innerWidth/2.08),rx:-.6,ry:.3},c1=Pn?{x:-.58,y:-.36,o:.34,rx:-.45,ry:.3,sonuk:.8}:{x:.62,y:.74,o:.3,rx:-.4,ry:.3,sonuk:.6};vn.ticker.add(r=>{if(us&&us.raf(r*1e3),!Qt||document.hidden)return;Ys*=.985;let e=Ys>.02?Ys*(.55+.45*Math.sin(r*13)*Math.sin(r*4.1)):0;Tp&&qa&&Th&&(e=m1()),U_(),Qt.ses(In?0:e),Qt.ciz(In?0:r)});addEventListener("resize",()=>Qt&&Qt.boyut());function O_(r){let e=Dt(r==="demo"&&!Pn?"konsol":r);us?us.scrollTo(e,{offset:r==="demo"&&!Pn?-14:0,duration:1.1}):e.scrollIntoView()}document.querySelectorAll("[data-git]").forEach(r=>r.addEventListener("click",e=>{e.preventDefault(),O_(r.dataset.git),r.dataset.git==="demo"&&Pn&&setTimeout(()=>Dt("yaz").focus({preventScroll:!0}),1e3)}));var Ka="mudur",Ah=null,wl=null,Sh=Dt("ajanlar"),Al=Dt("akis"),Sp=Dt("oneri");Rl.forEach(r=>{let e=lt("button",null,Vn[r].ad);e.type="button",e.style.setProperty("--r",Vn[r].renk),e.dataset.a=r,e.title=Vn[r].is,e.onclick=()=>{Cl(r),wh()},Sh.append(e)});function Cl(r){Ka=r,Dt("konsol").style.setProperty("--r",Vn[r].renk),[...Sh.children].forEach(e=>{let t=e.dataset.a===r;if(e.setAttribute("aria-pressed",t),t){let i=e.offsetLeft-(Sh.clientWidth-e.offsetWidth)/2;Sh.scrollTo({left:i,behavior:In?"auto":"smooth"})}}),Qt&&!Eh&&Qt.sec(Rl.indexOf(r))}var bp=new Set;function wh(r){let e=r||dr.filter(t=>t.a===Ka&&t.g&&!bp.has(t.id)&&t.id!==Ah?.id).slice(0,5);Sp.textContent="",e.forEach(t=>{let i=lt("button",null,u1[t.id]||h1(t.o[0]));i.type="button",i.onclick=()=>Rh(i.textContent,t),Sp.append(i)}),Sp.scrollLeft=0}var u1={oncelik:"İlk ne yapayım?",ozet:"Bugün durum ne?",ay:"Bu ay nasıl gidiyor?",hafta:"Bu hafta nasıldı?",dun:"Dün nasıl geçti?",kacan:"Neyi kaçırıyorum?",ekipman:"Reformer bakımı ne zaman?",buyume:"Yeni üye nasıl bulurum?",ekip:"Ekipte kimler var?",saatler:"Kaça kadar açığız?",hedef:"Hedefe ne kadar kaldı?",bugunders:"Bugün hangi dersler var?",iptal:"Bugünkü iptalleri söyle",bosyer:"Bugün nerede boş yer var?",yarin:"Yarın kim ders veriyor?",yarinbos:"Yarın boş yer var mı?",bekleme:"Kim sıra bekliyor?",izin:"İzinli eğitmen var mı?",ensakin:"En boş saatim hangisi?",doluluk:"En dolu saat hangisi?",yeniders:"Yeni ders açalım mı?",telafi:"Telafi hakkı olan kim?",ayiptal:"Bu ay kaç iptal oldu?",siradaki:"Sıradaki ders ne?",ozelders:"Özel ders var mı?",egitmenpuan:"Hangi hocanın dersi daha dolu?",rezervasyon:"Birini derse yaz",denemeay:"Bu ayki deneme derslerini çıkar",denemeuye:"Denemeden kim üye oldu?",aranacak:"Kimi aramalıyım?",denemegelmeyen:"Denemeye kim gelmedi?",denemehafta:"Haftaya deneme var mı?",donusum:"Denemelerin kaçı üye oluyor?",kaynak:"Bizi nereden buluyorlar?",denemefiyat:"Deneme dersi kaç para?",biten:"Kimin paketi bitiyor?",gelmeyen:"Uzun süredir kim gelmiyor?",donduran:"Donduran var mı?",uyesayi:"Kaç üyem var?",ayrilan:"Bu ay kim ayrıldı?",dogum:"Doğum günü olan var mı?",sadik:"En düzenli gelen kim?",yenileme:"Kaç kişi yeniledi?",paketler:"Paketler kaç para?",memnuniyet:"Şikâyet var mı?",odeyen:"Bu ay kimler ödedi?",geciken:"Kim ödemedi?",gelir:"Bu ay ne kadar girdi?",kar:"Bu ay ne kaldı?",gider:"En çok nereye harcıyoruz?",hakedis:"Eğitmenlere ne ödeyeceğim?",haftaodeme:"Bu hafta ne ödemem var?",bugunkasa:"Bugün kaç para girdi?",odemeyontem:"Kart mı, nakit mi?",muhasebe:"Mali müşavire ne göndereceğim?",paylasim:"Bu hafta ne paylaşalım?",reels:"Reels fikri ver",kampanya:"Boş saatler için kampanya yaz",yorum:"Yeni yorum var mı?",istatistik:"En çok ne izlendi?",takipci:"Kaç takipçimiz var?",dm:"Cevap bekleyen mesaj var mı?",rakip:"Rakipler ne kadar alıyor?",reklam:"Reklam verelim mi?",website:"Siteye kaç kişi girdi?",kurumsal:"Şirketlere teklif hazırla"},h1=r=>r[0].toLocaleUpperCase("tr")+r.slice(1);function d1([r,e,t]){let i=lt("div","g g-"+r);if(r==="sayi"&&e.forEach(([n,s])=>{let a=lt("div");a.append(lt("b",null,s),lt("span",null,n)),i.append(a)}),r==="liste"){let n=([a,o])=>{let l=lt("div");return l.append(lt("span",null,a),lt("b",null,o)),l},s=e.length>6?5:e.length;if(e.slice(0,s).forEach(a=>i.append(n(a))),s<e.length){let a=lt("button","hepsi",e.length-s+" kişi daha göster");a.type="button",a.onclick=()=>a.replaceWith(...e.slice(s).map(n)),i.append(a)}}if(r==="program"&&e.forEach(([n,s,a])=>{let o=lt("div"),l=lt("i");l.setAttribute("role","img"),l.setAttribute("aria-label",a+" / 5 dolu");for(let c=0;c<5;c++)l.append(lt("u",c<a?"d":""));o.append(lt("b",null,n),lt("span",null,s),l),i.append(o)}),r==="cubuk"){let n=t==="%"?100:Math.max(...e.map(s=>s[1]));e.forEach(([s,a])=>{let o=lt("div"),l=lt("i"),c=lt("u");c.style.width=a/n*100+"%",l.append(c),o.append(lt("span",null,s),l,lt("b",null,t==="%"?"%"+a:a.toLocaleString("tr")+t)),i.append(o)})}return i}function bh(r){let e=r?r.offsetTop-14:Al.scrollHeight;Al.scrollTo({top:e,behavior:In?"auto":"smooth"})}function Mh(r,e,t){let i=Vn[r.a],n=lt("article","cevap");n.style.setProperty("--r",i.renk);let s=lt("header");s.append(lt("i"),lt("b",null,i.unvan)),n.append(s),e&&n.append(lt("p","giris",e));let a=lt("p","soz");if(r.s.split(" ").forEach((o,l)=>{l&&a.append(" "),a.append(lt("span",null,o))}),n.append(a),r.g&&n.append(d1(r.g)),r.t&&n.append(f1(r)),Al.append(n),!In){vn.from(a.children,{opacity:.08,duration:.35,stagger:Math.min(.035,1/a.children.length)});let o=n.querySelector(".g");o&&(vn.from(o.children,{opacity:0,y:10,duration:.4,stagger:.04,delay:.25}),vn.from(o.querySelectorAll(".g-cubuk u"),{scaleX:0,duration:.8,ease:"power3.out",stagger:.05,delay:.3}))}return Ys=1,n}function f1(r){let e=lt("div","taslak");e.append(lt("small",null,"Gönderilmeyi bekleyen mesaj"),lt("p",null,r.t));let t=lt("button",null,"Onayla");return t.type="button",t.onclick=()=>{t.replaceWith(lt("em",null,"Onayladınız. Demo olduğu için kimseye gitmedi."))},e.append(t),e}function Rh(r,e){if(r=r.trim(),!r)return;wl&&(clearTimeout(wl.t),wl.e.remove()),Dt("durum").textContent="";let t=lt("p","soru",r);Al.append(t);let i=e?{tip:"cevap",c:e}:vp(r,{son:Ah,ajan:Ka}),n=i.c?i.c.a:"mudur";i.tip!=="mesaj"&&Cl(n);let s=lt("div","bekle");s.style.setProperty("--r",Vn[n].renk),s.append(lt("i"),lt("i"),lt("i")),Al.append(s),bh(t),wl={e:s,t:setTimeout(()=>{s.remove(),wl=null,p1(i,t,r)},In?0:520)}}function p1(r,e,t){if(r.tip==="mesaj"){let s=r.c;Mh({a:s.a,s:"Mesaj hazır. Okuyun, uygunsa onaylayın.",t:s.t}),bh(e);return}if(r.tip==="yok"){Mh({a:"mudur",s:r.disi?"O konu benim alanım değil, ben stüdyonun işine bakıyorum. İsterseniz şunlardan devam edelim.":"Sorunuzu tam anlayamadım, biraz daha açar mısınız? Şunlardan birini soruyor olabilirsiniz."}),wh(r.oneri),bh(e);return}let i=r.c;bp.add(i.id),Ah=i,Mh(i,r.tip==="yakin"?"Sanırım bunu soruyorsunuz:":""),g1(i.id);let n=null;r.tip==="yakin"&&(n=r.oneri.filter(s=>s!==i),n=n.concat(dr.filter(s=>s.a===i.a&&s.g&&!bp.has(s.id)&&!n.includes(s)).slice(0,3))),wh(n),bh(e)}Dt("form").onsubmit=r=>{r.preventDefault();let e=Dt("yaz");Ep(),Rh(e.value),e.value="",Pn||e.blur()};var Tl,qa,Mp,Th=!1,Xs=new Audio;function Ep(){if(!(!Tp||Tl))try{Tl=new(window.AudioContext||window.webkitAudioContext),qa=Tl.createAnalyser(),qa.fftSize=512,Mp=new Uint8Array(512),Tl.createMediaElementSource(Xs).connect(qa),qa.connect(Tl.destination)}catch{}}function m1(){qa.getByteTimeDomainData(Mp);let r=0;return Mp.forEach(e=>{let t=(e-128)/128;r+=t*t}),Math.min(1,Math.sqrt(r/512)*5)}function g1(r){Tp&&(Ep(),Xs.src="ses/"+r+".mp3",Xs.onplaying=()=>Th=!0,Xs.onended=Xs.onerror=()=>Th=!1,Xs.play().catch(()=>{}))}var D_=window.SpeechRecognition||window.webkitSpeechRecognition,El=null;Dt("mik").onclick=()=>{if(Ep(),!D_){Dt("durum").textContent="Bu tarayıcı sesli soruyu desteklemiyor. Chrome veya Safari'de açın ya da yazın.",Dt("yaz").focus();return}if(El){El.stop();return}Xs.pause(),Th=!1;let r=El=new D_,e="",t="";r.lang="tr-TR",r.interimResults=!0;let i=n=>{Dt("konsol").classList.toggle("dinliyor",n),Dt("mik").setAttribute("aria-pressed",n),Dt("yaz").placeholder=n?"Dinliyorum…":"Stüdyonuzu sorun"};r.onstart=()=>{Dt("durum").textContent="",i(!0)},r.onresult=n=>{e="";for(let s of n.results)e+=s[0].transcript;Dt("yaz").value=e,Ys=.7},r.onerror=n=>t=n.error,r.onend=()=>{if(El=null,i(!1),Dt("yaz").value="",e)return Rh(e);Dt("durum").textContent=/not-allowed|service/.test(t)?"Mikrofon izni kapalı. Tarayıcı ayarından izin verin ya da yazın.":"Sesinizi duyamadım. Mikrofona basıp tekrar deneyin."};try{r.start()}catch{El=null,i(!1)}};var F_=[["07.45","mudur","Günün özeti hazır","9 ders, 2 iptal, 8 geciken ödeme. Kahveniz bitmeden neye bakacağınızı biliyorsunuz.","#FFC9B5","#1A1033"],["10.15","program","İptalin yerine kişi bulundu","18.00 dersi boşaldı. Bekleme listesindeki Naz Hanım'a gidecek mesaj onayınızı bekliyor.","#A9D4FF","#1A1033"],["12.30","sosyal","Öğlen boşluğu için kampanya","Arkadaşını getir metni yazıldı. Fiyat düşmeden 6 yer dolabilir.","#FFE27A","#1A1033"],["15.00","deneme","Aranacak altı kişi","Denemeye gelip karar veremeyenler sıralandı. İlk sırada Buse Hanım var.","#FFB067","#1A1033"],["17.30","kasa","Nazik hatırlatmalar","Geciken 8 ödeme için mesajlar hazır. Kime gideceğine siz karar veriyorsunuz.","#FF7F66","#1A1033"],["21.00","uyelik","Yarın için her şey yerinde","Paketi biten 7 üyenin yenileme mesajı hazır. Işıkları kapatabilirsiniz.","#130B2B","#F3EEFF"]],Eh=!1,wp=-1;function B_(r){if(r===wp)return;wp=r;let e=F_[r],t=Dt("gun");t.style.setProperty("--z",e[4]),t.style.setProperty("--m",e[5]),t.style.setProperty("--r",Vn[e[1]].renk),Dt("saat").textContent=e[0],Dt("gkim").textContent=Vn[e[1]].unvan,Dt("gbas").textContent=e[2],Dt("gmetin").textContent=e[3],In||vn.fromTo("#gic > *",{y:18,opacity:0},{y:0,opacity:1,duration:.5,stagger:.05,ease:"power3.out",overwrite:!0}),Eh&&Qt&&(Qt.sec(Rl.indexOf(e[1])),Ys=.8)}B_(0);if(Qt){Qt.sec(-1);let r=u=>({k:1,x:0,y:0,o:.6,rx:-.5,ry:.3,rz:0,sonuk:0,kay:0,...u}),e=r(l1),t=r(c1),i=r({k:0,y:Pn?.36:.3,o:Pn?.95:1.5,rx:.25,ry:-.18,rz:.05,kay:.4167}),n={...i,kay:-.4167},s=r({x:Pn?.52:0,y:-2.8,o:.5}),a=r({x:Pn?.52:0,y:Pn?0:.46,o:Pn?.64:.8,rx:-.75,ry:.2}),o=[],l=()=>{let u=innerHeight,f=y=>Dt(y).getBoundingClientRect().top+scrollY,d=f("gun"),h=f("kadro"),g=f("son");o=[[0,e],[f("demo")-u*.95,e],[f("demo")-u*.2,t],[d-u*.9,t],[d-u*.05,i],[d,i],[h-u,n],[h-u*.55,{...n,y:2.7}],[h-u*.54,s],[g-u*.8,s],[g-u*.05,a],[g+u*2,a]];for(let y=1;y<o.length;y++)o[y][0]=Math.max(o[y][0],o[y-1][0]+1)},c={o:In?1:.1,rz:In?0:-2.2};In||vn.to(c,{o:1,rz:0,duration:1.8,ease:"expo.out"}),U_=()=>{let u=us?us.animatedScroll:scrollY,f=1;for(;f<o.length-1&&u>o[f][0];)f++;let[d,h]=o[f-1],[g,y]=o[f],p=Math.min(1,Math.max(0,(u-d)/(g-d)));f!==6&&(p=p*p*(3-2*p));for(let _ in h)Qt.d[_]=h[_]+(y[_]-h[_])*p;Qt.d.o*=c.o,Qt.d.rz+=c.rz},l(),qe.addEventListener("refresh",l),qe.create({trigger:"#demo",start:"top 60%",onEnter:()=>Cl(Ka),onLeaveBack:()=>Qt.sec(-1)}),qe.create({trigger:"#son",start:"top 80%",onEnter:()=>Qt.sec(-1)})}qe.create({trigger:"#gun",start:"top 45%",end:"bottom 60%",onToggle:r=>{Eh=r.isActive,Eh&&Qt?Qt.sec(Rl.indexOf(F_[wp][1])):r.progress<.5&&Cl(Ka)}});qe.create({trigger:"#gun",start:"top top",end:"bottom bottom",onUpdate:r=>B_(Math.min(5,Math.round(r.progress*5)))});In||(vn.from("h1 span",{yPercent:110,duration:1.1,stagger:.09,ease:"expo.out"}),vn.from(".alt > *",{opacity:0,y:20,duration:.9,delay:.5,stagger:.1,ease:"power3.out"}));Cl("mudur");Qt&&Qt.sec(-1);Mh({a:"mudur",s:"Günaydın. Bugün 9 ders var, 45 yerin 36'sı dolu. İki iptal ve 8 geciken ödeme var. Hangisinden başlayalım?",g:N_("ozet").g});Ys=0;wh(["iptal","geciken","denemeay","odeyen","oncelik","paylasim"].map(N_));document.fonts?.ready.then(()=>qe.refresh());window.__dt={anla:vp,sor:Rh,yay:Qt,git:O_,durum:()=>({son:Ah?.id,ajan:Ka})};})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
