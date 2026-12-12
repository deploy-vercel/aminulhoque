/**
 * Development only. Some browser security extensions (e.g. Bitdefender TrafficLight) add a
 * `bis_skin_checked` attribute to every element before React hydrates, which triggers React's
 * "hydration mismatch" warning even though the app is correct. This removes that attribute as
 * soon as it appears. It renders nothing in production builds.
 */
const code = `(function(){
  var A='bis_skin_checked';
  function strip(n){ if(n.hasAttribute&&n.hasAttribute(A)) n.removeAttribute(A); }
  function sweep(r){
    strip(r);
    var l=r.querySelectorAll?r.querySelectorAll('['+A+']'):[];
    for(var i=0;i<l.length;i++) l[i].removeAttribute(A);
  }
  sweep(document.documentElement);
  new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){
      var m=ms[i];
      if(m.type==='attributes') strip(m.target);
      else for(var j=0;j<m.addedNodes.length;j++) if(m.addedNodes[j].nodeType===1) sweep(m.addedNodes[j]);
    }
  }).observe(document.documentElement,{attributes:true,attributeFilter:[A],childList:true,subtree:true});
})();`;

export function StripExtensionAttrs() {
  if (process.env.NODE_ENV === "production") return null;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
