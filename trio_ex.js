// Named expressions for the three contractors (character sheets + dialogue portraits)
const TRIO_EX={
 bd:[['smile',{mouth:'smile'}],['neutral',{mouth:'neutral'}],['laugh',{mouth:'grin',eyes:'half',brow:'up'}],['battle cry',{mouth:'shout',brow:'angry',eyes:'narrow'}],
  ['proud',{mouth:'grin',eyes:'closed',brow:'up',sparkle:1}],['excited',{mouth:'grin',eyes:'wide',brow:'up',stareyes:1,blush:1}],['surprised',{mouth:'pant',eyes:'wide',brow:'up',shock:1}],['panic',{mouth:'wail',eyes:'wide',brow:'sad',sweat2:1,gloom:1}],['annoyed',{mouth:'teeth',brow:'angry',eyes:'narrow',vein:1}],
  ['angry',{mouth:'shout',brow:'angry',eyes:'wide',vein:1}],['sad',{mouth:'frown',brow:'sad',eyes:'half'}],['crying',{mouth:'wobble',brow:'sad',eyes:'half',tears:1}],['sobbing',{mouth:'wail',brow:'sad',eyes:'closed',sob:1}],
  ['calm',{mouth:'neutral',eyes:'closed'}],['flustered',{mouth:'wobble',brow:'sad',blush:1,sweat:1}],['guilty',{mouth:'frown',brow:'sad',eyes:'half',lx:-4,gloom:1}],['determined',{mouth:'neutral',brow:'angry',eyes:'narrow'}],
  ['HP < 50%',{hp:50,brow:'angry',mouth:'teeth',eyes:'narrow'}],['HP < 25%',{hp:25,wince:1,brow:'sad',mouth:'pant'}]],
 ps:[['smirk',{mouth:'smirk'}],['cheerful',{mouth:'smile',eyes:'closed',brow:'up',sparkle:1}],['laugh',{mouth:'grin',eyes:'half',brow:'up'}],['curious',{mouth:'o',eyes:'wide',brow:'up',lx:3}],
  ['innocent',{mouth:'cat',eyes:'wide'}],['surprised',{mouth:'pant',eyes:'wide',brow:'up',shock:1}],['panic',{mouth:'wail',eyes:'wide',brow:'sad',sweat2:1,gloom:1}],['annoyed',{mouth:'pout',eyes:'half',brow:'angry',vein:1}],
  ['cold smile',{mouth:'smile',eyes:'half',dark:1}],['sad',{mouth:'frown',brow:'sad',eyes:'half'}],['sad smile',{mouth:'smile',brow:'sad',eyes:'half',tears:1}],['crying',{mouth:'wobble',brow:'sad',eyes:'closed',tears:1}],
  ['calm',{mouth:'neutral',eyes:'closed'}],['flustered',{mouth:'wobble',brow:'sad',blush:1,sweat:1}],['scheming',{mouth:'smirk',eyes:'narrow',brow:'angry'}],['serious',{dark:1,brow:'angry',mouth:'neutral'}],
  ['HP < 50%',{hp:50,brow:'sad',mouth:'teeth',eyes:'narrow'}],['HP < 25%',{hp:25,wince:1,brow:'sad',mouth:'pant'}]],
 wm:[['deadpan',{mouth:'tiny',eyes:'tired'}],['tch',{mouth:'pout',eyes:'narrow',brow:'angry',lx:-4}],['exasperated',{mouth:'squiggle',eyes:'closed',brow:'angry',steam:1}],['annoyed',{mouth:'tiny',eyes:'narrow',brow:'angry',vein:1}],
  ['angry',{mouth:'open',eyes:'narrow',brow:'angry',vein:1}],['surprised',{eyes:'wide',brow:'up',mouth:'open',shock:1}],['panic',{eyes:'wide',brow:'sad',mouth:'open',sweat2:1,gloom:1}],['worried',{eyes:'worried',brow:'sad',mouth:'squiggle'}],
  ['sad',{eyes:'half',brow:'sad',mouth:'tiny'}],['crying',{eyes:'worried',brow:'sad',mouth:'wobble',tears:1}],['guilty',{eyes:'half',brow:'sad',mouth:'tiny',lx:-5,sweat:1}],['calm',{eyes:'closed',mouth:'tiny'}],
  ['almost smile',{eyes:'half',mouth:'smile',blush:1}],['flustered',{eyes:'worried',brow:'sad',mouth:'wobble',blush:1,sweat:1}],['threadseer',{eyes:'wide',mouth:'tiny',glow:1}],['serious',{dark:1,eyes:'narrow',mouth:'tiny'}],
  ['HP < 50%',{hp:50,eyes:'worried',brow:'sad',mouth:'squiggle'}],['HP < 25%',{hp:25,wink:1,brow:'sad',mouth:'open'}]]};
const TRIO_MAIN={bd:'smile',ps:'smirk',wm:'deadpan'};
function trioEx(who,name){const L=TRIO_EX[who];if(!L)return null;const f=L.find(q=>q[0]===name);return f?f[1]:null}
