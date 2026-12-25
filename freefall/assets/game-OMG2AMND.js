/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Wp=Object.create;var yu=Object.defineProperty;var Xp=Object.getOwnPropertyDescriptor;var qp=Object.getOwnPropertyNames;var Yp=Object.getPrototypeOf,Zp=Object.prototype.hasOwnProperty;var yt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var vu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Jp=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qp(e))!Zp.call(i,s)&&s!==t&&yu(i,s,{get:()=>e[s],enumerable:!(n=Xp(e,s))||n.enumerable});return i};var fc=(i,e,t)=>(t=i!=null?Wp(Yp(i)):{},Jp(e||!i||!i.__esModule?yu(t,"default",{value:i,enumerable:!0}):t,i));var Mu=vu((ry,Kp)=>{Kp.exports=[["\uB3C4\uC2DC\uB97C \uBD88\uB7EC\uC624\uB294 \uC911\u2026","Loading the city\u2026","\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026","Cargando la ciudad\u2026","Carregando a cidade\u2026","Chargement de la ville\u2026"],["\uC774 \uAC8C\uC784\uC744 \uC2E4\uD589\uD558\uB824\uBA74 JavaScript\uB97C \uCF1C \uC8FC\uC138\uC694.","Enable JavaScript to play.","JavaScript \u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","Activa JavaScript para jugar.","Ative o JavaScript para jogar.","Activez JavaScript pour jouer."],["\uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30","Reload","\u518D\u8AAD\u307F\u8FBC\u307F","Recargar","Recarregar","Recharger"],["FREEFALL 3D \uAC8C\uC784","FREEFALL 3D game","FREEFALL 3D \u30B2\u30FC\u30E0","Juego 3D FREEFALL","Jogo 3D FREEFALL","Jeu 3D FREEFALL"],["WebGL 2\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.","WebGL 2 unavailable. Enable graphics acceleration in your browser and try again.","WebGL 2 \u304C\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30D6\u30E9\u30A6\u30B6\u3067\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","WebGL 2 no disponible. Activa la aceleraci\xF3n gr\xE1fica del navegador.","WebGL 2 indispon\xEDvel. Ative a acelera\xE7\xE3o gr\xE1fica no navegador.","WebGL 2 indisponible. Activez l'acc\xE9l\xE9ration graphique du navigateur."],["\uADF8\uB798\uD53D \uC5F0\uACB0\uC774 \uB04A\uACBC\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC8FC\uC138\uC694.","Graphics context lost. Reload the page.","\u63CF\u753B\u304C\u505C\u6B62\u3057\u307E\u3057\u305F\u3002\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002","Se perdi\xF3 la conexi\xF3n gr\xE1fica. Recarga la p\xE1gina.","Falha gr\xE1fica. Recarregue a p\xE1gina.","Affichage interrompu. Rechargez la page."],["\uAC8C\uC784\uC744 \uC2DC\uC791\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC8FC\uC138\uC694.","Unable to start. Reload the page.","\u8D77\u52D5\u3067\u304D\u307E\u305B\u3093\u3002\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002","No se pudo iniciar. Recarga la p\xE1gina.","N\xE3o foi poss\xEDvel iniciar. Recarregue a p\xE1gina.","D\xE9marrage impossible. Rechargez la page."],["\uD0A4\uBCF4\uB4DC\uC640 \uB9C8\uC6B0\uC2A4\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. PC\uC5D0\uC11C \uD50C\uB808\uC774\uD574 \uC8FC\uC138\uC694.","Play on a computer with a keyboard and mouse.","\u30AD\u30FC\u30DC\u30FC\u30C9\u3068\u30DE\u30A6\u30B9\u3092\u4F7F\u3063\u3066 PC \u3067\u30D7\u30EC\u30A4\u3057\u3066\u304F\u3060\u3055\u3044\u3002","Juega en un PC con teclado y rat\xF3n.","Use um computador com teclado e mouse.","Jouez sur ordinateur avec un clavier et une souris."],["\uC18C\uB9AC \uCF1C\uAE30 \uB610\uB294 \uB044\uAE30","Toggle sound","\u30B5\u30A6\u30F3\u30C9\u5207\u66FF","Alternar sonido","Alternar som","Activer ou couper le son"],["\uC18C\uB9AC \uCF1C\uAE30 / \uB044\uAE30","Sound","\u30B5\u30A6\u30F3\u30C9","Sonido","Som","Son"],["\uC804\uCCB4 \uD654\uBA74 \uC804\uD658","Toggle full screen","\u5168\u753B\u9762\u5207\u66FF","Pantalla completa","Tela cheia","Plein \xE9cran"],["\uC804\uCCB4 \uD654\uBA74 (G / \uD30C\uCFE0\uB974 \uC678 F)","Full screen (G in parkour, F in flight)","\u5168\u753B\u9762\uFF08\u30D1\u30EB\u30AF\u30FC\u30EB G \uFF0F \u98DB\u884C F\uFF09","Pantalla completa (G en parkour, F en vuelo)","Tela cheia (G no parkour, F em voo)","Plein \xE9cran (G en parkour, F en vol)"],["\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","Full screen unavailable","\u5168\u753B\u9762\u306B\u3067\u304D\u307E\u305B\u3093","Pantalla completa no disponible","Tela cheia indispon\xEDvel","Plein \xE9cran indisponible"],["\uB9C1 \uCF54\uC2A4","Ring run","\u30EA\u30F3\u30B0\u30B3\u30FC\u30B9","Aros","Argolas","Anneaux"],["\uC790\uC720 \uBE44\uD589","Free flight","\u81EA\u7531\u98DB\u884C","Vuelo libre","Voo livre","Vol libre"],["\uC790\uC720 \uD30C\uCFE0\uB974","Free parkour","\u30D5\u30EA\u30FC\u30D1\u30EB\u30AF\u30FC\u30EB","Parkour libre","Parkour livre","Parkour libre"],["\uC2A4\uD1A0\uB9AC","Story","\u30B9\u30C8\u30FC\u30EA\u30FC","Historia","Hist\xF3ria","Histoire"],["\uD29C\uD1A0\uB9AC\uC5BC","Tutorial","\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB","Tutorial","Tutorial","Tutoriel"],["\uB9D1\uC74C","Clear","\u6674\u308C","Sol","Sol","Soleil"],["\uC57C\uAC04","Night","\u591C","Noche","Noite","Nuit"],["\uB1CC\uC6B0","Storm","\u96F7\u96E8","Tormenta","Tempestade","Orage"],["\uBE44","Rain","\u96E8","Lluvia","Chuva","Pluie"],["\uB208","Snow","\u96EA","Nieve","Neve","Neige"],["\uC2EC\uC57C","Midnight","\u6DF1\u591C","Medianoche","Meia-noite","Minuit"],["\uC790\uB3D9","Auto","\u81EA\u52D5","Auto","Auto","Auto"],["\uC218\uB3D9","Manual","\u624B\u52D5","Manual","Manual","Manuel"],["\uCD94\uACA9 \uC124\uC815","Chase settings","\u8FFD\u8DE1\u8A2D\u5B9A","Persecuci\xF3n","Persegui\xE7\xE3o","Poursuite"],["\uCD94\uACA9\uC790 \uCF1C\uC9D0","Chase on","\u8FFD\u8DE1\u3042\u308A","Con rivales","Com rivais","Poursuite oui"],["\uCD94\uACA9\uC790 \uAEBC\uC9D0","Chase off","\u8FFD\u8DE1\u306A\u3057","Sin rivales","Sem rivais","Sans poursuite"],["\uCD94\uACA9\uC790 \uC904\uC774\uAE30","Fewer pursuers","\u8FFD\u624B\u3092\u6E1B\u3089\u3059","Menos rivales","Menos rivais","Moins de poursuivants"],["\uCD94\uACA9\uC790 \uB298\uB9AC\uAE30","More pursuers","\u8FFD\u624B\u3092\u5897\u3084\u3059","M\xE1s rivales","Mais rivais","Plus de poursuivants"],["\uCD94\uACA9 \uB09C\uC774\uB3C4","Chase difficulty","\u8FFD\u8DE1\u306E\u96E3\u6613\u5EA6","Dificultad","Dificuldade","Difficult\xE9"],["\uC26C\uC6C0","Easy","\u521D\u7D1A","F\xE1cil","F\xE1cil","Facile"],["\uBCF4\uD1B5","Normal","\u4E2D\u7D1A","Normal","Normal","Normal"],["\uC5B4\uB824\uC6C0","Hard","\u4E0A\u7D1A","Dif\xEDcil","Dif\xEDcil","Difficile"],["\uC790\uB3D9 \uB099\uD558\uC0B0 \xB7 \uBCBD\uCC28\uAE30 \uAC00\uB2A5","Auto chute \xB7 Wall kicks","\u81EA\u52D5\u958B\u5098\u30FB\u58C1\u8E74\u308A\u3042\u308A","Paraca\xEDdas autom\xE1tico y salto de pared","Paraquedas autom\xE1tico e salto na parede","Parachute automatique et saut mural"],["\uC218\uB3D9 \uB099\uD558\uC0B0 \xB7 \uBCBD\uCC28\uAE30 \uBD88\uAC00","Manual chute \xB7 No wall kicks","\u624B\u52D5\u958B\u5098\u30FB\u58C1\u8E74\u308A\u306A\u3057","Paraca\xEDdas manual sin salto de pared","Paraquedas manual sem salto na parede","Parachute manuel sans saut mural"],["3\uD68C \uCCB4\uD3EC \uC2DC \uC0AC\uB9DD \xB7 \uC218\uB3D9 \uB099\uD558\uC0B0 \xB7 \uBCBD\uCC28\uAE30 \uBD88\uAC00","Three arrests end the run \xB7 Manual chute \xB7 No wall kicks","3\u56DE\u306E\u902E\u6355\u3067\u7D42\u4E86\u30FB\u624B\u52D5\u958B\u5098\u30FB\u58C1\u8E74\u308A\u306A\u3057","3 arrestos y pierdes \xB7 Paraca\xEDdas manual sin salto de pared","3 pris\xF5es encerram a partida \xB7 Paraquedas manual sem salto na parede","Fin apr\xE8s 3 arrestations \xB7 Parachute manuel sans saut mural"],["\uD0A4 \uD78C\uD2B8","Key hints","\u30AD\u30FC\u30AC\u30A4\u30C9","Ayudas","Dicas","Aides"],["\uB6F0\uC5B4\uB0B4\uB9AC\uAE30","Jump","\u98DB\u3073\u964D\u308A\u308B","Saltar","Saltar","Sauter"],["\uCC98\uC74C\uBD80\uD130","New game","\u6700\u521D\u304B\u3089","Nueva partida","Novo jogo","Nouvelle partie"],["\uAE30\uB85D \uC9C0\uC6B0\uACE0 \uC2DC\uC791","Erase save and start","\u8A18\u9332\u3092\u6D88\u3057\u3066\u958B\u59CB","Borrar y empezar","Apagar e iniciar","Effacer et jouer"],["\uBA54\uC778 \uBA54\uB274","Main menu","\u30E1\u30A4\u30F3\u30E1\u30CB\u30E5\u30FC","Men\xFA principal","Menu principal","Menu principal"],["\uC784\uBB34 \uC2DC\uC791","Start story","\u958B\u59CB","Empezar","Iniciar","Commencer"],["\uC5F0\uC2B5 \uC2DC\uC791","Start training","\u7DF4\u7FD2\u958B\u59CB","Practicar","Treinar","S'entra\xEEner"],["\uACC4\uC18D\uD558\uAE30","Continue","\u7D9A\u3051\u308B","Continuar","Continuar","Continuer"],["\uC774\uC5B4\uD558\uAE30","Resume","\u518D\u958B","Reanudar","Retomar","Reprendre"],["\uB2E4\uC2DC \uB3C4\uC804","Try again","\u518D\u6311\u6226","Reintentar","Tentar de novo","R\xE9essayer"],["\uB2E4\uC2DC \uB6F0\uAE30","Jump again","\u3082\u3046\u4E00\u5EA6","Volver a saltar","Saltar de novo","Ressauter"],["\uB2E4\uC2DC \uD50C\uB808\uC774","Play again","\u3082\u3046\u4E00\u5EA6\u904A\u3076","Jugar de nuevo","Jogar de novo","Rejouer"],["\uBAA9\uD45C","Goal","\u76EE\u6A19","Meta","Meta","But"],["\uACBD\uCC30","Police","\u8B66\u5BDF","Polic\xEDa","Pol\xEDcia","Police"],["\uC801","Rival","\u6575","Rival","Rival","Ennemi"],["\uB9E8\uD640","Hatch","\u30DE\u30F3\u30DB\u30FC\u30EB","Tapa","Bueiro","Trappe"],["\uC625\uC0C1 \uC704 \uCD94\uACA9\uC790","Rooftop pursuers","\u5C4B\u4E0A\u306E\u8FFD\u624B","Rivales arriba","Rivais no topo","Rivaux sur le toit"],["\uD30C\uC774\uD504 \uCD9C\uAD6C\uC5D0\uC11C \uBC14\uB77C\uBCF8 \uC625\uC0C1 \uC9C0\uB3C4","Roof at the top of the pipe","\u30D1\u30A4\u30D7\u51FA\u53E3\u306E\u5730\u56F3","Mapa de la azotea","Mapa do telhado","Carte du toit"],["\uC625\uC0C1\uC5D0 \uC801 \uC5C6\uC74C","Roof clear","\u5C4B\u4E0A\u306B\u6575\u306A\u3057","Azotea libre","Topo livre","Toit libre"],["\uC704\uC5D0 ","Above: ","\u5C4B\u4E0A\u306B","Arriba: ","Acima: ","En haut : "],["\uBA85 \xB7 \uC9C4\uC785 \uC2DC 2.5\uCD08 \uBCF4\uD638"," \xB7 2.5s shield on arrival","\u4EBA\u30FB\u5230\u7740\u5F8C2.5\u79D2\u4FDD\u8B77"," \xB7 2,5 s de protecci\xF3n al llegar"," \xB7 2,5 s de prote\xE7\xE3o ao chegar"," \xB7 Protection de 2,5 s \xE0 l'arriv\xE9e"],["\uBA85","","\u4EBA","","",""],["\uB9C8\uC6B0\uC2A4\uB97C \uB4DC\uB798\uADF8\uD574 \uB458\uB7EC\uBCF4\uC138\uC694","Drag to look around","\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u8996\u70B9\u79FB\u52D5","Arrastra para mirar","Arraste para olhar","Glissez pour regarder"],["\uC2DC\uC810 \uAC10\uB3C4","Sensitivity","\u8996\u70B9\u611F\u5EA6","Sensibilidad","Sensibilidade","Sensibilit\xE9"],["\uC800\uC0AC\uC591 \uBAA8\uB4DC \uCF1C\uC9D0","Low graphics on","\u8EFD\u91CF\u30E2\u30FC\u30C9\u6709\u52B9","Gr\xE1ficos bajos","Gr\xE1ficos baixos","Mode l\xE9ger activ\xE9"],["\uC800\uC0AC\uC591 \uBAA8\uB4DC \uAEBC\uC9D0","Low graphics off","\u8EFD\u91CF\u30E2\u30FC\u30C9\u7121\u52B9","Gr\xE1ficos normales","Gr\xE1ficos normais","Mode l\xE9ger d\xE9sactiv\xE9"],["WASD\uB85C \uC774\uB3D9\uD558\uACE0 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBCF4\uC138\uC694","Move with WASD and look around with the mouse","WASD \u3067\u79FB\u52D5\u3057\u3001\u30DE\u30A6\u30B9\u3067\u5468\u308A\u3092\u898B\u3088\u3046","Mu\xE9vete con WASD y mira con el rat\xF3n","Use WASD para andar e o mouse para olhar","D\xE9placez-vous avec WASD et regardez avec la souris"],["Shift\uB97C \uB204\uB978 \uCC44 \uC9C8\uC8FC\uD558\uC138\uC694","Hold Shift to sprint","Shift \u9577\u62BC\u3057\u3067\u30C0\u30C3\u30B7\u30E5","Mant\xE9n Shift para correr","Segure Shift para correr","Maintenez Shift pour sprinter"],["\uB2EC\uB9AC\uBA74\uC11C F\uB85C \uC2AC\uB77C\uC774\uB4DC\uD558\uC138\uC694","Press F while sprinting to slide","\u8D70\u308A\u306A\u304C\u3089 F \u3067\u30B9\u30E9\u30A4\u30C9","Pulsa F al correr para deslizarte","Pressione F correndo para deslizar","En pleine course, appuyez sur F pour glisser"],["Space\uB85C \uC810\uD504\uD558\uC138\uC694","Press Space to jump","Space \u3067\u30B8\u30E3\u30F3\u30D7","Salta con Espacio","Pule com Espa\xE7o","Sautez avec Espace"],["\uC55E\uC758 \uCD94\uACA9\uC790\uC5D0\uAC8C \uC811\uADFC\uD558\uC138\uC694","Approach the pursuer ahead","\u524D\u306E\u8FFD\u624B\u306B\u8FD1\u3065\u3053\u3046","Ac\xE9rcate al perseguidor","Aproxime-se do perseguidor","Approchez du poursuivant"],["Space\uB97C \uB20C\uB7EC \uBFCC\uB9AC\uCE58\uACE0 \uC77C\uC5B4\uB098\uC138\uC694","Press Space to break free and stand up","Space \u3067\u632F\u308A\u307B\u3069\u3044\u3066\u7ACB\u3061\u4E0A\u304C\u308D\u3046","Pulsa Espacio para soltarte y levantarte","Pressione Espa\xE7o para escapar e levantar","Appuyez sur Espace pour vous d\xE9gager et vous relever"],["\uBC14\uB2E5\uC758 \uB9E8\uD640 \uC704\uC5D0\uC11C Q\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694","Stand on the manhole and press Q to enter","\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u4E0A\u3067 Q \u3092\u62BC\u3057\u3066\u5165\u308D\u3046","Pulsa Q sobre la tapa para bajar","Pressione Q sobre o bueiro para descer","Sur la plaque d'\xE9gout, appuyez sur Q pour descendre"],["\uD1B5\uB85C \uC606 \uD30C\uB780 \uBCBD\uAC10 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694","Enter the blue recess beside the tunnel","\u901A\u8DEF\u8107\u306E\u9752\u3044\u304F\u307C\u307F\u306B\u5165\u308D\u3046","Entra en el hueco azul del t\xFAnel","Entre no recuo azul ao lado do t\xFAnel","Entrez dans le renfoncement bleu du tunnel"],["\uBCBD\uAC10 \uC548\uC5D0\uC11C Z\uB97C 2.5\uCD08\uAC04 \uB204\uB974\uC138\uC694","Hold Z in the recess for 2.5s","\u304F\u307C\u307F\u306E\u4E2D\u3067 Z \u30922.5\u79D2\u9577\u62BC\u3057","Mant\xE9n Z en el hueco durante 2,5 s","Segure Z no recuo por 2,5 s","Maintenez Z dans la niche pendant 2,5 s"],["\uB2E4\uC74C \uC0AC\uB2E4\uB9AC\uAE4C\uC9C0 \uC774\uB3D9\uD574 Q\uB85C \uB098\uC624\uC138\uC694","Go to the next ladder and press Q to exit","\u6B21\u306E\u306F\u3057\u3054\u3067 Q \u3092\u62BC\u3057\u3066\u51FA\u3088\u3046","Ve a la siguiente escalera y sal con Q","V\xE1 at\xE9 a pr\xF3xima escada e saia com Q","Allez \xE0 l'\xE9chelle suivante et sortez avec Q"],["\uC21C\uCC30\uCC28 \uC606\uC5D0\uC11C Q\uB85C \uD0D1\uC2B9\uD558\uC138\uC694","Press Q beside the police car to get in","\u30D1\u30C8\u30AB\u30FC\u306E\u6A2A\u3067 Q \u3092\u62BC\u3057\u3066\u4E57\u308D\u3046","Pulsa Q junto al coche patrulla para subir","Pressione Q perto da viatura para entrar","Appuyez sur Q pr\xE8s de la voiture de police pour monter"],["W\uB85C 30m \uC774\uC0C1 \uC8FC\uD589\uD558\uC138\uC694\u3000A / D \uC870\uD5A5 \xB7 Space \uC81C\uB3D9","Drive 30 m with W \xB7 A / D steer \xB7 Space brakes","W \u306730m\u8D70\u884C\u30FBA / D \u30CF\u30F3\u30C9\u30EB\u30FBSpace \u30D6\u30EC\u30FC\u30AD","Conduce 30 m con W \xB7 A / D gira \xB7 Espacio frena","Dirija 30 m com W \xB7 A / D vira \xB7 Espa\xE7o freia","Parcourez 30 m avec W \xB7 A / D direction \xB7 Espace frein"],["Space\uB85C \uBA48\uCD98 \uB4A4 Q\uB85C \uD558\uCC28\uD558\uC138\uC694","Brake with Space and press Q to get out","Space \u3067\u6B62\u307E\u308A Q \u3067\u964D\u308A\u3088\u3046","Frena con Espacio y baja con Q","Freie com Espa\xE7o e saia com Q","Freinez avec Espace et sortez avec Q"],["\uB178\uB780 \uD30C\uC774\uD504\uC5D0 \uB2E4\uAC00\uAC00 E\uB97C \uAE38\uAC8C \uB204\uB974\uC138\uC694","Approach the yellow pipe and hold E","\u9EC4\u8272\u3044\u30D1\u30A4\u30D7\u306B\u8FD1\u3065\u3044\u3066 E \u3092\u9577\u62BC\u3057","Ac\xE9rcate al tubo amarillo y mant\xE9n E","Aproxime-se do cano amarelo e segure E","Approchez du tuyau jaune et maintenez E"],["W\uB97C \uB20C\uB7EC \uC625\uC0C1\uAE4C\uC9C0 \uC62C\uB77C\uAC00\uC138\uC694\u3000Shift \uAC00\uC18D","Hold W to climb to the roof \xB7 Shift to speed up","W \u3067\u5C4B\u4E0A\u307E\u3067\u767B\u308D\u3046\u30FBShift \u3067\u52A0\u901F","Sube al tejado con W \xB7 Shift para acelerar","Suba at\xE9 o telhado com W \xB7 Shift para acelerar","Montez sur le toit avec W \xB7 Shift pour acc\xE9l\xE9rer"],["\uAC00\uC7A5\uC790\uB9AC\uC5D0\uC11C \uC810\uD504\uD55C \uB4A4 B\uB85C \uB099\uD558\uC0B0\uC744 \uD3BC\uCE58\uC138\uC694","Jump off the edge and press B to open your parachute","\u7AEF\u304B\u3089\u30B8\u30E3\u30F3\u30D7\u3057 B \u3067\u30D1\u30E9\u30B7\u30E5\u30FC\u30C8\u3092\u958B\u3053\u3046","Salta desde el borde y abre el paraca\xEDdas con B","Pule da borda e abra o paraquedas com B","Sautez du bord et ouvrez le parachute avec B"],["\uB099\uD558\uC0B0 \uC804\uAC1C \uC644\uB8CC","Parachute open","\u958B\u5098\u5B8C\u4E86","Paraca\xEDdas abierto","Paraquedas aberto","Parachute ouvert"],["\uD6C8\uB828\uB85C","Training route","\u7DF4\u7FD2\u30B3\u30FC\u30B9","Circuito","Pista","Parcours"],["\uCD94\uACA9\uC790","Pursuer","\u8FFD\u624B","Perseguidor","Perseguidor","Poursuivant"],["\uC740\uC2E0\uCC98","Hiding spot","\u96A0\u308C\u5834\u6240","Escondite","Esconderijo","Cachette"],["\uC0AC\uB2E4\uB9AC","Ladder","\u306F\u3057\u3054","Escalera","Escada","\xC9chelle"],["\uC21C\uCC30\uCC28","Police car","\u30D1\u30C8\u30AB\u30FC","Patrulla","Viatura","Voiture de police"],["\uC815\uCC28 \uC9C0\uC810","Stop here","\u505C\u6B62\u4F4D\u7F6E","Parada","Parada","Arr\xEAt"],["\uD30C\uC774\uD504","Pipe","\u30D1\u30A4\u30D7","Tubo","Cano","Tuyau"],["\uB099\uD558\uC0B0","Parachute","\u30D1\u30E9\u30B7\u30E5\u30FC\u30C8","Paraca\xEDdas","Paraquedas","Parachute"],["\uB3D9\uCABD \uD14C\uB77C\uC2A4","East terrace","\u6771\u30C6\u30E9\u30B9","Terraza este","Terra\xE7o leste","Terrasse est"],["\uB3D9\uCABD \uC625\uC0C1","East roof","\u6771\u306E\u5C4B\u4E0A","Azotea este","Telhado leste","Toit est"],["\uBCF4\uC548 \uCF00\uC774\uC2A4","Secure case","\u4FDD\u7BA1\u30B1\u30FC\u30B9","Malet\xEDn de seguridad","Maleta de seguran\xE7a","Mallette s\xE9curis\xE9e"],["\uB0A8\uCABD \uAD50\uCC28\uB85C","South junction","\u5357\u4EA4\u5DEE\u70B9","Cruce sur","Cruzamento sul","Carrefour sud"],["\uC11C\uC548 \uC628\uC2E4","West greenhouse","\u897F\u306E\u6E29\u5BA4","Invernadero oeste","Estufa oeste","Serre ouest"],["\uC628\uC2E4 \uC625\uC0C1","Greenhouse roof","\u6E29\u5BA4\u5C4B\u4E0A","Techo del invernadero","Telhado da estufa","Toit de la serre"],["\uC720\uB9AC \uC9C0\uBD95","Glass roof","\u30AC\u30E9\u30B9\u5C4B\u6839","Techo de cristal","Telhado de vidro","Verri\xE8re"],["\uB0A8\uCABD \uD14C\uB77C\uC2A4","South terrace","\u5357\u30C6\u30E9\u30B9","Terraza sur","Terra\xE7o sul","Terrasse sud"],["\uC804\uD30C \uC1A1\uC2E0\uAE30","Transmitter","\u9001\u4FE1\u6A5F","Transmisor","Transmissor","\xC9metteur"],["\uC720\uB3C4\uD0D1 \uB0A8\uCE21","Tower south side","\u30BF\u30EF\u30FC\u5357\u5074","Lado sur de la torre","Sul da torre","Tour c\xF4t\xE9 sud"],["\uBB34\uC804\uAE30","Radio","\u7121\u7DDA\u6A5F","Radio","R\xE1dio","Radio"],["\uD5EC\uB9AC\uD328\uB4DC","Helipad","\u30D8\u30EA\u30DD\u30FC\u30C8","Helipuerto","Heliponto","H\xE9liport"],["\uBD81\uCABD \uC804\uD658","Turn north","\u5317\u3078\u66F2\u304C\u308B","Gira al norte","Vire ao norte","Tournez au nord"],["\uC11C\uCABD \uC804\uD658","Turn west","\u897F\u3078\u66F2\u304C\u308B","Gira al oeste","Vire a oeste","Tournez \xE0 l'ouest"],["\uC625\uC0C1 \uCD94\uACA9","Rooftop chase","\u5C4B\u4E0A\u30C1\u30A7\u30A4\u30B9","Persecuci\xF3n en los tejados","Fuga pelos telhados","Course sur les toits"],["\uC5F0\uACB0 \uC911","Connecting","\u63A5\u7D9A\u4E2D","Conectando","Conectando","Connexion"],["\uC218\uC2E0 \uBD88\uAC00","Signal lost","\u570F\u5916","Sin se\xF1al","Sem sinal","Sans signal"],["\uC800\uC7A5 \uBD88\uAC00","Cannot save","\u4FDD\u5B58\u4E0D\u53EF","No se puede guardar","N\xE3o foi poss\xEDvel salvar","Sauvegarde impossible"],["\uAC19\uC740 \uB192\uC774","Same level","\u540C\u3058\u9AD8\u3055","Mismo nivel","Mesmo n\xEDvel","M\xEAme niveau"],["\uC704\uB85C","Up","\u4E0A","Arriba","Acima","En haut"],["\uC544\uB798\uB85C","Down","\u4E0B","Abajo","Abaixo","En bas"],["F \uC2AC\uB77C\uC774\uB4DC \xB7 Space \uB3C4\uC57D","F slide \xB7 Space jump","F \u30B9\u30E9\u30A4\u30C9\u30FBSpace \u30B8\u30E3\u30F3\u30D7","F deslizar \xB7 Espacio saltar","F deslizar \xB7 Espa\xE7o pular","F glisser \xB7 Espace sauter"],["\uB3D9\uCABD \uB3C4\uB85C \uC704\uC5D0\uC11C B \uC218\uB3D9 \uC804\uAC1C","B over the east road","\u6771\u306E\u9053\u8DEF\u4E0A\u3067 B","Abre con B sobre la calle este","Use B sobre a rua leste","B au-dessus de la rue est"],["\uC810\uD504 \uD6C4 B \uC218\uB3D9 \uC804\uAC1C","Jump, then press B","\u30B8\u30E3\u30F3\u30D7\u5F8C\u306B B","Salta y pulsa B","Pule e pressione B","Sautez puis appuyez sur B"],["W \uB4F1\uBC18 \xB7 Shift \uAC00\uC18D","W climb \xB7 Shift faster","W \u767B\u308B\u30FBShift \u52A0\u901F","W subir \xB7 Shift acelerar","W subir \xB7 Shift acelerar","W monter \xB7 Shift acc\xE9l\xE9rer"],["\uB0A8\uCABD \uB05D \xB7 E + S\uB85C \uB0B4\uB824\uAC00\uC138\uC694","South edge \xB7 E + S to descend","\u5357\u7AEF\u3067 E + S \u3067\u964D\u308A\u308B","Borde sur \xB7 E + S bajar","Borda sul \xB7 E + S descer","Bord sud \xB7 E + S descendre"],["\uB0A8\uCABD \uB05D\uC5D0\uC11C E + S \uD558\uAC15","South edge \xB7 E + S to descend","\u5357\u7AEF\u3067 E + S \u3067\u964D\u308A\u308B","Borde sur \xB7 E + S bajar","Borda sul \xB7 E + S descer","Bord sud \xB7 E + S descendre"],["\uD30C\uC774\uD504 \xB7 E \uC7A1\uAE30 \u2192 W \uB4F1\uBC18","Pipe \xB7 Hold E then W to climb","\u30D1\u30A4\u30D7\u30FBE \u3067\u3064\u304B\u307F W \u3067\u767B\u308B","Tubo \xB7 E agarrar \u2192 W subir","Cano \xB7 E agarrar \u2192 W subir","Tuyau \xB7 E saisir \u2192 W monter"],["\uAC00\uC7A5\uC790\uB9AC\uC5D0\uC11C Shift + Space","Shift + Space at the edge","\u7AEF\u3067 Shift + Space","Shift + Espacio en el borde","Shift + Espa\xE7o na borda","Shift + Espace au bord"],["\uC8FC\uD669 \uCC3D \xB7 Shift\uB85C \uC815\uBA74 \uB3CC\uD30C","Sprint through orange glass with Shift","Shift \u3067\u30AA\u30EC\u30F3\u30B8\u306E\u7A93\u3092\u7A81\u7834","Cruza la ventana naranja con Shift","Atravesse o vidro laranja com Shift","Traversez la vitre orange avec Shift"],["\uAC15\uD654\uC720\uB9AC \xB7 \uC8FC\uD669 \uCC3D\uC744 \uCC3E\uC73C\uC138\uC694","Find the orange window","\u30AA\u30EC\u30F3\u30B8\u306E\u7A93\u3092\u63A2\u3059","Busca la ventana naranja","Ache a janela laranja","Trouvez la vitre orange"],["\uCDA9\uB3CC \xB7 \uC5D4\uC9C4 \uD30C\uC190 \xB7 \uB3C4\uBCF4\uB85C \uD0C8\uCD9C\uD558\uC138\uC694","Engine wrecked \xB7 Escape on foot","\u30A8\u30F3\u30B8\u30F3\u7834\u640D\u30FB\u8D70\u3063\u3066\u9003\u3052\u3088\u3046","Motor roto \xB7 Huye a pie","Motor quebrado \xB7 Fuja a p\xE9","Moteur cass\xE9 \xB7 Fuyez \xE0 pied"],["\uD558\uCC28","Get out","\u964D\u8ECA","Bajar","Sair","Sortir"],["\uCD08\uB85D \uC0AC\uB2E4\uB9AC \uC606\uC5D0\uC11C Q","Q at the green ladder","\u7DD1\u306E\u306F\u3057\u3054\u3067 Q","Q junto a la escalera verde","Q na escada verde","Q pr\xE8s de l'\xE9chelle verte"],["\uC9C0\uC0C1 \uBCF5\uADC0","Return to street","\u5730\u4E0A\u3078","Subir a la calle","Voltar \xE0 rua","Retour en surface"],["\uC21C\uCC30\uCC28 \uD0D1\uC2B9","Enter police car","\u30D1\u30C8\u30AB\u30FC\u306B\u4E57\u308B","Sube a la patrulla","Entre na viatura","Montez dans la voiture de police"],["\uCC28\uB7C9 \uCDA9\uACA9 \xB7 \uB0B4\uAD6C\uB3C4","Crash \xB7 Durability","\u885D\u7A81\u30FB\u8010\u4E45\u5EA6","Choque \xB7 Resistencia","Batida \xB7 Resist\xEAncia","Choc \xB7 \xC9tat"],["\uC740\uC2E0","Hide","\u96A0\u308C\u308B","Ocultarse","Esconder-se","Se cacher"],["\uB2E4\uB978 \uB9E8\uD640\uB85C \uD0C8\uCD9C","Exit via a different hatch","\u5225\u306E\u30DE\u30F3\u30DB\u30FC\u30EB\u304B\u3089\u51FA\u308B","Sal por otra tapa","Saia por outro bueiro","Sortez par une autre trappe"],["\uB9E8\uD640 \uC9C4\uC785","Enter sewer","\u4E0B\u6C34\u9053\u3078","Bajar al alcantarillado","Entrar no esgoto","Entrer dans les \xE9gouts"],["W/S \uAC00\uAC10\uC18D \xB7 A/D \uC870\uD5A5 \xB7 Space \uC81C\uB3D9 \xB7 Q \uD558\uCC28","W/S speed \xB7 A/D steer \xB7 Space brake \xB7 Q exit","W/S \u901F\u5EA6\u30FBA/D \u65B9\u5411\u30FBSpace \u30D6\u30EC\u30FC\u30AD\u30FBQ \u964D\u8ECA","W/S velocidad \xB7 A/D girar \xB7 Espacio frenar \xB7 Q salir","W/S velocidade \xB7 A/D virar \xB7 Espa\xE7o frear \xB7 Q sair","W/S vitesse \xB7 A/D direction \xB7 Espace frein \xB7 Q sortir"],["Space \uBFCC\uB9AC\uCE58\uAE30","Space to break free","Space \u3067\u8131\u51FA","Espacio para escapar","Espa\xE7o para escapar","Espace pour se lib\xE9rer"],["\uC870\uC6A9\uD788 \uC774\uB3D9","Sneak","\u5FCD\u3073\u6B69\u304D","Sigilo","Furtividade","Marche furtive"],["\uBC30\uC218\uB85C \uC9C4\uC785","Inside the sewer","\u4E0B\u6C34\u9053\u306B\u5165\u3063\u305F","En las alcantarillas","No esgoto","Dans les \xE9gouts"],["\uBD99\uC7A1\uD78C \uC190\uC744 \uBFCC\uB9AC\uCCE4\uC2B5\uB2C8\uB2E4 \xB7 \uC774\uB3D9\uD558\uC138\uC694","You broke free \xB7 Run!","\u632F\u308A\u307B\u3069\u3044\u305F\u30FB\u8D70\u308C\uFF01","Te has soltado \xB7 \xA1Corre!","Voc\xEA escapou \xB7 Corra!","Vous \xEAtes libre \xB7 Courez !"],["\uD558\uC218\uB3C4 \uC218\uC0C9\uB300\uC5D0 \uCCB4\uD3EC\uB428","Caught in the sewer","\u4E0B\u6C34\u9053\u3067\u902E\u6355\u3055\u308C\u305F","Capturado bajo tierra","Capturado no esgoto","Capture dans les \xE9gouts"],["\uCD94\uB77D \uC0AC\uACE0","Fall reported","\u8EE2\u843D\u4E8B\u6545","Ca\xEDda detectada","Queda detectada","Chute signal\xE9e"],["\uC778\uBA85 \uC0AC\uACE0","Pedestrian hit","\u4EBA\u8EAB\u4E8B\u6545","Atropello","Atropelamento","Pi\xE9ton heurt\xE9"],["\uC21C\uCC30\uCC28 \uCD9C\uB3D9","Police dispatched","\u30D1\u30C8\u30AB\u30FC\u51FA\u52D5","Polic\xEDa en camino","Pol\xEDcia a caminho","Police en route"],["\uB300 \uAE34\uAE09 \uCD9C\uB3D9"," dispatched","\u53F0\u51FA\u52D5"," en camino"," a caminho"," en route"],["\uACBD\uCC30 \uCD94\uACA9 \uC911","Police in pursuit","\u8B66\u5BDF\u304C\u8FFD\u8DE1\u4E2D","La polic\xEDa te persigue","Pol\xEDcia na sua cola","Police \xE0 vos trousses"],["\uCC28\uB7C9 \uCDA9\uB3CC","Hit by a car","\u8ECA\u3068\u885D\u7A81","Atropello","Atropelamento","Collision"],["\uC2DC\uBBFC\uACFC \uCDA9\uB3CC \xB7 \uAD6C\uB974\uAE30","Collision \xB7 Roll","\u63A5\u89E6\u30FB\u53D7\u3051\u8EAB","Choque \xB7 Rueda","Colis\xE3o \xB7 Role","Collision \xB7 Roulade"],["\uADE0\uD615 \uC783\uC74C","Off balance","\u30D0\u30E9\u30F3\u30B9\u3092\u5D29\u3057\u305F","Desequilibrio","Desequil\xEDbrio","D\xE9s\xE9quilibre"],["\uB4F1\uBC18 \uC131\uACF5","Climb complete","\u767B\u9802","Ascenso completado","Subida conclu\xEDda","Ascension r\xE9ussie"],["\uC0C8 \uC625\uC0C1","New roof","\u65B0\u305F\u306A\u5C4B\u4E0A","Nueva azotea","Novo telhado","Nouveau toit"],["\uB099\uD558\uC0B0 \uC7A5\uCC29","Parachute equipped","\u30D1\u30E9\u30B7\u30E5\u30FC\u30C8\u88C5\u7740","Paraca\xEDdas equipado","Paraquedas equipado","Parachute \xE9quip\xE9"],["\uC138 \uBC88\uC9F8 \uCCB4\uD3EC","Third arrest","3\u56DE\u76EE\u306E\u902E\u6355","Tercer arresto","Terceira pris\xE3o","Troisi\xE8me arrestation"],["\uACBD\uCC30\uC5D0 \uCCB4\uD3EC\uB428","Arrested","\u902E\u6355\u3055\u308C\u305F","Arrestado","Preso","Arrestation"],["\uB118\uC5B4\uC9C4 \uB4A4 \uCD94\uACA9\uC790\uC5D0\uAC8C \uBD99\uC7A1\uD798","Caught after falling","\u8EE2\u5012\u3057\u3066\u6355\u307E\u3063\u305F","Te atraparon al caer","Pego ap\xF3s cair","Capture apr\xE8s une chute"],["\uCD94\uB77D","Fatal fall","\u8EE2\u843D","Ca\xEDda mortal","Queda fatal","Chute mortelle"],["\uCD94\uACA9","Chase","\u8FFD\u8DE1","Persecuci\xF3n","Persegui\xE7\xE3o","Poursuite"],["\uD6C4\uC9C4","Reverse","\u5F8C\u9000","Atr\xE1s","R\xE9","Recul"],["\uC8FC\uD589","Drive","\u8D70\u884C","Marcha","Marcha","Conduite"],["\uB0B4\uAD6C\uB3C4","Durability","\u8010\u4E45\u5EA6","Resistencia","Resist\xEAncia","\xC9tat"],["\uD558\uC218\uB3C4","Sewer","\u4E0B\u6C34\u9053","Alcantarillas","Esgoto","\xC9gouts"],["\uBC1C\uC18C\uB9AC","Noise","\u8DB3\u97F3","Ruido","Ru\xEDdo","Bruit"],["\uCCB4\uD3EC","Arrests","\u902E\u6355","Arrestos","Pris\xF5es","Arrestations"],["\uBD99\uC7A1\uD788\uB294 \uC911","Being grabbed","\u6355\u307E\u308B\uFF01","Te atrapan","Agarrado","On vous attrape"],["\uC77C\uC5B4\uB098\uB294 \uC911","Getting up","\u8D77\u304D\u4E0A\u304C\u308B","Levant\xE1ndote","Levantando","Vous vous relevez"],["\uD53C\uACA9","Knocked down","\u8EE2\u5012","Derribado","No ch\xE3o","\xC0 terre"],["\uC625\uC0C1 \uC9C4\uC785","Pulling up","\u5C4B\u4E0A\u306B\u4E0A\u304C\u308B","Subiendo","Subindo","Sur le toit"],["\uC7A1\uB294 \uC911","Grabbing","\u3064\u304B\u3080","Agarrando","Agarrando","Prise"],["\uB0A8\uC740 \uB192\uC774","Left to climb","\u6B8B\u308A","Por subir","Falta subir","Reste \xE0 monter"],["\uBCF4\uD638","Shield","\u4FDD\u8B77","Protecci\xF3n","Prote\xE7\xE3o","Protection"],["\uD65C\uACF5","Gliding","\u6ED1\u7A7A","Planeando","Planando","Vol plan\xE9"],["\uC2AC\uB77C\uC774\uB4DC","Slide","\u30B9\u30E9\u30A4\u30C9","Deslizar","Deslizar","Glissade"],["\uB099\uBC95","Roll","\u53D7\u3051\u8EAB","Rodar","Rolar","Roulade"],["\uBCBD\uCC28\uAE30","Wall kick","\u58C1\u8E74\u308A","Salto de pared","Salto na parede","Saut mural"],["\uC77C\uC5B4\uB098\uAE30","Get up","\u8D77\u304D\u4E0A\u304C\u308B","Levantarse","Levantar","Se relever"],["\uB4F1\uBC18","Climb","\u767B\u308B","Subir","Subir","Monter"],["\uB193\uAE30","Release","\u96E2\u3059","Soltar","Soltar","L\xE2cher"],["\uC7A1\uAE30","Grab","\u3064\u304B\u3080","Agarrar","Agarrar","Saisir"],["\uC790\uC720\uB099\uD558","Free fall","\u81EA\u7531\u843D\u4E0B","Ca\xEDda libre","Queda livre","Chute libre"],["\uD328\uB7EC\uAE00\uB77C\uC774\uB354","Paraglider","\u30D1\u30E9\u30B0\u30E9\u30A4\u30C0\u30FC","Parapente","Parapente","Parapente"],["\uC81C\uD2B8\uD329","Jetpack","\u30B8\u30A7\u30C3\u30C8\u30D1\u30C3\u30AF","Jetpack","Jetpack","Jetpack"],["\uACE0\uB3C4 200m\uBD80\uD130 \uD3BC\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4","Deploy at 200 m or lower","\u9AD8\u5EA6200m\u4EE5\u4E0B\u3067\u958B\u5098\u3067\u304D\u307E\u3059","Abre a 200 m o menos","Abra a 200 m ou menos","Ouvrez \xE0 200 m ou moins"],["\uC0AC\uB9DD","Dead","\u6B7B\u4EA1","Fin","Fim","Fin"],["\uBC29\uBB38 \uC625\uC0C1","Roofs visited","\u8A2A\u308C\u305F\u5C4B\u4E0A","Azoteas","Telhados","Toits visit\xE9s"],["\uC0DD\uC874","Survived","\u751F\u5B58","Tiempo","Tempo","Survie"],["\uAC1C","","\u304B\u6240","","",""],["\uD68C","","\u56DE","","",""],["\uBD84"," min","\u5206"," min"," min"," min"],["\uCD08"," s","\u79D2"," s"," s"," s"],["\uCDA9\uACA9\uC73C\uB85C \uC911\uC0C1 \xB7 200m\uC5D0\uC11C E\uB97C \uB204\uB974\uC138\uC694.","Hard impact \xB7 Press E at 200 m.","\u6FC0\u7A81\u30FB\u9AD8\u5EA6200m\u3067 E","Impacto fuerte \xB7 Pulsa E a 200 m.","Impacto forte \xB7 Pressione E a 200 m.","Choc violent \xB7 Appuyez sur E \xE0 200 m."],["\uC625\uC0C1\uC5D0 \uC548\uC804\uD558\uAC8C \uCC29\uB959\uD588\uC2B5\uB2C8\uB2E4.","Landed safely on a roof.","\u5C4B\u4E0A\u306B\u7740\u5730\u6210\u529F\u3002","Aterrizaje seguro en la azotea.","Pouso seguro no telhado.","Atterrissage r\xE9ussi sur le toit."],["\uCC29\uB959 \uC9C0\uC810 \uB3C4\uCC29 \xB7 \uC911\uC2EC\uC5D0\uC11C","On target \xB7 Distance from center","\u7740\u5730\u6210\u529F\u30FB\u4E2D\u5FC3\u304B\u3089","En la zona \xB7 Distancia al centro","Na zona \xB7 Dist\xE2ncia do centro","Dans la zone \xB7 Distance au centre"],["\uCC29\uB959 \uC9C0\uC810 \uBC16 \xB7 \uC911\uC2EC\uC5D0\uC11C","Off target \xB7 Distance from center","\u7BC4\u56F2\u5916\u30FB\u4E2D\u5FC3\u304B\u3089","Fuera de zona \xB7 Distancia al centro","Fora da zona \xB7 Dist\xE2ncia do centro","Hors zone \xB7 Distance au centre"],["\uB9C1\uC744 \uB193\uCCE4\uC2B5\uB2C8\uB2E4","Missed ring","\u30EA\u30F3\u30B0\u3092\u9003\u3057\u305F","Aro perdido","Argola perdida","Anneau manqu\xE9"],["\uD1B5\uACFC","Through","\u901A\u904E","Acierto","Acerto","R\xE9ussi"],["\uCD5C\uACE0","Peak","\u6700\u9AD8","M\xE1x.","M\xE1x.","Max."],["\uC790\uC720 \uC5F0\uC2B5","Free practice","\u81EA\u7531\u7DF4\u7FD2","Pr\xE1ctica libre","Treino livre","Entra\xEEnement libre"],["\uB204\uC801 \uB099\uD558","Total fall","\u7D2F\u8A08\u843D\u4E0B","Ca\xEDda total","Queda total","Chute totale"],["\uB9C1","Rings","\u30EA\u30F3\u30B0","Aros","Argolas","Anneaux"],["SPACE \uC0C1\uC2B9\u3000 SHIFT \uD558\uAC15\u3000 WASD \uBE44\uD589\u3000 Q \uD574\uC81C","Space up \xB7 Shift down \xB7 WASD fly \xB7 Q detach","Space \u4E0A\u6607\u30FBShift \u4E0B\u964D\u30FBWASD \u98DB\u884C\u30FBQ \u89E3\u9664","Espacio subir \xB7 Shift bajar \xB7 WASD volar \xB7 Q soltar","Espa\xE7o subir \xB7 Shift descer \xB7 WASD voar \xB7 Q soltar","Espace monter \xB7 Shift descendre \xB7 WASD voler \xB7 Q l\xE2cher"],["\uB9C8\uC6B0\uC2A4 \uC120\uD68C\u3000 W \uAC00\uC18D\u3000 S \uAC10\uC18D\u3000 Q \uD574\uC81C","Mouse to turn \xB7 W accelerate \xB7 S brake \xB7 Q detach","\u30DE\u30A6\u30B9\u65CB\u56DE\u30FBW \u52A0\u901F\u30FBS \u6E1B\u901F\u30FBQ \u89E3\u9664","Rat\xF3n girar \xB7 W acelerar \xB7 S frenar \xB7 Q soltar","Mouse virar \xB7 W acelerar \xB7 S frear \xB7 Q soltar","Souris tourner \xB7 W acc\xE9l\xE9rer \xB7 S freiner \xB7 Q l\xE2cher"],["WASD \uC774\uB3D9\u3000 SHIFT \uBE60\uB978 \uD558\uAC15\u3000 Q \uD574\uC81C","WASD steer \xB7 Shift descend faster \xB7 Q detach","WASD \u79FB\u52D5\u30FBShift \u6025\u964D\u4E0B\u30FBQ \u89E3\u9664","WASD dirigir \xB7 Shift bajar r\xE1pido \xB7 Q soltar","WASD mover \xB7 Shift descer r\xE1pido \xB7 Q soltar","WASD diriger \xB7 Shift descendre vite \xB7 Q l\xE2cher"],["\uBA54\uB274","Menu","\u30E1\u30CB\u30E5\u30FC","Men\xFA","Menu","Menu"],["\uCC29\uB959 \uC911\uC2EC\uAE4C\uC9C0","Target distance","\u7740\u5730\u70B9\u307E\u3067","Distancia al centro","Dist\xE2ncia at\xE9 o alvo","Distance \xE0 la cible"],["\uB099\uD558\uC0B0 \uC804\uAC1C \uAC00\uB2A5","Ready to deploy","\u958B\u5098\u53EF\u80FD","Puedes abrir el paraca\xEDdas","Pode abrir o paraquedas","Ouverture possible"],["\uB099\uD558\uC0B0 \uC804\uAC1C","Open parachute","\u958B\u5098","Abrir paraca\xEDdas","Abrir paraquedas","Ouvrir le parachute"],["\uB099\uD558\uC0B0 \uC900\uBE44","Prepare parachute","\u958B\u5098\u6E96\u5099","Prepara el paraca\xEDdas","Prepare o paraquedas","Pr\xE9parez le parachute"],["\uB2E4\uC74C \uB9C1\uAE4C\uC9C0","Next ring","\u6B21\u306E\u30EA\u30F3\u30B0","Siguiente aro","Pr\xF3xima argola","Anneau suivant"],["\uCC29\uB959 \uC9C0\uC810 \uC870\uC900","Aim for the target","\u7740\u5730\u70B9\u3092\u72D9\u3046","Apunta a la meta","Mire no alvo","Visez la cible"],["\uBE60\uB978 \uD558\uAC15","Fast descent","\u6025\u964D\u4E0B","Descenso r\xE1pido","Descida r\xE1pida","Descente rapide"],["\uCC29\uB959 \uC900\uBE44  \xB7  \uC790\uB3D9 \uAC10\uC18D","Landing \xB7 Auto brake","\u7740\u5730\u6E96\u5099\u30FB\u81EA\u52D5\u6E1B\u901F","Aterrizaje \xB7 Freno autom\xE1tico","Pouso \xB7 Freio autom\xE1tico","Atterrissage \xB7 Freinage automatique"],["\uACE0\uB3C4 200m \uC774\uD558\uC5D0\uC11C E","At 200 m or lower, press E","\u9AD8\u5EA6200m\u4EE5\u4E0B\u3067 E","A 200 m o menos pulsa E","A 200 m ou menos pressione E","\xC0 200 m ou moins, appuyez sur E"],["\uB9C8\uC6B0\uC2A4 \uC2DC\uC120\u3000 C \uC544\uB798 \uBCF4\uAE30\u3000 SPACE \uD5C8\uC6B0\uC801\uB300\uAE30\u3000 SHIFT \uAE09\uAC15\uD558","Mouse look \xB7 C look down \xB7 Space flail \xB7 Shift dive","\u30DE\u30A6\u30B9\u8996\u70B9\u30FBC \u4E0B\u3092\u898B\u308B\u30FBSpace \u3082\u304C\u304F\u30FBShift \u6025\u964D\u4E0B","Rat\xF3n mirar \xB7 C mirar abajo \xB7 Espacio agitar brazos \xB7 Shift picado","Mouse olhar \xB7 C olhar para baixo \xB7 Espa\xE7o agitar bra\xE7os \xB7 Shift mergulhar","Souris regarder \xB7 C regarder en bas \xB7 Espace gesticuler \xB7 Shift plonger"],["\uC720\uB9AC \uD30C\uC190","Glass shattered","\u30AC\u30E9\u30B9\u7834\u640D","Cristal roto","Vidro quebrado","Vitre bris\xE9e"]]});var Vo=vu((oy,wu)=>{var $p=Mu(),bu=["ko","en","ja","es","pt","fr"];function Su(i){let e=bu.indexOf(i);if(e<=0)return s=>s;let t=new Map($p.map(s=>[s[0],s[e]])),n=new RegExp([...t.keys()].sort((s,r)=>r.length-s.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");return s=>!s||!/[가-힣]/.test(s)?s:t.get(s)??s.replace(n,r=>t.get(r))}var jp=Su(typeof document>"u"?"ko":document.documentElement?.lang);wu.exports={tr:jp,languages:bu,translator:Su}});function mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function Qp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function em(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function tm(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function nm(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function om(i,e){return i+Math.random()*(e-i)}function am(i){return i*(.5-Math.random())}function lm(i){i!==void 0&&(Tu=i);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*Fr}function hm(i){return i*ys}function um(i){return(i&i-1)===0&&i!==0}function fm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),d=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),M=o((n-e)/2);switch(s){case"XYX":i.set(a*d,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*d,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*d,a*l);break;case"XZX":i.set(a*d,c*M,c*m,a*l);break;case"YXY":i.set(c*m,a*d,c*M,a*l);break;case"ZYZ":i.set(c*M,c*m,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function er(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Wr("canvas");return i.style.display="block",i}function ir(i){i in Au||(Au[i]=!0,console.warn(i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function mm(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function xc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),d=n.dot(fs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}function Ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Cm(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ai,a),c===null)return null;na.copy(a),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,jo),i.getVertexPosition(c,Qo),i.getVertexPosition(l,ea);let d=Cm(i,e,t,n,jo,Qo,ea,ku);if(d){let f=new Y;Ji.getBarycoord(ku,jo,Qo,ea,f),s&&(d.uv=Ji.getInterpolatedAttribute(s,a,c,l,f,new Ve)),r&&(d.uv1=Ji.getInterpolatedAttribute(r,a,c,l,f,new Ve)),o&&(d.normal=Ji.getInterpolatedAttribute(o,a,c,l,f,new Y),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new Y,materialIndex:0};Ji.getNormal(jo,Qo,ea,p.normal),d.face=p,d.barycoord=f}return d}function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function Rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function aa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Sa,wa,Lc,qu)>n)return;Lc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lc);if(!(l<e.near||l>e.far))return{distance:l,point:qu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Ku(i,e,t,n,s,r,o){let a=Wc.distanceSqToPoint(i);if(a<t){let c=new Y;Wc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function fh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,f){let p=(o-r)/l-(a-r)/(l+d)+(a-o)/d,m=(a-o)/d-(c-o)/(d+f)+(c-a)/f;p*=d,m*=d,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function $u(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Fm(i,e){let t=1-i;return t*t*e}function Bm(i,e){return 2*(1-i)*i*e}function Om(i,e){return i*i*e}function Or(i,e,t,n){return Fm(i,e)+Bm(i,t)+Om(i,n)}function km(i,e){let t=1-i;return t*t*t*e}function Vm(i,e){let t=1-i;return 3*t*t*i*e}function Gm(i,e){return 3*(1-i)*i*i*e}function Hm(i,e){return i*i*i*e}function kr(i,e,t,n,s){return km(i,e)+Vm(i,t)+Gm(i,n)+Hm(i,s)}function ua(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mh(i,e,t,n){let s=e0(n);switch(t){case sh:return i*e;case rl:return i*e/s.components*s.byteLength;case ol:return i*e/s.components*s.byteLength;case oh:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case rh:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Pl:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(i){switch(i){case ai:case eh:return{byteLength:1,components:1};case ur:case th:case fr:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case is:case nl:case li:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var ef,Zc,tf,Jc,nf,pi,Ai,jt,bn,Pi,gs,Kc,$c,jc,sf,$i,rf,of,af,lf,cf,hf,uf,ff,da,pa,df,pf,mf,gf,xf,_f,yf,vf,Mf,qa,Ya,Za,xs,Ja,Ka,$a,ja,uo,bf,Sf,Di,wf,Tf,Ef,Af,Cf,Rf,If,Qc,Ts,Es,Qa,el,fo,si,Ki,ma,vn,Pf,po,ri,tl,ns,ai,eh,th,ur,nl,is,li,fr,il,sl,dr,nh,ih,sh,rh,Wn,nr,pr,rl,ol,oh,al,ll,mo,go,xo,_o,cl,hl,ul,fl,dl,pl,ml,gl,xl,_l,yl,vl,Ml,bl,Sl,wl,Tl,El,Al,Cl,Rl,Il,Pl,Dl,zl,Ll,Ul,Nl,Vr,ga,fa,Oc,kc,Vc,Df,zf,yo,Lf,zi,wt,_s,Gr,vt,ms,Gc,Uf,Nf,Ff,ah,Bf,Of,kf,Vf,Hc,Xn,lh,ii,Hr,Ci,en,Tu,Fr,ys,rt,Ve,Mn,Y,dc,Eu,$e,pc,Au,Cu,Ru,ft,Vs,xa,gm,sr,xm,gc,ln,Lt,_a,fi,Xr,ya,Pn,Mi,ei,Go,Gs,Hs,Ws,Hi,Wi,us,Ir,Ho,Wo,fs,_m,Pr,_c,kn,bi,yc,Xo,Xi,vc,qo,Mc,rr,at,Xs,ti,ym,vm,qi,Yo,Rn,Iu,Pu,cn,qr,Mm,Du,qs,Si,Zo,Dr,bm,Sm,zu,Lu,Uu,Nu,wm,Ys,bc,_t,ni,wi,Sc,Ti,Zs,Js,Fu,wc,Tc,Ec,Ac,Cc,Rc,Ji,Wf,Yi,Jo,Ue,tn,Tm,Vn,qe,Vt,Ko,Em,Gt,Yr,Zr,ct,Am,On,Pc,Ks,In,zr,Yt,Pt,Bu,ds,$o,Ou,jo,Qo,ea,Dc,ta,ku,na,tt,Tt,Fl,Im,Pm,nn,Jr,Zi,Vu,Gu,Kt,$s,js,va,Kr,Ma,dt,Dm,or,vs,Ms,ba,Gn,Qs,Hu,sa,Wu,zm,Lr,Ur,Zt,zc,Lm,Um,ui,ps,Nm,ra,di,ji,Sa,wa,Xu,Nr,oa,Lc,qu,ar,Yu,Zu,$r,Ta,Ju,Wc,la,ca,jr,$t,Qr,eo,Dn,kt,lr,to,Hn,no,Ea,ha,Uc,Nc,Fc,cr,Aa,Ca,Ra,Ia,Pa,io,Da,Wm,so,ro,Ht,bs,Ri,Ii,oo,oi,Qi,lt,za,La,Ss,Ua,Na,Fa,zn,es,Ba,Oa,ka,ao,ts,Va,Ga,Xf,Ha,hr,ws,Bc,ju,Qu,Wa,Xc,lo,co,qc,ho,Xa,dh,qm,ph,Ym,Zm,Jm,Km,$m,jm,Qm,Yc,At,ay,gh=yt(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ef=0,Zc=1,tf=2,Jc=1,nf=2,pi=3,Ai=0,jt=1,bn=2,Pi=0,gs=1,Kc=2,$c=3,jc=4,sf=5,$i=100,rf=101,of=102,af=103,lf=104,cf=200,hf=201,uf=202,ff=203,da=204,pa=205,df=206,pf=207,mf=208,gf=209,xf=210,_f=211,yf=212,vf=213,Mf=214,qa=0,Ya=1,Za=2,xs=3,Ja=4,Ka=5,$a=6,ja=7,uo=0,bf=1,Sf=2,Di=0,wf=1,Tf=2,Ef=3,Af=4,Cf=5,Rf=6,If=7,Qc=300,Ts=301,Es=302,Qa=303,el=304,fo=306,si=1e3,Ki=1001,ma=1002,vn=1003,Pf=1004,po=1005,ri=1006,tl=1007,ns=1008,ai=1009,eh=1010,th=1011,ur=1012,nl=1013,is=1014,li=1015,fr=1016,il=1017,sl=1018,dr=1020,nh=35902,ih=35899,sh=1021,rh=1022,Wn=1023,nr=1026,pr=1027,rl=1028,ol=1029,oh=1030,al=1031,ll=1033,mo=33776,go=33777,xo=33778,_o=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,_l=37810,yl=37811,vl=37812,Ml=37813,bl=37814,Sl=37815,wl=37816,Tl=37817,El=37818,Al=37819,Cl=37820,Rl=37821,Il=36492,Pl=36494,Dl=36495,zl=36283,Ll=36284,Ul=36285,Nl=36286,Vr=2300,ga=2301,fa=2302,Oc=2400,kc=2401,Vc=2402,Df=3200,zf=3201,yo=0,Lf=1,zi="",wt="srgb",_s="srgb-linear",Gr="linear",vt="srgb",ms=7680,Gc=519,Uf=512,Nf=513,Ff=514,ah=515,Bf=516,Of=517,kf=518,Vf=519,Hc=35044,Xn=35048,lh="300 es",ii=2e3,Hr=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,Fr=Math.PI/180,ys=180/Math.PI;rt={DEG2RAD:Fr,RAD2DEG:ys,generateUUID:mr,clamp:st,euclideanModulo:ch,mapLinear:Qp,inverseLerp:em,lerp:Br,damp:tm,pingpong:nm,smoothstep:im,smootherstep:sm,randInt:rm,randFloat:om,randFloatSpread:am,seededRandom:lm,degToRad:cm,radToDeg:hm,isPowerOfTwo:um,ceilPowerOfTwo:fm,floorPowerOfTwo:dm,setQuaternionFromProperEuler:pm,normalize:an,denormalize:er},Ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],f=n[s+3],p=r[o+0],m=r[o+1],M=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=M,e[t+3]=x;return}if(f!==x||c!==p||l!==m||d!==M){let g=1-a,u=c*p+l*m+d*M+f*x,y=u>=0?1:-1,A=1-u*u;if(A>Number.EPSILON){let _=Math.sqrt(A),T=Math.atan2(_,u*y);g=Math.sin(g*T)/_,a=Math.sin(a*T)/_}let v=a*y;if(c=c*g+p*v,l=l*g+m*v,d=d*g+M*v,f=f*g+x*v,g===1-a){let _=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=_,l*=_,d*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],f=r[o],p=r[o+1],m=r[o+2],M=r[o+3];return e[t]=a*M+d*f+c*m-l*p,e[t+1]=c*M+d*p+l*f-a*m,e[t+2]=l*M+d*m+a*p-c*f,e[t+3]=d*M-a*f-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),f=a(r/2),p=c(n/2),m=c(s/2),M=c(r/2);switch(o){case"XYZ":this._x=p*d*f+l*m*M,this._y=l*m*f-p*d*M,this._z=l*d*M+p*m*f,this._w=l*d*f-p*m*M;break;case"YXZ":this._x=p*d*f+l*m*M,this._y=l*m*f-p*d*M,this._z=l*d*M-p*m*f,this._w=l*d*f+p*m*M;break;case"ZXY":this._x=p*d*f-l*m*M,this._y=l*m*f+p*d*M,this._z=l*d*M+p*m*f,this._w=l*d*f-p*m*M;break;case"ZYX":this._x=p*d*f-l*m*M,this._y=l*m*f+p*d*M,this._z=l*d*M-p*m*f,this._w=l*d*f+p*m*M;break;case"YZX":this._x=p*d*f+l*m*M,this._y=l*m*f+p*d*M,this._z=l*d*M-p*m*f,this._w=l*d*f-p*m*M;break;case"XZY":this._x=p*d*f-l*m*M,this._y=l*m*f-p*d*M,this._z=l*d*M+p*m*f,this._w=l*d*f+p*m*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],d=t[6],f=t[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(d-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),d=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*d,this.y=n+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new Y,Eu=new Mn,$e=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],f=n[7],p=n[2],m=n[5],M=n[8],x=s[0],g=s[3],u=s[6],y=s[1],A=s[4],v=s[7],_=s[2],T=s[5],E=s[8];return r[0]=o*x+a*y+c*_,r[3]=o*g+a*A+c*T,r[6]=o*u+a*v+c*E,r[1]=l*x+d*y+f*_,r[4]=l*g+d*A+f*T,r[7]=l*u+d*v+f*E,r[2]=p*x+m*y+M*_,r[5]=p*g+m*A+M*T,r[8]=p*u+m*v+M*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=d*o-a*l,p=a*c-d*r,m=l*r-o*c,M=t*f+n*p+s*m;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/M;return e[0]=f*x,e[1]=(s*l-d*n)*x,e[2]=(a*n-s*o)*x,e[3]=p*x,e[4]=(d*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new $e;Au={};Cu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=mm();xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=Wr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};xm=0,gc=new Y,ln=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=ri,o=ns,a=Wn,c=ai,l=i.DEFAULT_ANISOTROPY,d=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=mr(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Qc;ln.DEFAULT_ANISOTROPY=1;Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],f=c[8],p=c[1],m=c[5],M=c[9],x=c[2],g=c[6],u=c[10];if(Math.abs(d-p)<.01&&Math.abs(f-x)<.01&&Math.abs(M-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+x)<.1&&Math.abs(M+g)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,v=(m+1)/2,_=(u+1)/2,T=(d+p)/4,E=(f+x)/4,C=(M+g)/4;return A>v&&A>_?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=E/n):v>_?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=C/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=E/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-M)*(g-M)+(f-x)*(f-x)+(p-d)*(p-d));return Math.abs(y)<.001&&(y=1),this.x=(g-M)/y,this.y=(f-x)/y,this.z=(p-d)/y,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ya=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Ho.subVectors(this.max,Ir),Gs.subVectors(e.a,Ir),Hs.subVectors(e.b,Ir),Ws.subVectors(e.c,Ir),Hi.subVectors(Hs,Gs),Wi.subVectors(Ws,Hs),us.subVectors(Gs,Ws);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-us.z,us.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,us.z,0,-us.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-us.y,us.x,0];return!xc(t,Gs,Hs,Ws,Ho)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Gs,Hs,Ws,Ho))?!1:(Wo.crossVectors(Hi,Wi),t=[Wo.x,Wo.y,Wo.z],xc(t,Gs,Hs,Ws,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ei=new Y,Go=new Pn,Gs=new Y,Hs=new Y,Ws=new Y,Hi=new Y,Wi=new Y,us=new Y,Ir=new Y,Ho=new Y,Wo=new Y,fs=new Y;_m=new Pn,Pr=new Y,_c=new Y,kn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(_c)),this.expandByPoint(Pr.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bi=new Y,yc=new Y,Xo=new Y,Xi=new Y,vc=new Y,qo=new Y,Mc=new Y,rr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yc.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xo),a=Xi.dot(this.direction),c=-Xi.dot(Xo),l=Xi.lengthSq(),d=Math.abs(1-o*o),f,p,m,M;if(d>0)if(f=o*c-a,p=o*a-c,M=r*d,f>=0)if(p>=-M)if(p<=M){let x=1/d;f*=x,p*=x,m=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+l;else p<=-M?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+l):p<=M?(f=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(Xo,p),m}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){vc.subVectors(t,e),qo.subVectors(n,e),Mc.crossVectors(vc,qo);let o=this.direction.dot(Mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let c=a*this.direction.dot(qo.crossVectors(Xi,qo));if(c<0)return null;let l=a*this.direction.dot(vc.cross(Xi));if(l<0||c+l>o)return null;let d=-a*Xi.dot(Mc);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,c,l,d,f,p,m,M,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,d,f,p,m,M,x,g)}set(e,t,n,s,r,o,a,c,l,d,f,p,m,M,x,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=d,u[10]=f,u[14]=p,u[3]=m,u[7]=M,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*d,m=o*f,M=a*d,x=a*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=m+M*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=M+m*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*d,m=c*f,M=l*d,x=l*f;t[0]=p+x*a,t[4]=M*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=m*a-M,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*d,m=c*f,M=l*d,x=l*f;t[0]=p-x*a,t[4]=-o*f,t[8]=M+m*a,t[1]=m+M*a,t[5]=o*d,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*d,m=o*f,M=a*d,x=a*f;t[0]=c*d,t[4]=M*l-m,t[8]=p*l+x,t[1]=c*f,t[5]=x*l+p,t[9]=m*l-M,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,m=o*l,M=a*c,x=a*l;t[0]=c*d,t[4]=x-p*f,t[8]=M*f+m,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=m*f+M,t[10]=p-x*f}else if(e.order==="XZY"){let p=o*c,m=o*l,M=a*c,x=a*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=p*f+x,t[5]=o*d,t[9]=m*f-M,t[2]=M*f-m,t[6]=a*d,t[10]=x*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,vm)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),qi.crossVectors(n,Rn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),qi.crossVectors(n,Rn)),qi.normalize(),Yo.crossVectors(Rn,qi),s[0]=qi.x,s[4]=Yo.x,s[8]=Rn.x,s[1]=qi.y,s[5]=Yo.y,s[9]=Rn.y,s[2]=qi.z,s[6]=Yo.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],f=n[5],p=n[9],m=n[13],M=n[2],x=n[6],g=n[10],u=n[14],y=n[3],A=n[7],v=n[11],_=n[15],T=s[0],E=s[4],C=s[8],S=s[12],w=s[1],D=s[5],k=s[9],B=s[13],R=s[2],U=s[6],N=s[10],I=s[14],h=s[3],P=s[7],L=s[11],F=s[15];return r[0]=o*T+a*w+c*R+l*h,r[4]=o*E+a*D+c*U+l*P,r[8]=o*C+a*k+c*N+l*L,r[12]=o*S+a*B+c*I+l*F,r[1]=d*T+f*w+p*R+m*h,r[5]=d*E+f*D+p*U+m*P,r[9]=d*C+f*k+p*N+m*L,r[13]=d*S+f*B+p*I+m*F,r[2]=M*T+x*w+g*R+u*h,r[6]=M*E+x*D+g*U+u*P,r[10]=M*C+x*k+g*N+u*L,r[14]=M*S+x*B+g*I+u*F,r[3]=y*T+A*w+v*R+_*h,r[7]=y*E+A*D+v*U+_*P,r[11]=y*C+A*k+v*N+_*L,r[15]=y*S+A*B+v*I+_*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],d=e[2],f=e[6],p=e[10],m=e[14],M=e[3],x=e[7],g=e[11],u=e[15];return M*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*m-n*c*m)+x*(+t*c*m-t*l*p+r*o*p-s*o*m+s*l*d-r*c*d)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*d-n*l*d)+u*(-s*a*d-t*c*f+t*a*p+s*o*f-n*o*p+n*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],d=e[8],f=e[9],p=e[10],m=e[11],M=e[12],x=e[13],g=e[14],u=e[15],y=f*g*l-x*p*l+x*c*m-a*g*m-f*c*u+a*p*u,A=M*p*l-d*g*l-M*c*m+o*g*m+d*c*u-o*p*u,v=d*x*l-M*f*l+M*a*m-o*x*m-d*a*u+o*f*u,_=M*f*c-d*x*c-M*a*p+o*x*p+d*a*g-o*f*g,T=t*y+n*A+s*v+r*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=y*E,e[1]=(x*p*r-f*g*r-x*s*m+n*g*m+f*s*u-n*p*u)*E,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*u+n*c*u)*E,e[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*m-n*c*m)*E,e[4]=A*E,e[5]=(d*g*r-M*p*r+M*s*m-t*g*m-d*s*u+t*p*u)*E,e[6]=(M*c*r-o*g*r-M*s*l+t*g*l+o*s*u-t*c*u)*E,e[7]=(o*p*r-d*c*r+d*s*l-t*p*l-o*s*m+t*c*m)*E,e[8]=v*E,e[9]=(M*f*r-d*x*r-M*n*m+t*x*m+d*n*u-t*f*u)*E,e[10]=(o*x*r-M*a*r+M*n*l-t*x*l-o*n*u+t*a*u)*E,e[11]=(d*a*r-o*f*r-d*n*l+t*f*l+o*n*m-t*a*m)*E,e[12]=_*E,e[13]=(d*x*s-M*f*s+M*n*p-t*x*p-d*n*g+t*f*g)*E,e[14]=(M*a*s-o*x*s-M*n*c+t*x*c+o*n*g-t*a*g)*E,e[15]=(o*f*s-d*a*s+d*n*c-t*f*c-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,d=o+o,f=a+a,p=r*l,m=r*d,M=r*f,x=o*d,g=o*f,u=a*f,y=c*l,A=c*d,v=c*f,_=n.x,T=n.y,E=n.z;return s[0]=(1-(x+u))*_,s[1]=(m+v)*_,s[2]=(M-A)*_,s[3]=0,s[4]=(m-v)*T,s[5]=(1-(p+u))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(M+A)*E,s[9]=(g-y)*E,s[10]=(1-(p+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let l=1/r,d=1/o,f=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=d,ti.elements[5]*=d,ti.elements[6]*=d,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii,c=!1){let l=this.elements,d=2*r/(t-e),f=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),M,x;if(c)M=r/(o-r),x=o*r/(o-r);else if(a===ii)M=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Hr)M=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,c=!1){let l=this.elements,d=2/(t-e),f=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),M,x;if(c)M=1/(o-r),x=o/(o-r);else if(a===ii)M=-2/(o-r),x=-(o+r)/(o-r);else if(a===Hr)M=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=M,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new Y,ti=new at,ym=new Y(0,0,0),vm=new Y(1,1,1),qi=new Y,Yo=new Y,Rn=new Y,Iu=new at,Pu=new Mn,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mm=0,Du=new Y,qs=new Mn,Si=new at,Zo=new Y,Dr=new Y,bm=new Y,Sm=new Mn,zu=new Y(1,0,0),Lu=new Y(0,1,0),Uu=new Y(0,0,1),Nu={type:"added"},wm={type:"removed"},Ys={type:"childadded",child:null},bc={type:"childremoved",child:null},_t=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new cn,n=new Mn,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new $e}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Dr,Zo,this.up):Si.lookAt(Zo,Dr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Si),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),d=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),M=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new Y(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ni=new Y,wi=new Y,Sc=new Y,Ti=new Y,Zs=new Y,Js=new Y,Fu=new Y,wc=new Y,Tc=new Y,Ec=new Y,Ac=new Lt,Cc=new Lt,Rc=new Lt,Ji=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),wi.subVectors(n,t),Sc.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(wi),c=ni.dot(Sc),l=wi.dot(wi),d=wi.dot(Sc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(l*c-a*d)*p,M=(o*d-a*c)*p;return r.set(1-m-M,M,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ac.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ac.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),wi.subVectors(e,t),ni.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ni.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),Js.subVectors(r,n),wc.subVectors(e,n);let c=Zs.dot(wc),l=Js.dot(wc);if(c<=0&&l<=0)return t.copy(n);Tc.subVectors(e,s);let d=Zs.dot(Tc),f=Js.dot(Tc);if(d>=0&&f<=d)return t.copy(s);let p=c*f-d*l;if(p<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Zs,o);Ec.subVectors(e,r);let m=Zs.dot(Ec),M=Js.dot(Ec);if(M>=0&&m<=M)return t.copy(r);let x=m*l-c*M;if(x<=0&&l>=0&&M<=0)return a=l/(l-M),t.copy(n).addScaledVector(Js,a);let g=d*M-m*f;if(g<=0&&f-d>=0&&m-M>=0)return Fu.subVectors(r,s),a=(f-d)/(f-d+(m-M)),t.copy(s).addScaledVector(Fu,a);let u=1/(g+x+p);return o=x*u,a=p*u,t.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Jo={h:0,s:0,l:0};Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=ch(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ft.workingToColorSpace(tn.copy(this),e),Math.round(st(tn.r*255,0,255))*65536+Math.round(st(tn.g*255,0,255))*256+Math.round(st(tn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=wt){ft.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Jo);let n=Br(Yi.h,Jo.h,t),s=Br(Yi.s,Jo.s,t),r=Br(Yi.l,Jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ue;Ue.NAMES=Wf;Tm=0,Vn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=gs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qe=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vt=new Y,Ko=new Ve,Em=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}},Yr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zr=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ct=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=0,On=new at,Pc=new _t,Ks=new Y,In=new Pn,zr=new Pn,Yt=new Y,Pt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(In.min,zr.min),In.expandByPoint(Yt),Yt.addVectors(In.max,zr.max),In.expandByPoint(Yt)):(In.expandByPoint(zr.min),In.expandByPoint(zr.max))}In.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Yt.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(e,l),Yt.add(Ks)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new Y,c[C]=new Y;let l=new Y,d=new Y,f=new Y,p=new Ve,m=new Ve,M=new Ve,x=new Y,g=new Y;function u(C,S,w){l.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),f.fromBufferAttribute(n,w),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,S),M.fromBufferAttribute(r,w),d.sub(l),f.sub(l),m.sub(p),M.sub(p);let D=1/(m.x*M.y-M.x*m.y);isFinite(D)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(f,-m.y).multiplyScalar(D),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(D),a[C].add(x),a[S].add(x),a[w].add(x),c[C].add(g),c[S].add(g),c[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){let w=y[C],D=w.start,k=w.count;for(let B=D,R=D+k;B<R;B+=3)u(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let A=new Y,v=new Y,_=new Y,T=new Y;function E(C){_.fromBufferAttribute(s,C),T.copy(_);let S=a[C];A.copy(S),A.sub(_.multiplyScalar(_.dot(S))).normalize(),v.crossVectors(T,S);let D=v.dot(c[C])<0?-1:1;o.setXYZW(C,A.x,A.y,A.z,D)}for(let C=0,S=y.length;C<S;++C){let w=y[C],D=w.start,k=w.count;for(let B=D,R=D+k;B<R;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,d=new Y,f=new Y;if(e)for(let p=0,m=e.count;p<m;p+=3){let M=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(d),c.add(d),l.add(d),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,d=a.itemSize,f=a.normalized,p=new l.constructor(c.length*d),m=0,M=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*d;for(let u=0;u<d;u++)p[M++]=l[m++]}return new Gt(p,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){let p=l[d],m=e(p,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,p=l.length;f<p;f++){let m=l[f];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],f=r[l];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bu=new at,ds=new rr,$o=new kn,Ou=new Y,jo=new Y,Qo=new Y,ea=new Y,Dc=new Y,ta=new Y,ku=new Y,na=new Y,tt=class extends _t{constructor(e=new Pt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],f=r[c];d!==0&&(Dc.fromBufferAttribute(f,e),o?ta.addScaledVector(Dc,d):ta.addScaledVector(Dc.sub(t),d))}t.add(ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!($o.containsPoint(ds.origin)===!1&&(ds.intersectSphere($o,Ou)===null||ds.origin.distanceToSquared(Ou)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,x=p.length;M<x;M++){let g=p[M],u=o[g.materialIndex],y=Math.max(g.start,m.start),A=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=y,_=A;v<_;v+=3){let T=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=ia(this,u,e,n,l,d,f,T,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let M=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=M,u=x;g<u;g+=3){let y=a.getX(g),A=a.getX(g+1),v=a.getX(g+2);s=ia(this,o,e,n,l,d,f,y,A,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let M=0,x=p.length;M<x;M++){let g=p[M],u=o[g.materialIndex],y=Math.max(g.start,m.start),A=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=y,_=A;v<_;v+=3){let T=v,E=v+1,C=v+2;s=ia(this,u,e,n,l,d,f,T,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let M=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=M,u=x;g<u;g+=3){let y=g,A=g+1,v=g+2;s=ia(this,o,e,n,l,d,f,y,A,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Tt=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],f=[],p=0,m=0;M("z","y","x",-1,-1,n,t,e,o,r,0),M("z","y","x",1,-1,n,t,-e,o,r,1),M("x","z","y",1,1,e,n,t,s,o,2),M("x","z","y",1,-1,e,n,-t,s,o,3),M("x","y","z",1,-1,e,t,n,s,r,4),M("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function M(x,g,u,y,A,v,_,T,E,C,S){let w=v/E,D=_/C,k=v/2,B=_/2,R=T/2,U=E+1,N=C+1,I=0,h=0,P=new Y;for(let L=0;L<N;L++){let F=L*D-B;for(let b=0;b<U;b++){let G=b*w-k;P[x]=G*y,P[g]=F*A,P[u]=R,l.push(P.x,P.y,P.z),P[x]=0,P[g]=0,P[u]=T>0?1:-1,d.push(P.x,P.y,P.z),f.push(b/E),f.push(1-L/C),I+=1}}for(let L=0;L<C;L++)for(let F=0;F<E;F++){let b=p+F+U*L,G=p+F+U*(L+1),ie=p+(F+1)+U*(L+1),J=p+(F+1)+U*L;c.push(b,G,J),c.push(G,ie,J),h+=6}a.addGroup(m,h,S),m+=h,p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Fl={clone:As,merge:sn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new Y,Vu=new Ve,Gu=new Ve,Kt=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Gu),t.subVectors(Gu,Vu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,js=1,va=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt($s,js,e,t);s.layers=this.layers,this.add(s);let r=new Kt($s,js,e,t);r.layers=this.layers,this.add(r);let o=new Kt($s,js,e,t);o.layers=this.layers,this.add(o);let a=new Kt($s,js,e,t);a.layers=this.layers,this.add(a);let c=new Kt($s,js,e,t);c.layers=this.layers,this.add(c);let l=new Kt($s,js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(f,p,m),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Kr=class extends ln{constructor(e=[],t=Ts,n,s,r,o,a,c,l,d){super(e,t,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ma=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tt(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Pi});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===ns&&(t.minFilter=ri),new va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},dt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),u=this._getHandJoint(l,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,M=.005;l.inputState.pinching&&p>m+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ms=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ba=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,c,l=vn,d=vn,f,p){super(null,o,a,c,l,d,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gn=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new at,Hu=new at,sa=[],Wu=new Pn,zm=new at,Lr=new tt,Ur=new kn,Zt=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Wu.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Ur.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Hu.multiplyMatrices(n,Qs),Lr.matrixWorld=Hu,Lr.raycast(e,sa);for(let o=0,a=sa.length;o<a;o++){let c=sa[o];c.instanceId=r,c.object=this,t.push(c)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(s*this.count),s,this.count,rl,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zc=new Y,Lm=new Y,Um=new $e,ui=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zc.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Um.getNormalMatrix(e),s=this.coplanarPoint(zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new kn,Nm=new Ve(.5,.5),ra=new Y,di=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],f=r[5],p=r[6],m=r[7],M=r[8],x=r[9],g=r[10],u=r[11],y=r[12],A=r[13],v=r[14],_=r[15];if(s[0].setComponents(l-o,m-d,u-M,_-y).normalize(),s[1].setComponents(l+o,m+d,u+M,_+y).normalize(),s[2].setComponents(l+a,m+f,u+x,_+A).normalize(),s[3].setComponents(l-a,m-f,u-x,_-A).normalize(),n)s[4].setComponents(c,p,g,v).normalize(),s[5].setComponents(l-c,m-p,u-g,_-v).normalize();else if(s[4].setComponents(l-c,m-p,u-g,_-v).normalize(),t===ii)s[5].setComponents(l+c,m+p,u+g,_+v).normalize();else if(t===Hr)s[5].setComponents(c,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Nm.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ji=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new Y,wa=new Y,Xu=new at,Nr=new rr,oa=new kn,Lc=new Y,qu=new Y,ar=class extends _t{constructor(e=new Pt,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(wa);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;Xu.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let m=Math.max(0,o.start),M=Math.min(d.count,o.start+o.count);for(let x=m,g=M-1;x<g;x+=l){let u=d.getX(x),y=d.getX(x+1),A=aa(this,e,Nr,c,u,y,x);A&&t.push(A)}if(this.isLineLoop){let x=d.getX(M-1),g=d.getX(m),u=aa(this,e,Nr,c,x,g,M-1);u&&t.push(u)}}else{let m=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let x=m,g=M-1;x<g;x+=l){let u=aa(this,e,Nr,c,x,x+1,x);u&&t.push(u)}if(this.isLineLoop){let x=aa(this,e,Nr,c,M-1,m,M-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Yu=new Y,Zu=new Y,$r=class extends ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yu.fromBufferAttribute(t,s),Zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ju=new at,Wc=new rr,la=new kn,ca=new Y,jr=class extends _t{constructor(e=new Pt,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;Ju.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(Ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let M=p,x=m;M<x;M++){let g=l.getX(M);ca.fromBufferAttribute(f,g),Ku(ca,g,c,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let M=p,x=m;M<x;M++)ca.fromBufferAttribute(f,M),Ku(ca,M,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};$t=class extends ln{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends ln{constructor(e,t,n=is,s,r,o,a=vn,c=vn,l,d=nr,f=1){if(d!==nr&&d!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dn=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new Y,d=new Ve;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let m=n+f/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,c.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],p=[],m=[],M=0,x=[],g=n/2,u=0;y(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(p,3)),this.setAttribute("uv",new ct(m,2));function y(){let v=new Y,_=new Y,T=0,E=(t-e)/n;for(let C=0;C<=r;C++){let S=[],w=C/r,D=w*(t-e)+e;for(let k=0;k<=s;k++){let B=k/s,R=B*c+a,U=Math.sin(R),N=Math.cos(R);_.x=D*U,_.y=-w*n+g,_.z=D*N,f.push(_.x,_.y,_.z),v.set(U,E,N).normalize(),p.push(v.x,v.y,v.z),m.push(B,1-w),S.push(M++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let w=x[S][C],D=x[S+1][C],k=x[S+1][C+1],B=x[S][C+1];(e>0||S!==0)&&(d.push(w,D,B),T+=3),(t>0||S!==r-1)&&(d.push(D,k,B),T+=3)}l.addGroup(u,T,0),u+=T}function A(v){let _=M,T=new Ve,E=new Y,C=0,S=v===!0?e:t,w=v===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*w,0),p.push(0,w,0),m.push(.5,.5),M++;let D=M;for(let k=0;k<=s;k++){let R=k/s*c+a,U=Math.cos(R),N=Math.sin(R);E.x=S*N,E.y=g*w,E.z=S*U,f.push(E.x,E.y,E.z),p.push(0,w,0),T.x=U*.5+.5,T.y=N*.5*w+.5,m.push(T.x,T.y),M++}for(let k=0;k<s;k++){let B=_+k,R=D+k;v===!0?d.push(R,R+1,B):d.push(R+1,R,B),C+=3}l.addGroup(u,C,v===!0?1:2),u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lr=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let A=new Y,v=new Y,_=new Y;for(let T=0;T<t.length;T+=3)m(t[T+0],A),m(t[T+1],v),m(t[T+2],_),c(A,v,_,y)}function c(y,A,v,_){let T=_+1,E=[];for(let C=0;C<=T;C++){E[C]=[];let S=y.clone().lerp(v,C/T),w=A.clone().lerp(v,C/T),D=T-C;for(let k=0;k<=D;k++)k===0&&C===T?E[C][k]=S:E[C][k]=S.clone().lerp(w,k/D)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){let w=Math.floor(S/2);S%2===0?(p(E[C][w+1]),p(E[C+1][w]),p(E[C][w])):(p(E[C][w+1]),p(E[C+1][w+1]),p(E[C+1][w]))}}function l(y){let A=new Y;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(y),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function d(){let y=new Y;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let v=g(y)/2/Math.PI+.5,_=u(y)/Math.PI+.5;o.push(v,1-_)}M(),f()}function f(){for(let y=0;y<o.length;y+=6){let A=o[y+0],v=o[y+2],_=o[y+4],T=Math.max(A,v,_),E=Math.min(A,v,_);T>.9&&E<.1&&(A<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),_<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,A){let v=y*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function M(){let y=new Y,A=new Y,v=new Y,_=new Y,T=new Ve,E=new Ve,C=new Ve;for(let S=0,w=0;S<r.length;S+=9,w+=6){y.set(r[S+0],r[S+1],r[S+2]),A.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),_.copy(y).add(A).add(v).divideScalar(3);let D=g(_);x(T,w+0,y,D),x(E,w+2,A,D),x(C,w+4,v,D)}}function x(y,A,v,_){_<0&&y.x===1&&(o[A]=y.x-1),v.x===0&&v.z===0&&(o[A]=_/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},to=class i extends lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,m=(o-d)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ve:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],o=[],a=new Y,c=new at;for(let m=0;m<=e;m++){let M=m/e;s[m]=this.getTangentAt(M,new Y)}r[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let M=Math.acos(st(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,M))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(st(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let M=1;M<=e;M++)r[M].applyMatrix4(c.makeRotationAxis(s[M],m*M)),o[M].crossVectors(s[M],r[M])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},no=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*d-m*f+this.aX,l=p*f+m*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ea=class extends no{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ha=new Y,Uc=new fh,Nc=new fh,Fc=new fh,cr=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(ha.subVectors(s[0],s[1]).add(s[0]),l=ha);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,M=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(d),m);x<1e-4&&(x=1),M<1e-4&&(M=x),g<1e-4&&(g=x),Uc.initNonuniformCatmullRom(l.x,f.x,p.x,d.x,M,x,g),Nc.initNonuniformCatmullRom(l.y,f.y,p.y,d.y,M,x,g),Fc.initNonuniformCatmullRom(l.z,f.z,p.z,d.z,M,x,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(l.x,f.x,p.x,d.x,this.tension),Nc.initCatmullRom(l.y,f.y,p.y,d.y,this.tension),Fc.initCatmullRom(l.z,f.z,p.z,d.z,this.tension));return n.set(Uc.calc(c),Nc.calc(c),Fc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Aa=class extends Hn{constructor(e=new Ve,t=new Ve,n=new Ve,s=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Hn{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,s.x,r.x,o.x,a.x),kr(e,s.y,r.y,o.y,a.y),kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Hn{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Hn{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Hn{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends Hn{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,s.x,r.x,o.x),Or(e,s.y,r.y,o.y),Or(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set($u(a,c.x,l.x,d.x,f.x),$u(a,c.y,l.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ve().fromArray(s))}return this}},Wm=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:cr,CubicBezierCurve:Aa,CubicBezierCurve3:Ca,EllipseCurve:no,LineCurve:Ra,LineCurve3:Ia,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:io,SplineCurve:Da}),so=class i extends lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ro=class i extends lr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ht=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,f=e/a,p=t/c,m=[],M=[],x=[],g=[];for(let u=0;u<d;u++){let y=u*p-o;for(let A=0;A<l;A++){let v=A*f-r;M.push(v,-y,0),x.push(0,0,1),g.push(A/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let y=0;y<a;y++){let A=y+l*u,v=y+l*(u+1),_=y+1+l*(u+1),T=y+1+l*u;m.push(A,v,T),m.push(v,_,T)}this.setIndex(m),this.setAttribute("position",new ct(M,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bs=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],d=[],f=e,p=(t-e)/s,m=new Y,M=new Ve;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let u=r+g/n*o;m.x=f*Math.cos(u),m.y=f*Math.sin(u),c.push(m.x,m.y,m.z),l.push(0,0,1),M.x=(m.x/t+1)/2,M.y=(m.y/t+1)/2,d.push(M.x,M.y)}f+=p}for(let x=0;x<s;x++){let g=x*(n+1);for(let u=0;u<n;u++){let y=u+g,A=y,v=y+n+1,_=y+n+2,T=y+1;a.push(A,v,T),a.push(v,_,T)}}this.setIndex(a),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ri=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],f=new Y,p=new Y,m=[],M=[],x=[],g=[];for(let u=0;u<=n;u++){let y=[],A=u/n,v=0;u===0&&o===0?v=.5/t:u===n&&c===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let T=_/t;f.x=-e*Math.cos(s+T*r)*Math.sin(o+A*a),f.y=e*Math.cos(o+A*a),f.z=e*Math.sin(s+T*r)*Math.sin(o+A*a),M.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),g.push(T+v,1-A),y.push(l++)}d.push(y)}for(let u=0;u<n;u++)for(let y=0;y<t;y++){let A=d[u][y+1],v=d[u][y],_=d[u+1][y],T=d[u+1][y+1];(u!==0||o>0)&&m.push(A,v,T),(u!==n-1||c<Math.PI)&&m.push(v,_,T)}this.setIndex(m),this.setAttribute("position",new ct(M,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ii=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],d=new Y,f=new Y,p=new Y;for(let m=0;m<=n;m++)for(let M=0;M<=s;M++){let x=M/s*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),l.push(M/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let M=1;M<=s;M++){let x=(s+1)*m+M-1,g=(s+1)*(m-1)+M-1,u=(s+1)*(m-1)+M,y=(s+1)*m+M;o.push(x,g,y),o.push(g,u,y)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},oo=class i extends Pt{constructor(e=new io(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,c=new Y,l=new Ve,d=new Y,f=[],p=[],m=[],M=[];x(),this.setIndex(M),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(p,3)),this.setAttribute("uv",new ct(m,2));function x(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),y(),u()}function g(A){d=e.getPointAt(A/t,d);let v=o.normals[A],_=o.binormals[A];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);c.x=S*v.x+C*_.x,c.y=S*v.y+C*_.y,c.z=S*v.z+C*_.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let A=1;A<=t;A++)for(let v=1;v<=s;v++){let _=(s+1)*(A-1)+(v-1),T=(s+1)*A+(v-1),E=(s+1)*A+v,C=(s+1)*(A-1)+v;M.push(_,T,C),M.push(T,E,C)}}function y(){for(let A=0;A<=t;A++)for(let v=0;v<=s;v++)l.x=A/t,l.y=v/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oi=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qi=class extends Vn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lt=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},za=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kc:r=e,a=2*t-n;break;case Vc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:o=e,c=2*n-t;break;case Vc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,M=(n-t)/(s-t),x=M*M,g=x*M,u=-p*g+2*p*x-p*M,y=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*M+1,A=(-1-m)*g+(1.5+m)*x+.5*M,v=m*g-m*x;for(let _=0;_!==a;++_)r[_]=u*o[d+_]+y*o[l+_]+A*o[c+_]+v*o[f+_];return r}},Na=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,d=(n-t)/(s-t),f=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*d;return r}},Fa=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Xm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,p=f-n,m=f+n;for(let M=0;M!==n;++M){let x=t[f+M];if(x!==t[p+M]||x!==t[m+M]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ga;es=class extends zn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Vr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;Ba=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";Oa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="number";ka=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let d=l+a;l!==d;l+=4)Mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ao=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends zn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Vr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Va=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";Ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=l.length;f<p;f+=2){let m=l[f],M=l[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return M}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xf=new Ga,Ha=class{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";hr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ws=class extends hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bc=new at,ju=new Y,Qu=new Y,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xc=class extends Wa{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},lo=class extends hr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},co=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends Wa{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xa=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},dh="\\[\\]\\.:\\/",qm=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Ym="[^"+dh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",ph),Jm=/(WCOD+)?/.source.replace("WCOD",Ym),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),jm=new RegExp("^"+Zm+Jm+Km+$m+"$"),Qm=["material","materials","bones","map"],Yc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Yc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ay=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function md(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a0(i){let e=new WeakMap;function t(a,c){let l=a.array,d=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,d),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let d=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,d);else{f.sort((m,M)=>m.start-M.start);let p=0;for(let m=1;m<f.length;m++){let M=f[p],x=f[m];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++p,f[p]=x)}f.length=p+1;for(let m=0,M=f.length;m<M;m++){let x=f[m];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function Gx(i,e,t,n,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,d,f=null,p=0,m=null;function M(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?t:e).get(v)),v}function x(A){let v=!1,_=M(A);_===null?u(a,c):_&&_.isColor&&(u(_,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,v){let _=M(v);_&&(_.isCubeTexture||_.mapping===fo)?(d===void 0&&(d=new tt(new Tt(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:As(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Cs)),d.material.toneMapped=ft.getTransfer(_.colorSpace)!==vt,(f!==_||p!==_.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=_,p=_.version,m=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new tt(new Ht(2,2),new nn({name:"BackgroundMaterial",uniforms:As(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ft.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,p=_.version,m=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function u(A,v){A.getRGB(Bl,uh(i)),n.buffers.color.setClear(Bl.r,Bl.g,Bl.b,v,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),c=v,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,u(a,c)},render:x,addToRenderList:g,dispose:y}}function Hx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,D,k,B,R){let U=!1,N=f(B,k,D);r!==N&&(r=N,l(r.object)),U=m(w,B,k,R),U&&M(w,B,k,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(w,D,k,B),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function d(w){return i.deleteVertexArray(w)}function f(w,D,k){let B=k.wireframe===!0,R=n[w.id];R===void 0&&(R={},n[w.id]=R);let U=R[D.id];U===void 0&&(U={},R[D.id]=U);let N=U[B];return N===void 0&&(N=p(c()),U[B]=N),N}function p(w){let D=[],k=[],B=[];for(let R=0;R<t;R++)D[R]=0,k[R]=0,B[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:B,object:w,attributes:{},index:null}}function m(w,D,k,B){let R=r.attributes,U=D.attributes,N=0,I=k.getAttributes();for(let h in I)if(I[h].location>=0){let L=R[h],F=U[h];if(F===void 0&&(h==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),h==="instanceColor"&&w.instanceColor&&(F=w.instanceColor)),L===void 0||L.attribute!==F||F&&L.data!==F.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function M(w,D,k,B){let R={},U=D.attributes,N=0,I=k.getAttributes();for(let h in I)if(I[h].location>=0){let L=U[h];L===void 0&&(h==="instanceMatrix"&&w.instanceMatrix&&(L=w.instanceMatrix),h==="instanceColor"&&w.instanceColor&&(L=w.instanceColor));let F={};F.attribute=L,L&&L.data&&(F.data=L.data),R[h]=F,N++}r.attributes=R,r.attributesNum=N,r.index=B}function x(){let w=r.newAttributes;for(let D=0,k=w.length;D<k;D++)w[D]=0}function g(w){u(w,0)}function u(w,D){let k=r.newAttributes,B=r.enabledAttributes,R=r.attributeDivisors;k[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),R[w]!==D&&(i.vertexAttribDivisor(w,D),R[w]=D)}function y(){let w=r.newAttributes,D=r.enabledAttributes;for(let k=0,B=D.length;k<B;k++)D[k]!==w[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function A(w,D,k,B,R,U,N){N===!0?i.vertexAttribIPointer(w,D,k,R,U):i.vertexAttribPointer(w,D,k,B,R,U)}function v(w,D,k,B){x();let R=B.attributes,U=k.getAttributes(),N=D.defaultAttributeValues;for(let I in U){let h=U[I];if(h.location>=0){let P=R[I];if(P===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(P=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(P=w.instanceColor)),P!==void 0){let L=P.normalized,F=P.itemSize,b=e.get(P);if(b===void 0)continue;let G=b.buffer,ie=b.type,J=b.bytesPerElement,X=ie===i.INT||ie===i.UNSIGNED_INT||P.gpuType===nl;if(P.isInterleavedBufferAttribute){let W=P.data,$=W.stride,le=P.offset;if(W.isInstancedInterleavedBuffer){for(let se=0;se<h.locationSize;se++)u(h.location+se,W.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let se=0;se<h.locationSize;se++)g(h.location+se);i.bindBuffer(i.ARRAY_BUFFER,G);for(let se=0;se<h.locationSize;se++)A(h.location+se,F/h.locationSize,ie,L,$*J,(le+F/h.locationSize*se)*J,X)}else{if(P.isInstancedBufferAttribute){for(let W=0;W<h.locationSize;W++)u(h.location+W,P.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let W=0;W<h.locationSize;W++)g(h.location+W);i.bindBuffer(i.ARRAY_BUFFER,G);for(let W=0;W<h.locationSize;W++)A(h.location+W,F/h.locationSize,ie,L,F*J,F/h.locationSize*W*J,X)}}else if(N!==void 0){let L=N[I];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(h.location,L);break;case 3:i.vertexAttrib3fv(h.location,L);break;case 4:i.vertexAttrib4fv(h.location,L);break;default:i.vertexAttrib1fv(h.location,L)}}}}y()}function _(){C();for(let w in n){let D=n[w];for(let k in D){let B=D[k];for(let R in B)d(B[R].object),delete B[R];delete D[k]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let k in D){let B=D[k];for(let R in B)d(B[R].object),delete B[R];delete D[k]}delete n[w.id]}function E(w){for(let D in n){let k=n[D];if(k[w.id]===void 0)continue;let B=k[w.id];for(let R in B)d(B[R].object),delete B[R];delete k[w.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Wx(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,f){f!==0&&(i.drawArraysInstanced(n,l,d,f),t.update(d,n,f))}function a(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let m=0;for(let M=0;M<f;M++)m+=d[M];t.update(m,n,1)}function c(l,d,f,p){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let M=0;M<l.length;M++)o(l[M],d[M],p[M]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,f);let M=0;for(let x=0;x<f;x++)M+=d[x]*p[x];t.update(M,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ai&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==li&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=M>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:M,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:_,maxSamples:T}}function qx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,m){let M=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!s||M===null||M.length===0||r&&!g)r?d(null):l();else{let y=r?0:n,A=y*4,v=u.clippingState||null;c.value=v,v=d(M,p,A,m);for(let _=0;_!==A;++_)v[_]=t[_];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,p,m,M){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,M!==!0||g===null){let u=m+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let A=0,v=m;A!==x;++A,v+=4)o.copy(f[A]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Yx(i){let e=new WeakMap;function t(o,a){return a===Qa?o.mapping=Ts:a===el&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===el)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ma(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Jx(i){let e=[],t=[],n=[],s=i,r=i-xr+1+qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-xr?c=qf[o-i+xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,f=1+l,p=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,M=6,x=3,g=2,u=1,y=new Float32Array(x*M*m),A=new Float32Array(g*M*m),v=new Float32Array(u*M*m);for(let T=0;T<m;T++){let E=T%3*2/3-1,C=T>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(S,x*M*T),A.set(p,g*M*T);let w=[T,T,T,T,T,T];v.set(w,u*M*T)}let _=new Pt;_.setAttribute("position",new Gt(y,x)),_.setAttribute("uv",new Gt(A,g)),_.setAttribute("faceIndex",new Gt(v,u)),e.push(_),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jf(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ol(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kx(i,e,t){let n=new Float32Array(Ps),s=new Y(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Kf(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function $f(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function $x(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qa||c===el,d=c===Ts||c===Es;if(l||d){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Vl(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Vl(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,e,t,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let M in p.attributes)e.remove(p.attributes[M]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function l(f){let p=[],m=f.index,M=f.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let A=0,v=y.length;A<v;A+=3){let _=y[A+0],T=y[A+1],E=y[A+2];p.push(_,T,T,E,E,_)}}else if(M!==void 0){let y=M.array;x=M.version;for(let A=0,v=y.length/3-1;A<v;A+=3){let _=A+0,T=A+1,E=A+2;p.push(_,T,T,E,E,_)}}else return;let g=new(hh(p)?Zr:Yr)(p,1);g.version=x;let u=r.get(f);u&&e.remove(u),r.set(f,g)}function d(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function e1(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*o),t.update(m,n,1)}function l(p,m,M){M!==0&&(i.drawElementsInstanced(n,m,r,p*o,M),t.update(m,n,M))}function d(p,m,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,M);let g=0;for(let u=0;u<M;u++)g+=m[u];t.update(g,n,1)}function f(p,m,M,x){if(M===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/o,m[u],x[u]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,M);let u=0;for(let y=0;y<M;y++)u+=m[y]*x[y];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function t1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n1(i,e,t){let n=new WeakMap,s=new Lt;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;m===!0&&(A=1),M===!0&&(A=2),x===!0&&(A=3);let v=a.attributes.position.count*A,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*_*4*f),E=new Xr(T,v,_,f);E.type=li,E.needsUpdate=!0;let C=A*4;for(let w=0;w<f;w++){let D=g[w],k=u[w],B=y[w],R=v*_*4*w;for(let U=0;U<D.count;U++){let N=U*C;m===!0&&(s.fromBufferAttribute(D,U),T[R+N+0]=s.x,T[R+N+1]=s.y,T[R+N+2]=s.z,T[R+N+3]=0),M===!0&&(s.fromBufferAttribute(k,U),T[R+N+4]=s.x,T[R+N+5]=s.y,T[R+N+6]=s.z,T[R+N+7]=0),x===!0&&(s.fromBufferAttribute(B,U),T[R+N+8]=s.x,T[R+N+9]=s.y,T[R+N+10]=s.z,T[R+N+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:E,size:new Ve(v,_)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let M=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function i1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Xt(t,n)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Xt(t,n)}}function h1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),Xt(t,n)}}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jf.compareFunction=ah,r=jf):r=gd,t.setTexture2D(e||r,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yd,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}function w1(i,e){i.uniform1fv(this.addr,e)}function T1(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function E1(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function A1(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function C1(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R1(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function I1(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P1(i,e){i.uniform1iv(this.addr,e)}function D1(i,e){i.uniform2iv(this.addr,e)}function z1(i,e){i.uniform3iv(this.addr,e)}function L1(i,e){i.uniform4iv(this.addr,e)}function U1(i,e){i.uniform1uiv(this.addr,e)}function N1(i,e){i.uniform2uiv(this.addr,e)}function F1(i,e){i.uniform3uiv(this.addr,e)}function B1(i,e){i.uniform4uiv(this.addr,e)}function O1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gd,r[o])}function k1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_d,r[o])}function V1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yd,r[o])}function G1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xd,r[o])}function H1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return A1;case 35674:return C1;case 35675:return R1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return D1;case 35668:case 35672:return z1;case 35669:case 35673:return L1;case 5125:return U1;case 36294:return N1;case 36295:return F1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}function sd(i,e){i.seq.push(e),i.map[e.id]=e}function W1(i,e,t){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sd(t,l===void 0?new Sh(a,i,e):new wh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Th(a),sd(t,f)),t=f}}}function rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Y1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Z1(i){ft._getMatrix(od,ft.workingColorSpace,i);let e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Y1(i.getShaderSource(e),a)}else return r}function J1(i,e){let t=Z1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K1(i,e){let t;switch(e){case wf:t="Linear";break;case Tf:t="Reinhard";break;case Ef:t="Cineon";break;case Af:t="ACESFilmic";break;case Rf:t="AgX";break;case If:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $1(){ft.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Q1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vo(i){return i!==""}function ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Eh(i){return i.replace(t_,i_)}function i_(i,e){let t=nt[e];if(t===void 0){let n=n_.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}function hd(i){return i.replace(s_,r_)}function r_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function o_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function a_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case Es:e="ENVMAP_TYPE_CUBE";break;case fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Es&&(e="ENVMAP_MODE_REFRACTION"),e}function c_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uo:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case Sf:e="ENVMAP_BLENDING_ADD";break}return e}function h_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function u_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=o_(t),l=a_(t),d=l_(t),f=c_(t),p=h_(t),m=j1(t),M=Q1(r),x=s.createProgram(),g,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(vo).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(vo).join(`
`),u.length>0&&(u+=`
`)):(g=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),u=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?nt.tonemapping_pars_fragment:"",t.toneMapping!==Di?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,J1("linearToOutputTexel",t.outputColorSpace),$1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=Eh(o),o=ld(o,t),o=cd(o,t),a=Eh(a),a=ld(a,t),a=cd(a,t),o=hd(o),a=hd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let A=y+g+o,v=y+u+a,_=rd(s,s.VERTEX_SHADER,A),T=rd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(D){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(T)||"",U=k.trim(),N=B.trim(),I=R.trim(),h=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(h=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,T);else{let L=ad(s,_,"vertex"),F=ad(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+L+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||I==="")&&(P=!1);P&&(D.diagnostics={runnable:h,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:I,prefix:u}})}s.deleteShader(_),s.deleteShader(T),C=new _r(s,x),S=e_(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,X1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=T,this}function d_(i,e,t,n,s,r,o){let a=new qr,c=new Ah,l=new Set,d=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,w,D,k,B){let R=k.fog,U=B.geometry,N=S.isMeshStandardMaterial?k.environment:null,I=(S.isMeshStandardMaterial?t:e).get(S.envMap||N),h=I&&I.mapping===fo?I.image.height:null,P=M[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=L!==void 0?L.length:0,b=0;U.morphAttributes.position!==void 0&&(b=1),U.morphAttributes.normal!==void 0&&(b=2),U.morphAttributes.color!==void 0&&(b=3);let G,ie,J,X;if(P){let ut=mi[P];G=ut.vertexShader,ie=ut.fragmentShader}else G=S.vertexShader,ie=S.fragmentShader,c.update(S),J=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);let W=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),le=B.isInstancedMesh===!0,se=B.isBatchedMesh===!0,Se=!!S.map,oe=!!S.matcap,V=!!I,Z=!!S.aoMap,j=!!S.lightMap,me=!!S.bumpMap,ae=!!S.normalMap,re=!!S.displacementMap,ge=!!S.emissiveMap,be=!!S.metalnessMap,Oe=!!S.roughnessMap,Be=S.anisotropy>0,H=S.clearcoat>0,z=S.dispersion>0,Q=S.iridescence>0,q=S.sheen>0,pe=S.transmission>0,ce=Be&&!!S.anisotropyMap,ve=H&&!!S.clearcoatMap,he=H&&!!S.clearcoatNormalMap,Me=H&&!!S.clearcoatRoughnessMap,Ie=Q&&!!S.iridescenceMap,xe=Q&&!!S.iridescenceThicknessMap,we=q&&!!S.sheenColorMap,Ne=q&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,Ce=!!S.specularColorMap,We=!!S.specularIntensityMap,K=pe&&!!S.transmissionMap,Te=pe&&!!S.thicknessMap,ue=!!S.gradientMap,Ae=!!S.alphaMap,ye=S.alphaTest>0,_e=!!S.alphaHash,Le=!!S.extensions,Ge=Di;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let xt={shaderID:P,shaderType:S.type,shaderName:S.name,vertexShader:G,fragmentShader:ie,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:se,batchingColor:se&&B._colorsTexture!==null,instancing:le,instancingColor:le&&B.instanceColor!==null,instancingMorph:le&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:_s,alphaToCoverage:!!S.alphaToCoverage,map:Se,matcap:oe,envMap:V,envMapMode:V&&I.mapping,envMapCubeUVHeight:h,aoMap:Z,lightMap:j,bumpMap:me,normalMap:ae,displacementMap:p&&re,emissiveMap:ge,normalMapObjectSpace:ae&&S.normalMapType===Lf,normalMapTangentSpace:ae&&S.normalMapType===yo,metalnessMap:be,roughnessMap:Oe,anisotropy:Be,anisotropyMap:ce,clearcoat:H,clearcoatMap:ve,clearcoatNormalMap:he,clearcoatRoughnessMap:Me,dispersion:z,iridescence:Q,iridescenceMap:Ie,iridescenceThicknessMap:xe,sheen:q,sheenColorMap:we,sheenRoughnessMap:Ne,specularMap:Pe,specularColorMap:Ce,specularIntensityMap:We,transmission:pe,transmissionMap:K,thicknessMap:Te,gradientMap:ue,opaque:S.transparent===!1&&S.blending===gs&&S.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ye,alphaHash:_e,combine:S.combine,mapUv:Se&&x(S.map.channel),aoMapUv:Z&&x(S.aoMap.channel),lightMapUv:j&&x(S.lightMap.channel),bumpMapUv:me&&x(S.bumpMap.channel),normalMapUv:ae&&x(S.normalMap.channel),displacementMapUv:re&&x(S.displacementMap.channel),emissiveMapUv:ge&&x(S.emissiveMap.channel),metalnessMapUv:be&&x(S.metalnessMap.channel),roughnessMapUv:Oe&&x(S.roughnessMap.channel),anisotropyMapUv:ce&&x(S.anisotropyMap.channel),clearcoatMapUv:ve&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(S.sheenRoughnessMap.channel),specularMapUv:Pe&&x(S.specularMap.channel),specularColorMapUv:Ce&&x(S.specularColorMap.channel),specularIntensityMapUv:We&&x(S.specularIntensityMap.channel),transmissionMapUv:K&&x(S.transmissionMap.channel),thicknessMapUv:Te&&x(S.thicknessMap.channel),alphaMapUv:Ae&&x(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ae||Be),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(Se||Ae),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:B.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:b,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Se&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bn,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function u(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(w,S),A(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function A(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let w=M[S.type],D;if(w){let k=mi[w];D=Fl.clone(k.uniforms)}else D=S.uniforms;return D}function _(S,w){let D;for(let k=0,B=d.length;k<B;k++){let R=d[k];if(R.cacheKey===w){D=R,++D.usedTimes;break}}return D===void 0&&(D=new u_(i,w,S,r),d.push(D)),D}function T(S){if(--S.usedTimes===0){let w=d.indexOf(S);d[w]=d[d.length-1],d.pop(),S.destroy()}}function E(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:v,acquireProgram:_,releaseProgram:T,releaseShaderCache:E,programs:d,dispose:C}}function p_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,p,m,M,x,g){let u=i[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:M,renderOrder:f.renderOrder,z:x,group:g},i[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=M,u.renderOrder=f.renderOrder,u.z=x,u.group=g),e++,u}function a(f,p,m,M,x,g){let u=o(f,p,m,M,x,g);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function c(f,p,m,M,x,g){let u=o(f,p,m,M,x,g);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function l(f,p){t.length>1&&t.sort(f||m_),n.length>1&&n.sort(p||fd),s.length>1&&s.sort(p||fd)}function d(){for(let f=e,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function g_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function x_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Ue};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M_(i){let e=new x_,t=__(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let s=new Y,r=new at,o=new at;function a(l){let d=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,M=0,x=0,g=0,u=0,y=0,A=0,v=0,_=0,T=0,E=0;l.sort(v_);for(let S=0,w=l.length;S<w;S++){let D=l[S],k=D.color,B=D.intensity,R=D.distance,U=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=k.r*B,f+=k.g*B,p+=k.b*B;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],B);E++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,h=t.get(D);h.shadowIntensity=I.intensity,h.shadowBias=I.bias,h.shadowNormalBias=I.normalBias,h.shadowRadius=I.radius,h.shadowMapSize=I.mapSize,n.directionalShadow[m]=h,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=D.shadow.matrix,y++}n.directional[m]=N,m++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(k).multiplyScalar(B),N.distance=R,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[x]=N;let I=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,I.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=I.matrix,D.castShadow){let h=t.get(D);h.shadowIntensity=I.intensity,h.shadowBias=I.bias,h.shadowNormalBias=I.normalBias,h.shadowRadius=I.radius,h.shadowMapSize=I.mapSize,n.spotShadow[x]=h,n.spotShadowMap[x]=U,v++}x++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(k).multiplyScalar(B),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=N,g++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let I=D.shadow,h=t.get(D);h.shadowIntensity=I.intensity,h.shadowBias=I.bias,h.shadowNormalBias=I.normalBias,h.shadowRadius=I.radius,h.shadowMapSize=I.mapSize,h.shadowCameraNear=I.camera.near,h.shadowCameraFar=I.camera.far,n.pointShadow[M]=h,n.pointShadowMap[M]=U,n.pointShadowMatrix[M]=D.shadow.matrix,A++}n.point[M]=N,M++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(B),N.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[u]=N,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==m||C.pointLength!==M||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==u||C.numDirectionalShadows!==y||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==_||C.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=M,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=v+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=m,C.pointLength=M,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=u,C.numDirectionalShadows=y,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=_,C.numLightProbes=E,n.version=y_++)}function c(l,d){let f=0,p=0,m=0,M=0,x=0,g=d.matrixWorldInverse;for(let u=0,y=l.length;u<y;u++){let A=l[u];if(A.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(A.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let v=n.rectArea[M];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),M++}else if(A.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function pd(i){let e=new M_(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function b_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pd(i),e.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function T_(i,e,t){let n=new di,s=new Ve,r=new Ve,o=new Lt,a=new za({depthPacking:zf}),c=new La,l={},d=t.maxTextureSize,f={[Ai]:jt,[jt]:Ai,[bn]:bn},p=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:S_,fragmentShader:w_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let M=new Pt;M.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(M,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let u=this.type;this.render=function(T,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Pi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=u!==pi&&this.type===pi,R=u===pi&&this.type!==pi;for(let U=0,N=T.length;U<N;U++){let I=T[U],h=I.shadow;if(h===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;s.copy(h.mapSize);let P=h.getFrameExtents();if(s.multiply(P),r.copy(h.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/P.x),s.x=r.x*P.x,h.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/P.y),s.y=r.y*P.y,h.mapSize.y=r.y)),h.map===null||B===!0||R===!0){let F=this.type!==pi?{minFilter:vn,magFilter:vn}:{};h.map!==null&&h.map.dispose(),h.map=new fi(s.x,s.y,F),h.map.texture.name=I.name+".shadowMap",h.camera.updateProjectionMatrix()}i.setRenderTarget(h.map),i.clear();let L=h.getViewportCount();for(let F=0;F<L;F++){let b=h.getViewport(F);o.set(r.x*b.x,r.y*b.y,r.x*b.z,r.y*b.w),k.viewport(o),h.updateMatrices(I,F),n=h.getFrustum(),v(E,C,h.camera,I,this.type)}h.isPointLightShadow!==!0&&this.type===pi&&y(h,C),h.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,D)};function y(T,E){let C=e.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fi(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,C,p,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,C,m,x,null)}function A(T,E,C,S){let w=null,D=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)w=D;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let k=w.uuid,B=E.uuid,R=l[k];R===void 0&&(R={},l[k]=R);let U=R[B];U===void 0&&(U=w.clone(),R[B]=U,E.addEventListener("dispose",_)),w=U}if(w.visible=E.visible,w.wireframe=E.wireframe,S===pi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=i.properties.get(w);k.light=C}return w}function v(T,E,C,S,w){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===pi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let B=e.update(T),R=T.material;if(Array.isArray(R)){let U=B.groups;for(let N=0,I=U.length;N<I;N++){let h=U[N],P=R[h.materialIndex];if(P&&P.visible){let L=A(T,P,S,w);T.onBeforeShadow(i,T,E,C,B,L,h),i.renderBufferDirect(C,null,B,L,T,h),T.onAfterShadow(i,T,E,C,B,L,h)}}}else if(R.visible){let U=A(T,R,S,w);T.onBeforeShadow(i,T,E,C,B,U,null),i.renderBufferDirect(C,null,B,U,T,null),T.onAfterShadow(i,T,E,C,B,U,null)}}let k=T.children;for(let B=0,R=k.length;B<R;B++)v(k[B],E,C,S,w)}function _(T){T.target.removeEventListener("dispose",_);for(let C in l){let S=l[C],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}function A_(i,e){function t(){let K=!1,Te=new Lt,ue=null,Ae=new Lt(0,0,0,0);return{setMask:function(ye){ue!==ye&&!K&&(i.colorMask(ye,ye,ye,ye),ue=ye)},setLocked:function(ye){K=ye},setClear:function(ye,_e,Le,Ge,xt){xt===!0&&(ye*=Ge,_e*=Ge,Le*=Ge),Te.set(ye,_e,Le,Ge),Ae.equals(Te)===!1&&(i.clearColor(ye,_e,Le,Ge),Ae.copy(Te))},reset:function(){K=!1,ue=null,Ae.set(-1,0,0,0)}}}function n(){let K=!1,Te=!1,ue=null,Ae=null,ye=null;return{setReversed:function(_e){if(Te!==_e){let Le=e.get("EXT_clip_control");_e?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Te=_e;let Ge=ye;ye=null,this.setClear(Ge)}},getReversed:function(){return Te},setTest:function(_e){_e?W(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(_e){ue!==_e&&!K&&(i.depthMask(_e),ue=_e)},setFunc:function(_e){if(Te&&(_e=E_[_e]),Ae!==_e){switch(_e){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=_e}},setLocked:function(_e){K=_e},setClear:function(_e){ye!==_e&&(Te&&(_e=1-_e),i.clearDepth(_e),ye=_e)},reset:function(){K=!1,ue=null,Ae=null,ye=null,Te=!1}}}function s(){let K=!1,Te=null,ue=null,Ae=null,ye=null,_e=null,Le=null,Ge=null,xt=null;return{setTest:function(ut){K||(ut?W(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(ut){Te!==ut&&!K&&(i.stencilMask(ut),Te=ut)},setFunc:function(ut,jn,_n){(ue!==ut||Ae!==jn||ye!==_n)&&(i.stencilFunc(ut,jn,_n),ue=ut,Ae=jn,ye=_n)},setOp:function(ut,jn,_n){(_e!==ut||Le!==jn||Ge!==_n)&&(i.stencilOp(ut,jn,_n),_e=ut,Le=jn,Ge=_n)},setLocked:function(ut){K=ut},setClear:function(ut){xt!==ut&&(i.clearStencil(ut),xt=ut)},reset:function(){K=!1,Te=null,ue=null,Ae=null,ye=null,_e=null,Le=null,Ge=null,xt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},f={},p=new WeakMap,m=[],M=null,x=!1,g=null,u=null,y=null,A=null,v=null,_=null,T=null,E=new Ue(0,0,0),C=0,S=!1,w=null,D=null,k=null,B=null,R=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,I=0,h=i.getParameter(i.VERSION);h.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(h)[1]),N=I>=1):h.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(h)[1]),N=I>=2);let P=null,L={},F=i.getParameter(i.SCISSOR_BOX),b=i.getParameter(i.VIEWPORT),G=new Lt().fromArray(F),ie=new Lt().fromArray(b);function J(K,Te,ue,Ae){let ye=new Uint8Array(4),_e=i.createTexture();i.bindTexture(K,_e),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ue;Le++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Te+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return _e}let X={};X[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(xs),me(!1),ae(Zc),W(i.CULL_FACE),Z(Pi);function W(K){d[K]!==!0&&(i.enable(K),d[K]=!0)}function $(K){d[K]!==!1&&(i.disable(K),d[K]=!1)}function le(K,Te){return f[K]!==Te?(i.bindFramebuffer(K,Te),f[K]=Te,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Te),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function se(K,Te){let ue=m,Ae=!1;if(K){ue=p.get(Te),ue===void 0&&(ue=[],p.set(Te,ue));let ye=K.textures;if(ue.length!==ye.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Le=ye.length;_e<Le;_e++)ue[_e]=i.COLOR_ATTACHMENT0+_e;ue.length=ye.length,Ae=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ue)}function Se(K){return M!==K?(i.useProgram(K),M=K,!0):!1}let oe={[$i]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};oe[af]=i.MIN,oe[lf]=i.MAX;let V={[cf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[df]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(K,Te,ue,Ae,ye,_e,Le,Ge,xt,ut){if(K===Pi){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),K!==sf){if(K!==g||ut!==S){if((u!==$i||v!==$i)&&(i.blendEquation(i.FUNC_ADD),u=$i,v=$i),ut)switch(K){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}y=null,A=null,_=null,T=null,E.set(0,0,0),C=0,g=K,S=ut}return}ye=ye||Te,_e=_e||ue,Le=Le||Ae,(Te!==u||ye!==v)&&(i.blendEquationSeparate(oe[Te],oe[ye]),u=Te,v=ye),(ue!==y||Ae!==A||_e!==_||Le!==T)&&(i.blendFuncSeparate(V[ue],V[Ae],V[_e],V[Le]),y=ue,A=Ae,_=_e,T=Le),(Ge.equals(E)===!1||xt!==C)&&(i.blendColor(Ge.r,Ge.g,Ge.b,xt),E.copy(Ge),C=xt),g=K,S=!1}function j(K,Te){K.side===bn?$(i.CULL_FACE):W(i.CULL_FACE);let ue=K.side===jt;Te&&(ue=!ue),me(ue),K.blending===gs&&K.transparent===!1?Z(Pi):Z(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let Ae=K.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),ge(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(K){w!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),w=K)}function ae(K){K!==ef?(W(i.CULL_FACE),K!==D&&(K===Zc?i.cullFace(i.BACK):K===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),D=K}function re(K){K!==k&&(N&&i.lineWidth(K),k=K)}function ge(K,Te,ue){K?(W(i.POLYGON_OFFSET_FILL),(B!==Te||R!==ue)&&(i.polygonOffset(Te,ue),B=Te,R=ue)):$(i.POLYGON_OFFSET_FILL)}function be(K){K?W(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Oe(K){K===void 0&&(K=i.TEXTURE0+U-1),P!==K&&(i.activeTexture(K),P=K)}function Be(K,Te,ue){ue===void 0&&(P===null?ue=i.TEXTURE0+U-1:ue=P);let Ae=L[ue];Ae===void 0&&(Ae={type:void 0,texture:void 0},L[ue]=Ae),(Ae.type!==K||Ae.texture!==Te)&&(P!==ue&&(i.activeTexture(ue),P=ue),i.bindTexture(K,Te||X[K]),Ae.type=K,Ae.texture=Te)}function H(){let K=L[P];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function z(){try{i.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function q(){try{i.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function pe(){try{i.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function he(){try{i.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Me(){try{i.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ie(){try{i.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function xe(){try{i.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function we(K){G.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),G.copy(K))}function Ne(K){ie.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),ie.copy(K))}function Pe(K,Te){let ue=l.get(Te);ue===void 0&&(ue=new WeakMap,l.set(Te,ue));let Ae=ue.get(K);Ae===void 0&&(Ae=i.getUniformBlockIndex(Te,K.name),ue.set(K,Ae))}function Ce(K,Te){let Ae=l.get(Te).get(K);c.get(Te)!==Ae&&(i.uniformBlockBinding(Te,Ae,K.__bindingPointIndex),c.set(Te,Ae))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},P=null,L={},f={},p=new WeakMap,m=[],M=null,x=!1,g=null,u=null,y=null,A=null,v=null,_=null,T=null,E=new Ue(0,0,0),C=0,S=!1,w=null,D=null,k=null,B=null,R=null,G.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:$,bindFramebuffer:le,drawBuffers:se,useProgram:Se,setBlending:Z,setMaterial:j,setFlipSided:me,setCullFace:ae,setLineWidth:re,setPolygonOffset:ge,setScissorTest:be,activeTexture:Oe,bindTexture:Be,unbindTexture:H,compressedTexImage2D:z,compressedTexImage3D:Q,texImage2D:Ie,texImage3D:xe,updateUBOMapping:Pe,uniformBlockBinding:Ce,texStorage2D:he,texStorage3D:Me,texSubImage2D:q,texSubImage3D:pe,compressedTexSubImage2D:ce,compressedTexSubImage3D:ve,scissor:we,viewport:Ne,reset:We}}function C_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,d=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(H,z){return m?new OffscreenCanvas(H,z):Wr("canvas")}function x(H,z,Q){let q=1,pe=Be(H);if((pe.width>Q||pe.height>Q)&&(q=Q/Math.max(pe.width,pe.height)),q<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ce=Math.floor(q*pe.width),ve=Math.floor(q*pe.height);f===void 0&&(f=M(ce,ve));let he=z?M(ce,ve):f;return he.width=ce,he.height=ve,he.getContext("2d").drawImage(H,0,0,ce,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ce+"x"+ve+")."),he}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),H;return H}function g(H){return H.generateMipmaps}function u(H){i.generateMipmap(H)}function y(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(H,z,Q,q,pe=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ce=z;if(z===i.RED&&(Q===i.FLOAT&&(ce=i.R32F),Q===i.HALF_FLOAT&&(ce=i.R16F),Q===i.UNSIGNED_BYTE&&(ce=i.R8)),z===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ce=i.R8UI),Q===i.UNSIGNED_SHORT&&(ce=i.R16UI),Q===i.UNSIGNED_INT&&(ce=i.R32UI),Q===i.BYTE&&(ce=i.R8I),Q===i.SHORT&&(ce=i.R16I),Q===i.INT&&(ce=i.R32I)),z===i.RG&&(Q===i.FLOAT&&(ce=i.RG32F),Q===i.HALF_FLOAT&&(ce=i.RG16F),Q===i.UNSIGNED_BYTE&&(ce=i.RG8)),z===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Q===i.UNSIGNED_INT&&(ce=i.RG32UI),Q===i.BYTE&&(ce=i.RG8I),Q===i.SHORT&&(ce=i.RG16I),Q===i.INT&&(ce=i.RG32I)),z===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Q===i.UNSIGNED_INT&&(ce=i.RGB32UI),Q===i.BYTE&&(ce=i.RGB8I),Q===i.SHORT&&(ce=i.RGB16I),Q===i.INT&&(ce=i.RGB32I)),z===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Q===i.BYTE&&(ce=i.RGBA8I),Q===i.SHORT&&(ce=i.RGBA16I),Q===i.INT&&(ce=i.RGBA32I)),z===i.RGB&&(Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),z===i.RGBA){let ve=pe?Gr:ft.getTransfer(q);Q===i.FLOAT&&(ce=i.RGBA32F),Q===i.HALF_FLOAT&&(ce=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ce=ve===vt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(H,z){let Q;return H?z===null||z===is||z===dr?Q=i.DEPTH24_STENCIL8:z===li?Q=i.DEPTH32F_STENCIL8:z===ur&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===is||z===dr?Q=i.DEPTH_COMPONENT24:z===li?Q=i.DEPTH_COMPONENT32F:z===ur&&(Q=i.DEPTH_COMPONENT16),Q}function _(H,z){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==vn&&H.minFilter!==ri?Math.log2(Math.max(z.width,z.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?z.mipmaps.length:1}function T(H){let z=H.target;z.removeEventListener("dispose",T),C(z),z.isVideoTexture&&d.delete(z)}function E(H){let z=H.target;z.removeEventListener("dispose",E),w(z)}function C(H){let z=n.get(H);if(z.__webglInit===void 0)return;let Q=H.source,q=p.get(Q);if(q){let pe=q[z.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&S(H),Object.keys(q).length===0&&p.delete(Q)}n.remove(H)}function S(H){let z=n.get(H);i.deleteTexture(z.__webglTexture);let Q=H.source,q=p.get(Q);delete q[z.__cacheKey],o.memory.textures--}function w(H){let z=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(z.__webglFramebuffer[q]))for(let pe=0;pe<z.__webglFramebuffer[q].length;pe++)i.deleteFramebuffer(z.__webglFramebuffer[q][pe]);else i.deleteFramebuffer(z.__webglFramebuffer[q]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[q])}else{if(Array.isArray(z.__webglFramebuffer))for(let q=0;q<z.__webglFramebuffer.length;q++)i.deleteFramebuffer(z.__webglFramebuffer[q]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let q=0;q<z.__webglColorRenderbuffer.length;q++)z.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[q]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let Q=H.textures;for(let q=0,pe=Q.length;q<pe;q++){let ce=n.get(Q[q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(Q[q])}n.remove(H)}let D=0;function k(){D=0}function B(){let H=D;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),D+=1,H}function R(H){let z=[];return z.push(H.wrapS),z.push(H.wrapT),z.push(H.wrapR||0),z.push(H.magFilter),z.push(H.minFilter),z.push(H.anisotropy),z.push(H.internalFormat),z.push(H.format),z.push(H.type),z.push(H.generateMipmaps),z.push(H.premultiplyAlpha),z.push(H.flipY),z.push(H.unpackAlignment),z.push(H.colorSpace),z.join()}function U(H,z){let Q=n.get(H);if(H.isVideoTexture&&be(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Q.__version!==H.version){let q=H.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Q,H,z);return}}else H.isExternalTexture&&(Q.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+z)}function N(H,z){let Q=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){X(Q,H,z);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+z)}function I(H,z){let Q=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){X(Q,H,z);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+z)}function h(H,z){let Q=n.get(H);if(H.version>0&&Q.__version!==H.version){W(Q,H,z);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+z)}let P={[si]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},L={[vn]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},F={[Uf]:i.NEVER,[Vf]:i.ALWAYS,[Nf]:i.LESS,[ah]:i.LEQUAL,[Ff]:i.EQUAL,[kf]:i.GEQUAL,[Bf]:i.GREATER,[Of]:i.NOTEQUAL};function b(H,z){if(z.type===li&&e.has("OES_texture_float_linear")===!1&&(z.magFilter===ri||z.magFilter===tl||z.magFilter===po||z.magFilter===ns||z.minFilter===ri||z.minFilter===tl||z.minFilter===po||z.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,P[z.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,P[z.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,P[z.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,L[z.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,L[z.minFilter]),z.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,F[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===vn||z.minFilter!==po&&z.minFilter!==ns||z.type===li&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function G(H,z){let Q=!1;H.__webglInit===void 0&&(H.__webglInit=!0,z.addEventListener("dispose",T));let q=z.source,pe=p.get(q);pe===void 0&&(pe={},p.set(q,pe));let ce=R(z);if(ce!==H.__cacheKey){pe[ce]===void 0&&(pe[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),pe[ce].usedTimes++;let ve=pe[H.__cacheKey];ve!==void 0&&(pe[H.__cacheKey].usedTimes--,ve.usedTimes===0&&S(z)),H.__cacheKey=ce,H.__webglTexture=pe[ce].texture}return Q}function ie(H,z,Q){return Math.floor(Math.floor(H/Q)/z)}function J(H,z,Q,q){let ce=H.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,Q,q,z.data);else{ce.sort((xe,we)=>xe.start-we.start);let ve=0;for(let xe=1;xe<ce.length;xe++){let we=ce[ve],Ne=ce[xe],Pe=we.start+we.count,Ce=ie(Ne.start,z.width,4),We=ie(we.start,z.width,4);Ne.start<=Pe+1&&Ce===We&&ie(Ne.start+Ne.count-1,z.width,4)===Ce?we.count=Math.max(we.count,Ne.start+Ne.count-we.start):(++ve,ce[ve]=Ne)}ce.length=ve+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,z.width);for(let xe=0,we=ce.length;xe<we;xe++){let Ne=ce[xe],Pe=Math.floor(Ne.start/4),Ce=Math.ceil(Ne.count/4),We=Pe%z.width,K=Math.floor(Pe/z.width),Te=Ce,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,We,K,Te,ue,Q,q,z.data)}H.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function X(H,z,Q){let q=i.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),z.isData3DTexture&&(q=i.TEXTURE_3D);let pe=G(H,z),ce=z.source;t.bindTexture(q,H.__webglTexture,i.TEXTURE0+Q);let ve=n.get(ce);if(ce.version!==ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+Q);let he=ft.getPrimaries(ft.workingColorSpace),Me=z.colorSpace===zi?null:ft.getPrimaries(z.colorSpace),Ie=z.colorSpace===zi||he===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let xe=x(z.image,!1,s.maxTextureSize);xe=Oe(z,xe);let we=r.convert(z.format,z.colorSpace),Ne=r.convert(z.type),Pe=A(z.internalFormat,we,Ne,z.colorSpace,z.isVideoTexture);b(q,z);let Ce,We=z.mipmaps,K=z.isVideoTexture!==!0,Te=ve.__version===void 0||pe===!0,ue=ce.dataReady,Ae=_(z,xe);if(z.isDepthTexture)Pe=v(z.format===pr,z.type),Te&&(K?t.texStorage2D(i.TEXTURE_2D,1,Pe,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Pe,xe.width,xe.height,0,we,Ne,null));else if(z.isDataTexture)if(We.length>0){K&&Te&&t.texStorage2D(i.TEXTURE_2D,Ae,Pe,We[0].width,We[0].height);for(let ye=0,_e=We.length;ye<_e;ye++)Ce=We[ye],K?ue&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,we,Ne,Ce.data):t.texImage2D(i.TEXTURE_2D,ye,Pe,Ce.width,Ce.height,0,we,Ne,Ce.data);z.generateMipmaps=!1}else K?(Te&&t.texStorage2D(i.TEXTURE_2D,Ae,Pe,xe.width,xe.height),ue&&J(z,xe,we,Ne)):t.texImage2D(i.TEXTURE_2D,0,Pe,xe.width,xe.height,0,we,Ne,xe.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){K&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Pe,We[0].width,We[0].height,xe.depth);for(let ye=0,_e=We.length;ye<_e;ye++)if(Ce=We[ye],z.format!==Wn)if(we!==null)if(K){if(ue)if(z.layerUpdates.size>0){let Le=mh(Ce.width,Ce.height,z.format,z.type);for(let Ge of z.layerUpdates){let xt=Ce.data.subarray(Ge*Le/Ce.data.BYTES_PER_ELEMENT,(Ge+1)*Le/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ge,Ce.width,Ce.height,1,we,xt)}z.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ce.width,Ce.height,xe.depth,we,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Pe,Ce.width,Ce.height,xe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ce.width,Ce.height,xe.depth,we,Ne,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Pe,Ce.width,Ce.height,xe.depth,0,we,Ne,Ce.data)}else{K&&Te&&t.texStorage2D(i.TEXTURE_2D,Ae,Pe,We[0].width,We[0].height);for(let ye=0,_e=We.length;ye<_e;ye++)Ce=We[ye],z.format!==Wn?we!==null?K?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,we,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Pe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?ue&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ce.width,Ce.height,we,Ne,Ce.data):t.texImage2D(i.TEXTURE_2D,ye,Pe,Ce.width,Ce.height,0,we,Ne,Ce.data)}else if(z.isDataArrayTexture)if(K){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Pe,xe.width,xe.height,xe.depth),ue)if(z.layerUpdates.size>0){let ye=mh(xe.width,xe.height,z.format,z.type);for(let _e of z.layerUpdates){let Le=xe.data.subarray(_e*ye/xe.data.BYTES_PER_ELEMENT,(_e+1)*ye/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,xe.width,xe.height,1,we,Ne,Le)}z.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,we,Ne,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,xe.width,xe.height,xe.depth,0,we,Ne,xe.data);else if(z.isData3DTexture)K?(Te&&t.texStorage3D(i.TEXTURE_3D,Ae,Pe,xe.width,xe.height,xe.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,we,Ne,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,xe.width,xe.height,xe.depth,0,we,Ne,xe.data);else if(z.isFramebufferTexture){if(Te)if(K)t.texStorage2D(i.TEXTURE_2D,Ae,Pe,xe.width,xe.height);else{let ye=xe.width,_e=xe.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(i.TEXTURE_2D,Le,Pe,ye,_e,0,we,Ne,null),ye>>=1,_e>>=1}}else if(We.length>0){if(K&&Te){let ye=Be(We[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Pe,ye.width,ye.height)}for(let ye=0,_e=We.length;ye<_e;ye++)Ce=We[ye],K?ue&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,we,Ne,Ce):t.texImage2D(i.TEXTURE_2D,ye,Pe,we,Ne,Ce);z.generateMipmaps=!1}else if(K){if(Te){let ye=Be(xe);t.texStorage2D(i.TEXTURE_2D,Ae,Pe,ye.width,ye.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ne,xe)}else t.texImage2D(i.TEXTURE_2D,0,Pe,we,Ne,xe);g(z)&&u(q),ve.__version=ce.version,z.onUpdate&&z.onUpdate(z)}H.__version=z.version}function W(H,z,Q){if(z.image.length!==6)return;let q=G(H,z),pe=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+Q);let ce=n.get(pe);if(pe.version!==ce.__version||q===!0){t.activeTexture(i.TEXTURE0+Q);let ve=ft.getPrimaries(ft.workingColorSpace),he=z.colorSpace===zi?null:ft.getPrimaries(z.colorSpace),Me=z.colorSpace===zi||ve===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ie=z.isCompressedTexture||z.image[0].isCompressedTexture,xe=z.image[0]&&z.image[0].isDataTexture,we=[];for(let _e=0;_e<6;_e++)!Ie&&!xe?we[_e]=x(z.image[_e],!0,s.maxCubemapSize):we[_e]=xe?z.image[_e].image:z.image[_e],we[_e]=Oe(z,we[_e]);let Ne=we[0],Pe=r.convert(z.format,z.colorSpace),Ce=r.convert(z.type),We=A(z.internalFormat,Pe,Ce,z.colorSpace),K=z.isVideoTexture!==!0,Te=ce.__version===void 0||q===!0,ue=pe.dataReady,Ae=_(z,Ne);b(i.TEXTURE_CUBE_MAP,z);let ye;if(Ie){K&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,We,Ne.width,Ne.height);for(let _e=0;_e<6;_e++){ye=we[_e].mipmaps;for(let Le=0;Le<ye.length;Le++){let Ge=ye[Le];z.format!==Wn?Pe!==null?K?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,0,0,Ge.width,Ge.height,Pe,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,0,0,Ge.width,Ge.height,Pe,Ce,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,We,Ge.width,Ge.height,0,Pe,Ce,Ge.data)}}}else{if(ye=z.mipmaps,K&&Te){ye.length>0&&Ae++;let _e=Be(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,We,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(xe){K?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,we[_e].width,we[_e].height,Pe,Ce,we[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,We,we[_e].width,we[_e].height,0,Pe,Ce,we[_e].data);for(let Le=0;Le<ye.length;Le++){let xt=ye[Le].image[_e].image;K?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,0,0,xt.width,xt.height,Pe,Ce,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,We,xt.width,xt.height,0,Pe,Ce,xt.data)}}else{K?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Pe,Ce,we[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,We,Pe,Ce,we[_e]);for(let Le=0;Le<ye.length;Le++){let Ge=ye[Le];K?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,0,0,Pe,Ce,Ge.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,We,Pe,Ce,Ge.image[_e])}}}g(z)&&u(i.TEXTURE_CUBE_MAP),ce.__version=pe.version,z.onUpdate&&z.onUpdate(z)}H.__version=z.version}function $(H,z,Q,q,pe,ce){let ve=r.convert(Q.format,Q.colorSpace),he=r.convert(Q.type),Me=A(Q.internalFormat,ve,he,Q.colorSpace),Ie=n.get(z),xe=n.get(Q);if(xe.__renderTarget=z,!Ie.__hasExternalTextures){let we=Math.max(1,z.width>>ce),Ne=Math.max(1,z.height>>ce);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ce,Me,we,Ne,z.depth,0,ve,he,null):t.texImage2D(pe,ce,Me,we,Ne,0,ve,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),ge(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,pe,xe.__webglTexture,0,re(z)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,pe,xe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(H,z,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,H),z.depthBuffer){let q=z.depthTexture,pe=q&&q.isDepthTexture?q.type:null,ce=v(z.stencilBuffer,pe),ve=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=re(z);ge(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ce,z.width,z.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ce,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,ce,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,H)}else{let q=z.textures;for(let pe=0;pe<q.length;pe++){let ce=q[pe],ve=r.convert(ce.format,ce.colorSpace),he=r.convert(ce.type),Me=A(ce.internalFormat,ve,he,ce.colorSpace),Ie=re(z);Q&&ge(z)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Me,z.width,z.height):ge(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Me,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,Me,z.width,z.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(H,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(z.depthTexture);q.__renderTarget=z,(!q.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),U(z.depthTexture,0);let pe=q.__webglTexture,ce=re(z);if(z.depthTexture.format===nr)ge(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(z.depthTexture.format===pr)ge(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Se(H){let z=n.get(H),Q=H.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==H.depthTexture){let q=H.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),q){let pe=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,q.removeEventListener("dispose",pe)};q.addEventListener("dispose",pe),z.__depthDisposeCallback=pe}z.__boundDepthTexture=q}if(H.depthTexture&&!z.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let q=H.texture.mipmaps;q&&q.length>0?se(z.__webglFramebuffer[0],H):se(z.__webglFramebuffer,H)}else if(Q){z.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[q]),z.__webglDepthbuffer[q]===void 0)z.__webglDepthbuffer[q]=i.createRenderbuffer(),le(z.__webglDepthbuffer[q],H,!1);else{let pe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=z.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ce)}}else{let q=H.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=i.createRenderbuffer(),le(z.__webglDepthbuffer,H,!1);else{let pe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=z.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(H,z,Q){let q=n.get(H);z!==void 0&&$(q.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Se(H)}function V(H){let z=H.texture,Q=n.get(H),q=n.get(z);H.addEventListener("dispose",E);let pe=H.textures,ce=H.isWebGLCubeRenderTarget===!0,ve=pe.length>1;if(ve||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=z.version,o.memory.textures++),ce){Q.__webglFramebuffer=[];for(let he=0;he<6;he++)if(z.mipmaps&&z.mipmaps.length>0){Q.__webglFramebuffer[he]=[];for(let Me=0;Me<z.mipmaps.length;Me++)Q.__webglFramebuffer[he][Me]=i.createFramebuffer()}else Q.__webglFramebuffer[he]=i.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){Q.__webglFramebuffer=[];for(let he=0;he<z.mipmaps.length;he++)Q.__webglFramebuffer[he]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ve)for(let he=0,Me=pe.length;he<Me;he++){let Ie=n.get(pe[he]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&ge(H)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let Me=pe[he];Q.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[he]);let Ie=r.convert(Me.format,Me.colorSpace),xe=r.convert(Me.type),we=A(Me.internalFormat,Ie,xe,Me.colorSpace,H.isXRRenderTarget===!0),Ne=re(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,we,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Q.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),le(Q.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),b(i.TEXTURE_CUBE_MAP,z);for(let he=0;he<6;he++)if(z.mipmaps&&z.mipmaps.length>0)for(let Me=0;Me<z.mipmaps.length;Me++)$(Q.__webglFramebuffer[he][Me],H,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me);else $(Q.__webglFramebuffer[he],H,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(z)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let he=0,Me=pe.length;he<Me;he++){let Ie=pe[he],xe=n.get(Ie),we=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(we=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,xe.__webglTexture),b(we,Ie),$(Q.__webglFramebuffer,H,Ie,i.COLOR_ATTACHMENT0+he,we,0),g(Ie)&&u(we)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(he=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,q.__webglTexture),b(he,z),z.mipmaps&&z.mipmaps.length>0)for(let Me=0;Me<z.mipmaps.length;Me++)$(Q.__webglFramebuffer[Me],H,z,i.COLOR_ATTACHMENT0,he,Me);else $(Q.__webglFramebuffer,H,z,i.COLOR_ATTACHMENT0,he,0);g(z)&&u(he),t.unbindTexture()}H.depthBuffer&&Se(H)}function Z(H){let z=H.textures;for(let Q=0,q=z.length;Q<q;Q++){let pe=z[Q];if(g(pe)){let ce=y(H),ve=n.get(pe).__webglTexture;t.bindTexture(ce,ve),u(ce),t.unbindTexture()}}}let j=[],me=[];function ae(H){if(H.samples>0){if(ge(H)===!1){let z=H.textures,Q=H.width,q=H.height,pe=i.COLOR_BUFFER_BIT,ce=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(H),he=z.length>1;if(he)for(let Ie=0;Ie<z.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Me=H.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ie=0;Ie<z.length;Ie++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);let xe=n.get(z[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,Q,q,0,0,Q,q,pe,i.NEAREST),c===!0&&(j.length=0,me.length=0,j.push(i.COLOR_ATTACHMENT0+Ie),H.depthBuffer&&H.resolveDepthBuffer===!1&&(j.push(ce),me.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ie=0;Ie<z.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);let xe=n.get(z[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let z=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])}}}function re(H){return Math.min(s.maxSamples,H.samples)}function ge(H){let z=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function be(H){let z=o.render.frame;d.get(H)!==z&&(d.set(H,z),H.update())}function Oe(H,z){let Q=H.colorSpace,q=H.format,pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||Q!==_s&&Q!==zi&&(ft.getTransfer(Q)===vt?(q!==Wn||pe!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),z}function Be(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=I,this.setTextureCube=h,this.rebindTextures=oe,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ge}function R_(i,e){function t(n,s=zi){let r,o=ft.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===Wn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===_o)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Ll||n===Ul||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function z_(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,uh(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,y,A,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),d(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&m(g,u,v)):u.isMeshMatcapMaterial?(r(g,u),M(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),x(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,y,A):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===jt&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===jt&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=e.get(u),A=y.envMap,v=y.envMapRotation;A&&(g.envMap.value=A,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(Rs)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,y,A){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=A*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function d(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,y){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===jt&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function M(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){let y=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,A){let v=A.program;n.uniformBlockBinding(y,v)}function l(y,A){let v=s[y.id];v===void 0&&(M(y),v=d(y),s[y.id]=v,y.addEventListener("dispose",g));let _=A.program;n.updateUBOMapping(y,_);let T=e.render.frame;r[y.id]!==T&&(p(y),r[y.id]=T)}function d(y){let A=f();y.__bindingPointIndex=A;let v=i.createBuffer(),_=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let A=s[y.id],v=y.uniforms,_=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,E=v.length;T<E;T++){let C=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,w=C.length;S<w;S++){let D=C[S];if(m(D,T,S,_)===!0){let k=D.__offset,B=Array.isArray(D.value)?D.value:[D.value],R=0;for(let U=0;U<B.length;U++){let N=B[U],I=x(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+R,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,R),R+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,A,v,_){let T=y.value,E=A+"_"+v;if(_[E]===void 0)return typeof T=="number"||typeof T=="boolean"?_[E]=T:_[E]=T.clone(),!0;{let C=_[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return _[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function M(y){let A=y.uniforms,v=0,_=16;for(let E=0,C=A.length;E<C;E++){let S=Array.isArray(A[E])?A[E]:[A[E]];for(let w=0,D=S.length;w<D;w++){let k=S[w],B=Array.isArray(k.value)?k.value:[k.value];for(let R=0,U=B.length;R<U;R++){let N=B[R],I=x(N),h=v%_,P=h%I.boundary,L=h+P;v+=P,L!==0&&_-L<I.storage&&(v+=_-L),k.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=I.storage}}}let T=v%_;return T>0&&(v+=_-T),y.__size=v,y.__cache={},this}function x(y){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function g(y){let A=y.target;A.removeEventListener("dispose",g);let v=o.indexOf(A.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,y0,v0,M0,b0,S0,w0,T0,E0,A0,C0,R0,I0,P0,D0,z0,L0,U0,N0,F0,B0,O0,k0,V0,G0,H0,W0,X0,q0,Y0,Z0,J0,K0,$0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,yg,vg,Mg,bg,Sg,wg,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Dg,zg,Lg,Ug,Ng,Fg,Bg,Og,kg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,Jg,Kg,$g,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,yx,vx,Mx,bx,Sx,wx,Tx,Ex,Ax,Cx,Rx,Ix,Px,Dx,zx,Lx,Ux,Nx,Fx,Bx,Ox,kx,nt,Re,mi,Bl,Cs,Vx,xr,qf,Ps,xh,Yf,_h,yh,vh,Mh,Is,gr,Zf,Zx,Vl,gd,jf,xd,_d,yd,Qf,ed,td,nd,id,Sh,wh,Th,bh,_r,X1,q1,od,kl,t_,n_,s_,f_,Ah,Ch,y_,S_,w_,E_,I_,P_,Rh,Ih,Rs,D_,Gl,Ft=yt(()=>{gh();gh();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,P0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,eg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,og=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ag=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rx=`#define PHONG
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
}`,Ix=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Px=`#define STANDARD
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
}`,Dx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,zx=`#define TOON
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
}`,Lx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ux=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Bx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ox=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:y0,bsdfs:v0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:z0,displacementmap_pars_vertex:L0,displacementmap_vertex:U0,emissivemap_fragment:N0,emissivemap_pars_fragment:F0,colorspace_fragment:B0,colorspace_pars_fragment:O0,envmap_fragment:k0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:eg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:tg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:lg,lights_fragment_end:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:yg,morphinstance_vertex:vg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Eg,normal_pars_fragment:Ag,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Lg,opaque_fragment:Ug,packing:Ng,premultiplied_alpha_fragment:Fg,project_vertex:Bg,dithering_fragment:Og,dithering_pars_fragment:kg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:$g,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:vx,meshbasic_vert:Mx,meshbasic_frag:bx,meshlambert_vert:Sx,meshlambert_frag:wx,meshmatcap_vert:Tx,meshmatcap_frag:Ex,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Dx,meshtoon_vert:zx,meshtoon_frag:Lx,points_vert:Ux,points_frag:Nx,shadow_vert:Fx,shadow_frag:Bx,sprite_vert:Ox,sprite_frag:kx},Re={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},mi={basic:{uniforms:sn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:sn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:sn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:sn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:sn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:sn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:sn([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:sn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:sn([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:sn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:sn([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:sn([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:sn([Re.lights,Re.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};mi.physical={uniforms:sn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};Bl={r:0,b:0,g:0},Cs=new cn,Vx=new at;xr=4,qf=[.125,.215,.35,.446,.526,.582],Ps=20,xh=new co,Yf=new Ue,_h=null,yh=0,vh=0,Mh=!1,Is=(1+Math.sqrt(5))/2,gr=1/Is,Zf=[new Y(-Is,gr,0),new Y(Is,gr,0),new Y(-gr,0,Is),new Y(gr,0,Is),new Y(0,Is,-gr),new Y(0,Is,gr),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Zx=new Y,Vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zx}=r;_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_h,yh,vh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,Ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:fr,format:Wn,colorSpace:_s,depthBuffer:!1},s=Jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=Kx(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,xh)}_sceneToCubeUV(e,t,n,s,r){let c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(Yf),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new qe({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new tt(new Tt,x),u=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,u=!0):(x.color.copy(Yf),u=!0);for(let A=0;A<6;A++){let v=A%3;v===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[A],r.y,r.z)):v===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[A]));let _=this._cubeSize;Ol(s,v*_,A>2?_:0,_,_),f.setRenderTarget(s),u&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=m,f.autoClear=p,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ol(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zf[(s-r-1)%Zf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new tt(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,M=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ps-1),x=r/M,g=isFinite(r)?1+Math.floor(d*x):Ps;g>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ps}`);let u=[],y=0;for(let E=0;E<Ps;++E){let C=E/x,S=Math.exp(-C*C/2);u.push(S),E===0?y+=S:E<g&&(y+=2*S)}for(let E=0;E<u.length;E++)u[E]=u[E]/y;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:A}=this;p.dTheta.value=M,p.mipInt.value=A-n;let v=this._sizeLods[s],_=3*v*(s>A-xr?s-A+xr:0),T=4*(this._cubeSize-v);Ol(t,_,T,3*v,2*v),c.setRenderTarget(t),c.render(f,xh)}};gd=new ln,jf=new Qr(1,1),xd=new Xr,_d=new ya,yd=new Kr,Qf=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S1(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;_r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);W1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};X1=37297,q1=0;od=new $e;kl=new Y;t_=/^[ \t]*#include +<([\w\d./]+)>/gm;n_=new Map;s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;f_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};y_=0;S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;E_={[qa]:Ya,[Za]:$a,[Ja]:ja,[xs]:Ka,[Ya]:qa,[$a]:Za,[ja]:Ja,[Ka]:xs};I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:I_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,p=null,m=null,M=null,x=typeof XRWebGLBinding<"u",g=new Rh,u={},y=t.getContextAttributes(),A=null,v=null,_=[],T=[],E=new Ve,C=null,S=new Kt;S.viewport=new Lt;let w=new Kt;w.viewport=new Lt;let D=[S,w],k=new Xa,B=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let W=_[X];return W===void 0&&(W=new or,_[X]=W),W.getTargetRaySpace()},this.getControllerGrip=function(X){let W=_[X];return W===void 0&&(W=new or,_[X]=W),W.getGripSpace()},this.getHand=function(X){let W=_[X];return W===void 0&&(W=new or,_[X]=W),W.getHandSpace()};function U(X){let W=T.indexOf(X.inputSource);if(W===-1)return;let $=_[W];$!==void 0&&($.update(X.inputSource,X.frame,l||o),$.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",I);for(let X=0;X<_.length;X++){let W=T[X];W!==null&&(T[X]=null,_[X].disconnect(W))}B=null,R=null,g.reset();for(let X in u)delete u[X];e.setRenderTarget(A),m=null,p=null,f=null,s=null,v=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,le=null,se=null;y.depth&&(se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=y.stencil?pr:nr,le=y.stencil?dr:is);let Se={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Se),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new fi(p.textureWidth,p.textureHeight,{format:Wn,type:ai,depthTexture:new Qr(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new fi(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(X){for(let W=0;W<X.removed.length;W++){let $=X.removed[W],le=T.indexOf($);le>=0&&(T[le]=null,_[le].disconnect($))}for(let W=0;W<X.added.length;W++){let $=X.added[W],le=T.indexOf($);if(le===-1){for(let Se=0;Se<_.length;Se++)if(Se>=T.length){T.push($),le=Se;break}else if(T[Se]===null){T[Se]=$,le=Se;break}if(le===-1)break}let se=_[le];se&&se.connect($)}}let h=new Y,P=new Y;function L(X,W,$){h.setFromMatrixPosition(W.matrixWorld),P.setFromMatrixPosition($.matrixWorld);let le=h.distanceTo(P),se=W.projectionMatrix.elements,Se=$.projectionMatrix.elements,oe=se[14]/(se[10]-1),V=se[14]/(se[10]+1),Z=(se[9]+1)/se[5],j=(se[9]-1)/se[5],me=(se[8]-1)/se[0],ae=(Se[8]+1)/Se[0],re=oe*me,ge=oe*ae,be=le/(-me+ae),Oe=be*-me;if(W.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Oe),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),se[10]===-1)X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Be=oe+be,H=V+be,z=re-Oe,Q=ge+(le-Oe),q=Z*V/H*Be,pe=j*V/H*Be;X.projectionMatrix.makePerspective(z,Q,q,pe,Be,H),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function F(X,W){W===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(W.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let W=X.near,$=X.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&($=g.depthFar)),k.near=w.near=S.near=W,k.far=w.far=S.far=$,(B!==k.near||R!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,R=k.far),k.layers.mask=X.layers.mask|6,S.layers.mask=k.layers.mask&3,w.layers.mask=k.layers.mask&5;let le=X.parent,se=k.cameras;F(k,le);for(let Se=0;Se<se.length;Se++)F(se[Se],le);se.length===2?L(k,S,w):k.projectionMatrix.copy(S.projectionMatrix),b(X,k,le)};function b(X,W,$){$===null?X.matrix.copy(W.matrixWorld):(X.matrix.copy($.matrixWorld),X.matrix.invert(),X.matrix.multiply(W.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ys*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(X){return u[X]};let G=null;function ie(X,W){if(d=W.getViewerPose(l||o),M=W,d!==null){let $=d.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let le=!1;$.length!==k.cameras.length&&(k.cameras.length=0,le=!0);for(let V=0;V<$.length;V++){let Z=$[V],j=null;if(m!==null)j=m.getViewport(Z);else{let ae=f.getViewSubImage(p,Z);j=ae.viewport,V===0&&(e.setRenderTargetTextures(v,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(v))}let me=D[V];me===void 0&&(me=new Kt,me.layers.enable(V),me.viewport=new Lt,D[V]=me),me.matrix.fromArray(Z.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Z.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(j.x,j.y,j.width,j.height),V===0&&(k.matrix.copy(me.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),le===!0&&k.cameras.push(me)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let V=f.getDepthInformation($[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let V=0;V<$.length;V++){let Z=$[V].camera;if(Z){let j=u[Z];j||(j=new eo,u[Z]=j);let me=f.getCameraImage(Z);j.sourceTexture=me}}}}for(let $=0;$<_.length;$++){let le=T[$],se=_[$];le!==null&&se!==void 0&&se.update(le,W,l||o)}G&&G(X,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),M=null}let J=new md;J.setAnimationLoop(ie),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},Rs=new cn,D_=new at;Gl=class{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=new Uint32Array(4),x=new Int32Array(4),g=null,u=null,y=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=wt;let T=0,E=0,C=null,S=-1,w=null,D=new Lt,k=new Lt,B=null,R=new Ue(0),U=0,N=t.width,I=t.height,h=1,P=null,L=null,F=new Lt(0,0,N,I),b=new Lt(0,0,N,I),G=!1,ie=new di,J=!1,X=!1,W=new at,$=new Y,le=new Lt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function oe(){return C===null?h:1}let V=n;function Z(O,ee){return t.getContext(O,ee)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ye,!1),V===null){let ee="webgl2";if(V=Z(ee,O),V===null)throw Z(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let j,me,ae,re,ge,be,Oe,Be,H,z,Q,q,pe,ce,ve,he,Me,Ie,xe,we,Ne,Pe,Ce,We;function K(){j=new jx(V),j.init(),Pe=new R_(V,j),me=new Xx(V,j,e,Pe),ae=new A_(V,j),me.reversedDepthBuffer&&p&&ae.buffers.depth.setReversed(!0),re=new t1(V),ge=new p_,be=new C_(V,j,ae,ge,me,Pe,re),Oe=new Yx(v),Be=new $x(v),H=new a0(V),Ce=new Hx(V,H),z=new Qx(V,H,re,Ce),Q=new i1(V,z,H,re),xe=new n1(V,me,be),he=new qx(ge),q=new d_(v,Oe,Be,j,me,Ce,he),pe=new z_(v,ge),ce=new g_,ve=new b_(j),Ie=new Gx(v,Oe,Be,ae,Q,m,c),Me=new T_(v,Q,me),We=new L_(V,re,me,ae),we=new Wx(V,j,re),Ne=new e1(V,j,re),re.programs=q.programs,v.capabilities=me,v.extensions=j,v.properties=ge,v.renderLists=ce,v.shadowMap=Me,v.state=ae,v.info=re}K();let Te=new Ih(v,V);this.xr=Te,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let O=j.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=j.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return h},this.setPixelRatio=function(O){O!==void 0&&(h=O,this.setSize(N,I,!1))},this.getSize=function(O){return O.set(N,I)},this.setSize=function(O,ee,fe=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=O,I=ee,t.width=Math.floor(O*h),t.height=Math.floor(ee*h),fe===!0&&(t.style.width=O+"px",t.style.height=ee+"px"),this.setViewport(0,0,O,ee)},this.getDrawingBufferSize=function(O){return O.set(N*h,I*h).floor()},this.setDrawingBufferSize=function(O,ee,fe){N=O,I=ee,h=fe,t.width=Math.floor(O*fe),t.height=Math.floor(ee*fe),this.setViewport(0,0,O,ee)},this.getCurrentViewport=function(O){return O.copy(D)},this.getViewport=function(O){return O.copy(F)},this.setViewport=function(O,ee,fe,de){O.isVector4?F.set(O.x,O.y,O.z,O.w):F.set(O,ee,fe,de),ae.viewport(D.copy(F).multiplyScalar(h).round())},this.getScissor=function(O){return O.copy(b)},this.setScissor=function(O,ee,fe,de){O.isVector4?b.set(O.x,O.y,O.z,O.w):b.set(O,ee,fe,de),ae.scissor(k.copy(b).multiplyScalar(h).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(O){ae.setScissorTest(G=O)},this.setOpaqueSort=function(O){P=O},this.setTransparentSort=function(O){L=O},this.getClearColor=function(O){return O.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(O=!0,ee=!0,fe=!0){let de=0;if(O){let te=!1;if(C!==null){let Ee=C.texture.format;te=Ee===ll||Ee===al||Ee===ol}if(te){let Ee=C.texture.type,De=Ee===ai||Ee===is||Ee===ur||Ee===dr||Ee===il||Ee===sl,ke=Ie.getClearColor(),Fe=Ie.getClearAlpha(),Ze=ke.r,Je=ke.g,He=ke.b;De?(M[0]=Ze,M[1]=Je,M[2]=He,M[3]=Fe,V.clearBufferuiv(V.COLOR,0,M)):(x[0]=Ze,x[1]=Je,x[2]=He,x[3]=Fe,V.clearBufferiv(V.COLOR,0,x))}else de|=V.COLOR_BUFFER_BIT}ee&&(de|=V.DEPTH_BUFFER_BIT),fe&&(de|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ie.dispose(),ce.dispose(),ve.dispose(),ge.dispose(),Oe.dispose(),Be.dispose(),Q.dispose(),Ce.dispose(),We.dispose(),q.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",_n),Te.removeEventListener("sessionend",cs),Qn.stop()};function ue(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let O=re.autoReset,ee=Me.enabled,fe=Me.autoUpdate,de=Me.needsUpdate,te=Me.type;K(),re.autoReset=O,Me.enabled=ee,Me.autoUpdate=fe,Me.needsUpdate=de,Me.type=te}function ye(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function _e(O){let ee=O.target;ee.removeEventListener("dispose",_e),Le(ee)}function Le(O){Ge(O),ge.remove(O)}function Ge(O){let ee=ge.get(O).programs;ee!==void 0&&(ee.forEach(function(fe){q.releaseProgram(fe)}),O.isShaderMaterial&&q.releaseShaderCache(O))}this.renderBufferDirect=function(O,ee,fe,de,te,Ee){ee===null&&(ee=se);let De=te.isMesh&&te.matrixWorld.determinant()<0,ke=Bp(O,ee,fe,de,te);ae.setMaterial(de,De);let Fe=fe.index,Ze=1;if(de.wireframe===!0){if(Fe=z.getWireframeAttribute(fe),Fe===void 0)return;Ze=2}let Je=fe.drawRange,He=fe.attributes.position,ot=Je.start*Ze,bt=(Je.start+Je.count)*Ze;Ee!==null&&(ot=Math.max(ot,Ee.start*Ze),bt=Math.min(bt,(Ee.start+Ee.count)*Ze)),Fe!==null?(ot=Math.max(ot,0),bt=Math.min(bt,Fe.count)):He!=null&&(ot=Math.max(ot,0),bt=Math.min(bt,He.count));let Nt=bt-ot;if(Nt<0||Nt===1/0)return;Ce.setup(te,de,ke,fe,Fe);let Et,St=we;if(Fe!==null&&(Et=H.get(Fe),St=Ne,St.setIndex(Et)),te.isMesh)de.wireframe===!0?(ae.setLineWidth(de.wireframeLinewidth*oe()),St.setMode(V.LINES)):St.setMode(V.TRIANGLES);else if(te.isLine){let Xe=de.linewidth;Xe===void 0&&(Xe=1),ae.setLineWidth(Xe*oe()),te.isLineSegments?St.setMode(V.LINES):te.isLineLoop?St.setMode(V.LINE_LOOP):St.setMode(V.LINE_STRIP)}else te.isPoints?St.setMode(V.POINTS):te.isSprite&&St.setMode(V.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))St.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Xe=te._multiDrawStarts,Dt=te._multiDrawCounts,gt=te._multiDrawCount,An=Fe?H.get(Fe).bytesPerElement:1,ks=ge.get(de).currentProgram.getUniforms();for(let Cn=0;Cn<gt;Cn++)ks.setValue(V,"_gl_DrawID",Cn),St.render(Xe[Cn]/An,Dt[Cn])}else if(te.isInstancedMesh)St.renderInstances(ot,Nt,te.count);else if(fe.isInstancedBufferGeometry){let Xe=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Dt=Math.min(fe.instanceCount,Xe);St.renderInstances(ot,Nt,Dt)}else St.render(ot,Nt)};function xt(O,ee,fe){O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1?(O.side=jt,O.needsUpdate=!0,ko(O,ee,fe),O.side=Ai,O.needsUpdate=!0,ko(O,ee,fe),O.side=bn):ko(O,ee,fe)}this.compile=function(O,ee,fe=null){fe===null&&(fe=O),u=ve.get(fe),u.init(ee),A.push(u),fe.traverseVisible(function(te){te.isLight&&te.layers.test(ee.layers)&&(u.pushLight(te),te.castShadow&&u.pushShadow(te))}),O!==fe&&O.traverseVisible(function(te){te.isLight&&te.layers.test(ee.layers)&&(u.pushLight(te),te.castShadow&&u.pushShadow(te))}),u.setupLights();let de=new Set;return O.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){let ke=Ee[De];xt(ke,fe,te),de.add(ke)}else xt(Ee,fe,te),de.add(Ee)}),u=A.pop(),de},this.compileAsync=function(O,ee,fe=null){let de=this.compile(O,ee,fe);return new Promise(te=>{function Ee(){if(de.forEach(function(De){ge.get(De).currentProgram.isReady()&&de.delete(De)}),de.size===0){te(O);return}setTimeout(Ee,10)}j.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ut=null;function jn(O){ut&&ut(O)}function _n(){Qn.stop()}function cs(){Qn.start()}let Qn=new md;Qn.setAnimationLoop(jn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(O){ut=O,Te.setAnimationLoop(O),O===null?Qn.stop():Qn.start()},Te.addEventListener("sessionstart",_n),Te.addEventListener("sessionend",cs),this.render=function(O,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(ee),ee=Te.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,ee,C),u=ve.get(O,A.length),u.init(ee),A.push(u),W.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ie.setFromProjectionMatrix(W,ii,ee.reversedDepth),X=this.localClippingEnabled,J=he.init(this.clippingPlanes,X),g=ce.get(O,y.length),g.init(),y.push(g),Te.enabled===!0&&Te.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&vi(Ee,ee,-1/0,v.sortObjects)}vi(O,ee,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(P,L),Se=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Se&&Ie.addToRenderList(g,O),this.info.render.frame++,J===!0&&he.beginShadows();let fe=u.state.shadowsArray;Me.render(fe,O,ee),J===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=g.opaque,te=g.transmissive;if(u.setupLights(),ee.isArrayCamera){let Ee=ee.cameras;if(te.length>0)for(let De=0,ke=Ee.length;De<ke;De++){let Fe=Ee[De];mu(de,te,O,Fe)}Se&&Ie.render(O);for(let De=0,ke=Ee.length;De<ke;De++){let Fe=Ee[De];pu(g,O,Fe,Fe.viewport)}}else te.length>0&&mu(de,te,O,ee),Se&&Ie.render(O),pu(g,O,ee);C!==null&&E===0&&(be.updateMultisampleRenderTarget(C),be.updateRenderTargetMipmap(C)),O.isScene===!0&&O.onAfterRender(v,O,ee),Ce.resetDefaultState(),S=-1,w=null,A.pop(),A.length>0?(u=A[A.length-1],J===!0&&he.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function vi(O,ee,fe,de){if(O.visible===!1)return;if(O.layers.test(ee.layers)){if(O.isGroup)fe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ee);else if(O.isLight)u.pushLight(O),O.castShadow&&u.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||ie.intersectsSprite(O)){de&&le.setFromMatrixPosition(O.matrixWorld).applyMatrix4(W);let De=Q.update(O),ke=O.material;ke.visible&&g.push(O,De,ke,fe,le.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||ie.intersectsObject(O))){let De=Q.update(O),ke=O.material;if(de&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),le.copy(O.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),le.copy(De.boundingSphere.center)),le.applyMatrix4(O.matrixWorld).applyMatrix4(W)),Array.isArray(ke)){let Fe=De.groups;for(let Ze=0,Je=Fe.length;Ze<Je;Ze++){let He=Fe[Ze],ot=ke[He.materialIndex];ot&&ot.visible&&g.push(O,De,ot,fe,le.z,He)}}else ke.visible&&g.push(O,De,ke,fe,le.z,null)}}let Ee=O.children;for(let De=0,ke=Ee.length;De<ke;De++)vi(Ee[De],ee,fe,de)}function pu(O,ee,fe,de){let te=O.opaque,Ee=O.transmissive,De=O.transparent;u.setupLightsView(fe),J===!0&&he.setGlobalState(v.clippingPlanes,fe),de&&ae.viewport(D.copy(de)),te.length>0&&Oo(te,ee,fe),Ee.length>0&&Oo(Ee,ee,fe),De.length>0&&Oo(De,ee,fe),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function mu(O,ee,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[de.id]===void 0&&(u.state.transmissionRenderTarget[de.id]=new fi(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?fr:ai,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Ee=u.state.transmissionRenderTarget[de.id],De=de.viewport||D;Ee.setSize(De.z*v.transmissionResolutionScale,De.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),Fe=v.getActiveCubeFace(),Ze=v.getActiveMipmapLevel();v.setRenderTarget(Ee),v.getClearColor(R),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Se&&Ie.render(fe);let Je=v.toneMapping;v.toneMapping=Di;let He=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),u.setupLightsView(de),J===!0&&he.setGlobalState(v.clippingPlanes,de),Oo(O,fe,de),be.updateMultisampleRenderTarget(Ee),be.updateRenderTargetMipmap(Ee),j.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let bt=0,Nt=ee.length;bt<Nt;bt++){let Et=ee[bt],St=Et.object,Xe=Et.geometry,Dt=Et.material,gt=Et.group;if(Dt.side===bn&&St.layers.test(de.layers)){let An=Dt.side;Dt.side=jt,Dt.needsUpdate=!0,gu(St,fe,de,Xe,Dt,gt),Dt.side=An,Dt.needsUpdate=!0,ot=!0}}ot===!0&&(be.updateMultisampleRenderTarget(Ee),be.updateRenderTargetMipmap(Ee))}v.setRenderTarget(ke,Fe,Ze),v.setClearColor(R,U),He!==void 0&&(de.viewport=He),v.toneMapping=Je}function Oo(O,ee,fe){let de=ee.isScene===!0?ee.overrideMaterial:null;for(let te=0,Ee=O.length;te<Ee;te++){let De=O[te],ke=De.object,Fe=De.geometry,Ze=De.group,Je=De.material;Je.allowOverride===!0&&de!==null&&(Je=de),ke.layers.test(fe.layers)&&gu(ke,ee,fe,Fe,Je,Ze)}}function gu(O,ee,fe,de,te,Ee){O.onBeforeRender(v,ee,fe,de,te,Ee),O.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),te.onBeforeRender(v,ee,fe,de,O,Ee),te.transparent===!0&&te.side===bn&&te.forceSinglePass===!1?(te.side=jt,te.needsUpdate=!0,v.renderBufferDirect(fe,ee,de,te,O,Ee),te.side=Ai,te.needsUpdate=!0,v.renderBufferDirect(fe,ee,de,te,O,Ee),te.side=bn):v.renderBufferDirect(fe,ee,de,te,O,Ee),O.onAfterRender(v,ee,fe,de,te,Ee)}function ko(O,ee,fe){ee.isScene!==!0&&(ee=se);let de=ge.get(O),te=u.state.lights,Ee=u.state.shadowsArray,De=te.state.version,ke=q.getParameters(O,te.state,Ee,ee,fe),Fe=q.getProgramCacheKey(ke),Ze=de.programs;de.environment=O.isMeshStandardMaterial?ee.environment:null,de.fog=ee.fog,de.envMap=(O.isMeshStandardMaterial?Be:Oe).get(O.envMap||de.environment),de.envMapRotation=de.environment!==null&&O.envMap===null?ee.environmentRotation:O.envMapRotation,Ze===void 0&&(O.addEventListener("dispose",_e),Ze=new Map,de.programs=Ze);let Je=Ze.get(Fe);if(Je!==void 0){if(de.currentProgram===Je&&de.lightsStateVersion===De)return _u(O,ke),Je}else ke.uniforms=q.getUniforms(O),O.onBeforeCompile(ke,v),Je=q.acquireProgram(ke,Fe),Ze.set(Fe,Je),de.uniforms=ke.uniforms;let He=de.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(He.clippingPlanes=he.uniform),_u(O,ke),de.needsLights=kp(O),de.lightsStateVersion=De,de.needsLights&&(He.ambientLightColor.value=te.state.ambient,He.lightProbe.value=te.state.probe,He.directionalLights.value=te.state.directional,He.directionalLightShadows.value=te.state.directionalShadow,He.spotLights.value=te.state.spot,He.spotLightShadows.value=te.state.spotShadow,He.rectAreaLights.value=te.state.rectArea,He.ltc_1.value=te.state.rectAreaLTC1,He.ltc_2.value=te.state.rectAreaLTC2,He.pointLights.value=te.state.point,He.pointLightShadows.value=te.state.pointShadow,He.hemisphereLights.value=te.state.hemi,He.directionalShadowMap.value=te.state.directionalShadowMap,He.directionalShadowMatrix.value=te.state.directionalShadowMatrix,He.spotShadowMap.value=te.state.spotShadowMap,He.spotLightMatrix.value=te.state.spotLightMatrix,He.spotLightMap.value=te.state.spotLightMap,He.pointShadowMap.value=te.state.pointShadowMap,He.pointShadowMatrix.value=te.state.pointShadowMatrix),de.currentProgram=Je,de.uniformsList=null,Je}function xu(O){if(O.uniformsList===null){let ee=O.currentProgram.getUniforms();O.uniformsList=_r.seqWithValue(ee.seq,O.uniforms)}return O.uniformsList}function _u(O,ee){let fe=ge.get(O);fe.outputColorSpace=ee.outputColorSpace,fe.batching=ee.batching,fe.batchingColor=ee.batchingColor,fe.instancing=ee.instancing,fe.instancingColor=ee.instancingColor,fe.instancingMorph=ee.instancingMorph,fe.skinning=ee.skinning,fe.morphTargets=ee.morphTargets,fe.morphNormals=ee.morphNormals,fe.morphColors=ee.morphColors,fe.morphTargetsCount=ee.morphTargetsCount,fe.numClippingPlanes=ee.numClippingPlanes,fe.numIntersection=ee.numClipIntersection,fe.vertexAlphas=ee.vertexAlphas,fe.vertexTangents=ee.vertexTangents,fe.toneMapping=ee.toneMapping}function Bp(O,ee,fe,de,te){ee.isScene!==!0&&(ee=se),be.resetTextureUnits();let Ee=ee.fog,De=de.isMeshStandardMaterial?ee.environment:null,ke=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_s,Fe=(de.isMeshStandardMaterial?Be:Oe).get(de.envMap||De),Ze=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,Je=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),He=!!fe.morphAttributes.position,ot=!!fe.morphAttributes.normal,bt=!!fe.morphAttributes.color,Nt=Di;de.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let Et=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,St=Et!==void 0?Et.length:0,Xe=ge.get(de),Dt=u.state.lights;if(J===!0&&(X===!0||O!==w)){let on=O===w&&de.id===S;he.setState(de,O,on)}let gt=!1;de.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Dt.state.version||Xe.outputColorSpace!==ke||te.isBatchedMesh&&Xe.batching===!1||!te.isBatchedMesh&&Xe.batching===!0||te.isBatchedMesh&&Xe.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Xe.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||te.isInstancedMesh&&Xe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Xe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Xe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Xe.instancingMorph===!1&&te.morphTexture!==null||Xe.envMap!==Fe||de.fog===!0&&Xe.fog!==Ee||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==he.numPlanes||Xe.numIntersection!==he.numIntersection)||Xe.vertexAlphas!==Ze||Xe.vertexTangents!==Je||Xe.morphTargets!==He||Xe.morphNormals!==ot||Xe.morphColors!==bt||Xe.toneMapping!==Nt||Xe.morphTargetsCount!==St)&&(gt=!0):(gt=!0,Xe.__version=de.version);let An=Xe.currentProgram;gt===!0&&(An=ko(de,ee,te));let ks=!1,Cn=!1,Rr=!1,zt=An.getUniforms(),Fn=Xe.uniforms;if(ae.useProgram(An.program)&&(ks=!0,Cn=!0,Rr=!0),de.id!==S&&(S=de.id,Cn=!0),ks||w!==O){ae.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),zt.setValue(V,"projectionMatrix",O.projectionMatrix),zt.setValue(V,"viewMatrix",O.matrixWorldInverse);let yn=zt.map.cameraPosition;yn!==void 0&&yn.setValue(V,$.setFromMatrixPosition(O.matrixWorld)),me.logarithmicDepthBuffer&&zt.setValue(V,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&zt.setValue(V,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,Cn=!0,Rr=!0)}if(te.isSkinnedMesh){zt.setOptional(V,te,"bindMatrix"),zt.setOptional(V,te,"bindMatrixInverse");let on=te.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),zt.setValue(V,"boneTexture",on.boneTexture,be))}te.isBatchedMesh&&(zt.setOptional(V,te,"batchingTexture"),zt.setValue(V,"batchingTexture",te._matricesTexture,be),zt.setOptional(V,te,"batchingIdTexture"),zt.setValue(V,"batchingIdTexture",te._indirectTexture,be),zt.setOptional(V,te,"batchingColorTexture"),te._colorsTexture!==null&&zt.setValue(V,"batchingColorTexture",te._colorsTexture,be));let Bn=fe.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&xe.update(te,fe,An),(Cn||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,zt.setValue(V,"receiveShadow",te.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Fn.envMap.value=Fe,Fn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&ee.environment!==null&&(Fn.envMapIntensity.value=ee.environmentIntensity),Cn&&(zt.setValue(V,"toneMappingExposure",v.toneMappingExposure),Xe.needsLights&&Op(Fn,Rr),Ee&&de.fog===!0&&pe.refreshFogUniforms(Fn,Ee),pe.refreshMaterialUniforms(Fn,de,h,I,u.state.transmissionRenderTarget[O.id]),_r.upload(V,xu(Xe),Fn,be)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(_r.upload(V,xu(Xe),Fn,be),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&zt.setValue(V,"center",te.center),zt.setValue(V,"modelViewMatrix",te.modelViewMatrix),zt.setValue(V,"normalMatrix",te.normalMatrix),zt.setValue(V,"modelMatrix",te.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let on=de.uniformsGroups;for(let yn=0,uc=on.length;yn<uc;yn++){let hs=on[yn];We.update(hs,An),We.bind(hs,An)}}return An}function Op(O,ee){O.ambientLightColor.needsUpdate=ee,O.lightProbe.needsUpdate=ee,O.directionalLights.needsUpdate=ee,O.directionalLightShadows.needsUpdate=ee,O.pointLights.needsUpdate=ee,O.pointLightShadows.needsUpdate=ee,O.spotLights.needsUpdate=ee,O.spotLightShadows.needsUpdate=ee,O.rectAreaLights.needsUpdate=ee,O.hemisphereLights.needsUpdate=ee}function kp(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(O,ee,fe){let de=ge.get(O);de.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),ge.get(O.texture).__webglTexture=ee,ge.get(O.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ee){let fe=ge.get(O);fe.__webglFramebuffer=ee,fe.__useDefaultFramebuffer=ee===void 0};let Vp=V.createFramebuffer();this.setRenderTarget=function(O,ee=0,fe=0){C=O,T=ee,E=fe;let de=!0,te=null,Ee=!1,De=!1;if(O){let Fe=ge.get(O);if(Fe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(V.FRAMEBUFFER,null),de=!1;else if(Fe.__webglFramebuffer===void 0)be.setupRenderTarget(O);else if(Fe.__hasExternalTextures)be.rebindTextures(O,ge.get(O.texture).__webglTexture,ge.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let He=O.depthTexture;if(Fe.__boundDepthTexture!==He){if(He!==null&&ge.has(He)&&(O.width!==He.image.width||O.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(O)}}let Ze=O.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(De=!0);let Je=ge.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Je[ee])?te=Je[ee][fe]:te=Je[ee],Ee=!0):O.samples>0&&be.useMultisampledRTT(O)===!1?te=ge.get(O).__webglMultisampledFramebuffer:Array.isArray(Je)?te=Je[fe]:te=Je,D.copy(O.viewport),k.copy(O.scissor),B=O.scissorTest}else D.copy(F).multiplyScalar(h).floor(),k.copy(b).multiplyScalar(h).floor(),B=G;if(fe!==0&&(te=Vp),ae.bindFramebuffer(V.FRAMEBUFFER,te)&&de&&ae.drawBuffers(O,te),ae.viewport(D),ae.scissor(k),ae.setScissorTest(B),Ee){let Fe=ge.get(O.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe.__webglTexture,fe)}else if(De){let Fe=ee;for(let Ze=0;Ze<O.textures.length;Ze++){let Je=ge.get(O.textures[Ze]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,fe,Fe)}}else if(O!==null&&fe!==0){let Fe=ge.get(O.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Fe.__webglTexture,fe)}S=-1},this.readRenderTargetPixels=function(O,ee,fe,de,te,Ee,De,ke=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ge.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe){ae.bindFramebuffer(V.FRAMEBUFFER,Fe);try{let Ze=O.textures[ke],Je=Ze.format,He=Ze.type;if(!me.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=O.width-de&&fe>=0&&fe<=O.height-te&&(O.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ke),V.readPixels(ee,fe,de,te,Pe.convert(Je),Pe.convert(He),Ee))}finally{let Ze=C!==null?ge.get(C).__webglFramebuffer:null;ae.bindFramebuffer(V.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(O,ee,fe,de,te,Ee,De,ke=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ge.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe)if(ee>=0&&ee<=O.width-de&&fe>=0&&fe<=O.height-te){ae.bindFramebuffer(V.FRAMEBUFFER,Fe);let Ze=O.textures[ke],Je=Ze.format,He=Ze.type;if(!me.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ot),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),O.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ke),V.readPixels(ee,fe,de,te,Pe.convert(Je),Pe.convert(He),0);let bt=C!==null?ge.get(C).__webglFramebuffer:null;ae.bindFramebuffer(V.FRAMEBUFFER,bt);let Nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Hf(V,Nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ot),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.deleteBuffer(ot),V.deleteSync(Nt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,ee=null,fe=0){let de=Math.pow(2,-fe),te=Math.floor(O.image.width*de),Ee=Math.floor(O.image.height*de),De=ee!==null?ee.x:0,ke=ee!==null?ee.y:0;be.setTexture2D(O,0),V.copyTexSubImage2D(V.TEXTURE_2D,fe,0,0,De,ke,te,Ee),ae.unbindTexture()};let Gp=V.createFramebuffer(),Hp=V.createFramebuffer();this.copyTextureToTexture=function(O,ee,fe=null,de=null,te=0,Ee=null){Ee===null&&(te!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=te,te=0):Ee=0);let De,ke,Fe,Ze,Je,He,ot,bt,Nt,Et=O.isCompressedTexture?O.mipmaps[Ee]:O.image;if(fe!==null)De=fe.max.x-fe.min.x,ke=fe.max.y-fe.min.y,Fe=fe.isBox3?fe.max.z-fe.min.z:1,Ze=fe.min.x,Je=fe.min.y,He=fe.isBox3?fe.min.z:0;else{let Bn=Math.pow(2,-te);De=Math.floor(Et.width*Bn),ke=Math.floor(Et.height*Bn),O.isDataArrayTexture?Fe=Et.depth:O.isData3DTexture?Fe=Math.floor(Et.depth*Bn):Fe=1,Ze=0,Je=0,He=0}de!==null?(ot=de.x,bt=de.y,Nt=de.z):(ot=0,bt=0,Nt=0);let St=Pe.convert(ee.format),Xe=Pe.convert(ee.type),Dt;ee.isData3DTexture?(be.setTexture3D(ee,0),Dt=V.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(be.setTexture2DArray(ee,0),Dt=V.TEXTURE_2D_ARRAY):(be.setTexture2D(ee,0),Dt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ee.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ee.unpackAlignment);let gt=V.getParameter(V.UNPACK_ROW_LENGTH),An=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ks=V.getParameter(V.UNPACK_SKIP_PIXELS),Cn=V.getParameter(V.UNPACK_SKIP_ROWS),Rr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Et.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Et.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,Je),V.pixelStorei(V.UNPACK_SKIP_IMAGES,He);let zt=O.isDataArrayTexture||O.isData3DTexture,Fn=ee.isDataArrayTexture||ee.isData3DTexture;if(O.isDepthTexture){let Bn=ge.get(O),on=ge.get(ee),yn=ge.get(Bn.__renderTarget),uc=ge.get(on.__renderTarget);ae.bindFramebuffer(V.READ_FRAMEBUFFER,yn.__webglFramebuffer),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,uc.__webglFramebuffer);for(let hs=0;hs<Fe;hs++)zt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ge.get(O).__webglTexture,te,He+hs),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ge.get(ee).__webglTexture,Ee,Nt+hs)),V.blitFramebuffer(Ze,Je,De,ke,ot,bt,De,ke,V.DEPTH_BUFFER_BIT,V.NEAREST);ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(te!==0||O.isRenderTargetTexture||ge.has(O)){let Bn=ge.get(O),on=ge.get(ee);ae.bindFramebuffer(V.READ_FRAMEBUFFER,Gp),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,Hp);for(let yn=0;yn<Fe;yn++)zt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bn.__webglTexture,te,He+yn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Bn.__webglTexture,te),Fn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,Ee,Nt+yn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,Ee),te!==0?V.blitFramebuffer(Ze,Je,De,ke,ot,bt,De,ke,V.COLOR_BUFFER_BIT,V.NEAREST):Fn?V.copyTexSubImage3D(Dt,Ee,ot,bt,Nt+yn,Ze,Je,De,ke):V.copyTexSubImage2D(Dt,Ee,ot,bt,Ze,Je,De,ke);ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Fn?O.isDataTexture||O.isData3DTexture?V.texSubImage3D(Dt,Ee,ot,bt,Nt,De,ke,Fe,St,Xe,Et.data):ee.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,Ee,ot,bt,Nt,De,ke,Fe,St,Et.data):V.texSubImage3D(Dt,Ee,ot,bt,Nt,De,ke,Fe,St,Xe,Et):O.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ee,ot,bt,De,ke,St,Xe,Et.data):O.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ee,ot,bt,Et.width,Et.height,St,Et.data):V.texSubImage2D(V.TEXTURE_2D,Ee,ot,bt,De,ke,St,Xe,Et);V.pixelStorei(V.UNPACK_ROW_LENGTH,gt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,An),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ks),V.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Rr),Ee===0&&ee.generateMipmaps&&V.generateMipmap(Dt),ae.unbindTexture()},this.initRenderTarget=function(O){ge.get(O).__webglFramebuffer===void 0&&be.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?be.setTextureCube(O,0):O.isData3DTexture?be.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?be.setTexture2DArray(O,0):be.setTexture2D(O,0),ae.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,ae.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function Md(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Pt,l=0;for(let d=0;d<i.length;++d){let f=i[d],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,d),l+=m}}if(t){let d=0,f=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let M=0;M<m.count;++M)f.push(m.getX(M)+d);d+=i[p].attributes.position.count}c.setIndex(f)}for(let d in r){let f=vd(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(let d in o){let f=o[d][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<f;++p){let m=[];for(let x=0;x<o[d].length;++x)m.push(o[d][x][p]);let M=vd(m);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(M)}}return c}function vd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let d=i[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new Gt(o,t,n),c=0;for(let l=0;l<i.length;++l){let d=i[l];if(d.isInterleavedBufferAttribute){let f=c/t;for(let p=0,m=d.count;p<m;p++)for(let M=0;M<t;M++){let x=d.getComponent(p,M);a.setComponent(p+f,M,x)}}else o.set(d.array,c);c+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var bd=yt(()=>{Ft()});function qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Mo.copy(e),Mo[n]=0,Mo.normalize();let l=.5*o/(o+a),d=1-Mo.angleTo(i)/c;return Math.sign(Mo[t])===1?d*l:a/(o+a)+l+l*(1-d)}var Mo,vr,Dh=yt(()=>{Ft();Mo=new Y;vr=class i extends Tt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new Y,l=new Y,d=new Y(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,M=f.length/6,x=new Y,g=.5/o;for(let u=0,y=0;u<f.length;u+=3,y+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[u+0]=d.x*Math.sign(c.x)+l.x*r,f[u+1]=d.y*Math.sign(c.y)+l.y*r,f[u+2]=d.z*Math.sign(c.z)+l.z*r,p[u+0]=l.x,p[u+1]=l.y,p[u+2]=l.z,Math.floor(u/M)){case 0:x.set(1,0,0),m[y+0]=qn(x,l,"z","y",r,n),m[y+1]=1-qn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),m[y+0]=1-qn(x,l,"z","y",r,n),m[y+1]=1-qn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),m[y+0]=1-qn(x,l,"x","z",r,e),m[y+1]=qn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),m[y+0]=1-qn(x,l,"x","z",r,e),m[y+1]=1-qn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),m[y+0]=1-qn(x,l,"x","y",r,e),m[y+1]=1-qn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),m[y+0]=qn(x,l,"x","y",r,e),m[y+1]=1-qn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function Sd(i,e){let t=e.steps.at(-1),n=new dt,s=new dt;i.add(n),n.add(s),n.position.set(t.x,t.y,t.z);let r=1385521,o=14894625,a=15724255,c=1454921,l=7898762,d=new Tt,f=new Map;function p(P,L,F,b,G,ie,J=!1){f.has(ie)||f.set(ie,J?new qe({color:ie}):new oi({color:ie,metalness:ie===c?.58:.22,roughness:ie===c?.18:.48}));let X=new tt(L,f.get(ie));return P.add(X),X.position.set(F,b,G),X}function m(P,L,F,b,G,ie,J,X,W=0,$=!1){let le=p(P,W?new vr(G,ie,J,3,W):d,L,F,b,X,$);return W||le.scale.set(G,ie,J),le}function M(P,L,F,b,G,ie=b){let J=new Y(...L),X=new Y(...F),W=J.clone().lerp(X,.5),$=p(P,new kt(ie,b,X.distanceTo(J),12),W.x,W.y,W.z,G);return $.quaternion.setFromUnitVectors(new Y(0,1,0),X.sub(J).normalize()),$}m(s,0,1.57,0,2.39,2.14,4.56,a,.68),m(s,0,.94,-.48,2.24,.95,4.92,o,.41),m(s,0,1.74,-1.6,2.27,1.68,2.88,c,.76),m(s,0,1.22,-2.32,2.1,.91,1.79,a,.43),m(s,0,1.08,-3.17,.45,.21,.14,16772545,.064,!0),M(s,[0,1.59,-3.11],[0,2.56,-2.57],.047,a),M(s,[0,1.62,1.5],[0,2.42,7.9],.76,a,.155),m(s,0,2.79,7.64,.16,2.49,.93,o,.07).rotation.x=.38,m(s,0,3.18,7.8,.19,.26,.97,a).rotation.x=.38,m(s,0,2.47,6.33,3.34,.105,.64,o,.05);for(let P of[-1,1]){m(s,P*.51,2.59,.56,.93,.79,2.93,o,.37),M(s,[P*.54,2.65,1.4],[P*.54,2.76,2.33],.265,l,.209),M(s,[P*.54,2.76,2.32],[P*.54,2.775,2.36],.177,r);for(let L=0;L<7;L++)m(s,P*.966,2.62,.6+L*.119,.03,.31,.064,r).rotation.x=.26;M(s,[P*1.27,.093,-2.2],[P*1.27,.093,1.88],.078,r),M(s,[P*1.27,.093,-2.2],[P*1.27,.27,-2.55],.078,r);for(let L of[-1.1,1.19])M(s,[P*1.27,.11,L],[P*.77,.79,L],.067,l);M(s,[P*1.08,1.4,-2.36],[P*1.07,2.49,-1.94],.052,a),m(s,P*1.162,1.96,-1.31,.052,.97,1.06,c,.026),m(s,P*1.191,1.56,.29,.04,1.67,1.65,594717),m(s,P*1.219,1.05,.29,.05,.16,1.61,l),m(s,P*1.67,2.5,6.34,.094,.12,.28,P>0?5832628:16725301,0,!0);for(let L of[-6,6])m(n,P*6,.073,L,.32,.136,.32,16760404,0,!0)}let x=new dt;s.add(x),m(x,1.26,1.57,.29,.084,1.75,1.68,a,.035),m(x,1.31,1.94,.29,.085,.77,1.36,c,.04),m(x,1.31,1.23,.29,.03,.21,1.67,o),m(x,1.36,1.45,-.29,.062,.06,.28,r);let g=m(s,0,4,8.08,.18,.16,.2,16723485,0,!0);M(s,[0,2.56,0],[0,3.39,0],.136,l);let u=new dt,y=new dt;u.position.y=3.35,y.position.set(.23,2.5,7.84),s.add(u,y);for(let P=0;P<4;P++){let L=new dt;L.rotation.y=P*Math.PI/2,u.add(L),m(L,3.24,0,0,6.02,.046,.21,r),m(L,6.11,0,0,.39,.05,.22,16170811)}m(y,0,0,0,.052,2.21,.13,r),m(y,0,0,0,.052,.13,2.21,r);let A=new tt(new bs(.6,6.27,56),new qe({color:2701122,transparent:!0,opacity:.115,depthWrite:!1,side:bn}));A.rotation.x=-1.57,u.add(A);let v=new tt(new Dn(1,32),new qe({color:1253934,transparent:!0,opacity:.38,depthWrite:!1}));n.add(v),v.rotation.x=-1.57,v.scale.set(1.64,3.22,1),v.position.set(-1.87,.055,0);let _=new dt,T=[];n.add(_),m(_,0,1.14,0,.43,.68,.53,3360857,.09),m(_,0,1.67,0,.38,.44,.4,r,.15),m(_,-.17,1.68,0,.11,.15,.32,13539182,.05),m(_,.24,1.21,0,.29,.58,.43,o,.064);for(let P of[-1,1])for(let L of[!0,!1]){let F=new dt;_.add(F),T.push(F),F.position.set(0,L?.86:1.39,P*(L?.141:.326)),m(F,0,L?-.38:-.3,0,.19,L?.79:.62,.183,L?r:3360857,.038),m(F,L?-.071:0,L?-.79:-.62,0,L?.33:.16,.14,.175,r,.028)}for(let P of[s,x]){let L=new Map;for(let F of P.children.slice()){if(!F.isMesh||F===g)continue;F.updateMatrix();let b=F.geometry.index?F.geometry.toNonIndexed():F.geometry.clone();b.applyMatrix4(F.matrix),L.has(F.material)||L.set(F.material,[]),L.get(F.material).push(b),P.remove(F)}for(let[F,b]of L)P.add(new tt(Md(b),F))}let E=(P,L,F)=>rt.smoothstep(P,L,F),C=0,S=!1,w=0,D=new Y,k=new Y,B=new Mn,R=new Y;function U(P){S=!0,C=0,D.copy(P.position),B.copy(P.quaternion),k.copy(D).sub(n.position),k.y=0}function N(){C=0,w=0,S=!1,n.visible=!1,document.body.style.removeProperty("--fade")}function I(P){return C+=P,C>9&&document.body.style.setProperty("--fade",E(C,9,10.18)),C>=10.25}function h(P,L,F){w=0;let b=e.radioAt===null||S?30:L.time-e.radioAt;if(n.visible=!F&&!L.training&&e.skyActive&&(b<26||S||n.position.distanceToSquared(L)<44100),!n.visible)return;let G=C,ie=L.time+G,J=Math.max(0,G-2.62),X=E(G,4,7),W=Math.max(0,G-4);if(u.rotation.y=ie*20,y.rotation.x=ie*36,g.visible=ie%1.08<.33,s.position.set(-1.87-1.57*W*W,Math.min(1.24*J*J,9*J)+.04*Math.sin(ie*9)*X,-.71*W*W),s.rotation.set(-.117*X,1.2*X,.15*X*(1-E(G,7,9))),v.material.opacity=.38*(1-E(G,2.6,5.1)),x.position.z=1.65*(1-E(G,1.83,2.51)),_.visible=S&&G>.26&&G<1.92,!S){if(b<26){let oe=E(b,2,24),V=E(b,19,26),Z=197-25*b;s.position.set(-1.87+142*(1-oe),(48+24*E(b,3,11))*(1-V),(Z-t.z)*(1-E(b,18,24))),s.rotation.set(-.085*(1-V),.4*Math.sin(oe*Math.PI),.11*Math.cos(oe*Math.PI)*(1-V)),v.material.opacity=.38*V,x.position.z=1.65*E(b,24,26)}w=1/(1+R.copy(n.position).add(s.position).distanceToSquared(L)/1200);return}let $=E(G,0,1.43),le=E(G,1.34,1.95);_.position.set(rt.lerp(k.x,-.15,$)-le*.79,le*.62+.048*Math.abs(Math.sin(G*10)),rt.lerp(k.z,.29,$)),_.rotation.y=Math.atan2(.29-k.z,k.x+.15)*(1-$),_.rotation.z=le*.47,T.forEach((oe,V)=>oe.rotation.z=(V===0||V===3?1:-1)*(.53*Math.sin(10*G)*(1-le)+le*.66));let se=E(G,0,1.31),Se=E(G,1.35,6.3);P.position.copy(n.position).add(R.set(4.4+Se*9,2.1+Se*4+s.position.y*.63,-3.1-5.6*Se+W*2)).lerp(D,1-se),R.copy(n.position).add(s.position),R.y+=1.65,R.z+=.23+Se,P.lookAt(R),P.quaternion.slerp(B,1-E(G,0,.86))}return{reset:N,tick:I,start:U,view:h,get playing(){return S},get fov(){return 74-19*E(C,0,2)-14*E(C,6,10)},get volume(){return S?1-E(C,6,10):w}}}var wd=yt(()=>{bd();Ft();Dh()});function Td(i,e,t,n){let s=i.city.ops,r=0,o=0,a,c=0,l=0,d={start:f,update:x,target:p,allowQ:m,driveAssist:M,get index(){return r},get text(){let g=Wl[r];return r===8&&(g=i.hideSpot?g+"\u3000"+Math.min(c,2.5).toFixed(1)+"s":Wl[7]),r===11&&(g+="\u3000"+Math.floor(s.distance)+"m"),r===14&&!i.pipe&&(g=Wl[13]),r===15&&i.canopy&&(g="\uB099\uD558\uC0B0 \uC804\uAC1C \uC644\uB8CC"),r+1+" / "+Wl.length+"\u3000"+g}};function f(){r=o=c=l=0,Object.assign(i,{training:d,normal:!0,x:96,z:-32,y:0,anchor:0,ground:!0,pack:!0,checkpoint:i.roofs.get(299),kind:"\uAC70\uB9AC"}),e.configure(1,1);for(let g of e.actors)g.state="standby";a=e.actors[0],Object.assign(a,{state:"run",role:"pursuit",police:!0,roof:i.roofs.get(499),x:156,y:0,z:-32,speed:7.4,phase:0,heading:-1.57,nav:null,roadTime:0,guard:!1}),t(-Math.PI/2,-.16,0)}function p(){let g=(u,y,A,v=0)=>({x:u,z:y,y:v,job:A});return r<4?g(151,-32,"\uD6C8\uB828\uB85C"):r<=5?g(a.x,a.z,"\uCD94\uACA9\uC790"):r===6?g(160,-19,"\uB9E8\uD640"):r<9?g(163.4,-10,"\uC740\uC2E0\uCC98",-7):r===9?g(160,13.25,"\uC0AC\uB2E4\uB9AC",-7):r===10?g(s.fleet[0].x,s.fleet[0].z,"\uC21C\uCC30\uCC28"):r<13?g(96,14,"\uC815\uCC28 \uC9C0\uC810"):r<15?g(96,12.48,"\uD30C\uC774\uD504",i.pipe?i.pipe.h:0):g(96,-14,"\uB099\uD558\uC0B0",i.checkpoint.h)}function m(){return r===6?Math.hypot(i.x-160,i.z+19)<1.9:r===9?Math.hypot(i.x-160,i.z-13.25)<2.1:r===10?Math.hypot(i.x-s.fleet[0].x,i.z-s.fleet[0].z)<3.25:r===12&&Math.abs(i.car?.speed)<1}function M(g){g.x<=97&&Math.abs(g.z-14)<3&&g.speed>=0&&(g.speed=0,g.x=i.x=97)}function x(g,u){let y=Math.hypot(i.vx,i.vz);if(r===11&&!i.car){let v=s.fleet[0];v.broken=!1,v.damage=0,v.speed=0,r=10,o=0}if(r===4&&!i.down&&((Math.hypot(i.x-a.x,i.z-a.z)<16||a.direct)&&e.step(g),i.down&&(r=5,a.moving=!1)),r===5&&i.down&&!i.getUp&&(i.down=Math.min(.74,i.down)),r===8&&(c=i.hidden?c+g:0),r===15){if((i.canopy||l>0)&&(l+=g),l>.88){i.training=null,n();return}if(i.dead||i.ground&&i.y<50&&!l){let v=i.roofs.get(300);Object.assign(i,{dead:"",x:v.x,z:v.z,y:v.h,anchor:v.h,ground:!0,checkpoint:v,v:0,vx:0,vz:0,inside:null}),t(0,-.2,0)}}o+=g,!(![y>2,i.sprint&&y>7,i.slide,i.v<-4,!1,!i.down&&i.getUp,i.under,i.hideSpot,s.concealed,s.escaped,i.car,s.driven,!i.car,i.pipe&&i.grab===1,i.climbs>0,!1][r]||o<.13)&&(r++,o=0,r===6&&t(Math.atan2(i.x-160,i.z+19),-.42,.55),r===7&&(s.drain.hunters.length=0,t(-Math.PI,-.13,.42)),r===9&&t(Math.PI/2,-.2,.37),r===10&&t(1.7,-.19,.43),r===13&&t(Math.atan2(i.x-96,i.z-12.48),.19,.48))}return d}var Wl,Ed=yt(()=>{Wl=["WASD\uB85C \uC774\uB3D9\uD558\uACE0 \uB9C8\uC6B0\uC2A4\uB85C \uB458\uB7EC\uBCF4\uC138\uC694","Shift\uB97C \uB204\uB978 \uCC44 \uC9C8\uC8FC\uD558\uC138\uC694","\uB2EC\uB9AC\uBA74\uC11C F\uB85C \uC2AC\uB77C\uC774\uB4DC\uD558\uC138\uC694","Space\uB85C \uC810\uD504\uD558\uC138\uC694","\uC55E\uC758 \uCD94\uACA9\uC790\uC5D0\uAC8C \uC811\uADFC\uD558\uC138\uC694","Space\uB97C \uB20C\uB7EC \uBFCC\uB9AC\uCE58\uACE0 \uC77C\uC5B4\uB098\uC138\uC694","\uBC14\uB2E5\uC758 \uB9E8\uD640 \uC704\uC5D0\uC11C Q\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694","\uD1B5\uB85C \uC606 \uD30C\uB780 \uBCBD\uAC10 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694","\uBCBD\uAC10 \uC548\uC5D0\uC11C Z\uB97C 2.5\uCD08\uAC04 \uB204\uB974\uC138\uC694","\uB2E4\uC74C \uC0AC\uB2E4\uB9AC\uAE4C\uC9C0 \uC774\uB3D9\uD574 Q\uB85C \uB098\uC624\uC138\uC694","\uC21C\uCC30\uCC28 \uC606\uC5D0\uC11C Q\uB85C \uD0D1\uC2B9\uD558\uC138\uC694","W\uB85C 30m \uC774\uC0C1 \uC8FC\uD589\uD558\uC138\uC694\u3000A / D \uC870\uD5A5 \xB7 Space \uC81C\uB3D9","Space\uB85C \uBA48\uCD98 \uB4A4 Q\uB85C \uD558\uCC28\uD558\uC138\uC694","\uB178\uB780 \uD30C\uC774\uD504\uC5D0 \uB2E4\uAC00\uAC00 E\uB97C \uAE38\uAC8C \uB204\uB974\uC138\uC694","W\uB97C \uB20C\uB7EC \uC625\uC0C1\uAE4C\uC9C0 \uC62C\uB77C\uAC00\uC138\uC694\u3000Shift \uAC00\uC18D","\uAC00\uC7A5\uC790\uB9AC\uC5D0\uC11C \uC810\uD504\uD55C \uB4A4 B\uB85C \uB099\uD558\uC0B0\uC744 \uD3BC\uCE58\uC138\uC694"]});function Ad(i){let e=[],t=new Map,n=new at,s=new Pn;for(let a of i.children.slice()){if(!a.userData.streetStatic)continue;let c=a.material,l=t.get(c);l||t.set(c,l=new Map);let d=a.geometry.type+JSON.stringify(a.geometry.parameters);l.has(d)||l.set(d,[]),l.get(d).push(a),i.remove(a)}for(let a of t.values())for(let c of a.values()){let l=c[0],d=l.geometry,f=new Map;d.boundingBox||d.computeBoundingBox();let p=new Zt(d,l.material,c.reduce((g,u)=>g+u.count,0));p.frustumCulled=!1,p.setColorAt(0,new Ue),i.add(p);for(let g of c)for(let u=0;u<g.count;u++){g.getMatrixAt(u,n),s.copy(d.boundingBox).applyMatrix4(n);let y=s.min,A=s.max,v=A.x-y.x,_=A.y-y.y,T=A.z-y.z,E=Math.max(v,_,T),C=Math.min(v,_,T),S=E>28||E>10&&C>1.2||E>17&&C>.4?1/0:A.y<7||E<2?85:E<8?115:188,w=Math.floor(y.x/56)+","+Math.floor(y.z/56)+","+Math.floor(y.y/64)+","+S,D=f.get(w);D||f.set(w,D={bounds:new Pn,ids:[],limit:S,shown:!1}),D.bounds.union(s),D.ids.push([g,u])}let m=[];for(let g of f.values()){let u=new Float32Array(g.ids.length*16),y=new Float32Array(g.ids.length*3);g.ids.forEach(([A,v],_)=>{u.set(A.instanceMatrix.array.subarray(v*16,v*16+16),_*16),y.set(A.instanceColor.array.subarray(v*3,v*3+3),_*3)}),m.push({ms:u,cs:y,bounds:g.bounds.expandByScalar(3),limit:g.limit,shown:!1})}let M=p.instanceMatrix,x=p.instanceColor;p.count=0,M.setUsage(Xn),x.setUsage(Xn),e.push({mesh:p,m:M,c:x,pieces:m})}let r=new Y(1/0,0,0),o=new di;return(a,c)=>{let l=r.distanceToSquared(c)>5.76;if(!l){for(let d=0;d<4;d++)if(a.planes[d].normal.dot(o.planes[d].normal)<.9999){l=!0;break}}if(l){r.copy(c),o.copy(a);for(let d of o.planes)d.constant+=11;for(let{mesh:d,m:f,c:p,pieces:m}of e){let M=!1;for(let g of m){let u=o.intersectsBox(g.bounds)&&(g.limit===1/0||g.bounds.distanceToPoint(c)<g.limit+(g.shown?8:0));u!==g.shown&&(M=!0,g.shown=u)}if(!M)continue;let x=0;for(let g of m)g.shown&&(f.array.set(g.ms,x*16),p.array.set(g.cs,x*3),x+=g.cs.length/3);d.count=x,x&&(f.clearUpdateRanges(),f.addUpdateRange(0,x*16),f.needsUpdate=!0,p.clearUpdateRanges(),p.addUpdateRange(0,x*3),p.needsUpdate=!0)}}}}var Cd=yt(()=>{Ft()});function Ye(i,e,t=new lt,n=new Tt){let s=new Zt(n,t,e),r=new _t,o=new Ue;s.frustumCulled=!1,s.count=0,s.setColorAt(0,o),i.add(s);function a(c,l,d,f,p,m,M,x=0,g=0,u=0){r.position.set(c,l,d),r.scale.set(f,p,m),r.rotation.set(g,x,u,"YXZ"),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(M))}return a.mesh=s,a.clear=()=>s.count=0,a.send=()=>{if(s.count>e)throw Error("Instance overflow "+s.count+"/"+e);for(let c of[s.instanceMatrix,s.instanceColor])c.clearUpdateRanges(),c.addUpdateRange(0,s.count*c.itemSize),c.needsUpdate=!0},a.partition=()=>{a.send(),s.userData.streetStatic=!0},a}function Rd(i,e,t,n){let s=Ye(i,32e3),r=Ye(i,6e3,new qe),o=[],a=Ye(i,1600,new qe({transparent:!0,opacity:.39,depthWrite:!1})),c=Ye(i,820),l=Ye(i,50,new qe),d=[...e.roofs.values()].filter(E=>E.open),f=3425879,p=15131349,m=1847361,M=4784079,x=16758093,g=null,u=!0;function y(E,C,S,w,D,k,B=!1){if(typeof window>"u")return;let R=document.createElement("canvas");R.width=768,R.height=128;let U=R.getContext("2d");U.fillStyle="#102131",U.fillRect(0,0,768,128),U.fillStyle=k,U.fillRect(0,0,14,128),U.textAlign="center",U.textBaseline="middle",U.font="bold 65px Malgun Gothic, sans-serif",U.fillText(D,390,64,705);let N=new $t(R);N.colorSpace=wt;let I=new tt(new Ht(5.4,.9),new qe({map:N}));I.position.set(E.x+C,S,E.z+w),B&&(I.rotation.y=Math.PI),i.add(I)}function A(E){let{x:C,z:S,h:w}=E;E.panes=[],E.doors=[0,0];let D=Math.abs(E.id*13+Math.floor(C/32)*3)%5,k=E.id===99?12934467:E.id===-1?2256772:[3496291,10311999,5596999,4740725,8606050][D];function B(h,P,L,F,b,G,ie,J=0){(P>=w||Math.abs(h)+F*.5>=11.8||Math.abs(L)+G*.5>=11.8||F>=10||G>=20?s:R)(C+h,P,S+L,F,b,G,ie,0,J)}let R=Ye(i,1900,s.mesh.material),U=Ye(i,560,r.mesh.material);o.push({r:E,solid:R,lamp:U});function N(h,P,L,F,b,G,ie){(P>=w||Math.abs(h)>11.7||Math.abs(L)>11.7?r:U)(C+h,P,S+L,F,b,G,ie)}if([-1,0,99].includes(E.id)){let h=E.id===99?"SECURITY   /   \uBCF4\uC548\uAD6D \uBCF8\uBD80":E.id===-1?"N\u201304   /   \uBD81\uBB38 \uAD6C\uC870\uB300":"S\u201301   /   \uC911\uC559 \uAD11\uC7A5";y(E,6,4.17,12.29,h,"#ffe2a2"),y(E,0,w+2.54,5.36,"\u25BC   \uACC4\uB2E8    STAIRWAY","#76ffdc"),y(E,6,2.91,11.44,"\uAC70\uB9AC\uB85C   /   EXIT    \u2191","#76ffdc",!0),E.id===99&&y(E,6,2.88,-5.35,"01   /   \uAE08\uACE0   VAULT","#ff8662"),E.id===-1&&y(E,5.9,14.98,-11.31,"04    /    \uAD6C\uC870\uB300 \uD1B5\uC2E0\uC2E4","#fff0c4")}for(let h=-10;h<=10;h+=2)B(h,w+.008,0,.019,.016,23.5,5465198),B(0,w+.009,h,23.5,.017,.016,5465198);for(let h of[-1,1]){B(11.5*h,w+.018,0,.1,.022,23,p),B(0,w+.018,11.5*h,23,.022,.1,p);for(let P=0;P<6;P++)B(h*(3.5+P*.37),w+.024,-11.08,.19,.026,.7,16757832)}for(let h=0;h<=w;h+=4){for(let L of[-1,1]){if(B(L*7,h-.11,0,10,.22,24,h===w?7833492:11909557),B(0,h-.11,L*8.5,4,.22,7,11909557),h===w)continue;for(let J of[-1,1]){if(J===1){for(let X of[3.5,10.5])B(L*11.9,h+2,X,.2,4,3,k),B(L*12.03,h+1.88,X,.08,2.4,2.55,3626090);B(L*11.9,h+3.64,7,.22,.72,4,f),E.panes.push({s:L,y:h,weak:!0,broken:!1,z:7});for(let X=0;X<3;X++)N(L*11.9,h+.58+.24*X,8.65,.3,.095,.48,x);N(L*11.9,h+3.24,7,.3,.065,3.94,x);continue}B(L*11.9,h+2,J*7,.2,4,10,k),B(L*12.01,h+2.05,J*7,.04,2.15,8,3626090);for(let X=-1;X<=1;X++)B(L*12.05,h+2.05,J*7+X*2,.09,2.22,.11,f);B(L*11.9,h+1.8,J*2,.24,3.6,.15,m)}B(L*11.9,h+3.64,0,.22,.72,4,f);let F=L===1||h%8===0;if(E.panes.push({s:L,y:h,weak:F,broken:!1,z:0}),F&&N(L*11.9,h+3.24,0,.3,.065,3.94,x),F)for(let J=0;J<3;J++)N(L*11.89,h+.33+J*.14,1.63,.29,.059,.37,x);B(L*2,h+2,0,.13,4,10,f),B(L*2.08,h+1,0,.05,.18,9.9,k),B(L*1.79,h+2.85,0,.08,.08,10.77,x,-Math.atan(.4));for(let J=-4;J<=4;J+=2)B(L*1.79,h+2.4+J*.4,J,.06,.9,.06,m);for(let J of[-1,1]){B(L*(4.3+J*.24),h+3.53,0,.12,.14,21,J===1?k:m),B(L*2.11,h+2.18,J*2.3,.12,1.28,2.9,m),B(L*2.19,h+2.18,J*2.3,.04,1.09,2.72,k);for(let X=0;X<7;X++)N(L*2.23,h+1.91,J*2.3+X*.33-.99,.035,.14+Math.abs(Math.cos(X+h))*.48,.18,X===4?x:M)}for(let J=-4;J<=4;J+=2)B(L*1.9,h+2.35+J*.4,J,.09,.28,.3,m),N(L*1.84,h+2.35+J*.4,J,.04,.1,.22,16770746);let b=(D+h/4+(L>0?1:0))%5,G=11499861,ie=14800317;B(L*9,h+.019,2.9,4.4,.024,4.6,k);for(let J of[-1,1])B(L*9,h+.034,2.9+J*2.08,4.05,.014,.07,ie);for(let J of[-1,1]){let X=L*9.3,W=2.9+J*.95,$=(se,Se,oe,V,Z,j,me)=>B(X+L*se,h+Se,W+oe,V,Z,j,me),le=1.45;if(b===0){for(let se of[-1,1])$(0,.37,se*.69,1.12,.74,.08,m);$(0,.8,0,1.38,.12,1.83,G),$(.28,1.04,0,.09,.44,.15,f),$(.26,1.31,0,.12,.61,1.05,m),N(X+L*.19,h+1.31,W,.035,.51,.93,7969450),$(-.3,.89,0,.32,.06,.88,f);for(let se=0;se<4;se++)$(-.32+se*.067,.93,0,.035,.02,.77,ie);le=1.63}else if(b===1){$(0,.47,0,1.14,.94,1.8,G);for(let se=-4;se<=4;se++)$(-.59,.5,se*.18,.05,.8,.045,6767148);$(0,1,0,1.4,.12,1.88,ie),$(.19,1.31,0,.49,.5,.82,f),$(-.11,1.47,0,.23,.13,.84,m);for(let se of[-1,1])$(-.23,1.15,se*.21,.17,.18,.17,p);le=1.56}else if(b===2){$(0,.28,0,1.32,.56,1.75,ie),$(0,.58,0,1.23,.06,1.65,4470580);for(let se=-3;se<=3;se++)R(C+X+.36*Math.sin(se*3),h+.96,S+W+se*.19,.23,.78+.36*Math.cos(se),.22,se%2?6654281:3629898,se,0,se*.21)}else if(b===3)$(0,.23,0,1.39,.46,1.85,m),$(.55,.81,0,.32,1.1,1.81,k),$(-.1,.54,0,1.18,.21,1.81,ie),$(.26,.88,J*.45,.33,.57,.59,14062936),$(0,.67,J*.89,1.38,.35,.13,G),le=1.36;else{$(0,.45,0,1.1,.9,1.1,p);for(let se=0;se<7;se++)R(C+X,h+1+se*.16,S+W,1.08,.12,.49,se%2?10508595:13806707,se*.38);le=2.04}E.props.push({x:C+X,z:S+W,w:.97,d:1.2,bottom:h,h:h+le,kind:"\uAC00\uAD6C"}),$(0,3.46,0,.04,.56,.04,m),$(0,3.14,0,.62,.16,.62,G),N(X,h+3.04,W,.54,.06,.54,16767653)}B(L*9.74,h+.34,10.85,3.04,.61,.94,7621431),B(L*9.74,h+.68,10.85,3.08,.16,1.01,k),B(L*9.74,h+.99,11.27,3.11,.68,.18,f),B(L*7.65,h+.43,-9.83,.82,.86,.82,p),B(L*7.65,h+1.17,-9.83,.14,1,.14,7686447);for(let J=-1;J<=1;J++)R(C+L*7.65+J*.26,h+1.57-.17*Math.abs(J),S-9.83,.46,.94,.52,J?4621397:7841608,.5*J,0,-.54*J);for(let J of[4,8])B(L*J,h+1.24,-11.72,2.2,2.48,.23,m),B(L*J,h+1.18,-11.57,1.95,2.36,.1,9330763),B(L*J+.62,h+1,-11.47,.32,.08,.11,x),N(L*J,h+2.78,-11.54,.69,.12,.09,16768940);for(let J of[-8,0,8])N(L*6,h+3.72,J,2.7,.05,.53,16774607),B(L*6,h+.012,J,1.3,.024,7.9,8557464);B(L*11.8,h+.03,0,.16,.06,4,f)}if(h===w)break;for(let L of[-1,1]){B(L*6,h+1.88,-12.04,10.5,2.16,.12,3165026),B(L*7.8,h+1.88,-12.13,.13,2.17,.1,k),B(L*4.2,h+1.88,-12.13,.13,2.17,.1,k),B(L*11.57,h+1.25,-6.7,.18,2.5,7.4,5927294);for(let F=0;F<4;F++)B(L*11.43,h+1.24,-4.1-F*1.72,.16,2.22,1.58,9413288),B(L*11.3,h+1.42,-4.1-F*1.72,.13,.24,.53,f);if(B(L*6,h+.09,-11.49,11,.18,.13,m),B(L*2.1,h+.09,0,.1,.18,10,m),h>0){B(L*6,h+1.89,12.04,10.71,2.23,.1,2638423);for(let F=0;F<4;F++)B(L*(2+F*2.6),h+1.89,12.12,.11,2.24,.09,k)}}if(h>0)for(let L=0;L<3;L++)for(let F of[-1,1])U(C+F*.32,h+.047,S+6+L*.8,.8,.02,.13,x,-F*.57);B(0,h+2,-11.9,24,4,.2,p),B(-3.9,h+2,11.9,16.2,4,.2,p),B(9.9,h+2,11.9,4.2,4,.2,p),B(6,h+3.6,11.9,3.6,.8,.2,k),h?B(6,h+1.6,11.9,3.6,3.2,.2,f):N(6,3.26,11.9,3.76,.14,.45,M),B(0,h+1.65,-11.73,4,2.7,.16,k);let P=[0,6,91,79,102,109][h/4+1];for(let L=0;L<7;L++)if(P&1<<L){let F=L%3===0;N(F?0:L<3?.36:-.36,h+1.65+(F?L===0?.7:L===3?-.7:0:L===1||L===5?.35:-.35),-11.62,F?.71:.1,F?.1:.68,.05,16772539)}for(let L=0;L<20;L++)B(0,h+.2*L,-4.75+.5*L,4,.21,.5,8162709),L%4===0&&N(0,h+.11+.2*L,-4.96+.5*L,3.52,.02,.055,x);for(let L of[-1,1])B(0,h+.016,L*6.6,12,.026,1,k);N(0,h+3.63,-6.8,2.6,.05,.42,12976127),N(0,h+3.63,6.8,2.6,.05,.42,12976127)}for(let h of[-1,1])B(2*h,w+1.53,0,.16,3.06,10.2,k);B(0,w+1.53,-5,4,3.06,.19,k),B(0,w+3.11,0,4.45,.22,10.64,p),N(0,w+2.9,5.16,4.1,.19,.23,M);for(let h=0;h<3;h++)for(let P of[-1,1])U(C+P*.37,w+.036,S+6+h*.96,.92,.033,.15,M,-P*.55)}d.forEach(A),s.send(),r.send(),s.mesh.userData.streetStatic=r.mesh.userData.streetStatic=!0;for(let{solid:E,lamp:C}of o)E.send(),C.send();function v(){for(let E of d){for(let C of E.panes)C.broken=!1;E.doors.fill(0)}u=!0,g=null}function _(E,C,S,w,D,k,B){let R=C.x-E.x,U=C.z-E.z,N=S-E.x,I=w-E.z,h=E.h,P=Math.abs(N)<12&&Math.abs(I)<12,L=Math.abs(R)<12&&Math.abs(U)<12,F=Math.abs(N)<1.83&&Math.abs(I)<5,b=F?(I+5)*.4:0,G=Math.floor((D-b+.006)/4)*4,ie=D>=h-.001&&(!F||G>=h);if(C.inside=null,ie&&!L&&Math.max(Math.abs(R),Math.abs(U))>12.25)return;function J(){C.x=S,C.vx=0}function X(){C.z=w,C.vz=0}if(!ie){let me=function(ae){return(Math.sign(ae)||1)*(Math.abs(ae)>=12?12.321:11.609)},Z=Math.abs(R)<12.32&&Math.abs(R)>11.61&&Math.abs(U)<12.32,j=Math.abs(U)<12.32&&Math.abs(U)>11.61&&Math.abs(R)<12.32;if(Z&&j&&!P&&(Math.abs(N)>Math.abs(I)?j=!1:Z=!1),!P&&!L&&!Z&&!j)return;if(Z){let ae=Math.floor((D+.06)/4)*4,re=E.panes.find(ge=>ge.y===ae&&ge.s===Math.sign(R)&&Math.abs(I-ge.z)<=1.72);re?.weak&&!re.broken&&Math.abs(C.vx)>=5.5&&D-ae<1.46&&(re.broken=!0,u=!0,g={x:E.x+12*re.s,z:C.z,y:D+1,dir:Math.sign(C.vx),t:e.time},C.vx*=.9,t(1700,86,.25),n("\uC720\uB9AC \uD30C\uC190")),re?.broken&&D-ae<=1.48?(Math.abs(U-re.z)>1.66&&(C.z=E.z+re.z+Math.sign(U-re.z)*1.66,C.vz=0),C.y>ae+1.46&&(C.y=ae+1.46,C.v=Math.max(0,C.v)),D>=ae-.06&&B(ae,"\uCC3D\uD2C0")):(C.x=E.x+me(N),C.vx=0,k||(C.wall=.16,C.nx=P?-Math.sign(R):Math.sign(R),C.nz=0))}j&&!(U>0&&Math.abs(R-6)<1.52&&D<1.4)&&(C.z=E.z+me(I),C.vz=0,k||(C.wall=.16,C.nz=P?-Math.sign(U):Math.sign(U),C.nx=0)),Math.abs(C.x-E.x)>10.98&&Math.abs(C.x-E.x)<11.63&&Math.abs(U+6.7)<3.96&&(Math.abs(N)<11.01||Math.abs(I+6.7)<3.96?(C.x=E.x+Math.sign(R)*10.979,C.vx=0):X());for(let ae of[-1,1])Math.abs(C.x-E.x-ae*7.65)<.69&&Math.abs(C.z-E.z+9.83)<.69&&(Math.abs(N-ae*7.65)>=.69?J():X()),Math.abs(C.x-E.x-ae*9.74)<1.82&&C.z-E.z>10.04&&C.z-E.z<11.65&&(Math.abs(N-ae*9.74)>=1.82?J():X());if(Math.abs(C.x-E.x)>=12||Math.abs(C.z-E.z)>=12)return;C.inside=E}let W=C.x-E.x,$=C.z-E.z;if(D>=h+3.22-.01&&Math.abs(W)<2.32&&Math.abs($)<5.4){B(h+3.22,"\uC625\uD0D1");return}Math.abs(W)<2.32&&Math.abs($)<5.3&&(Math.abs(N)>=2.28&&Math.abs(I)<=5.3||Math.abs(N)<1.8&&Math.abs(W)>=1.68&&Math.abs(I)<5?(C.x=E.x+Math.sign(N||W)*(Math.abs(N)>=2.28?2.321:1.679),C.vx=0):(Math.abs(W)>1.67||ie&&$<0||ie&&D>h+1.1)&&(Math.abs(I)>=5.25?(C.z=E.z+Math.sign(I)*5.301,C.vz=0):Math.abs(N)>1.68&&(C.x=E.x+Math.sign(N)*2.321,C.vx=0))),W=C.x-E.x,$=C.z-E.z;let le=Math.abs(W)<1.83&&Math.abs($)<5,se=le?($+5)*.4:0,Se=G;if(F&&!le&&I>0&&(Se+=4),!F&&le&&I>0&&(Se-=4),le&&Se<0){X(),B(0,"1\uCE35");return}let oe=Math.min(h,Math.max(0,Se+se)),V=le?oe+3.68:oe<h?oe+3.76:1/0;C.y+1.8>V&&D<oe+3.76&&(C.y=V-1.8,C.v=Math.max(0,C.v)),(k&&Math.abs(oe-D)<.42||C.y<oe&&D>=G+b-.01)&&(C.y=oe,k&&(C.v=0)),B(oe,le?"\uACC4\uB2E8":oe>=h?"\uC625\uC0C1":1+oe/4+"\uCE35"),oe<h&&(C.inside=E)}function T(E,C){for(let{r:S,solid:w,lamp:D}of o){let k=Math.abs(e.x-S.x)<27&&Math.abs(e.z-S.z)<27||Math.abs(e.x-S.x)<61&&Math.abs(e.z-S.z)<61&&e.onScreen?.(S.x,4,S.z);w.mesh.visible=D.mesh.visible=k}c.clear(),l.clear(),u&&a.clear();for(let S of d){if(u)for(let w of S.panes)w.broken||a(S.x+11.9*w.s,w.y+1.65,S.z+w.z,.085,3.3,3.94,w.weak?8047311:5469852);if(!(Math.abs(e.x-S.x)>90||Math.abs(e.z-S.z)>90||e.y>S.h+68))for(let w=0;w<2;w++){let D=S.x+(w?0:6),k=w?S.h:0,B=S.z+(w?5:12),R=N=>Math.abs(N.y-k)<2.6&&Math.abs(N.x-D)<3.1&&Math.abs(N.z-B)<4,U=S.doors[w]=rt.damp(S.doors[w],R(e)||C.some(N=>N.state==="run"&&R(N))?1:0,21,E);for(let N of[-1,1]){let I=D+N*(.95+U*2);c(I,k+1.42,B,1.9,2.84,.13,m),c(I,k+1.71,B,1.54,1.71,.15,5605013),c(I-N*.85,k+1.42,B,.07,2.78,.17,M)}}}if(g){let S=e.time-g.t;if(S<.68)for(let w=0;w<41;w++)l(g.x+S*(w%8)*g.dir,g.y+Math.sin(w)*.9+S*(w%6)-11*S*S,g.z+Math.cos(w)*(1+3*S),.07,.15,.04,13041663,w+S*6,S*12)}u&&a.send(),u=!1,c.send(),l.send()}return{resolve:_,reset:v,draw:T,buildings:d}}var Li=yt(()=>{Ft()});function Id(i,e){if(typeof document>"u")return;let t=197;function n(){return t=t*16807%2147483647,t/2147483647}function s(x,g,u){let y=document.createElement("canvas");y.width=x,y.height=g;let A=y.getContext("2d");if(!A.createLinearGradient||!A.canvas)return;u(A);let v=new $t(y);return v.colorSpace=wt,v.anisotropy=4,v}function r(x,g){for(let u=0;u<g;u++)x.fillStyle=u%2?"#ffffff20":"#02091330",x.fillRect(n()*512,n()*512,1+n()*3,1+n()*2)}let o=s(512,512,x=>{x.fillStyle="#343d48",x.fillRect(0,0,512,512),r(x,29e3);for(let g=0;g<7;g++){let u=n()*512,y=n()*512;x.beginPath(),x.moveTo(u,y);for(let A=0;A<12;A++)u+=n()*13-5,y+=n()*12,x.lineTo(u,y);x.strokeStyle="#1f2a3599",x.lineWidth=1.5,x.stroke()}});if(!o)return;o.wrapS=o.wrapT=si,o.repeat.set(95,95);let a=new tt(new Ht(950,950),new lt({map:o}));a.rotation.x=-Math.PI/2,a.position.y=-.048,a.renderOrder=3,i.add(a);let c=s(512,512,x=>{x.fillStyle="#53616a",x.fillRect(0,0,512,512);for(let g=0;g<8;g++)for(let u=0;u<8;u++){let y=136+Math.floor(n()*16);x.fillStyle="rgb("+y+","+(y+6)+","+(y+10)+")",x.fillRect(g*64+1,u*64+1,62,62),x.fillStyle="#c6c3b7",x.fillRect(g*64+1,u*64+1,61,1)}r(x,12e3)});c.wrapS=c.wrapT=si,c.repeat.set(4,4);let l=Ye(i,800,new lt({map:c}),new Ht);for(let x of e.values())l(x.x,-.004,x.z,26.68,26.68,1,16777215,0,-Math.PI/2);l.mesh.renderOrder=2,l.send();let d=s(2048,1536,x=>{for(let g=0;g<12;g++){x.save(),x.translate(0,128*g);let u=g%3!==1,y=x.createLinearGradient(0,0,0,128);y.addColorStop(0,"#101b27"),y.addColorStop(.32,u?"#bb8254":"#518596"),y.addColorStop(.79,"#41352f"),y.addColorStop(1,"#14212b"),x.fillStyle=y,x.fillRect(0,0,2048,128);for(let A=0;A<12;A++){let v=A*175;if(x.fillStyle="#172433",x.fillRect(v+7,26,153,78),g){let _=["#ce9871","#60a1a0","#a05042","#dbbd7f","#67808d"],T=(S,w,D,k,B)=>{x.fillStyle=B,x.fillRect(v+S,w,D,k)},E=(S,w,D,k,B)=>{x.fillStyle=B,x.beginPath(),x.ellipse(v+S,w,D,k,0,0,7),x.fill()},C=_[(g+A)%5];if(T(10,28,147,73,["#382b29","#253442","#303b3f"][g%3]),g===5||g===8)for(let S=0;S<4;S++){let w=15+S*35;g===5?(T(w,35,32,32,_[(S+A)%5]),E(w+16,51,13,13,"#161721"),E(w+16,51,4,4,C)):(T(w,41,30,10,_[S]),T(w+5,38,20,38,_[S]),T(w+13,29,3,10,"#b88955"))}else if(g===10||g===9||g===1)for(let S=15;S<143;S+=46){T(S,47,40,36,"#624134");for(let w=0;w<9;w++)E(S+7+w%3*12,54+Math.floor(w/3)*11,g===10?6:5,4,g===10?"#edb05b":w%2?"#bf6246":"#9eaf52")}else if(g===3||g===6){T(43,35,78,42,"#99babe"),T(46,39,72,34,"#3b5969");for(let S=0;S<12;S++)T(49+S*5,51+Math.sin(S*.8)*7,4,2,"#e2ffcc");T(21,36,7,26,"#bde8d6"),T(12,45,25,7,"#bde8d6")}else{for(let S of[19,96])T(S,34,48,36,"#c1ac90"),T(S+3,37,42,30,C),E(S+24,53,11,11,"#ebcba7"),T(S+16,89,4,21,"#665043"),T(S+4,84,36,6,C);T(42,74,76,5,"#ded1b5"),T(78,79,6,27,"#7a5742");for(let S=0;S<3;S++)T(54+S*18,65,9,9,"#e7ded4")}}else for(let _=0;_<3;_++){let T=_*23+51;for(let E=10;E<150;){let C=3+n()*12,S=5+n()*15;x.fillStyle=["#aa5c45","#dbab68","#85a696","#cae1ca","#41465e","#75a7bf"][Math.floor(n()*6)],x.fillRect(v+E,T-S,C,S),E+=C+2}x.fillStyle="#b27d54",x.fillRect(v+7,T,153,2)}x.fillStyle="#201f25",x.fillRect(v+68,0,2,15),x.fillStyle=u?"#ffce82":"#c8faf9",x.shadowColor=x.fillStyle,x.shadowBlur=12,x.fillRect(v+42,13,54,4),x.shadowBlur=0}for(let A=0;A<9;A++){let v=A*228;if((A+g)%3===0){x.fillStyle="#342f31",x.fillRect(v,79,220,48),x.fillStyle="#dcc7a1",x.fillRect(v,76,220,4),x.fillStyle="#20212b",x.fillRect(v+112,56,33,20);for(let _=0;_<3;_++)x.fillRect(v+30+57*_,94,5,34),x.fillRect(v+17+57*_,91,29,6)}A===4&&(x.fillStyle="#132737",x.fillRect(v+7,9,207,119),x.fillStyle="#42606a",x.fillRect(v+12,17,93,104),x.fillRect(v+114,17,93,104),x.fillStyle="#ffe5ac",x.fillRect(v+95,57,4,26),x.fillRect(v+120,57,4,26),x.font="bold 14px Arial",x.fillText("OPEN",v+36,49)),x.fillStyle="#76bcea22",x.beginPath(),x.moveTo(v+74,0),x.lineTo(v+150,0),x.lineTo(v+87,128),x.lineTo(v+11,128),x.fill(),x.fillStyle="#152535",x.fillRect(v,0,9,128),x.fillRect(v+218,0,10,128),x.fillStyle="#b8c8d4",x.fillRect(v+8,0,2,128)}x.fillStyle="#102332",x.fillRect(0,0,2048,7),x.fillRect(0,121,2048,7),x.restore()}}),f=new Ht,p=new Gn(new Float32Array(800),1);f.setAttribute("storeId",p);let m=new qe({map:d});m.onBeforeCompile=x=>{x.vertexShader=`attribute float storeId;
`+x.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vMapUv.y=(vMapUv.y*.965+.0175+11.-storeId)/12.;`)};let M=Ye(i,800,m,f);for(let x of e.values())if(!(x.sky||x.parkland||x.open||x.round))for(let g of[-1,1])g<0&&(x.z>=224||x.z<=-224)||(p.setX(M.mesh.count,x.shop===22?0:1+((x.shop??x.style)+11)%11),M(x.x,1.76,x.z+g*12.093,20.9,3.24,1,16777215,g>0?0:Math.PI));M.send()}var Pd=yt(()=>{Ft();Li()});function Dd(i,e){let t=document.createElement("canvas");t.width=2048,t.height=1024;let n=t.getContext("2d"),s=["\uBD81\uD56D\uC5ED","\uC120\uB85C \uC815\uBE44\uCC3D","\uC911\uC559 \uC6B0\uCCB4\uAD6D","\uBC31\uC57C \uADF9\uC7A5","\uD56D\uB9CC \uBB3C\uB958","\uB0A8\uBD80 \uC138\uAD00","\uBC14\uB2E4 \uCC3D\uACE0","\uC120\uBC15 \uC218\uB9AC","\uC11C\uD574 \uC2DC\uC7A5","\uB3D9\uBC31 \uB2E4\uBC29","\uCCAD\uB85D \uC57D\uAD6D","\uC218\uC0B0 \uC0C1\uD68C","\uBBF8\uB798 \uC5F0\uAD6C\uC18C","\uADA4\uB3C4 \uC13C\uD130","\uC628\uBE5B \uBCD1\uC6D0","\uB3C4\uC2DC \uC740\uD589","\uAD6C\uC870\uB300","\uC911\uC559 \uAD11\uC7A5","\uBCF4\uC548\uAD6D \uBCF8\uBD80","\uB3D9\uBD80 \uAD00\uC81C\uC18C","\uC720\uB3C4\uD0D1","\uD574\uC194 \uC628\uC2E4","\uBCC4\uBE5B \uBB38\uACE0","\uC0C8\uBCBD \uC2DD\uB2F9","\uB300\uD53C\uC18C","\uC18C\uBC29 \uC13C\uD130","\uCCB4\uC721 \uC13C\uD130","\uC74C\uBC18 \uAC00\uAC8C","\uC0C8\uBCBD \uC138\uD0C1","\uB2EC\uBE5B \uD638\uD154","\uC9C0\uD558\uCCA0 \uC785\uAD6C","\uBD80\uB450 \uC81C\uACFC"],r=["#ffad39","#64ead5","#ff6a55","#e4f8ff","#ffcf4a","#92ffbc","#9ed9ff","#ff9675"];for(let g=0;g<32;g++){let u=g%4*512,y=(g>>2)*128,A=r[g%8];n.fillStyle=["#162634","#163345","#512a32","#202635"][g%4],n.fillRect(u,y,512,128),n.fillStyle=A,n.fillRect(u+8,y+8,8,112),n.fillRect(u+26,y+105,460,3),n.font='bold 60px "Malgun Gothic",sans-serif',n.fillText(s[g],u+31,y+79,335),n.font="bold 36px monospace",n.fillText("N\xB0"+String(g+1).padStart(2,"0"),u+392,y+76)}let o=new $t(t);o.colorSpace=wt,o.anisotropy=4;let a=new Ht,c=new Gn(new Float32Array(1800),1);a.setAttribute("tile",c);let l=new qe({map:o});l.onBeforeCompile=g=>{g.vertexShader=`attribute float tile;
`+g.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vMapUv=(vMapUv*.98+.01+vec2(mod(tile,4.),7.-floor(tile/4.)))/vec2(4.,8.);`)};let d=Ye(i,1800,l,a),f=Ye(i,11500),p=Ye(i,3200,new qe);function m(g,u,y,A,v,_=0){c.setX(d.mesh.count,v),d(g,u,y,A,A*.25,1,16777215,_)}let M=Ye(i,1400,new lt,new kt(.5,.5,1,24)),x=new Map([[-1,16],[0,17],[99,18],[500,19],[503,20],[-499,21],[-498,21],[-497,21],[-496,21]]);for(let g of e.roofs.values()){if(g.parkland||g.sky)continue;let{x:u,z:y,id:A,base:v}=g,_=Math.min(v,36),T=Math.abs(A*17+A*A*3+Math.floor(u/32)*5),E=(Math.imul(A+987,2654435761)>>>11)%10007,C=x.get(A)??(A===101?22:y<=-224?E%2:y>=224?4+E%4:u<=-128?8+E%4:u>=128?12+E%4:23+E%9);if(g.shop=C,g.round){let w=[10189144,14341578,7374729,12105122,3423824][g.style],D=[3626593,5334137,3359828,4813936,5201012][g.style];M(u,_/2,y,22.9,_-.56,22.9,D);for(let k=0;k<_;k+=4){let B=g.style%2?23.94:23.35+.57*Math.cos(k*.65);M(u,k+.32,y,B,.64,B,w),M(u,k+.78,y,23.14,.13,23.14,2569277)}M(u,_-.24,y,24,.48,24,g.top);for(let k=0;k<24;k++){let B=k*Math.PI/12;f(u+11.47*Math.sin(B),_/2,y+11.47*Math.cos(B),k%3?.13:.4,_-.6,.21,w,B)}m(u,3.3,y+11.82,5.6,C);continue}let S=[16755504,7077850,16732721,13823231][C%4];if(g.open){if(m(u-5,6.2,y+12.31,10,C),m(u-6,6.2,y-12.31,9,C,Math.PI),A===99)for(let w of[-1,1])f(u+10*w,8,y+12.16,1.2,16,.52,2239544),p(u+10*w,8,y+12.45,.2,15,.062,16728871),f(u+6+w*2.7,1,y+12.42,.35,2,.38,1648693),p(u+6+w*2.7,1.74,y+12.42,.39,.32,.42,16733234),g.props.push({x:u+6+w*2.7,z:y+12.42,w:.44,d:.45,h:2,bottom:0,kind:"\uAC80\uBB38 \uAE30\uB465"});continue}for(let w of[-1,1])m(u+w*5.6,4.91,y+w*12.36,6.8,C,w<0?Math.PI:0),(w===1||T%3===0)&&m(u+w*12.31,_-3.2,y+w*5.6,7.6,C,w*Math.PI/2);if(!(g.atrium||g.h>60))if(C<=1||C>=4&&C<8){for(let w=-10;w<=10;w+=4)f(u+w,_*.5,y+12.11,.34,_,.49,3428714),f(u+w,2,y-12.17,3.64,3.9,.21,4413284),p(u+w,3.7,y-12.3,2.9,.12,.1,S);f(u,_-1,y+12.17,24,1.6,.48,7356477),p(u,_-.33,y+12.46,23.6,.18,.09,S)}else if(C>=8&&C<12||T%5===0)for(let w=-9;w<=9;w++)f(u+w,3.43,y+12.66,1.01,.1,1.36,w%2?16312267:11680057,0,.3),f(u+w,3.1,y+13.3,1.01,.26,.1,w%2?16312267:11680057);else if(C===14)for(let w of[-1,1])f(u+12*w,8,y-6,.47,5,5,1721940),p(u+12.28*w,8,y-6,.14,3.9,1.26,7274431),p(u+12.28*w,8,y-6,.14,1.26,3.9,7274431);else if(T%2)for(let w=6;w<_-1;w+=4)f(u-12.03,w,y,.38,.43,23.8,15459272),p(u-12.23,w,y+5,.09,.15,8,S);else for(let w=-10;w<=10;w+=5)f(u+w,_/2,y-12.02,.54,_,.45,2900307),p(u+w,_/2,y-12.27,.1,_-.7,.09,S)}M.partition(),d.send(),f.partition(),p.partition()}var zd=yt(()=>{Ft();Li()});function Nd(i,e,t){let n="\uC911\uC559 \uBC88\uD654\uAC00",s=Math.abs(17*e+7*t+e*t*3)%Ld.length;if(e<-3&&t<=5?(n="\uC11C\uCABD \uC544\uD30C\uD2B8\uC9C0\uAD6C",s=[1,2,3,4,5,16][Math.floor((t+20)/4)%6]):t>5?(n="\uAC15\uBCC0 \uD14C\uB77C\uC2A4",s=[7,17,20,21][Math.floor((e+20)/3)%4]):e>5?(n="\uB3D9\uCABD \uC5C5\uBB34\uC9C0\uAD6C",s=[0,6,8,12,13,14,19,22][Math.abs(e*2+t*3)%8]):t<-6&&(n="\uBD81\uCABD \uC8FC\uAC70\uC9C0\uAD6C",s=[5,10,11,15,18,23][Math.floor((e+20)/2)%6]),i.zone=n,i.wings=[],i.base=i.h,i.form=i.slope?"\uACBD\uC0AC\uD615":"\uD3C9\uC9C0\uBD95",i.slope||e===0||Math.abs(e)===1&&t===0||i.id===300)return;let r=U_[s],o=i.size*.4;i.base=i.h-r.base,i.form=r.name;for(let a of r.tiles){let c=i.x-i.size+(a.col+a.w*.5)*o,l=i.z-i.size+(a.row+a.d*.5)*o;i.wings.push({x:c,z:l,w:o*a.w*.5,d:o*a.d*.5,h:i.h-Ud[a.level]})}n.includes("\uC544\uD30C\uD2B8")&&(i.tint=13753817,i.top=13491926),n.includes("\uC5C5\uBB34")&&(i.tint=8431050,i.top=13753855)}function Sn(i,e,t){if(i.slope)return i.h+i.slope*Math.max(-i.size,Math.min(i.size,t-i.z));let n=i.base,s=Math.max(i.x-i.size,Math.min(i.x+i.size,e)),r=Math.max(i.z-i.size,Math.min(i.z+i.size,t));for(let o of i.wings)Math.abs(s-o.x)<=o.w+.001&&Math.abs(r-o.z)<=o.d+.001&&(n=Math.max(n,o.h));return n}function Fd(i){if(i.props=[],i.slope)return;let e=Math.abs(i.id*13+i.style*7)%8,t=i.size,n=i.x+t-1.85,s=i.z-t+(e===2||e===6?2.56:1.86),r=i.x-t+(i.wings.length?t*.2:4),o=i.z-t+.22,a=Sn(i,n,s),c=Sn(i,r,o);i.decor={k:e,x:n,z:s,base:a,signX:r,signZ:o,signBase:c};function l(d,f,p,m,M,x,g){i.props.push({x:d,z:f,w:p/2+.26,d:m/2+.26,bottom:M,h:M+x,kind:g})}if(l(r,o,4.6,.24,c,3.36,"\uAC04\uD310"),(i.id===0||e===4||e===1)&&t>=12.5){let d=i.x-5.1,f=i.z+t-2.2,p=Sn(i,d,f);Sn(i,d-1.7,f)===p&&Sn(i,d+1.7,f)===p&&(i.decor.bench={x:d,z:f,y:p},l(d,f,3.3,.74,p,.96,"\uBCA4\uCE58"))}if(e===0||e===5){l(n,s,.3,.3,a,10.4,"\uC548\uD14C\uB098");for(let d=0;d<4;d++)l(n,s,3-d*.6,.16,a+2.94+d*1.5,.12,"\uC548\uD14C\uB098 \uAC00\uB85C\uB300")}else if(e===1||e===7){for(let d of[-1,1])for(let f of[-1,1])l(n+d*.84,s+f*.84,.15,.15,a,2,"\uBC1B\uCE68\uB300");l(n,s,2.95,2.95,a+1.7,3.21,"\uAE09\uC218\uD0D1")}else if(e===2||e===6)for(let d of[-1,1])l(n,s+d*1.28,2.27,2.27,a,.9,"\uD654\uB2E8"),l(n,s+d*1.28,.3,.3,a+.88,1.6,"\uB098\uBB34"),l(n,s+d*1.28,2.15,2.15,a+1.68,2.32,"\uC218\uAD00");else l(n,s,3,3,a,3.5,"\uC870\uD615\uBB3C")}var Ld,Ud,U_,zh=yt(()=>{Ld=[["\uC911\uC559\uD0D1","33333","30003","30003","30003","33333"],["\uD310\uC0C1 \uC544\uD30C\uD2B8","44044","44044","44044","44044","44044"],["\uBCF5\uB3C4\uD615 \uC8FC\uAC70\uB3D9","44444","00000","00000","00000","44444"],["\u3131\uC790 \uC8FC\uB3D9","40000","40000","40044","40044","40044"],["\u3137\uC790 \uC8FC\uB3D9","00400","00400","00000","00000","44444"],["\uC30D\uB465\uC774 \uD0C0\uC6CC","00400","00400","00000","00400","00400"],["\uC2ED\uC790\uD0D1","44044","44044","00000","44044","44044"],["\uACC4\uB2E8\uC2DD \uD14C\uB77C\uC2A4","21012","21012","21012","21012","21012"],["\uC624\uD504\uC14B \uD0C0\uC6CC","00033","00033","00000","33000","33000"],["\uC0AC\uC120 \uACC4\uB2E8\uB3D9","00444","00044","40004","44000","44400"],["\uAC1C\uBC29 \uC911\uC815","00000","03330","03030","03030","03030"],["\uC774\uC911 \uC911\uC815","00000","03330","00000","03330","00000"],["\uBAA8\uC11C\uB9AC \uD6C4\uD1F4\uD615","40004","00000","00000","00000","40004"],["\uAE30\uB2E8\uD615 \uCCA8\uD0D1","33333","32223","32023","32223","33333"],["T\uC790 \uC5C5\uBB34\uB3D9","00000","00000","40004","40004","40004"],["\uAD50\uCC28 \uBE0C\uB9AC\uC9C0","22022","22022","00000","22022","22022"],["\uBE57\uC0B4\uD615 \uC8FC\uAC70\uB3D9","04040","04040","00000","00000","44444"],["\uBE44\uB300\uCE6D \uACC4\uB2E8\uB3D9","00000","00000","00000","11111","22222"],["\uC5C7\uAC08\uB9B0 \uC30D\uD0D1","00044","00044","44044","44000","44000"],["\uB2E4\uC774\uC544\uBAAC\uB4DC \uD0C0\uC6CC","44044","40004","00000","40004","44044"],["\uD14C\uB77C\uC2A4 \uC815\uC6D0","32123","21012","10001","21012","32123"],["\uB098\uC120\uD615 \uB2E8\uCC28","11112","10012","10022","33322","33333"],["\uC0BC\uC9C0\uD615 \uC5C5\uBB34\uB3D9","00400","00400","00000","44044","44044"],["\uAD11\uC7A5\uD615 \uC800\uCE35\uBD80","33033","33033","00000","30003","30003"]],Ud=[0,1.35,3.45,7.6,15],U_=Ld.map(([i,...e])=>{let t=e.join("").split("").map(Number),n=new Set,s=[],r=Math.max(...t);for(let o=0;o<25;o++){let a=o%5,c=Math.floor(o/5),l=t[o];if(l===r||n.has(o))continue;let d=1,f=1;for(;a+d<5&&!n.has(o+d)&&t[o+d]===l;)d++;e:for(;c+f<5;){for(let p=0;p<d;p++)if(n.has(o+5*f+p)||t[o+5*f+p]!==l)break e;f++}for(let p=0;p<f;p++)for(let m=0;m<d;m++)n.add(o+m+5*p);s.push({col:a,row:c,w:d,d:f,level:l})}return{name:i,tiles:s,base:Ud[r]}})});function Xl(i){let e=148;for(let t of N_){if(i===t)return{h:e-4.2,slope:.35};i<t&&(e-=8.4)}return{h:e,slope:0}}function Bd(i){for(let e=-Mr;e<=Mr;e++)for(let t=-Mr;t<=Mr;t++){let n=e*100+t,s=i.get(n),r=Math.abs(73*e+51*t+13*e*t),o=e>=11&&t<=4||t<=-11&&e>=1||e>=6&&e<=10&&t===3,a=n===-498||n===-497||n===-496,c=t===-2&&e>=2&&e<=5;if(s&&!o&&!a&&!c)continue;let l=e*32,d=t*32,{h:f,slope:p}=Xl(t);t===-11&&e<11&&(f=Xl(-12).h),c?(f=84,p=0):a?(p=n===-498?-.3:0,f=p?44.4:40.8):o||(f=60+Math.floor((e+13)/4)*6+Math.floor((t+13)/4)*4+r%3,r%17===2&&(f+=58),r%6===1&&(p=e%2?.27:-.27));let m=n!==188&&(c&&e===3||a||!!p&&(t!==-3||e!==12)&&!!(o||r%2)||!p&&r%7===0),M=n===188?"pad":p?"ramp":m?"glass":["cross","terrace","garden","solar","pad"][r%5],x={id:n,x:l,z:d,h:f,slope:p,base:f,size:12,sky:!0,spine:o,atrium:m,style:r%5,type:M,zone:"\uACE0\uCE35 \uC9C0\uAD6C",form:m?"\uC720\uB9AC \uC9C0\uBD95":p?"\uACBD\uC0AC \uC9C0\uBD95":"\uD14C\uB77C\uC2A4",props:[],items:[],wings:[],pipes:[],ledges:[]};if(i.set(n,x),M==="cross"||M==="terrace"){x.base=f-(M==="cross"?4:2.4);let g=M==="cross"?4.6:7.8;if(x.wings.push({x:l,z:d,w:g,d:12,h:f},{x:l-(12+g)/2,z:d,w:(12-g)/2,d:g,h:f},{x:l+(12+g)/2,z:d,w:(12-g)/2,d:g,h:f}),M==="terrace")for(let u of[-1,1])for(let y of[-1,1])x.wings.push({x:l+9.9*u,z:d+9.9*y,w:2.1,d:2.1,h:f-1.15})}for(let[g,u]of[[0,1],[1,0],[0,-1],[-1,0]])x.pipes.push({x:l+g*12.48,z:d+u*12.48,u:g,w:u,roof:x,h:Sn(x,l+12*g,d+12*u)})}for(let e of[703,1003,1198,1191,888,488]){let t=i.get(e),n=i.get(e+100);t&&n&&t.h===n.h&&!t.slope&&(t.bridge=n.incoming={x:t.x+16,z:t.z,w:4.2,d:.74,h:t.h+.06})}}function Od(i,e,t){let n=Ye(i,18e3),s=Ye(i,24e3),r=Ye(i,600,new Qi({color:11856895,transparent:!0,opacity:.46,shininess:112,specular:16775662,depthWrite:!1})),o=Ye(i,180,new lt,new bs(7.5,7.8,40).rotateX(-Math.PI/2)),a=new at;function c(l,d,f,p,m,M,x,g,u=0){l(d,f,p,m,M,x,g),u&&(a.makeScale(m,M,x).setPosition(d,f,p),a.elements[9]=x*u,l.mesh.setMatrixAt(l.mesh.count-1,a))}for(let l of e.roofs.values()){if(!l.sky)continue;let{x:d,z:f,h:p,base:m,slope:M,type:x,style:g}=l,u=m-(l.atrium?10:Math.abs(M)*12+.5),y=[10444876,13025704,6656920,3690855,8611408][g];t(d,u/2,f,23.94,u,23.94,16777215);let A=[9215404,11906461,7112072,7833750,11911109][g];for(let v of[-1,1]){for(let _ of[-10,10])n(d+v*11.98,u/2,f+_,.27,u,.48,y),n(d+_,u/2,f+v*11.98,.48,u,.27,y);for(let _=u-6;_>6;_-=26+g*3)n(d,_,f+v*12,24,.46,.23,y),n(d+v*12,_,f,.23,.46,24,y)}if(l.atrium){n(d,u,f,24,.22,24,1654865),c(r,d,p-.065,f,24,.12,24,8445164,M);for(let v=-12;v<=12;v+=3)if(c(s,d+v,p-.11,f,.105,.215,24,1585478,M),s(d,p+v*M-.12,f+v,24,.22,.1,2241606),v%6===0){let _=p+v*M-u;for(let T of[-1,1])n(d+T*11.87,u+_/2,f+v,.22,_,.22,10932693),s(d+T*6,u+.16,f+v,8,.08,.39,16039801)}for(let v of[-1,1])c(s,d+v*4,p-.26,f,.32,.48,24,14738908,M)}else{let v=2*(m-u)+.1;c(n,d,m-v/2,f,24,v,24,A,M);for(let _ of l.wings)n(_.x,(_.h+m)/2,_.z,_.w*2,_.h-m,_.d*2,A);if(x==="pad"){o(d,p+.028,f,1,1,1,15916976);for(let _ of[-1,1])s(d+_*2,p+.018,f,.78,.026,8,15985887);s(d,p+.021,f,4,.026,.86,15985887)}if(x==="garden"||x==="solar")for(let _ of[-1,1])for(let T of[-1,1]){let E=x==="garden",C=d+_*8,S=f+T*8;n(C,p+.31,S,5,.62,5,y),n(C,p+.69,S,4.8,.16,4.8,E?5670997:1783896);for(let w=-2;w<=2;w++)s(C+w*.94,p+.8,S,E?.78:.055,.08,4.76,E?w%2?7508549:4878905:9610924);l.props.push({x:C,z:S,w:2.75,d:2.75,h:p+.82,bottom:p,kind:E?"\uC815\uC6D0":"\uD0DC\uC591\uAD11"})}}if([1203,1188].includes(l.id)){let v=l.id!==1203;for(let _ of[-1,1]){let T=v?0:_*9,E=v?_*9:0;n(d+T,p+5,f+E,.56,10,.56,12014388),n(d+T,p+1,f+E,1.14,2,1.14,2506322),l.props.push({x:d+T,z:f+E,w:.82,d:.82,h:p+10,bottom:p,kind:"\uCCA0\uACE8"}),s(d+T,p+8.5,f+E,.62,.46,.62,16767605)}for(let _ of[9,10])s(d,p+_,f,v?.42:19,.28,v?19:.42,12736564);for(let _=-8;_<=8;_++)s(d+(v?0:_),p+9.5,f+(v?_:0),.14,1.4,.14,7355953,0,v?_%2?.78:-.78:0,v?0:_%2?.78:-.78)}if(M||l.spine)for(let v of[-1,1])for(let _=-9;_<=9;_+=3){let T=!M&&(f===96||f===-384),E=T?_:v*3,C=T?v*3:_;c(s,d+E,p+M*C+.022,f+C,T?1.6:.13,.025,T?.13:1.6,15908197,M)}}for(let l of[n,s,r,o])l.partition()}var Mr,Ui,N_,bo=yt(()=>{Ft();Li();zh();Mr=13,Ui=[];for(let i=5;i<=12;i++)Ui.push(i*100+3);for(let i=2;i>=-12;i--)Ui.push(1200+i);for(let i=11;i>=2;i--)Ui.push(i*100-12);N_=[1,-3,-7,-10]});function kd(i,e,t){let n=Ye(i,2900),s=Ye(i,2200,new qe),r=Ye(i,4200,new lt,new so(.5,0)),o=Ye(i,520,new qe({transparent:!0,opacity:.24,depthWrite:!1}),new Dn(.5,14)),a=Ye(i,90,new Qi({shininess:96,specular:9829375}),new kt(.5,.5,1,40)),c=Ye(i,64,new Qi({shininess:110,specular:16777215,transparent:!0,opacity:.32,depthWrite:!1})),l=Ye(i,160,new oi({metalness:.25,roughness:.33,emissive:3741442}),new Ii(1,.066,8,52)),d=Ye(i,2400,new lt),f=Ye(i,540,new nn({fog:!0,uniforms:{...Fl.clone(Re.fog),night:t},vertexShader:`varying vec3 wp;varying vec3 norm;
   void main(){vec4 pos=instanceMatrix*vec4(position,1.);wp=pos.xyz;norm=normal;
   gl_Position=projectionMatrix*viewMatrix*pos;}`,fragmentShader:`varying vec3 wp;varying vec3 norm;uniform float night;uniform vec3 fogColor;uniform float fogDensity;
  void main(){
   vec3 eye=normalize(wp-cameraPosition);
   vec3 r=reflect(eye,norm);
   vec2 uv=vec2(abs(norm.x)>.5?wp.z:wp.x,wp.y)/vec2(2.45,3.35);
   vec2 f=fract(uv);
   float lit=fract(sin(dot(floor(uv),vec2(42.6,13.45)))*43758.);
   float slit=step(.055,f.x)*step(.11,f.y);
   vec3 sky=mix(vec3(.99,.57,.31),vec3(.11,.41,.65),smoothstep(-.1,.48,r.y));
   sky=mix(vec3(.024,.079,.119),sky,smoothstep(-.12,.16,r.y+.12*sin(r.x*29.)));
   sky+=vec3(.63,.51,.22)*pow(max(0.,dot(r,normalize(vec3(.28,.17,-.9)))),16.);
   vec3 tint=mix(sky,vec3(.01,.034,.083),night);
   tint*=.51+.41*lit;
   tint+=vec3(1.,.61,.26)*step(.78,lit)*(.08+night*.92);
   vec3 color=mix(vec3(.025,.051,.078),tint,slit);
   float haze=1.-exp(-fogDensity*fogDensity/(gl_FragCoord.w*gl_FragCoord.w));
   gl_FragColor=vec4(mix(color,fogColor,haze),1.);
   #include <colorspace_fragment>
  }`}));function p(m,M,x,g,u){n(m,M+g*.33,x,.32,g*.66,.32,6901829),o(m-.7,M+.055,x+.3,g*1.16,g*.59,1,203025,.25,-Math.PI/2);for(let y=0;y<5;y++){let A=y*2.4+u;r(m+Math.sin(A)*g*.22,M+g*(.7+.065*y),x+Math.cos(A)*g*.18,g*.61,g*.48,g*.62,(u%4===1?[11748409,14186562,15834437,16102481,16760681]:[1600866,1341539,4426578,8234587,11257954])[y],A,.25)}}Od(i,e,f);for(let m of e.roofs.values()){if(m.sky)continue;let{x:M,z:x,h:g}=m;if(m.parkland){n(M,.003,x,25.8,.036,25.8,4753007);for(let A of[-1,1]){n(M,.03,x+A*6,25.8,.017,2.2,13678995),n(M+A*6,.025,x,2.2,.017,25.8,13678995);for(let v of[-1,1])p(M+9*A,0,x+9*v,4.9+(m.id+3*A)%3*.5,Math.abs(m.id+A+v)),p(M+10*A,0,x+3*v,3.6,Math.abs(m.id+A)),s(M+4.65*A,.39,x+4.65*v,.17,.76,.17,16766608)}let u=M+(m.id%2?3:-3),y=x+(m.id%3?6:-6);a(u,.05,y,7,.08,7,3052430),a(u,.11,y,3.2,.18,3.2,12164208);for(let A=0;A<3;A++){let v=A*1.047+m.id;m.id%3===0?l(u,1.18+A*1.75,y,2.5-A*.43,2.5-A*.43,2,A===1?6477769:16111783,v,1.32):m.id%3===1?l(u,3.25,y,2.1,3.25,2.1,A===1?16767635:15235904,v,.37):(n(u+A*.45,2.6,y,.62,4+A,1.3,14867153,v,.09,-.21),s(u+A*.45,4.6+A*.5,y,.7,.23,1.4,16760691,v))}for(let A=0;A<19;A++){let v=A*6.283/19;s(u+3.4*Math.sin(v),.13,y+3.4*Math.cos(v),.32,.09,.32,16768656)}continue}if(m.atrium||g>60){let u=m.atrium?g-9:g-.65;f(M,u/2,x,23.95,u,23.95,16777215);for(let y of[-1,1]){for(let A=-11;A<=11;A+=3)d(M+A,u/2,x+y*12.02,.16,u,.15,10992317),d(M+y*12.02,u/2,x+A,.15,u,.16,12570836);s(M+y*11.86,u-.49,x,.38,.42,24.16,16759909);for(let A=16;A<u-6;A+=30){n(M,A,x+y*12.26,23,.58,1.7,13945530);for(let v=-9;v<=9;v+=3)r(M+v,A+1.05,x+y*12.2,3.7,2,2.15,v%2?3701348:8689991)}}if(m.id===300)continue;if(!m.atrium){let y=5+Math.abs(m.id)%10;for(let A=0;A<3;A++){let v=14-A*3;n(M,g+y*(A+.5)/3,x,v,y/3,v,3099750),s(M,g+y*(A+1)/3,x,v+.2,.21,v+.2,A===2?16748117:8972543)}n(M,g+y+4,x,.26,8,.26,5399674),s(M,g+y+8,x,.54,.56,.54,16728659),m.props.push({x:M,z:x,w:7.2,d:7.2,bottom:g,h:g+y,kind:"\uCCA8\uD0D1"});continue}n(M,u,x,24,.21,24,2575186);for(let y of[-1,1])for(let A of[-1,1])n(M+y*11.6,g-4.5,x+A*11.6,.47,9,.47,9151920),p(M+6*y,u+.16,x+6*A,5.3,A+2);c(M,g-.075,x,24,.12,24,5623798);for(let y=-12;y<=12;y+=3)n(M+y,g-.17,x,.14,.34,24,2177353),n(M,g-.17,x+y,24,.34,.14,2177353),s(M+y,g-.055,x,.045,.055,24,11403256);for(let y=0;y<5;y++)l(M,u+1+y*1.26,x,2.1+y*.39,2.1+y*.39,1.1,16756578,0,1.57)}}for(let m of[n,s,r,o,a,c,l,f,d])m.mesh.userData.streetStatic=!0,m.send()}var Vd=yt(()=>{bo();Ft();Li()});function Gd(i){let e=Ye(i,2300,new lt,new kt(.5,.5,1,12).rotateZ(Math.PI/2)),t=Ye(i,5400),n=Ye(i,920,new qe),s=Ye(i,190,new qe({transparent:!0,opacity:.28,depthWrite:!1}),new Dn(.5,12)),r=[e,t,n,s];function o(a,c,l){let d=Math.cos(c),f=Math.sin(c),p=1646892,m=9807790,M=a.broken?5325622:l?14477549:a.color;function x(g,u,y,A,v,_,T,E=t,C=0){E(a.x+d*g+f*y,u,a.z-f*g+d*y,A,v,_,T,c,C)}x(0,.048,0,2.37,4.93,1,593175,s,-Math.PI/2),x(0,.88,-1.59,1.7,.18,.82,M,t,-.09),x(0,1.17,-1.265,1.51,.69,.12,3691105,t,.48),x(0,1.16,1.25,1.5,.66,.1,2505802,t,-.46),x(0,.56,-2.064,.84,.29,.075,p);for(let g of[-1,1]){x(0,.32,g*2.018,1.8,.16,.15,p),x(0,.38,g*2.102,.48,.13,.022,14340019),x(g*.78,1.17,-1.26,.067,.7,.093,M,t,.48),x(g*.78,1.17,1.26,.067,.7,.093,M,t,-.48),x(g*.83,1.18,0,.06,.6,.11,p),x(g*.89,.83,0,.04,.055,3.62,m),x(g*.979,1.03,-.98,.23,.14,.18,p);for(let u of[-1,1])x(g*.83,.319,u*1.37,.24,.65,.65,1053724,e),x(g*.958,.319,u*1.37,.03,.4,.4,m,e),x(g*.981,.319,u*1.37,.028,.149,.149,p,e),x(g*.912,.78,u*.54,.045,.044,.23,p),x(g*.633,.708,u*2.063,.39,.134,.082,a.broken?4143414:u<0?16777164:16662569,n);l&&x(g*.919,.617,0,.052,.28,.28,16762706)}}return{model:o,clear(){for(let a of r)a.clear()},send(){for(let a of r)a.send()}}}var Hd=yt(()=>{Ft();Li()});function Wd(i,e,t){let n=new Ms,s=-7,r=[],o=[],a=[],c=[];n.background=new Ue(66824),n.fog=new vs(133129,.076);let l=Ye(n,5400),d=Ye(n,2800,new qe),f=Ye(n,1200,new lt,new kt(.5,.5,1,10)),p=Ye(i,60,new qe,new kt(.5,.5,1,24)),m=Ye(i,300),M=new lo(14220031,40,21,.62,.62,1.35);n.add(M,M.target,new ws(4810618,1253405,.48));let x=[-176,-80,48,96,160],g=[-19,13.25,50.9,141.3],u=[];for(let R of x){let U=[];u.push(U);for(let N of g){let I={x:R,z:N,adj:[]};r.push(I),U.push(I),o.push({x:R,z:N,w:2,d:2}),p(R,.043,N,2.5,.042,2.5,3012269),p(R,.072,N,2.18,.05,2.18,2108471);for(let h=-3;h<=3;h++)m(R,.11,N+h*.23,1.63,.05,.09,6520453);l(R,s+3.3,N,4,.2,4,3295056),d(R,s+.04,N,2,.015,2,1341538);for(let h=0;h<10;h++)d(R+1.39,s+.25+.31*h,N+1.39,1.1,.045,.07,5356947,.785);for(let h of[-1,1])l(R+1.39+h*.39,s+1.6,N+1.39-h*.39,.08,3.2,.08,8697251),R===(h<0?x[0]:x.at(-1))&&l(R+h*2,s+1.6,N,.2,3.3,4,2704459),N===(h<0?g[0]:g.at(-1))&&l(R,s+1.6,N+h*2,4,3.3,.2,2704459)}}function y(R,U){R.adj.push(U),U.adj.push(R);let N=hn(R,U),I=R.z===U.z,h=(G,ie)=>({x:R.x+(I?G:ie),z:R.z+(I?ie:G)});function P(G,ie,J,X,W,$,le,se=!1){let{x:Se,z:oe}=h(G,ie);(se?d:l)(Se,s+J,oe,I?X:W,$,I?W:X,le)}let L=h(N/2,0);c.push({a:R,b:U,horizontal:I}),o.push({...L,w:I?N/2:2,d:I?2:N/2}),P(N/2,0,3.32,N-4,4.2,.24,3425871),P(N/2,-2,1.6,N-4,.22,3.2,5333092);let F=9;P((F+.5)/2,2,1.6,F-3.5,.22,3.2,4675932),P((N+F-.5)/2,2,1.6,N-F-3.5,.22,3.2,4675932);let b=h(F,3.4);a.push(b),o.push({...h(F,3),w:I?1.5:1.7,d:I?1.7:1.5}),P(F,4.7,1.6,3.2,.2,3.2,3756641),P(F,3.35,3.27,3.2,2.7,.13,3490896);for(let G of[-1,1])P(F+G*1.5,3.35,1.6,.2,2.7,3.2,3228502);P(F,1.91,2.84,2.8,.14,.11,3520239,!0),P(F,3.3,.04,2.7,2.6,.03,1062732,!0);for(let G=0;G<3;G++){let{x:ie,z:J}=h(N/2,-1.71);f(ie,s+2+G*.39,J,G===0?.32:.21,N-4,G===0?.32:.21,G?7107689:11817507,0,I?0:1.57,I?1.57:0)}P(N/2,0,.015,N,1.24,.025,1256503);for(let G=3;G<N-2;G+=6)P(G,0,3.07,.27,4,.24,2307132),P(G,-1.87,1.5,.28,.24,3,2635580),P(G,0,2.91,.21,1.08,.05,5343109,!0),P(G,-.76,.05,1,.07,.04,11428901,!0)}for(let R=0;R<x.length;R++)for(let U=0;U<g.length;U++)R&&y(u[R-1][U],u[R][U]),U&&y(u[R][U-1],u[R][U]);l(0,s-.13,60,400,.26,210,4609371);for(let R of[p,m,l,d,f])R.send();let A=Ye(n,80),v=Ye(n,25,new qe),_=[];function T(R){Object.assign(e,{under:!0,x:R.x,z:R.z,y:s,anchor:s,hidden:!1,noise:0,alarmTime:0,capture:0,escapeKey:!1,protection:4}),_.length=0;for(let U of R.adj.slice(0,2)){let N=Math.min(1,19/hn(U,R));_.push({x:R.x+(U.x-R.x)*N,z:R.z+(U.z-R.z)*N,goal:R,prev:U,memory:0,phase:0})}t("\uBC30\uC218\uB85C \uC9C4\uC785")}let E=(R,U)=>U.reduce((N,I)=>hn(R,I)<hn(R,N)?I:N);function C(R,U){return o.some(N=>Math.abs(R-N.x)<=N.w-.26&&Math.abs(U-N.z)<=N.d-.26)}function S(R,U){let N=Math.ceil(hn(R,U)/.65);for(let I=1;I<N;I++)if(!C(R.x+(U.x-R.x)*I/N,R.z+(U.z-R.z)*I/N))return!1;return!0}function w(R,U,N,I,h){let P=(I.KeyZ?1.6:4.15)/Math.max(1,Math.hypot(U,N)),L=Math.cos(h),F=Math.sin(h),b=e.x,G=e.z,ie=b+(U*L+N*F)*P*R,J=G+(N*L-U*F)*P*R;C(ie,G)&&(e.x=ie),C(e.x,J)&&(e.z=J),e.vx=(e.x-b)/R,e.vz=(e.z-G)/R,e.bob+=hn(e,{x:b,z:G})*2,e.hideSpot=hn(e,E(e,a))<1.22,e.hidden=!!(I.KeyZ&&e.hideSpot),e.noise=e.hidden?0:Math.hypot(e.vx,e.vz)>.1?I.KeyZ?2:17:0,e.alarmTime=0,e.still=e.hidden?(e.still||0)+R:0,e.still>1.4&&(e.protection=Math.max(e.protection,4.5));let X=!1;for(let W of _){let $=hn(W,e),le=!e.hidden&&$<(e.hard?16:6.5)&&S(W,e);e.still>1.4&&W.memory&&(W.memory=0,W.goal=E(W,r),W.prev=null,W.plan=0),le||$<e.noise?(W.memory=3.5,W.last={x:e.x,z:e.z}):W.memory=Math.max(0,W.memory-R),W.memory&&(e.alarmTime=Math.max(W.memory,e.alarmTime));let se=W.goal;if(W.memory&&S(W,W.last))se=W.last;else{if(W.memory&&(!W.plan||e.time>W.plan)){W.plan=e.time+.35;let Z=r.filter(j=>hn(j,W)<130&&S(W,j));Z.length&&(W.goal=se=Z.reduce((j,me)=>hn(W,me)+hn(me,W.last)<hn(W,j)+hn(j,W.last)?me:j))}if(hn(W,se)<.27){let Z=se.adj.filter(j=>j!==W.prev);W.prev=se,W.goal=W.memory?E(W.last,se.adj):Z[(Math.floor(e.time)+_.indexOf(W))%Z.length],se=W.goal}}let Se=Math.min(1,R*(W.memory?2.85:1.05)/Math.max(.001,hn(W,se))),oe=W.x+(se.x-W.x)*Se,V=W.z+(se.z-W.z)*Se;C(oe,V)?(W.x=oe,W.z=V):W.goal=E(W,r),W.phase+=R*(W.memory?9:4),$<.95&&!e.hidden&&e.protection<=0&&S(W,e)&&(X=!0)}if(e.capture=rt.clamp((e.capture||0)+R*(X?.45:-1.25),0,1),X&&I.Space&&!e.escapeKey){e.protection=3.5,e.capture=0;for(let W of _)W.memory=0,W.plan=0;t("\uBD99\uC7A1\uD78C \uC190\uC744 \uBFCC\uB9AC\uCCE4\uC2B5\uB2C8\uB2E4 \xB7 \uC774\uB3D9\uD558\uC138\uC694")}e.escapeKey=!!I.Space,e.capture>=1&&(!e.hard||++e.catches>=3?e.dead="\uD558\uC218\uB3C4 \uC218\uC0C9\uB300\uC5D0 \uCCB4\uD3EC\uB428":(e.capture=0,e.protection=3.5))}function D(R,U){M.position.set(e.x,s+1.6,e.z),M.target.position.set(e.x-Math.sin(R),s+1.46+Math.sin(U),e.z-Math.cos(R)),M.intensity=e.hidden?2:40,A.clear(),v.clear();for(let N of _){let{x:I,z:h}=N;A(I,s+1.13,h,.56,.74,.43,3358025),A(I,s+1.66,h,.41,.38,.41,1779253),v(I,s+1.68,h,.44,.06,.44,N.memory?16725275:15182412);for(let P of[-1,1])A(I+P*.15,s+.43,h,.22,.91,.23,2634555,0,P*Math.sin(N.phase)*.4),A(I+P*.34,s+1.09,h,.15,.73,.22,4739411,0,-P*Math.sin(N.phase)*.34)}A.send(),v.send()}function k(R){R.fillStyle="#466279";for(let U of o)R.fillRect(U.x-U.w,U.z-U.d,2*U.w,2*U.d)}function B(R){let U=new Ue(R?4278349:3012269);for(let N=0;N<r.length;N++)p.mesh.setColorAt(N*2,U);p.mesh.instanceColor.needsUpdate=!0,d.mesh.material.color.set(R?9867914:16777215)}return{setRealistic:B,scene:n,holes:r,cover:a,enter:T,step:w,draw:D,map:k,hunters:_,legal:C,nearest:E}}var hn,Xd=yt(()=>{Ft();Li();hn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z)});function Yd(i,e,t,n,s){let r=Wd(i,e,s),o=t.task,a=[],c=Ye(i,1800),l=Ye(i,650,new qe),d=null,f=!1,p=0,m=0,M=!1,x=!1;function g(){Object.assign(e,{car:null,under:!1,hidden:!1,crash:0,safeRoad:0,noise:0}),d=null,x=M=f=!1,p=m=0,a.length=0;for(let[I,h]of[[154,14],[24,-18],[6,14],[88,50.45],[138,-18],[-50,50],[-103,14],[-170,142],[113,142],[-203,-82],[216,78]])a.push({x:I,z:h,parked:!0,angle:Math.PI/2})}let u=()=>a.concat(t.patrol.filter(I=>I.parked));function y(){return u().filter(I=>!I.broken&&I!==e.car)}function A(){return y().find(I=>wn(e,I)<3.25)}function v(){return r.nearest(e,r.holes)}function _(I,h){return e.roofs.get(Math.round(I/32)*100+Math.round(h/32))}function T(I,h){let P=_(I,h);return!P||Math.max(Math.abs(I),Math.abs(h))>429||!P.parkland&&(P.round?Math.hypot(I-P.x,h-P.z):Math.max(Math.abs(I-P.x),Math.abs(h-P.z)))<12.34?!0:P.props.some(L=>L.bottom<1.5&&Math.abs(I-L.x)<L.w&&Math.abs(h-L.z)<L.d)}function E(I,h){Object.assign(e,{x:I,z:h,ground:!0,y:0,v:0,vx:0,vz:0,inside:null,pipe:null,anchor:0,checkpoint:_(I,h),kind:"\uAC70\uB9AC",slide:!1,canopy:!1,crouch:0,vault:0,roll:0,wall:0,kick:0,buffer:0,protection:2.6,safeRoad:2})}function C(I){let h=e.car;if(!h)return;let P=Math.cos(h.angle),L=Math.sin(h.angle),F=h.x,b=h.z;for(let[G,ie]of[[1.65,0],[-1.65,0],[0,2.85],[0,-2.85]]){let J=h.x+G*P+ie*L,X=h.z-G*L+ie*P;if(!T(J,X)){F=J,b=X;break}}e.car=null,h.speed=0,h.broken=I,E(F,b),I?(e.crash=.75,n(121,29,.48),s("\uCDA9\uB3CC \xB7 \uC5D4\uC9C4 \uD30C\uC190 \xB7 \uB3C4\uBCF4\uB85C \uD0C8\uCD9C\uD558\uC138\uC694")):s("\uD558\uCC28")}function S(){if(e.car){C(!1);return}let I=v();if(e.under){if(wn(I,e)>2.1){s("\uCD08\uB85D \uC0AC\uB2E4\uB9AC \uC606\uC5D0\uC11C Q");return}(e.training||o.type==="sewer")&&f&&I!==d&&(M=!0),e.under=e.hidden=!1,E(I.x,I.z),s("\uC9C0\uC0C1 \uBCF5\uADC0");return}if(e.pipe||e.down||e.inside||!e.ground||e.y>.4)return;let h=A();if(wn(I,e)<1.9&&(!h||wn(e,I)<wn(e,h))){d=I,f=!1,m=0,E(I.x,I.z),r.enter(I);return}h&&(h.angle??=h.axis?h.dir>0?Math.PI:0:-Math.PI/2*h.dir,h.damage??=0,h.speed=0,E(h.x,h.z),e.car=h,t.alert=e.time+18,s("\uC21C\uCC30\uCC28 \uD0D1\uC2B9"))}function w(I,h,P,L){let F=e.car;F.speed=qd((F.speed-P*I*13)*Math.exp(-I*(L.Space?7:P?.14:1.55)),-10,29);let b=F.angle;F.angle-=h*Math.sign(F.speed)*I*1.72*Math.min(1,Math.abs(F.speed)/4);let G=Math.cos(F.angle),ie=Math.sin(F.angle),J=F.speed*I,X=F.x-ie*J,W=F.z-G*J,$=!1,le=0,se=null;for(let oe of[-.84,.84])for(let V of[-1.84,0,1.84]){let Z=X+oe*G+V*ie,j=W-oe*ie+V*G;if(T(Z,j)){$=!0;let me=T(Z,j+G*J),ae=T(Z+ie*J,j);le=Math.max(le,Math.abs(F.speed)*(me===ae?1:Math.abs(me?ie:G)))}}function Se(oe){let V=oe.x-X,Z=oe.z-W;if(Math.abs(V)>5||Math.abs(Z)>5)return!1;let j=F.angle-(oe.angle??(oe.axis?0:Math.PI/2)),me=Math.abs(Math.sin(j)),ae=Math.abs(Math.cos(j)),re=Math.abs(V*G-Z*ie),ge=Math.abs(V*ie+Z*G);return re>=.85+2*me+.85*ae||ge>=2+2*ae+.85*me||Math.hypot(V,Z)>Math.hypot(oe.x-F.x,oe.z-F.z)+1e-5?!1:(se=oe,!0)}if($||!e.training&&t.cars.some(Se)||t.patrol.some(oe=>oe!==F&&Se(oe))||a.some(oe=>oe!==F&&Se(oe))){if(se){let oe=se.parked?0:(se.speed??16)*se.dir,V=-ie*F.speed-(se.axis?0:oe),Z=-G*F.speed-(se.axis?oe:0);le=Math.max(0,(V*(se.x-X)+Z*(se.z-W))/Math.max(.1,wn(se,{x:X,z:W})))}if(F.angle=b,e.vx=e.vz=0,F.speed*=-.24,e.time>=(F.nextImpact||0)){F.nextImpact=e.time+.42,e.crash=qd(.07+le*.021,.07,.69),le>2&&n(126,45,.14);let oe=Math.max(0,le-7);if(F.damage=Math.min(100,(F.damage||0)+oe*oe*.27),F.damage>=100){C(!0);return}le>7&&s("\uCC28\uB7C9 \uCDA9\uACA9 \xB7 \uB0B4\uAD6C\uB3C4 "+Math.ceil(100-F.damage)+"%")}return}e.vx=-ie*F.speed,e.vz=-G*F.speed,e.x=F.x=X,e.z=F.z=W,e.training?.driveAssist(F),e.checkpoint=_(X,W),(e.training||o.type==="car")&&(p=Math.min(30,p+Math.abs(J)))}function D(I,h,P,L,F){e.crash=Math.max(0,e.crash-I),e.safeRoad=Math.max(0,e.safeRoad-I);let b=L.KeyQ&&!x;return x=!!L.KeyQ,b&&!e.pipe&&(!e.training||e.training.allowQ())&&S(),!e.car&&!e.under?!1:(e.time+=I,e.keys=L,e.yaw=F,e.protection=Math.max(0,e.protection-I),e.sprint=!1,e.buffer=0,e.car?w(I,h,P,L):r.step(I,h,P,L,F),!0)}function k(I){e.dead||(e.training||o.type==="sewer")&&e.under&&!f&&(m=e.hidden?m+I:0,m>=2.5&&(f=!0,n(460,760,.14)))}function B(I){if(!I||e.training)return I;let h=(P,L)=>({...I,x:P.x,z:P.z,y:e.under?-7:0,side:!0,type:"operation",building:null,job:L});if(e.under){if((e.training||o.type==="sewer")&&!M){if(!f)return h(r.nearest(e,r.cover),"\uC740\uC2E0 "+Math.min(2.5,m).toFixed(1)+" / 2.5\uCD08");let P=d.adj.reduce((L,F)=>wn(F,I)<wn(L,I)?F:L);return h(P,"\uB2E4\uB978 \uB9E8\uD640\uB85C \uD0C8\uCD9C")}return h(r.nearest(I,r.holes),"\uC9C0\uC0C1 \uBCF5\uADC0")}if((e.training||o.type==="sewer")&&!M)return h(v(),e.car?"\uD558\uCC28 \xB7 \uB9E8\uD640":"\uB9E8\uD640 \uC9C4\uC785");if(o.type==="car"&&p<30){if(e.car)return h(I,"\uC21C\uCC30\uCC28 "+Math.floor(p)+" / 30m");let P=y();if(!P.length){let F=a[3];Object.assign(F,{broken:!1,damage:0,speed:0,x:88,z:50.45,angle:Math.PI/2}),P.push(F)}let L=r.nearest(e,P);return h(L,"\uC21C\uCC30\uCC28 \uD0D1\uC2B9")}return e.car?h(I,wn(e,I)>7?I.job:"\uD558\uCC28 \xB7 "+I.job):I}function R(){if(e.car)return"W/S \uAC00\uAC10\uC18D \xB7 A/D \uC870\uD5A5 \xB7 Space \uC81C\uB3D9 \xB7 Q \uD558\uCC28";if(e.under&&e.capture>0)return"Space \uBFCC\uB9AC\uCE58\uAE30";if(e.under)return e.hideSpot?"Z \uC740\uC2E0":wn(e,v())<2.1?"Q \uC9C0\uC0C1 \uBCF5\uADC0":"Z \uC870\uC6A9\uD788 \uC774\uB3D9";if(!e.inside&&e.y<.5&&e.ground){let I=v(),h=A();if(wn(e,I)<1.9&&(!h||wn(e,I)<wn(e,h)))return"Q \uB9E8\uD640 \uC9C4\uC785";if(h)return"Q \uC21C\uCC30\uCC28 \uD0D1\uC2B9"}return""}function U(I){if(c.clear(),l.clear(),e.y<90)for(let h of u()){let b=function(G,ie,J,X,W,$,le,se=!1){(se?l:c)(h.x+L*G+F*J,ie,h.z-F*G+L*J,X,W,$,le,P)};if(h===e.car||e.onScreen&&!e.onScreen(h.x,0,h.z,3.3))continue;let P=h.angle??(h.axis?h.dir>0?Math.PI:0:-Math.PI/2*h.dir);I?.model(h,P,!0);let L=Math.cos(P),F=Math.sin(P);b(0,.63,0,1.79,.78,4.06,h.broken?4340023:15068402),b(0,1.2,0,1.62,.57,2.27,1058361),b(0,1.51,0,1.68,.09,2.24,2442090);for(let G of[-1,1])b(G*.9,.72,0,.04,.38,3.9,1400786),b(G*.36,1.66,0,.69,.21,.35,h.broken?3682607:G>0?16725030:2866943,!h.broken),b(G*.84,1.37,-.1,.09,.12,2.22,2505817),b(G*.702,.809,-1.79,.32,.084,.5,3691640),b(G*.84,.655,1.71,.13,.22,.23,16759878);h.broken&&b(0,1.07,-1.64,1.55,.25,.8,1381397)}c.send(),l.send()}function N(I){for(let h of r.holes)I(h,"#49f5bc",5);if(e.under){for(let h of r.cover)I(h,"#58c2ff",4);for(let h of r.hunters)wn(h,e)<12&&I(h,"#ff5045",5)}else for(let h of y())I(h,"#49aaff",7)}return{drain:r,control:D,reset:g,side:B,update:k,prompt:R,draw:U,markers:N,map:r.map,fleet:a,get escaped(){return M},get distance(){return p},get driven(){return p>=30},get concealed(){return f}}}var wn,qd,Zd=yt(()=>{Ft();Xd();Li();wn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),qd=rt.clamp});function Jd(i,e){let t=[],n=[];function s(_,T,E,C=null){let S={x:_,y:T,z:E,r:C,links:[],idx:t.length};return t.push(S),C||n.push(S),S}function r(_,T){_.links.push(T),T.links.push(_)}let o={};for(let _=-14;_<=13;_++)for(let T=-14;T<=13;T++){let E=_*100+T,C=o[E]=s(_*32+16,0,T*32+16);o[E-1]&&r(C,o[E-1]),o[E-100]&&r(C,o[E-100])}for(let _ of e.buildings){let{x:T,z:E,h:C}=_,S=s(T+6,0,E+16);r(S,o[_.id]),r(S,o[_.id-100]);let w;for(let D=0;D<C;D+=4){let k=s(T,D,E-6.7,_),B=s(T,D,E+6.7,_),R=s(T+6,D,E-6.7,_),U=s(T+6,D,E+6.7,_),N=s(T-6,D,E-6.7,_),I=s(T-6,D,E+6.7,_);r(k,R),r(k,N),r(B,U),r(B,I),r(R,U),r(N,I),D||r(U,S),w&&r(w,B);let h=s(T,D,E-5,_);r(k,h),w=s(T,D+4,E+5,_),r(h,w)}_.exit=s(T,C,E+6.8,_),r(w,_.exit)}function a(_,T){let E=null,C=1/0;for(let S of T?t:n){if(S.r!==T)continue;let w=(S.x-_.x)**2+(S.z-_.z)**2+16*(S.y-_.y)**2;w<C&&(E=S,C=w)}return E}let c=new Array(t.length),l=0,d=0,f=Array.from({length:6},()=>({goal:null,used:0,next:new Array(t.length)}));function p(_){let T=f[0];for(let S of f){if(S.goal===_)return S.used=++d,S.next;S.used<T.used&&(T=S)}T.goal=_,T.used=++d;let E=T.next;E.fill(null);let C=1;c[0]=_,E[_.idx]=_;for(let S=0;S<C;S++)for(let w of c[S].links)E[w.idx]||(E[w.idx]=c[S],c[C++]=w);return E}function m(_,T,E){if(!_.police||!E&&!T||_.role==="pursuit")return null;if(T)return _.role==="block"&&!_.nav?.r&&!_.guard?o[T.id]?.links.find(I=>I.x===T.x+6&&I.z===T.z+16):null;let C=Math.hypot(i.vx,i.vz);if(C<3||Math.hypot(_.x-i.x,_.z-i.z)<7)return null;if(i.time<_.predictAt&&i.time>_.predictAt-.4&&_.plan&&!_.plan.r)return _.plan;_.predictAt=i.time+(i.hard?.18:.32);let S=i.vx/C,w=i.vz/C,D=_.role==="flank",k=D?14:Math.min(58,Math.max(22,C*(i.hard?2.8:2.2))),B=D?_.slot%2?27:-27:0,R=I=>Math.max(-13,Math.min(12,Math.round((I-16)/32))),U=R(i.x+S*k-w*B),N=R(i.z+w*k+S*B);return _.plan=o[U*100+N]}function M(_,T,E,C=0){let S=T.x-_.x,w=T.z-_.z,D=T.y-_.y,k=Math.hypot(S,w,D),B=Math.min(Math.max(0,k-C),_.speed*E);return _.moving=B>1e-4,B&&(_.heading=Math.atan2(S,w),_.x+=S*B/k,_.z+=w*B/k,_.y+=D*B/k,_.phase+=B*1.43),k-B<.02}function x(_){if(_.police&&!i.checkpoint.parkland&&i.y>=i.checkpoint.h)return!1;if(i.inside){let T=_.x-i.inside.x,E=_.z-i.inside.z;if(Math.max(Math.abs(T),Math.abs(E))>12||Math.abs(E)<5&&Math.abs(T)<2!=Math.abs(i.x-i.inside.x)<2)return!1}else if(_.nav&&_.roof.open&&_.y<_.roof.h&&Math.max(Math.abs(_.x-_.roof.x),Math.abs(_.z-_.roof.z))<12)return!1;return!0}function g(_,T,E){let C=T.x-_.x,S=T.z-_.z,w=Math.ceil(Math.hypot(C,S)*1.6);if(w>58||Math.abs(T.y-_.y)>.48)return!1;for(let D=0;D<=w;D++){let k=D/(w||1),B=_.x+C*k,R=_.z+S*k;if(E){let U=Math.abs(B-E.x),N=Math.abs(R-E.z);if(U>11.8||N>11.8||U<2.24&&N<5.3)return!1}else{let U=i.roofs.get(Math.round(B/32)*100+Math.round(R/32));if(U&&!U.parkland&&(U.round?Math.hypot(B-U.x,R-U.z):Math.max(Math.abs(B-U.x),Math.abs(R-U.z)))<12.2)return!1}}return!0}function u(_,T,E){if(_.state==="descend")return _.y=Math.max(0,_.y-T*8),_.y||(_.state="run",_.nav=a(_,null)),!0;if(_.state!=="run")return!1;let C=i.inside,S=i.y<2&&!C,w=m(_,C,S),D=Math.hypot(_.x-i.x,_.z-i.z),k=i.hard?36:i.normal?27:20;if(!(_.strike>0)&&(S||C)&&D<k&&Math.abs(i.y-_.y)<.48&&g(_,i,C)&&(!w||D<11||_.role==="block"&&D<18)){_.direct||(_.nav=a(_,C||null),_.direct=!0);let I=Math.hypot(_.x-i.x,_.z-i.z);if(I>3&&_.role!=="pursuit"){let h=Math.min(_.role==="block"?1.35:.48,(I-3)/10),P=_.role==="flank"?(_.slot%2?1:-1)*Math.min(2.1,(I-3)*.36)/Math.max(1,Math.hypot(i.vx,i.vz)):0,L={x:i.x+i.vx*h-i.vz*P,z:i.z+i.vz*h+i.vx*P,y:i.y};if(g(_,L,C))return M(_,L,T),!0}return M(_,i,T,.68),!0}if(_.direct&&(_.direct=!1,_.nav=a(_,_.nav?.r||null)),_.guard&&!_.nav){let I=_.roof;if(i.city.task.stage<3&&!(C===I&&i.y<2&&Math.hypot(_.x-i.x,_.z-i.z)<(i.keys?.KeyZ?2.3:5))){let h=_.slot-6;return M(_,{x:I.x+(h%2?6:-6),y:0,z:I.z+[-7,-8,0,5,7][h]+2.4*Math.sin(i.time*.75+h)},T),!0}_.nav=a(_,I)}if(!_.nav&&!_.police){let I=_.roof;if((i.hard||i.normal)&&!I.open&&(S||C)&&I.pipes.length){let h=I.pipes.reduce((P,L)=>Math.hypot(L.x-i.x,L.z-i.z)<Math.hypot(P.x-i.x,P.z-i.z)?L:P);return _.strike>0?(_.strike-=T,!0):(M(_,{x:h.x+h.u*.55,y:I.h,z:h.z+h.w*.55},T)&&Object.assign(_,{state:"descend",time:0,ay:_.y}),!0)}if(!I.open||!(S||C&&I===C))return!1;if(_.strike>0)return _.strike-=T,!0;if(Math.abs(_.z-I.z)<5.5&&Math.abs(_.x-I.x)<2.6)return M(_,{x:I.x+(_.x>=I.x?3:-3),z:_.z,y:I.h},T),!0;if(_.z<I.z+5.5){let h=_.x>=I.x?1:-1;return M(_,{x:I.x+h*4,y:I.h,z:I.z+6.8},T),!0}_.nav=I.exit}if(_.strike>0)return _.strike-=T,!0;_.nav||(_.nav=a(_,null));let B=!S&&!C&&E.open;if(!_.police&&!C&&!S&&!E.open&&E.pipes.length&&!_.nav.r){let I=E.pipes.reduce((h,P)=>Math.hypot(_.x-P.x,_.z-P.z)<Math.hypot(_.x-h.x,_.z-h.z)?P:h);if(Math.hypot(_.x-I.x,_.z-I.z)<18&&(Math.abs(_.x-E.x)>12||Math.abs(_.z-E.z)>12))return M(_,{x:I.x+I.u*.6,z:I.z+I.w*.6,y:0},T)&&Object.assign(_,{nav:null,state:"climb",time:0,next:E,ax:_.x,az:_.z,ay:0,bx:I.x-I.u*1.6,bz:I.z-I.w*1.6,by:I.h,duration:I.h/5.5+.45}),!0}let R=w||(C?v(C):B?E.exit:v(null)),U=p(R),N=_.nav;if(N===R&&_.police&&N===N.r?.exit&&(N=_.nav=N.links[0].links[0]),N===R&&Math.hypot(_.x-N.x,_.z-N.z)<.5&&B&&!_.police)return _.nav=null,_.roof=E,_.rethink=0,!0;if(M(_,N,T)){let I=U[N.idx];if(_.roof=N.r||E,_.police&&I?.r&&I.y>=I.r.h)return!0;_.nav=I||N}return!0}let y,A;function v(_){return i.time<l&&_===y&&i.time>l-.21?A:(l=i.time+(i.hard?.08:.2),y=_,A=a(i,_))}return{pursue:u,canTouch:x,street:n}}var Kd=yt(()=>{});function $d(i,e,t){let n=[],l=new Map,d=new Tt;function f(v,_,T,E,C,S){l.has(S)||l.set(S,new oi({color:S,roughness:S===12175302?.33:.77,metalness:S===12175302?.52:.06}));let w=new tt(_,l.get(S));return w.position.set(T,E,C),v.add(w),w}function p(v,_,T,E,C,S,w,D,k=0){let B=f(v,k?new vr(C,S,w,2,k):d,_,T,E,D);return k||B.scale.set(C,S,w),B}function m(v,_,T,E,C,S,w){return f(v,new kt(C,C,S,12),_,T,E,w)}function M(v,_,T,E,C,S,w){let D=new tt(d,new qe({color:w}));return v.add(D),D.position.set(_,T,E),D.scale.set(C,S,.014),D}function x(v,_=0){let T=e.steps.findIndex(S=>S.type===v),E=e.steps[T],C=new dt;return C.position.set(E.x,E.y,E.z),C.rotation.y=_,i.add(C),n.push({g:C,index:T,type:v}),C}let g=x("pack",-Math.PI/2);p(g,0,.52,0,.78,1.04,.4,2107182,.15);for(let v of[-1,1])p(g,v*.36,.51,0,.18,.82,.41,15295777,.084),p(g,v*.185,.5,.22,.116,.93,.135,3291714,.052).rotation.z=-v*.11,p(g,v*.21,.33,.294,.14,.11,.028,12175302,.013),p(g,v*.21,.33,.311,.092,.06,.009,2107182),p(g,v*.22,.94,.03,.105,.26,.34,3291714,.05);p(g,0,.19,.23,.76,.11,.17,3291714,.04),p(g,0,.19,.32,.2,.12,.04,12175302,.01),p(g,0,1.096,0,.34,.06,.06,3291714,.03);for(let v of[-1,1])p(g,v*.14,1.04,0,.055,.13,.06,3291714);f(g,new Ii(.083,.021,7,16),-.194,.675,.306,15021337),p(g,0,.69,-.185,.64,.53,.15,15295777,.071);for(let v of[-1,1])p(g,0,.5+v*.16,-.262,.69,.065,.06,3291714);p(g,0,.54,.224,.22,.17,.026,15722452),f(g,new Dn(.079,16,0,Math.PI),0,.539,.24,13978913);for(let v of[-1,0,1])p(g,v*.035,.507,.241,.008,.087,.008,2107182).rotation.z=-v*.78;let u=x("case");p(u,0,.49,-.8,1.4,.98,.8,3556692,.05),p(u,0,1,-.8,1.56,.075,.96,12175302,.025);let y=new dt;u.add(y),y.position.set(0,1.04,-.78),p(y,0,.26,0,.92,.51,.29,12153892,.065);for(let v of[-1,1])p(y,v*.387,.26,0,.09,.54,.33,2107182,.024),p(y,v*.25,.475,.16,.11,.093,.05,12175302),p(y,v*.125,.57,0,.046,.12,.062,2107182);p(y,0,.637,0,.3,.054,.062,2107182,.02),p(y,0,.265,.15,.35,.18,.02,15722452);for(let v=-5;v<=5;v++)p(y,v*.025,.26,.164,v%2?.014:.006,.115,.009,2107182);let A=[];for(let v of["jam","broadcast"]){let _=v==="broadcast",T=x(v,_?0:Math.PI),E=_?1:-1;T.position.x+=1.28,p(T,0,.57,-1.2,1.38,1.14,.85,_?5464938:5331780,.045),p(T,0,1.13,-1.2,1.5,.08,.97,12175302),p(T,0,1.42,-1.2,1.21,.52,.7,2107182,.04),p(T,-.14,1.435,-.845,.62,.28,.036,1186590);let C=M(T,-.14,1.46,-.82,.51,.13,15308598);for(let D=0;D<5;D++)M(T,-.33+D*.081,1.45,-.8,.015,.06+.01*D,2506311);let S=M(T,.46,1.58,-.831,.068,.056,16733226);A.push({screen:C,lamp:S,type:v,index:n.at(-1).index});for(let D=0;D<7;D++)p(T,0,.34+D*.069,-.76,.94,.026,.065,2107182);for(let D of[-1,1])m(T,.38,1.41+D*.085,-.801,.053,.104,12175302).rotation.x=1.57;if(_){let D=p(T,-.66,1.34,-.73,.16,.43,.19,3291714,.055);D.rotation.z=.18;for(let R=0;R<5;R++)p(T,-.68,1.37+R*.025,-.629,.1,.011,.01,2107182);f(T,new oo(new cr([new Y(-.62,1.16,-.73),new Y(-.69,.61,-.55),new Y(-.37,.58,-.55),new Y(-.4,1.22,-.79)]),28,.018,6),0,0,0,2107182),m(T,-1.87,3,-1.84,.096,6,12175302);let k=new dt;T.add(k),k.position.set(-1.87,4.72,-1.84),k.rotation.x=-.67;let B=f(k,new Ri(1.69,24,10,0,6.283,0,1.1),0,0,.63,15722452);B.rotation.x=-Math.PI/2,B.scale.y=.43,B.material.side=bn;for(let R of[-1,1])m(k,R*.7,0,.65,.024,1.56,12175302).rotation.z=R*1.15;p(k,0,0,.98,.23,.23,.48,2107182),M(T,-1.87,6,-1.84,.17,.18,16728873)}else for(let D=-2;D<=2;D++){let k=1.9-.25*Math.abs(D);m(T,D*.27,1.67+k/2,-1.33,.036,k,2107182),m(T,D*.27,1.77,-1.33,.063,.22,12175302),m(T,D*.27,1.67+k,-1.33,.048,.09,15295777)}let w=e.steps[n.at(-1).index];t.roofs.get(w.building).props.push({x:T.position.x,z:w.z-E*1.2,w:1,d:.67,h:w.y+1.7,bottom:w.y,kind:"\uC7A5\uBE44"})}return()=>{for(let{g:v,type:_,index:T}of n)v.visible=!t.training&&(_!=="pack"||e.stage<=T)&&v.position.distanceToSquared(t)<1e4,_==="case"&&(y.visible=e.stage<=T);for(let{screen:v,lamp:_,index:T,type:E}of A){let C=e.stage>T;v.material.color.setHex(C?5696176:15308598),_.material.color.setHex(C?E==="jam"&&e.jammed&&Math.sin(t.time*15)<0?2700337:4718506:16729139)}}}var jd=yt(()=>{Ft();Dh()});function Qd(i){let e=[];for(let c=-13;c<=13;c++)e.push(c*32-13,c*32+13);let t=e.length,n=e.flatMap((c,l)=>e.map((d,f)=>({x:d,z:c,i:f,j:l,dist:1/0,next:null}))),s,r;function o(c,l){let d=l.x-c.x,f=l.z-c.z,p=Math.ceil(Math.max(Math.abs(d),Math.abs(f)));for(let m=1;m<p;m++){let M=c.x+d*m/p,x=c.z+f*m/p,g=Math.round(M/32),u=Math.round(x/32);if(Math.abs(M-g*32)<12.45&&Math.abs(x-u*32)<12.45&&!i.get(g*100+u)?.parkland)return!1}return!0}function a(c){s=c.x,r=c.z;let l=[];for(let d of n){d.next=null,d.dist=1/0,d.queued=!1;let f=Math.hypot(c.x-d.x,c.z-d.z);f<38&&o(c,d)&&(d.next=c,d.dist=f,l.push(d),d.queued=!0)}for(let d=0;d<l.length;d++){let f=l[d];f.queued=!1;for(let p of[-1,1,-t,t]){let m=n[f.j*t+f.i+p];if(!m||Math.abs(m.i-f.i)>1)continue;let M=f.dist+Math.abs(f.x-m.x)+Math.abs(f.z-m.z);m.dist<=M||(m.next=f,m.dist=M,m.queued||(m.queued=!0,l.push(m)))}}}return(c,l)=>{if(o(c,l))return l;(l.x!==s||l.z!==r)&&a(l);let d=null,f=1/0;for(let p of n){if(Math.abs(c.x-p.x)>34||Math.abs(c.z-p.z)>34)continue;let m=Math.hypot(c.x-p.x,c.z-p.z)+p.dist;m<f&&o(c,p)&&(d=p,f=m)}if(!d)return l;for(;d.next&&o(c,d.next);)d=d.next;return{x:d.x,z:d.z,text:"\uAD50\uCC28\uB85C\uC5D0\uC11C \uBC29\uD5A5 \uC804\uD658 \xB7 \uCC28\uB7C9 \uC8FC\uC758"}}}var ep=yt(()=>{});function Ln(i,e,t,n,s,r=null){Tn.push({x:i,y:e,z:t,job:n,type:s,building:r})}function np(i,e,t,n){let s=null,r=!0;try{let m=JSON.parse(localStorage.getItem(Lh));if(m&&Number.isInteger(m.stage)&&m.stage>0){let M=m.stage;m.version!==3&&(m.stage=M>=26?tp+M-26:M>=25?11:M>=22?10:M>=19?M-12:M>=14||M>=13?5:M>=11?4:M>=8?3:1),m.stage<=Tn.length&&(s=m)}}catch{r=!1}let o={stage:0,done:!1,steps:Tn,reset:a,step:p,target:l,restore:d,clear:c,get saved(){return s},get storage(){return r},get skyActive(){return o.stage>=tp},get type(){return Tn[o.stage]?.type},get jammed(){return o.jamTime>0}};function a(){Object.assign(o,{stage:0,done:!1,boarding:!1,elapsed:0,progress:0,jamTime:0,radioAt:null,clock:0,info:"",alarm:0})}function c(){s=null;try{localStorage.removeItem(Lh)}catch{r=!1}a()}function l(m=o.stage){let M=Tn[m]||Tn.at(-1);return m===o.stage&&e.city?.ops?e.city.ops.side(M):M}function d(){if(!s||s.stage>=Tn.length)return;o.stage=s.stage,e.pack=!0,o.elapsed=Number(s.elapsed)||0;let m=Tn[o.stage-1],M=e.roofs.get(Math.round(m.x/32)*100+Math.round(m.z/32));Object.assign(e,{x:m.x,y:m.y,z:m.z,vx:0,v:0,vz:0,ground:!0,anchor:m.y,checkpoint:M,inside:M.open&&m.y<M.h&&Math.abs(m.z-M.z)<12?M:null,protection:4,exit:null,kind:m.y>=M.h?"\uC625\uC0C1":"\uAC70\uB9AC"}),m.type==="jam"&&(o.jamTime=20),m.type==="broadcast"&&(o.radioAt=e.time)}function f(){let m=Tn[o.stage];m.type==="pack"&&(e.pack=!0),m.type==="case"&&(e.protection=3),m.type==="jam"&&(o.jamTime=20,e.city.alert=0,n(1430,90,.74)),m.type==="broadcast"&&(o.radioAt=e.time,e.protection=Math.max(e.protection,3),e.exit=null,n(340,1230,.35)),o.stage++,o.done=o.stage===Tn.length,o.clock=o.progress=0,o.info="",s={version:3,stage:o.stage,elapsed:Math.floor(o.elapsed)};try{localStorage.setItem(Lh,JSON.stringify(s)),r=!0}catch{r=!1}n(510,890,.18)}function p(m){if(o.done||e.dead||e.training)return;o.elapsed+=m,o.clock+=m,o.jamTime=Math.max(0,o.jamTime-m);let M=l(),x=Math.hypot(e.x-M.x,e.z-M.z);if(o.info="",M.side||e.down||e.under||e.car||e.pipe){o.progress=0;return}if(M.type==="sky"){let u=o.stage===Tn.length-1;x<=(u?2.7:5.6)&&e.y>=M.y-.55&&e.y<=M.y+(u?.5:3.3)&&(!u||e.ground)&&f();return}if(M.type==="case"&&e.inside?.id!==500)return;if(!(e.y>=M.y-.65&&e.y<=M.y+1.95&&x<=(M.type==="jump"?4.3:M.type==="car"?5:2.15))){o.progress=0;return}(M.type==="jam"||M.type==="broadcast")&&(o.progress=Math.min(1,o.progress+m/.85),o.info="\uC5F0\uACB0 \uC911",o.progress<1)||f()}return a(),o}var Tn,tp,Lh,ip=yt(()=>{bo();Tn=[];Ln(96,84,-64,"\uB099\uD558\uC0B0","pack",298);Ln(128,84,-64,"\uB3D9\uCABD \uD14C\uB77C\uC2A4","jump",398);Ln(160,84,-64,"\uB3D9\uCABD \uC625\uC0C1","jump",498);Ln(166,0,7,"\uBCF4\uC548 \uCF00\uC774\uC2A4","case",500);Ln(96,0,50.9,"\uB0A8\uCABD \uAD50\uCC28\uB85C","sewer");Ln(-160,0,45.4,"\uC11C\uC548 \uC628\uC2E4","car");Ln(-160,48,32,"\uC628\uC2E4 \uC625\uC0C1","roof",-499);Ln(-160,44.4,64,"\uC720\uB9AC \uC9C0\uBD95","jump",-498);Ln(-160,40.8,96,"\uB0A8\uCABD \uD14C\uB77C\uC2A4","jump",-497);Ln(-160,40.8,128,"\uC804\uD30C \uC1A1\uC2E0\uAE30","jam",-496);Ln(160,0,109.3,"\uC720\uB3C4\uD0D1 \uB0A8\uCE21","base");Ln(160,148,96,"\uBB34\uC804\uAE30","broadcast",503);tp=Tn.length;for(let i of[3,7,10,14,18,22,26,29,32]){let e=Ui[i],t=Math.round(e/100),n=e-t*100;Ln(t*32,Xl(n).h,n*32,i===32?"\uD5EC\uB9AC\uD328\uB4DC":i===7?"\uBD81\uCABD \uC804\uD658":i===22?"\uC11C\uCABD \uC804\uD658":"\uC625\uC0C1 \uCD94\uACA9","sky",e)}Lh="freefall.deadair.campaign.v2"});function sp(i,e,t,n,s){let r=np(i,e,n,s),o=r.reset,a=$d(i,r,e);r.draw=A,r.reset=()=>{o(),M=-1};let c=new tt(new ro(.32),new qe({color:16766291,wireframe:!0}));i.add(c);let l=document.createElement("canvas"),d=document.getElementById("radar"),f=d.getContext("2d"),p=l.getContext("2d");l.width=l.height=1760,p.scale(4,4),p.fillStyle="#0b1d2d",p.fillRect(0,0,440,440),p.save(),p.translate(220,220),p.scale(.5,.5),p.translate(-220,-220);for(let v of e.roofs.values())p.fillStyle=v.slope?"#479dac":v.spine?"#b98255":v.parkland?"#408362":v.atrium?"#769bb9":v.h>62?"#997656":v.x<0?"#345060":v.x>32?"#504353":v.z<0?"#274c51":"#3a4560",p.fillRect(208+v.x,208+v.z,24,24),v.open&&(p.strokeStyle="#65e3d0",p.lineWidth=1.7,p.strokeRect(208+v.x,208+v.z,24,24),p.fillStyle="#65e3d0",p.fillRect(223+v.x,230+v.z,6,4));p.restore();let m=0,M=-1,x=0,g=Qd(e.roofs);function u(v){if(v.side||e.under||e.car)return{...v,text:v.job};let _=y(v);return e.y<1&&!e.inside&&!e.pipe?g(e,_):_}function y(v){let _=e.inside||e.checkpoint,T=e.x-_.x,E=e.z-_.z,C=v.building;if(e.training)return{...v,text:""};if(v.type==="sky"&&e.y>80&&!e.pipe)return{...v,text:e.slope?"F \uC2AC\uB77C\uC774\uB4DC \xB7 Space \uB3C4\uC57D":"Shift + Space"};if(v.type==="case"&&!e.inside&&!e.pipe){let D=e.y>3?e.hard||e.normal?"\uB3D9\uCABD \uB3C4\uB85C \uC704\uC5D0\uC11C B \uC218\uB3D9 \uC804\uAC1C":"\uB3D9\uCABD \uB3C4\uB85C\uB85C \uD65C\uACF5":"1\uCE35 \uB0A8\uCABD \uBB38";if(e.z<12&&e.x<173&&e.y>2)return{x:174,z:Math.min(13.2,e.z+12),text:D};if(e.z<12)return{x:173.6,z:13.2,text:D}}if((v.type==="case"||v.type==="base")&&e.pack&&e.y>3&&!e.pipe&&!e.inside)return{...v,text:e.hard||e.normal?"\uC810\uD504 \uD6C4 B \uC218\uB3D9 \uC804\uAC1C":"7m \uD558\uAC15 \uC2DC \uC790\uB3D9 \uC804\uAC1C"};let S=_.id===C?v.y:0,w=(D,k,B)=>({x:_.x+D,z:_.z+k,text:B});if(e.pipe)return{x:e.pipe.x,z:e.pipe.z,text:S>e.y?"W \uB4F1\uBC18 \xB7 Shift \uAC00\uC18D":"S \uD558\uAC15 \xB7 \uC9C0\uBA74\uC5D0\uC11C Q"};if(!e.inside&&e.y>2&&_.id!==v.building&&v.y>e.y+3&&_.pipes.length&&!_.open&&e.ground)return w(0,_.size-.55,"\uB0A8\uCABD \uB05D \xB7 E + S\uB85C \uB0B4\uB824\uAC00\uC138\uC694");if(e.inside||_.open&&e.y>=_.h&&_.id===C&&r.stage){if(_.id===C&&Math.abs(S-e.y)<.12)return E<-5&&T<2&&v.x>_.x+2&&v.z>_.z-5?w(6,-7,"\uB3D9\uCABD \uBCF5\uB3C4\uB85C \uC774\uB3D9"):{...v,text:"\uAC19\uC740 \uCE35 \xB7 \uD45C\uC2DC \uC9C0\uC810\uC73C\uB85C \uC774\uB3D9"};if(e.y>S+.1)return Math.abs(T)<1.72&&E>=-5.1&&E<7.5?w(0,-6.7,"\uACC4\uB2E8\uC744 \uB530\uB77C \uC544\uB798\uB85C"):E<5.7?E<-5.1&&Math.abs(T)<3.7?w(5,-6.7,"\uC606 \uBCF5\uB3C4\uB85C \uC774\uB3D9"):w(T<-2?-5:5,6.8,"\uBCF5\uB3C4 \uB05D\uC5D0\uC11C \uB2E4\uC74C \uACC4\uB2E8\uC73C\uB85C"):w(0,6.8,"\uBBFC\uD2B8\uC0C9 \uBB38 \uCABD\uC73C\uB85C \uC774\uB3D9");if(e.y<S-.1)return Math.abs(T)<1.7&&E<=-5||e.kind==="\uACC4\uB2E8"?w(0,6.7,"\uC704\uCE35\uC73C\uB85C \uC62C\uB77C\uAC00\uC138\uC694"):E>5&&Math.abs(T)<3.7?w(5,6.7,"\uC606 \uBCF5\uB3C4\uB85C \uC774\uB3D9"):E>-5.5?w(T<-2?-5:5,-6.8,"\uBD81\uCABD \uACC4\uB2E8\uC73C\uB85C \uC774\uB3D9"):w(0,-6.8,"\uACC4\uB2E8 \uC785\uAD6C");if(_.id!==C)return E<-5&&T<3.7?w(6,-6.8,"\uB3D9\uCABD \uBCF5\uB3C4\uB85C \uC774\uB3D9"):E<5?w(6,7,"\uBCF5\uB3C4\uB97C \uB530\uB77C \uCD9C\uAD6C\uB85C"):w(6,13.6,"1\uCE35 \uCD9C\uAD6C")}if(!e.inside&&e.y>2&&v.y===0&&e.ground&&_.pipes.length)return _.open&&e.y>=_.h?E<5.6&&Math.abs(T)>1.8?w(Math.sign(T)*4,6.7,"\uC625\uD0D1 \uC606\uC744 \uB3CC\uC544 \uB0A8\uCABD \uBB38\uC73C\uB85C"):w(0,Math.abs(T)<1.6?-6:6.7,"\uC790\uB3D9\uBB38\uC73C\uB85C \uC9C4\uC785"):w(0,_.size-.55,"\uB0A8\uCABD \uB05D\uC5D0\uC11C E + S \uD558\uAC15");if(!e.inside&&e.y<2&&C!=null){let D=e.roofs.get(C);if(v.y>=D.h){let k=v.z>e.z?-1:1;return{x:D.x,z:D.z+k*13.35,text:"\uD30C\uC774\uD504 \xB7 E \uC7A1\uAE30 \u2192 W \uB4F1\uBC18"}}return Math.abs(e.x-D.x-6)>1.45||e.z>D.z+14||e.z<D.z+11.6?{x:D.x+6,z:D.z+13,text:"\uBBFC\uD2B8\uC0C9 1\uCE35 \uCD9C\uC785\uBB38"}:{x:D.x+6,z:D.z+8,text:"\uAC74\uBB3C \uC548\uC73C\uB85C \uC9C4\uC785"}}return(v.type==="jump"||r.stage===0)&&v.building!==_.id?{...v,text:"\uAC00\uC7A5\uC790\uB9AC\uC5D0\uC11C Shift + Space"}:{...v,text:"\uB178\uB780 \uD45C\uC2DD\uC73C\uB85C \uC774\uB3D9"}}function A(v,_){a();let T=e.training?e.training.target():r.target();if(c.visible=!e.under&&!r.done&&(!e.realistic||!!e.training)&&!_,c.position.set(T.x,T.y+(e.training?2.4:2.14)+.12*Math.sin(e.time*3),T.z),c.rotation.y=e.time*2,r.done&&(document.getElementById("bearing").style.visibility="hidden"),_||r.done)return;let E=Math.atan2(T.x-e.x,e.z-T.z)+v,C=document.getElementById("bearing");if(C.style.transform="rotate("+E+"rad)",C.style.visibility=Math.hypot(T.x-e.x,T.z-e.z)<1?"hidden":"visible",e.time-M<(r.skyActive?.067:.036)&&M<=e.time)return;M=e.time;let S=document.getElementById("mission"),w=document.getElementById("hint"),D=e.training?T:u(T),k=Math.round(Math.hypot(T.x-e.x,T.y-e.y,T.z-e.z));S.textContent=e.training?"TRAINING":r.stage+1+" / "+Tn.length;let B=document.getElementById("goal"),R=document.getElementById("prompt"),U=T.y-e.y,N=Math.abs(U)<.85?"\uAC19\uC740 \uB192\uC774":(U>0?"\u2191 \uC704\uB85C ":"\u2193 \uC544\uB798\uB85C ")+Math.ceil(Math.abs(U))+"m";B.textContent=(0,So.tr)(T.job)+"\u3000"+k+"m";let I=e.inside||e.checkpoint,h=I.panes?.find(le=>Math.abs(le.y-e.y)<1.5&&Math.abs(e.z-I.z-le.z)<2.5&&Math.abs(e.x-I.x-le.s*12)<5&&!le.broken),P=e.training||e.pipe?"":e.city.ops.prompt()||(h?h.weak?"\uC8FC\uD669 \uCC3D \xB7 Shift\uB85C \uC815\uBA74 \uB3CC\uD30C":"\uAC15\uD654\uC720\uB9AC \xB7 \uC8FC\uD669 \uCC3D\uC744 \uCC3E\uC73C\uC138\uC694":r.info||(/Shift|Space|E |B |W 등반/i.test(D.text)?D.text:""));R.textContent=(0,So.tr)(P+(r.jammed?"\u3000\uC218\uC2E0 \uBD88\uAC00 "+Math.ceil(r.jamTime)+"s":""));let L=document.getElementById("meter");L.style.width=100*(e.under?e.capture:r.alarm||r.progress)+"%",L.style.background=r.alarm||e.under&&e.capture?"#ff6640":T.type==="tune"&&r.progress<.8?"#f3b950":"#baff68",document.getElementById("elevation").textContent=Math.abs(U)<.85?"":(0,So.tr)(N),w.textContent=r.storage?"":(0,So.tr)("\uC800\uC7A5 \uBD88\uAC00");let F=Math.hypot(T.x-e.x,T.z-e.z),b=Math.min(7,119/Math.max(1,F));m=m?Math.min(127/Math.max(F,1),m+(b-m)*.21):b,r.zoom=m;let G=Math.cos(v),ie=Math.sin(v),J=le=>[150+m*((le.x-e.x)*G-(le.z-e.z)*ie),150+m*((le.x-e.x)*ie+(le.z-e.z)*G)];if(f.save(),f.fillStyle="#081725",f.fillRect(0,0,300,300),f.save(),f.translate(150,150),f.rotate(v),f.scale(m,m),f.translate(-e.x,-e.z),e.under)e.city.ops.map(f);else{let le=Math.ceil(216/m);f.drawImage(l,2*(440+e.x-le),2*(440+e.z-le),4*le,4*le,e.x-le,e.z-le,2*le,2*le)}f.restore();function X(le,se,Se){let[oe,V]=J(le);oe<0||oe>300||V<0||V>300||(f.fillStyle=se,f.strokeStyle="#061629",f.lineWidth=1.8,f.beginPath(),f.arc(oe,V,Se,0,6.29),f.fill(),f.stroke())}if(!e.under&&!e.training)for(let le of t.actors)["run","leap","climb","patrol"].includes(le.state)&&(!le.wave||r.skyActive)&&X(le,le.police&&!le.guard?"#49afff":"#ff5946",5);e.y<90&&e.city.ops?.markers(X);let[W,$]=J(T);f.beginPath(),f.moveTo(150,150),f.lineTo(W,$),f.strokeStyle="#ffd447",f.lineWidth=3,f.setLineDash([7,4]),f.stroke(),f.setLineDash([]),Math.hypot(D.x-T.x,D.z-T.z)>2&&X(D,"#81fff3",4),X(T,"#ffbf22",10+Math.sin(e.time*4)),f.beginPath(),f.moveTo(150,134),f.lineTo(162,149),f.lineTo(155,149),f.lineTo(155,163),f.lineTo(145,163),f.lineTo(145,149),f.lineTo(138,149),f.closePath(),f.fillStyle="#ebff69",f.fill(),f.strokeStyle="#071622",f.lineWidth=2,f.stroke(),f.font="bold 15px sans-serif",f.fillStyle="white",f.fillText("N",144+132*ie,155-132*G),f.fillText(Math.round(80/m)+"m",12,278),f.fillRect(12,283,80,2),f.restore()}return r.guide=u,r}var So,rp=yt(()=>{So=fc(Vo());jd();ep();ip();Ft()});function op(i,e,t,n,s){let r=Rd(i,e,n,s),o=Jd(e,r),a=Ye(i,49e3),c=Ye(i,9e3,new qe),l=Ye(i,12500),d=Ye(i,1100,new qe),f=Gd(i),p=[],m=[],M=[],x=[],g=sp(i,e,t,s,n),u=15197655;for(let R of e.roofs.values()){for(let I of[-1,1]){a(R.x+I*13.22,.014,R.z,.16,.024,26,u),a(R.x,.014,R.z+I*13.22,26,.024,.16,u);for(let h=-2;h<=2;h++)I<0||(a(R.x+h*5,.012,R.z+16,2,.023,.115,15970655),a(R.x+16,.012,R.z+h*5,.115,.023,2,15970655),I>0&&(a(R.x+16+h,.016,R.z+11,.52,.026,2,u),a(R.x+11,.016,R.z+16+h,2,.026,.52,u)))}let U=R.x-12.65,N=R.z-11;if(a(U,2.65,N,.13,5.3,.13,2176329),a(U-1,5.25,N,2.14,.14,.24,2438213),c(U-1.77,5.16,N,.72,.08,.3,16766870),!R.round&&!R.open&&R.base>5)for(let I of[-1,1])a(R.x,1.93,R.z+I*11.82,21,3.83,.2,2111561),a(R.x,3.73,R.z+I*12.2,21,.32,1.36,R.style%2?11162166:1931896)}for(let R=-17;R<=17;R++)for(let U=-17;U<=17;U++){if(Math.max(Math.abs(R),Math.abs(U))<14)continue;let N=Math.abs(R*31+U*19+R*U*7),I=26+N%105+(N%5===1?112:0);if(I>138){let h=N%2?5268608:3887458;a(R*32,I+6,U*32,20,12,21,h),a(R*32,I+15,U*32,13,6,14,h),a(R*32,I+28,U*32,.85,21,.85,3623003),c(R*32,I+39,U*32,1.12,1.42,1.12,16740423);for(let P=-10;P<=10;P+=5)for(let L of[-1,1])a(R*32+L*13.8,I/2,U*32+P,.6,I,1,h),a(R*32+P,I/2,U*32+L*13.8,1,I,.6,h)}if(a(R*32,I/2,U*32,27,I,27,5399674),I>138||Math.abs(R)===14||Math.abs(U)===14)for(let h=5;h<I;h+=7)a(R*32,h,U*32,27.3,3.6,27.3,2704218)}a.partition(),c.partition();for(let R=-9;R<9;R++)for(let U=0;U<2;U++)for(let N=0;N<3;N++){let I=(N+R)%2?1:-1;p.push({axis:U,dir:I,lane:R*32+16+1.32*I,start:(R*71+U*43+N*98+600)%296-148,speed:9+(R+4)%4,color:[15591126,14512206,5471889,2239288,14987086][p.length%5]})}for(let R=0;R<690;R++){let U=e.roofs.get((R*17%19-9)*100+Math.floor(R/19)*5%19-9);m.push({r:U,k:R,fall:-1/0,phase:R*2.72,speed:.76+R%7*.12})}let y={rooms:r,task:g,...o,cars:p,walkers:m,patrol:x,falling:M,reset:A,draw:B,step:S,push:C,incident:_,hour:16,population:0};e.city=y,y.ops=Yd(i,e,y,n,s);function A(){g.reset(),r.reset(),y.ops.reset(),M.length=x.length=0;for(let R of p)R.offset=0;for(let R of m)R.fall=-1/0,R.active=void 0,R.pause=0;t.configure(52,e.hard?2:1);for(let R of t.actors){let U=R.slot;if(R.roadTime=0,R.exitCar=0,R.guard=!1,R.nav=null,R.police=U>=4,U<4){R.delay=3+U*3;continue}R.state="standby",U<6?v(U===4?-48:48,16,R,!1):U<=10&&(v(U%2?38:26,-32+[-7,-8,0,5,7][U-6],R,!1),Object.assign(R,{guard:!0,roof:e.roofs.get(99),speed:e.hard?6.7:4.4}))}t.deploy(),y.responseAt=0,y.interceptAt=0,y.wave=0,y.sent=!1,y.alert=0,y.calls=0,y.population=0}function v(R,U,N,I){let h=Math.max(-272,Math.min(272,Math.round((U-16)/32)*32+16)),P=R>0?1:-1;if(Object.assign(N,{state:I?"drive":"run",x:I?R-P*46:R,z:I?h+P*1.25:U,y:0,phase:0,heading:0,speed:e.hard?7.6:5.3,roof:e.checkpoint,nav:null,grip:0,strike:0,police:!0,direct:!1,predictAt:0,plan:null}),I&&e.onScreen?.(N.x,0,N.z)){let L=R+P*46;e.onScreen(L,0,h-P*1.25)?N.x=R-P*310:(N.x=L,N.z=h-P*1.25)}I&&x.push({x:N.x,z:N.z,axis:0,dir:Math.sign(R-N.x),goal:R,a:N,color:u,emergency:!0})}function _(R){y.calls++,y.alert=e.time+10,(Math.hypot(R.x-e.x,R.z-e.z)<45||!e.under&&e.onScreen?.(R.x,R.y||0,R.z))&&s("\uCD94\uB77D \uC0AC\uACE0 \xB7 \uC21C\uCC30\uCC28 \uCD9C\uB3D9");let U=t.actors.find(I=>I.state==="standby");if(!U){if(U=t.actors.find(h=>!h.guard&&!e.onScreen?.(h.x,h.y,h.z)&&h.police&&h.state==="run"&&Math.hypot(h.x-e.x,h.z-e.z)>100&&(h.x-e.x)*Math.sin(e.yaw||0)+(h.z-e.z)*Math.cos(e.yaw||0)>0),!U)return;let I=x.findIndex(h=>h.a===U);if(I>=0){if(x[I]===e.car||x[I].broken||e.onScreen?.(x[I].x,0,x[I].z))return;x.splice(I,1)}}v(R.x,R.z,U,!0);let N=x.at(-1);Math.abs(R.z-N.z)>5&&(N.axis=1,N.x=Math.round((R.x-16)/32)*32+16+N.dir*1.25,N.z=R.z-N.dir*46,N.goal=R.z)}function T(R,U,N,I,h){if(Math.abs(U.x-R.x)>2.8||Math.abs(U.z-R.z)>2.8||Math.abs(U.y)>.95)return!1;let P=U.x-R.x,L=U.z-R.z;if(Math.abs(P*N-L*I)>1.19||Math.abs(P*I+L*N)>2.32)return!1;if(h){if(e.time-U.fall<3.1)return!1;U.fall=e.time,U.angle=R.angle+(R.speed>0?Math.PI:0)}else{if(U.state!=="run"||U.roadTime>0)return!1;U.roadTime=4.2,U.grip=U.strike=0,U.moving=!1,U.heading=R.angle+(R.speed>0?Math.PI:0)}return!0}function E(){let R=e.car;if(!R||Math.abs(R.speed)<2.6)return;let U=Math.cos(R.angle),N=Math.sin(R.angle),I=!1;for(let P of m)P.active&&T(R,P,U,N,!0)&&(I=!0);for(let P of t.actors)T(R,P,U,N,!1)&&(I=!0);if(!I||(R.speed*=.78,e.crash=Math.max(.23,e.crash),n(114,53,.18),y.calls++,y.alert=e.time+24,e.time<y.responseAt))return;y.responseAt=e.time+4;let h=0;for(let P of[-12,12,-26,26]){let L=t.actors.find(F=>F.state==="standby");if(!L)break;v(Math.max(-290,Math.min(290,R.x+P)),R.z+(Math.abs(P)>20?Math.sign(P)*24:0),L,!0),h++}s(h?"\uC778\uBA85 \uC0AC\uACE0 \xB7 \uC21C\uCC30\uCC28 "+h+"\uB300 \uAE34\uAE09 \uCD9C\uB3D9":"\uC778\uBA85 \uC0AC\uACE0 \xB7 \uACBD\uCC30 \uCD94\uACA9 \uC911")}function C(R,U,N,I){if(R.r||I<8)return;let h=e.checkpoint,P=I*.45;Math.max(Math.abs(R.x+U*P-h.x),Math.abs(R.z+N*P-h.z))<12.4||(R.out=!0,M.push({x:R.x,z:R.z,y:R.y,v:-1,vx:U*I*.64,vz:N*I*.64,r:h,angle:R.angle}))}function S(R){if(R>0&&!e.dead&&(y.ops.update(R),g.step(R)),e.training)return;let U=e.time;if(e.car&&Math.abs(e.car.speed)>9&&U>=y.interceptAt&&(!y.sent||y.wave===6)){let I=t.actors.find(L=>L.state==="standby"),h=16+32*Math.round((e.x+e.vx*3-16)/32),P=16+32*Math.round((e.z+e.vz*3-16)/32);I&&Math.max(Math.abs(h),Math.abs(P))<280&&(v(h,P,I,!0),y.interceptAt=U+14)}if(g.type==="sewer"&&!y.sent&&(y.sent=!0,y.raid=U,e.protection=Math.max(e.protection,3),s("\uC21C\uCC30\uCC28 \uCD9C\uB3D9")),y.sent&&y.wave<6&&U-y.raid>=y.wave*.68){let I=t.actors.find(P=>P.state==="standby"),h=y.wave++;I&&v([20,45,52,76,103,138][h],h%2?-48:-16,I,!0)}for(let I=M.length-1;I>=0;I--){let h=M[I];if(h.until){h.until<U&&!e.onScreen?.(h.x,h.y,h.z)&&M.splice(I,1);continue}Math.max(Math.abs(h.x-h.r.x),Math.abs(h.z-h.r.z))<12.54?(h.x+=h.vx*R,h.z+=h.vz*R):(h.v+=21*R,h.y-=h.v*R,h.y<=0&&(h.y=0,h.until=U+9,_(h)))}for(let I of p){let h=I.start+I.dir*U*I.speed-(I.offset||0);if(U<(I.last||0)&&(I.offset=0,h=I.start+I.dir*U*I.speed),I.last=U,h*I.dir>340){let P=-340*I.dir;!e.onScreen?.(I.x,0,I.z)&&!e.onScreen?.(I.axis?I.lane:P,0,I.axis?P:I.lane)?(I.offset=(I.offset||0)+h-P,h=P):h=340*I.dir}I.x=I.axis?I.lane:h,I.z=I.axis?h:I.lane,w(I)}for(let I of x)I.parked||(I.axis?I.z+=I.dir*16*R:I.x+=I.dir*16*R,e.dead||w(I),((I.axis?I.z:I.x)-I.goal)*I.dir>=0&&(I.parked=!0,Object.assign(I.a,{x:I.x,z:I.z,state:"run",exitCar:U,speed:e.hard?7.6:6.7})));let N=Math.max(0,Math.sin((y.hour-6)*Math.PI/12));if(y.population=Math.floor(180+N*440+48*Math.cos((y.hour-18)*Math.PI/6)),!(e.y>95)){for(let I=0;I<m.length;I++){let h=m[I],P=h.r;if(U-h.fall<3.1){h.pause+=R;continue}let L=(h.phase+(U-h.pause)*h.speed)%50.8,F=12.7-Math.abs(L-25.4);h.angle=(I%2?0:Math.PI/2)+(L>25.4?Math.PI:0),h.x=P.x+(I%2?I%4===1?12.82:-12.82:F),h.z=P.z+(I%2?F:I%4?12.82:-12.82),h.y=0;let b=I<y.population;(h.active===void 0||h.active!==b&&!e.onScreen?.(h.x,0,h.z))&&(h.active=b),!e.car&&!e.under&&h.active&&e.y<.5&&e.ground&&!e.inside&&Math.abs(h.x-e.x)<.8&&Math.abs(h.z-e.z)<.8&&e.bumpActor(h)}E()}}function w(R){!e.under&&!e.car&&!e.safeRoad&&!e.dead&&e.y<1.39&&!e.inside&&Math.abs(R.x-e.x)<(R.axis?1.1:2.29)&&Math.abs(R.z-e.z)<(R.axis?2.29:1.1)&&(e.dead="\uCC28\uB7C9 \uCDA9\uB3CC",e.landedFatal=!0,n(181,30,.42))}function D(R){let{x:U,z:N,dir:I,axis:h,color:P}=R;if(Number.isFinite(U)&&!(e.onScreen&&!e.onScreen(U,0,N,3.3))){f.model(R,h?I>0?Math.PI:0:-Math.PI/2*I,R.emergency),l(U,.59,N,h?1.72:4.12,.72,h?4.12:1.72,P),l(U,1.14,N,h?1.6:2.34,.59,h?2.34:1.6,2110275),l(U,1.46,N,h?1.57:2.2,.1,h?2.2:1.57,P);for(let L of[-1,1])R.emergency&&d(U+(h?L*.36:0),1.62,N+(h?0:L*.36),h?.68:.32,.24,h?.32:.68,Math.floor(e.time*6)%2===0==L>0?16720960:1608447)}}function k(R,U){let{x:N,y:I,z:h,angle:P}=R,L=Math.cos(P),F=Math.sin(P),b=[14839107,5029044,16759663,7966919][R.k%4]||16759634,G=1.54*U,ie=Math.sin(e.time*6+R.k)*.34*(1-U);function J(W,$,le,se,Se,oe=0){l(N+L*W+F*$*Math.sin(G),I+$*Math.cos(G)+.21*U,h-F*W+L*$*Math.sin(G),le,se,.25,Se,P,G+oe)}let X=[14986630,11301463,14259305,15844514][R.k%4]||14986630;J(0,1.13,.5,.68,b),J(0,1.63,.315,.32,X),J(0,1.8,.35,.14,R.k%3?2696240:7030840),J(0,1.47,.39,.087,2504259),J(0,.84,.46,.085,1844019),!U&&R.k%3===1&&l(N-.2*F,1.21,h-.2*L,.38,.51,.2,3883606,P);for(let W of[-1,1])J(.13*W,.43,.2,.84,2701394,W*ie),J(.32*W,1.14,.13,.58,b,-W*ie),J(.32*W,.806,.12,.13,X),J(.13*W,.09,.218,.15,1974317)}function B(R,U,N,I){if(e.under){g.draw(N,I);return}if(f.clear(),y.ops.draw(f),r.draw(R,t.actors),l.clear(),d.clear(),!e.training&&e.y<95){for(let h of p)D(h);for(let h of x)h.parked||D(h);for(let h of M)k(h,1);for(let h=0;h<m.length;h++){let P=m[h];if(!P.active||!I&&e.onScreen&&!e.onScreen(P.x,0,P.z))continue;let L=e.time-P.fall;k(P,rt.smoothstep(L,0,.38)*(1-rt.smoothstep(L,2.16,3.1)))}}l.send(),d.send(),f.send(),g.draw(N,I)}return A(),y}var ap=yt(()=>{Hd();Zd();Ft();Li();Kd();rp()});function F_(){let i=document.createElement("canvas");i.width=1024,i.height=1024;let e=i.getContext("2d"),t=["\uC2EC\uC57C \uC2DD\uB2F9","SKY \u2022 09","\uD574 \uB2EC \uC57D \uAD6D","NOVA FM","\uBCC4\uBE5B \uADF9\uC7A5","WEST  42","\uC625\uC0C1 \uC815\uC6D0","AIR TAXI"];for(let a=0;a<8;a++){let c=["#ff6198","#60ebff","#64ffba","#f7b449","#bd8dff","#6a9fff","#c1ff57","#ff875b"][a];e.save(),e.translate(a%2*512,Math.floor(a/2)*256),e.fillStyle="#080c21",e.fillRect(0,0,512,256),e.strokeStyle=e.shadowColor=e.fillStyle=c,e.shadowBlur=14,e.lineWidth=6,e.strokeRect(13,13,486,230),e.font='bold 74px "Malgun Gothic",Arial',e.textAlign="center",e.fillText(t[a],256,136,451),e.shadowBlur=5,e.fillStyle="#fff5ff",e.fillText(t[a],256,136,451),e.fillStyle=c,e.font="bold 24px Arial",e.fillText("\u25C6    S E C T O R   0"+(a+1)+"    \u25C6",256,201),e.restore()}let n=new $t(i);n.colorSpace=wt,n.anisotropy=2;let s=new Ht,r=new qe({map:n}),o=new Gn(new Float32Array(800),1);return s.setAttribute("tileId",o),r.onBeforeCompile=a=>{a.vertexShader=`attribute float tileId;
`+a.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   vMapUv=(vMapUv*.98+.01+vec2(mod(tileId,2.),3.-floor(tileId*.5)))*vec2(.5,.25);`)},{plane:s,mat:r,ids:o}}function Uh(i,e){let t=new _t,n=new Ue,s=F_(),r=new Tt,o=new lt,a=new qe;function c(S,w,D){let k=new Zt(S,w,D);return k.frustumCulled=!1,k.count=0,k.instanceMatrix.setUsage(Xn),k.setColorAt(0,n.set(16777215)),i.add(k),k}let l=c(r,o,e.story?4800:670),d=c(r,a,e.story?3400:580),f=c(new kt(.5,.5,1,10),o,e.story?1500:112),p=c(s.plane,s.mat,e.story?800:128),m=c(r,o,e.story?4700:20500),M=c(r,a,48),x=c(new to(.5),o,e.story?800:108),g=[l,d,f,p,x],u=[...e.roofs.values()].map(S=>S.walker).filter(Boolean);function y(S,w,D,k,B,R,U,N,I=0,h=0,P=0){t.position.set(w,D,k),t.rotation.set(I,h,P),t.scale.set(B,R,U),t.updateMatrix(),S.setMatrixAt(S.count,t.matrix),S.setColorAt(S.count++,n.set(N))}function A(S,w,D,k,B=0){let R=Math.cos(B),U=Math.sin(B);for(let N of[1,-1])s.ids.setX(p.count,k),y(p,S+U*N*.108,w,D+R*N*.108,4.5,2.25,1,16777215,0,B+(N<0?Math.PI:0));y(l,S,w,D,4.6,2.35,.2,2240587,0,B);for(let N of[-1,1])y(l,S+N*R*1.54,w-1.6,D-N*U*1.54,.13,1.25,.13,4478570)}function v(S){if(S.out)return;e.walk(S);let w=e.time-S.fall,D=rt.smoothstep(w,0,.38)*(1-rt.smoothstep(w,2.16,3.1)),k=D*1.53,B=D?S.angle:Math.cos(S.phase)<0?Math.PI:0,R=D?0:Math.sin(S.phase*16)*Math.cos(S.phase)*.48,U=[3465180,16759876,9857260][S.k%3],N=14789253;function I(h,P,L,F,b,G,ie,J=0){let X=L*Math.cos(k)+P*Math.sin(k);t.position.set(S.x+h*Math.cos(B)+X*Math.sin(B),S.y+.21*D+P*Math.cos(k)-L*Math.sin(k),S.z+X*Math.cos(B)-h*Math.sin(B)),t.rotation.set(k+J,B,0,"YXZ"),t.scale.set(F,b,G),t.updateMatrix(),m.setMatrixAt(m.count,t.matrix),m.setColorAt(m.count++,n.set(ie))}for(let h of[-1,1]){let P=h*R;I(.115*h,.44,-.4*P,.17,.82,.21,2570076,P),I(.115*h,.08,.04-.76*P,.19,.14,.32,14540250,P),I(.293*h,1.15,.3*P,.13,.55,.17,U,-P),I(.29*h,.91,.53*P,.14,.14,.19,N)}I(0,1.13,0,.46,.69,.28,U),I(0,1.65,0,.31,.36,.3,N),I(0,1.81,0,.36,.14,.35,3154742),I(0,1.19,-.17,.33,.42,.16,2371659)}let _=999,T=999,E=-1;function C(S,w,D){for(let B of g)B.count=0;let k=e.story?9:D?2:3;for(let B=-k;B<=k;B++)for(let R=-k;R<=k;R++){let U=e.roofs.get((S+B)*100+w+R);if(!U||!U.decor)continue;let N=e.story||Math.abs(B)<=1&&Math.abs(R)<=1,{k:I,x:h,z:P,base:L,signX:F,signZ:b,signBase:G}=U.decor,ie=U.size,J=[16732552,3599103,4456388,16758856,12942079,5872127,12451671,16742228][I];(I%2===0||N)&&A(F,G+2.18,b,I);let X=U.decor.bench;if(X){let{x:W,y:$,z:le}=X;for(let se of[-1,1])y(l,W+se*1.31,$+.22,le,.14,.44,.62,3425366);y(l,W,$+.46,le,3.3,.13,.74,12943952),y(l,W,$+.72,le+.31,3.3,.47,.12,9591094),y(d,W,$+.96,le+.31,3.3,.04,.13,16759624)}if(I===0||I===5){y(l,h,L+5,P,.25,10,.25,10464958);for(let W=0;W<4;W++)y(d,h,L+5.2+W*1.5,P,.29,.62,.29,J),y(l,h,L+3+W*1.5,P,3-W*.6,.12,.15,14868936);y(d,h,L+10.2,P,.37,.38,.37,16724308)}else if(I===1||I===7){for(let W of[-1,1])for(let $ of[-1,1])y(l,h+W*.84,L+1,P+$*.84,.15,2,.15,3425366);y(f,h,L+3.25,P,2.95,3.1,2.95,10185047);for(let W=0;W<3;W++)y(f,h,L+2.05+W*1.22,P,3,.15,3,3491677);y(d,h,L+4.86,P,2.38,.09,2.38,J)}else if(I===2||I===6)for(let W of[-1,1])y(l,h,L+.43,P+W*1.28,2.25,.86,2.22,4547180),y(f,h,L+1.58,P+W*1.28,.24,1.7,.24,8410425),y(x,h,L+2.64,P+W*1.28,2.38,2.7,2.3,W<0?6601089:8697953),y(d,h,L+.86,P+W*1.28,2.32,.08,2.25,J);else{y(l,h,L+.5,P,2.8,1,2.8,2897745);for(let W=0;W<5;W++)y(d,h,L+1.3+W*.53,P,2.5,.13,2.5,J,0,W*.29),y(l,h,L+1.14+W*.53,P,2.52,.25,2.52,2701655,0,W*.29)}if(N&&!U.open&&!U.wings.length)for(let W of[-1,1])y(d,U.x+W*(ie-.2),L+.05,U.z-6,.1,.1,5,J),y(d,U.x+W*(ie-.2),L+.05,U.z+6,.1,.1,5,J)}for(let B of g)B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0;s.ids.needsUpdate=!0}if(e.story){E=!1,C(0,0,!1);for(let S of[l,d,f,x])S.userData.streetStatic=!0}return(S,w,D)=>{let k=Math.round(e.x/32),B=Math.round(e.z/32);if(e.story&&E===-1?(E=w,C(0,0,w)):!e.story&&(k!==_||B!==T||E!==w)&&(_=k,T=B,E=w,C(k,B,w)),o.emissive.setHex(D?1252400:0),m.count=0,!e.story||e.y<100)for(let R of u)(Math.abs(R.x-e.x)<65&&Math.abs(R.z-e.z)<65||e.onScreen?.(R.x,R.y,R.z))&&v(R);for(let R of[m.instanceMatrix,m.instanceColor])R.clearUpdateRanges(),R.addUpdateRange(0,R.itemSize*m.count);m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,M.count=0;for(let R=0;R<11;R++){let U=S*.129+.031*R,N=e.x+Math.sin(U)*41+Math.cos(R*44)*3,I=e.z-Math.cos(U)*32+R*.74,h=e.y+8+Math.sin(U*4+R)*1.2+R*.34,P=.63*Math.sin(S*8.6+R*3);for(let L of[-1,1])y(M,N-L*Math.sin(U)*.32,h+Math.sin(P)*.27,I+L*Math.cos(U)*.32,.24,.055,.69,D?7767977:2635858,-L*P,-U);y(M,N,h,I,.42,.13,.13,D?6845588:2306373,0,-U)}M.instanceMatrix.needsUpdate=!0,M.instanceColor.needsUpdate=!0}}var lp=yt(()=>{Ft()});function cp(i,e){let t=i.createGain(),n=i.createDynamicsCompressor();t.gain.value=0,n.threshold.value=-16,n.ratio.value=4,t.connect(n).connect(i.destination);let s=(E,C,S,w)=>{let D=i.createBiquadFilter(),k=i.createGain(),B=i.createStereoPanner();return D.frequency.value=C,k.gain.value=S,B.pan.value=w,E.connect(D).connect(k).connect(B).connect(t),{lp:D,gain:k,pos:B}},r=i.createBufferSource();r.buffer=e,r.loop=!0,r.start(),s(r,240,.15,-.15);let o=s(r,820,0,0),a=i.createOscillator();a.type="triangle";let c=s(a,280,0,0);a.start();let l=i.createOscillator();l.type="triangle";let d=s(l,1550,0,0);l.start();let f=Array.from({length:4},(E,C)=>{let S=i.createBuffer(1,Math.floor(i.sampleRate*.19),i.sampleRate),w=S.getChannelData(0),D=0,k=0;for(let B=0;B<w.length;B++){let R=B/i.sampleRate,U=Math.random()*2-1;D+=.09*(U-D);let N=Math.sin(6.283*(83+C*6+70*Math.exp(-65*R))*R);w[B]=Math.min(1,R*650)*(.57*N*Math.exp(-39*R)+D*.85*Math.exp(-24*R)+(U-k)*.1*Math.exp(-Math.abs(R-.042)*48)+U*.31*Math.exp(-170*R)),k=U}return S}),p=Array.from({length:3},()=>s(i.createGain(),1800,0,0)),m=s(r,7200,0,.1),M=s(r,2900,0,-.4),x=s(r,130,0,.12),g=s(r,1700,0,-.15),u=[[173,391,124,1.28,730,1220,2440],[262,618,194,1.56,850,1510,2910],[192,443,161,.91,530,1120,2370],[308,733,240,1.34,930,1690,3100],[209,537,135,1.62,650,1420,2540],[161,350,107,1.1,510,980,2140]],y=new Map;function A(E){if(y.size>=5)return;let[C,S,w,D,...k]=u[(E.slot+E.fallId*5)%u.length],B=i.currentTime,R=i.createOscillator(),U=i.createBufferSource();R.type="sawtooth",U.buffer=e;let N=i.createGain(),I=i.createGain(),h=i.createGain(),P=i.createStereoPanner();N.gain.value=.28,U.connect(N),N.connect(I),R.connect(I);let L=R.frequency,F=.92+Math.random()*.16;L.setValueAtTime(C,B),L.exponentialRampToValueAtTime(S*F,B+.095);for(let ie=1;ie<=30;ie++){let J=ie/30;L.linearRampToValueAtTime((w+(S-w)*(1-J*J))*(1+.034*Math.sin(ie*1.7)+.027*Math.random())*F,B+.095+(D-.095)*J)}k.forEach((ie,J)=>{let X=i.createBiquadFilter(),W=i.createGain();X.type="bandpass",X.Q.value=4+J*2,X.frequency.setValueAtTime(ie*F,B),X.frequency.exponentialRampToValueAtTime(ie*(J?.9:.64),B+D),W.gain.value=[1,.67,.31][J],I.connect(X),X.connect(W),W.connect(h)}),h.gain.setValueAtTime(0,B),h.gain.linearRampToValueAtTime(.57,B+.06),h.gain.exponentialRampToValueAtTime(.28,B+D*.49),h.gain.exponentialRampToValueAtTime(.001,B+D);let b=i.createGain();h.connect(b),b.connect(P),P.connect(t);let G={distance:b,pan:P};y.set(E,G),R.onended=()=>{P.disconnect(),y.get(E)===G&&y.delete(E)},R.start(),U.start(),R.stop(B+D),U.stop(B+D)}let v=-1,_=!1;function T(E,C,S=.05){E.setTargetAtTime(C,i.currentTime,S)}return(E,C,S,w,D,k,B,R)=>{if(_!==E&&(_=E,T(t.gain,E?.76:0,.05)),!E||i.currentTime-v<.032)return;v=i.currentTime;let U=k*(B?.15:1),N=C%13.75-.64;if(T(m.gain.gain,.065*U),T(M.gain.gain,U*(.055+Math.random()*.09),.024),T(x.gain.gain,N>0?U*1.7*Math.exp(-N*.83)*(.74+.23*Math.cos(N*15)):0),T(g.gain.gain,N>0?U*.61*Math.exp(-N*7):0,.015),!R){for(let G of[o,c,d])T(G.gain.gain,0);return}let I=(C+1)%13-5,h=1/(1+I*I*.95),P=Math.tanh(I*.65);T(o.gain.gain,.19*h),T(o.pos.pan,P),T(o.lp.frequency,460+1450*h),T(c.gain.gain,.048*h),T(c.pos.pan,P),T(a.frequency,94+27*h-11*P);let L=(C+6)%42-17,F=S.city?.alert>C?.95:Math.exp(-L*L/28);if(T(d.gain.gain,.024*F,.15),T(d.pos.pan,-.85*Math.tanh(L*.34)),T(l.frequency,865+247*Math.sin(2.95*C)-53*Math.tanh(.52*L),.025),!w.count)return;let b=0;for(let G of w.actors){if(G.panic||y.has(G)){let se=G.x-S.x,Se=G.z-S.z,oe=Math.hypot(se,Se,G.y-S.y);G.panic&&(G.panic=!1,G.state==="miss"&&oe<98&&!S.under&&A(G));let V=y.get(G);V&&(T(V.pan.pan,(se*Math.cos(D)-Se*Math.sin(D))/Math.max(oe,1)),T(V.distance.gain,G.state==="miss"&&!S.under?1/(1+(oe/33)**2):0,.04))}if(G.state!=="run"||!G.moving)continue;let ie=Math.floor(G.phase/Math.PI);if(G.stepHeard===ie)continue;G.stepHeard=ie;let J=G.x-S.x,X=G.z-S.z,W=Math.hypot(J,X,G.y-S.y);if(W>22||b>=p.length)continue;let $=p[b++],le=i.createBufferSource();le.buffer=f[(ie+G.slot)%4],le.playbackRate.value=.94+.12*Math.random(),$.pos.pan.value=(J*Math.cos(D)-X*Math.sin(D))/Math.max(1,W),$.gain.gain.value=.33*(1-W/22)**2,$.lp.frequency.value=3400-W*110,le.connect($.lp),le.start()}}}var hp=yt(()=>{});function up(i,e){let t=new Map,n=74;function s(){return n=n*16807%2147483647,n/2147483647}function r(y,A,v){let _=document.createElement("canvas");_.width=y,_.height=A,v(_.getContext("2d"));let T=new $t(_);return T.colorSpace=wt,T.anisotropy=2,T}let o=r(512,4096,y=>{y.scale(2,2),y.fillStyle="#adbfc9",y.fillRect(0,0,256,2048);for(let A=0;A<128;A++)for(let v=0;v<16;v++){let _=s()*35+62+18*Math.cos(v/4);y.fillStyle=s()<.107?"#ffdeb1":"rgb("+_+","+(_+39)+","+(_+62)+")",y.fillRect(16*v,16*A,14,12);let T=v*16,E=A*16;if(y.fillStyle="#1830428a",y.fillRect(T,E,14,1.4),y.fillRect(T,E+10.65,14,1.35),y.fillStyle="#1a2d40",y.fillRect(T+6.7,E,.65,12),y.fillStyle="#ffffff40",y.fillRect(T+.4,E+1.5,.63,8),(A*7+v*9)%5===0){y.fillStyle="#e4daba99",y.fillRect(T,E+1.5,14,3+(A+v)%4),y.fillStyle="#3744557f";for(let C=0;C<3;C++)y.fillRect(T,E+1.5+C,14,.36)}(A+v*3)%7===0&&(y.fillStyle="#25323f",y.fillRect(T+1,E+7.7,3,3),y.fillRect(T+2,E+6,1,2)),A%12===0&&(y.fillStyle="#394e60",y.fillRect(16*v,16*A,16,16))}}),a=r(512,512,y=>{y.fillStyle="#37424a",y.fillRect(0,0,512,512),y.fillStyle="#859198",y.fillRect(50,50,412,412);for(let A=0;A<4;A++){y.fillStyle="#ece1be";for(let v=0;v<512;v+=24)y.fillRect(v,17,12,2);for(let v=0;v<8;v++)y.fillStyle=s()<.5?"#ffbc64":"#ccdbe5",y.fillRect(s()*512,5+s()*34,15,7);y.translate(512,0),y.rotate(Math.PI/2)}});a.wrapS=a.wrapT=si,a.repeat.set(21,21);let c=new tt(new Ht(1680,1680),new lt({map:a}));c.rotation.x=-Math.PI/2,i.add(c);let l=new Tt,d=new _t,f=new Ue;function p(y,A){let v=new Zt(l,new lt({map:A}),y);return v.count=0,i.add(v),A&&wo(v.material,e),(_,T,E,C,S,w,D,k=0)=>{d.position.set(_,T,E),d.scale.set(C,S,w),d.rotation.y=k,d.updateMatrix(),v.setMatrixAt(v.count,d.matrix),v.setColorAt(v.count++,f.set(D))}}let m=p(500,o),M=p(5500,null);for(let y=-10;y<=10;y++)for(let A=-10;A<=10;A++){if(!y&&!A)continue;let v=Math.hypot(y,A),_=y*80,T=A*80,E=38+s()*22,C=38+s()*22,S=50+s()**2*980;v<2&&(S={"0,-1":730,"1,0":1150,"-1,0":1030,"1,-1":910,"-1,-1":1230,"0,1":1110,"1,1":620,"-1,1":810}[[y,A]]);let w=[16777215,9545918,16769214,11193305][Math.floor(s()*4)];m(_,S/2,T,E,S,C,w),t.set(y*100+A,{x:_,z:T,w:E/2+1.7,d:C/2+1.7,h:S+2.5}),M(_,S,T,E+1,3,C+1,14804196),M(_,S+2,T,E-4,1,C-4,8688285),M(_,S+5,T,14,6,21,14342094);for(let D of[-1,1])for(let k of[-1,1])M(_+D*E*.48,S/2,T+k*C*.48,3,S,3,w);if(v<5){for(let D=35;D<S;D+=65)M(_,D,T,E+1,2,C+1,3492183);for(let D=0;D<5;D++)M(_+12,S+3,T-10+5*D,5,3,4,13490397);M(_,S+20,T,1,32,1,3688282)}}let x=new dt;i.add(x);function g(y,A,v,_,T,E,C,S){let w=new tt(l,new lt({color:S}));return w.position.set(A,v,_),w.scale.set(T,E,C),y.add(w),w}g(x,0,1198,6,10,.45,14,3491931);for(let y=-4;y<=4;y++)g(x,y,1198.24,6,.97,.05,14,6452099);g(x,0,1198.29,-.64,10,.04,.62,16758297);for(let y=-6;y<=6;y++)g(x,y*.76,1198.32,-.64,.36,.04,.62,1778738).rotation.y=.43;for(let y of[-1,1]){g(x,y*4,1198.32,4,.13,.05,9,16379596);for(let A=0;A<3;A++)g(x,y*.48,1198.32,.1+A*.55,1.12,.035,.21,16777215).rotation.y=-y*.46}let u=new dt;i.add(u);for(let y=0;y<6;y++){let A=new tt(new Dn(21-y*3.5,64),new qe({color:y%2?1519687:14352185}));A.rotation.x=-Math.PI/2,A.position.y=.03*y+.02,u.add(A)}return{deck:x,blocks:t,win:o}}function wo(i,e){i.onBeforeCompile=t=>{t.uniforms.night=e,t.fragmentShader=`uniform float night;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
   float lit=smoothstep(.04,.17,diffuseColor.r-diffuseColor.b);
   outgoingLight+=night*lit*vec3(1.45,.75,.24);
   #include <opaque_fragment>`)}}function Nh(i){let e=new dt,t=new _t,n=new Ue,s=new Zt(new Ri(1,12,9),new oi({roughness:.72}),64);s.frustumCulled=!1,s.instanceMatrix.setUsage(Xn),e.add(s);let r=1055789,o=2636362,a=4610149,c=14284379;function l(f,p,m,M,x,g,u,y=0,A=0){t.position.set(f,p,m),t.rotation.set(y,0,A,"ZXY"),t.scale.set(M,x,g),t.updateMatrix(),s.setMatrixAt(s.count,t.matrix),s.setColorAt(s.count++,n.setHex(u))}s.count=0,l(0,-.46,0,.124,.34,.124,15225122),l(0,-.33,.071,.099,.115,.045,16740393),l(0,-.235,0,.106,.074,.106,r),l(0,-.226,0,.108,.023,.107,c),l(0,-.212,.08,.063,.049,.032,o),l(0,-.211,.108,.044,.021,.006,r),l(0,-.21,.115,.029,.006,.003,c),l(0,-.1,0,.095,.133,.054,r),l(-.024,-.096,.012,.074,.107,.05,o);for(let f=-1;f<=1;f++)l(f*.035,-.09,.056,.015,.061,.009,a,0,-.17*f);let d=s.count;return e.userData.pose=f=>{s.count=d;for(let p=0;p<4;p++){let m=(p-1.5)*.046,M=-.012-(p===3?.015:0),x=.001,g=[.023,.024,.022,.019][p],u=[.159,.18,.166,.135][p],y=-m*2.9*(1-f);l(m,M-.009,.03,g*1.08,.032,.024,a);let A=0;for(let v=0;v<3;v++){A-=.068+f*[1.12,1.36,.84][v]*(.94+p*.025);let _=u*[.43,.32,.25][v],T=_*Math.cos(A),E=-T*Math.sin(y),C=_*Math.sin(A);l(m+E*.5,M+T*.5,x+C*.5,g,_*.66,g*1.05,v===1?o:r,A,y),m+=E,M+=T*Math.cos(y),x+=C,l(m,M,x,g*.91,g*.95,g*.98,v===2&&p===0?c:a,A,y)}}l(-.082,-.1,-.019,.036,.074,.038,o,-.49,.76),l(-.115+.025*f,-.048,-.061,.031,.057,.031,r,-.85,-.14-f),l(-.12+.055*f,-.016,-.101,.027,.039,.028,a,-.7,-.18-f),s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0},e.userData.pose(.15),e.scale.x=i,e}var ql=yt(()=>{Ft()});function k_(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#616d78",e.fillRect(0,0,1024,1024);for(let n=0;n<16;n++)for(let s=0;s<16;s++){let r=143+(n*73+s*41+n*s)%12;e.fillStyle="rgb("+r+","+(r+11)+","+(r+18)+")",e.fillRect(64*n+1,64*s+1,63,63)}e.fillStyle="#27364552";for(let n of[56,875])for(let s of[56,875]){e.fillRect(n,s,92,92),e.fillStyle="#1b2935";for(let r=6;r<87;r+=9)e.fillRect(n+r,s+4,5,84);e.fillStyle="#27364552"}e.fillStyle="#ffffff42";for(let n=0;n<2400;n++)e.fillRect(n*373%1024,(n*1237+n*n)%1024,1+n%3,1);e.strokeStyle="#c9d3d1",e.lineWidth=4,e.strokeRect(28,28,968,968);for(let n=0;n<4;n++){e.translate(1024,0),e.rotate(Math.PI/2),e.fillStyle="#344353",e.fillRect(391,0,242,100),e.fillStyle="#e1fa46";for(let s=395;s<624;s+=24)e.beginPath(),e.moveTo(s,16),e.lineTo(s+13,16),e.lineTo(s+3,36),e.lineTo(s-10,36),e.fill();e.strokeStyle="#f4ffff",e.lineWidth=7,e.beginPath(),e.moveTo(473,84),e.lineTo(512,55),e.lineTo(551,84),e.stroke()}let t=new $t(i);return t.colorSpace=wt,t.anisotropy=2,t}function un(i,e,t=i.x){return Sn(i,t,e)}function Fh(i,e,t,n,s,r=!1){let o=r?9:B_,a=new Map,c=new at,l=new Ue,d=new Tt,f=new kt(.19,.19,1,6,1,!0),p=new lt({map:e}),m=new lt,M=new qe;wo(p,t);let x=p.onBeforeCompile;p.onBeforeCompile=Z=>{x(Z),Z.vertexShader=Z.vertexShader.replace("#include <uv_vertex>",`
   #include <uv_vertex>
   #ifdef USE_MAP
    float height=instanceMatrix[1].y;
    if(height<40.0){
     float lengthOfWall=abs(normal.x)>.5?instanceMatrix[2].z:instanceMatrix[0].x;
     vMapUv=vec2(uv.x*max(1.,floor(lengthOfWall*.65))/16.,
      (uv.y*max(1.,floor(height/3.+.5))+2.)/128.);
    }
   #endif`)};let g=[],u=[],y=r?18:10;for(let Z=-y;Z<=y;Z++)for(let j=-y;j<=y;j++){let me=Z*Z+j*j;(r||me<=100)&&u.push({i:Z,j,d:me})}u.sort((Z,j)=>Z.d-j.d);function A(Z,j,me){let ae=new Zt(Z,j,me);return ae.count=0,ae.frustumCulled=!1,ae.renderOrder=-10+g.length,ae.instanceMatrix.setUsage(Xn),i.add(ae),g.push(ae),(re,ge,be,Oe,Be,H,z,Q=0)=>{X&&j===M||(c.makeScale(Oe,Be,H).setPosition(re,ge,be),c.elements[9]=Q*H,ae.setMatrixAt(ae.count,c),ae.setColorAt(ae.count++,l.set(z)))}}let v=A(d,new lt({map:k_()}),1800),_=A(d,p,1800),T=A(d,m,r?4400:1850),E=A(d,M,r?3400:880),C=A(f,M,r?2250:240),S=A(f,m,r?2800:1024),w=A(new kt(.51,.51,1,10).rotateZ(Math.PI/2),m,100),D=new tt(new Ht(4e3,4e3),new lt({color:5200744}));D.position.y=r?-.35:0,D.rotation.x=-Math.PI/2,i.add(D);let k=16761370,B=14024505,R=2439500,U=93,N=()=>(U=U*16807%2147483647)/2147483647;for(let Z=-o;Z<=o;Z++)for(let j=-o;j<=o;j++){let Me=function(xe,we,Ne,Pe,Ce,We){ve.wings.length||ve.props.some(K=>Math.abs(K.x-me-xe)<K.w+Ne/2&&Math.abs(K.z-ae-we)<K.d+Pe/2)||ve.items.push({x:me+xe,z:ae+we,w:Ne/2+.28,d:Pe/2+.28,h:be+Ce,width:Ne,depth:Pe,height:Ce,c:We})},me=Z*gi,ae=j*gi,re=Z*100+j,ge=Math.max(Math.abs(Z),Math.abs(j)),be=1200-9*Math.floor(ge/2)+((Z*3+j*7)%5===0&&ge>2?12:0);if(!Z&&j===-3&&(be=1201),ge>5&&N()<.12&&(be+=24),ge>=3&&Z!==0){let xe=Math.abs(Z*13+j*23+Z*j*3);xe%17===0?be-=75:xe%11===0?be+=46:be+=3*(xe%4)}let Oe=ge<=3?13:12.5+N(),Be=re===-1?.25:ge>=2&&Z!==0&&(Math.abs(re)%6===1||Math.abs(re)%11===0)?Z>0?.29:-.29:0;re===-1&&(be-=3.25),ge>2&&Math.abs(re)%7===3&&(Oe=10.6);let H=Math.abs(Z*5+j*3+1)%5,z=r&&[0,-1,99,100,-100,201,-202,202,-199,500,-405,405,397].includes(re),Q=r&&(ge>6&&Math.abs(Z*31+j*7)%13===0||[199,299,399,499,-300,-400,-500,-600,-301,-401,303,403,404,504].includes(re)),q=r&&[-499,-498,-497,-496,503,302].includes(re),pe=Math.abs(Z*71+j*43+Z*j*11);r&&!Q&&!q&&ge>=3&&ge<=6&&pe%5===0&&![-604,-302,300,601,205,-105,505,-305,603,-601].includes(re)&&(z=!0);let ce=r&&!z&&!Q&&!q&&ge>=2&&pe%5===2;r&&(Oe=12,Be=0,be=z?re===0?20:16:16+4*(Math.abs(re*37+Z*j)%6),(re===1||re===-2||re===-101)&&(be=20)),r&&ge>6&&!Q&&(j<=-7&&(be=24+Math.abs(re)%4*4),Z>=7&&j%3===0&&(be=84+Math.abs(re)%97),j>=7&&(be=16+Math.abs(Z)%3*4)),Q&&(be=0),q&&(be=re===503?148:re===302?32:48),r&&[-604,-302,300,601,205,-105,505,-305,603,-601].includes(re)&&(be=74+Math.abs(re*11)%121);let ve={round:ce&&be<=60,parkland:Q,atrium:q,open:z,id:re,x:me,z:ae,h:be,size:Oe,slope:Be,style:H,items:[],pipes:[],ledges:[]};if(a.set(re,ve),ve.tint=[11059930,16115925,8558253,13293793][Math.floor(N()*4)],ve.top=[14411258,16773849,13427173,15849927,14807522][H],r&&(ve.round||q||z||ge<=1||be<=20||be>60)?Object.assign(ve,{wings:[],base:be,form:z?"\uCD9C\uC785 \uAC00\uB2A5":"\uD3C9\uC9C0\uBD95",zone:Z<0?"\uD574\uC548 \uC8FC\uAC70\uC9C0":Z>1?"\uB3D9\uBD80 \uAE08\uC735\uAC00":j<0?"\uBD81\uBB38 \uC9C0\uAD6C":"\uC911\uC559 \uAD11\uC7A5"}):Nd(ve,Z,j),r&&(ve.zone=j<=-7?"\uBD81\uD56D \uCCA0\uB3C4\uB2E8\uC9C0":j>=7?"\uB0A8\uBD80 \uBB3C\uB958\uD56D":Z>=7?"\uB3D9\uBD80 \uCCA8\uB2E8\uC9C0\uAD6C":Z<=-7?"\uC11C\uD574 \uC2DC\uC7A5":Q?"\uC2DC\uBBFC \uC815\uC6D0":Z<=-4?"\uC11C\uC548 \uC218\uBAA9\uC6D0":Z>=3?"\uB3D9\uBD80 \uAE08\uC735\uAC00":j>=3?"\uB0A8\uD56D":j<0?"\uBD81\uBB38 \uC9C0\uAD6C":"\uC911\uC559 \uAD11\uC7A5",q&&(ve.form="\uC720\uB9AC \uC804\uB9DD\uB300")),!Q&&!q&&!ve.round?Fd(ve):ve.props=[],r){let xe=(we,Ne,Pe,Ce,We,K,Te=0)=>ve.props.push({x:me+we,z:ae+Ne,w:Pe+.26,d:Ce+.26,h:We,bottom:Te,kind:K});if(xe(-12.65,-11,.065,.065,5.3,"\uAC00\uB85C\uB4F1"),Q){for(let Ce of[-1,1])for(let We of[-1,1])xe(9*Ce,9*We,.16,.16,3.25,"\uB098\uBB34"),xe(10*Ce,3*We,.16,.16,2.38,"\uB098\uBB34"),xe(4.65*Ce,4.65*We,.085,.085,.77,"\uC815\uC6D0\uB4F1");let we=re%2?3:-3,Ne=re%3?6:-6;xe(we,Ne,1.5,1.5,.2,"\uBD84\uC218\uB300");let Pe=re%3!==0&&re%3!==1;xe(we+(Pe?.45:0),Ne,Pe?.93:1.65,Pe?.65:1.65,5.7,"\uC870\uD615\uBB3C")}}if(Q)continue;for(let[xe,we]of O_)ve.pipes.push({x:me+xe*(Oe+.48),z:ae+we*(Oe+.48),u:xe,w:we,roof:ve,h:Sn(ve,me+xe*Oe,ae+we*Oe)});if(ve.round||q||r&&be>60)continue;if(z){for(let xe of ve.pipes)xe.u&&(xe.z+=4);continue}let he=Z%2===0?1:-1;Be||ve.ledges.push({x:me+he*(Oe+1.25),z:ae+6,w:1.42,d:3.5,h:Sn(ve,me+he*Oe,ae+6)-4.2}),!Be&&re%3===0&&ve.ledges.push({x:me-6,z:ae-Oe-1.25,w:3.5,d:1.42,h:un(ve,ae-Oe,me-6)-5.2});let Ie=Math.abs(Z*7+j)%3;if(!Be&&ge>3&&H===4)Me(-7,-5,6,5,1.1,6453348),Me(-7,4,5,5,2.25,7246212),Me(7,0,3,16,1.3,4351073);else if(!Be&&ge>3&&H===2)Me(-7,0,6,11,2.25,3956860),Me(6,-6,3,3,1.4,3560818),Me(6,4,5,5,2.7,7440021);else if(!Be)if(ge>2&&Math.abs(re)%5===0)Me(-7,0,7,18,1.4,4544880),Me(-8,-3,4,6,3.2,8886188),Me(7,5,5,6,1.8,10715235);else if(Ie===0)Me(-7,4,3.5,3,1.15,5400441),Me(-7,-.2,4,3.5,3.05,11648707),Me(7,-5,4,4,2.1,9346983),Me(7,4,.65,4,1.35,3556693);else if(Ie===1){for(let xe=0;xe<3;xe++)Me(6,6-xe*4,3,3,1.25+xe*1.45,7310489);Me(-6,0,5,1,1.2,12931632),Me(-6,-7,4,1,1.65,4281189)}else Me(-8,4,2,8,1.5,7571354),Me(-5,-5,3,4,2.45,11055548),Me(6,4,5,2,1.2,3887209),Me(7,-5,2,6,2,13134392);!Be&&ge>2&&(Z+j)%2===0&&Me(0,-4,6,.65,1.25,3426136)}r&&Bd(a);for(let Z of a.values()){h(Z);let j=a.get(Z.id+100);if(r||!j||Z.slope||j.slope||Math.abs(Z.pipes[1].h-j.pipes[3].h)>.4||Z.id%3!==0)continue;let me=Z.x+Z.size-.4,ae=j.x-j.size+.4,re={x:(me+ae)/2,z:Z.z,w:(ae-me)/2,d:.63,h:Z.pipes[1].h+.08};Z.bridge=re,j.incoming=re}function I(Z,j){return a.get(Math.round(Z/gi)*100+Math.round(j/gi))}function h(Z){if(!(!Z.decor||!r&&Z.decor.k%3&&Z.id))for(let j of r?[9,-9,7,-7]:[-3,3,-2,2,6,-6]){let me=Z.x+j,ae=Z.z-(r?1:4),re=Sn(Z,me,ae);if(Z.items.some(be=>Math.abs(me-be.x)<be.w+.42&&Math.abs(ae-be.z)<be.d+3.8))continue;let ge=!0;for(let be=-4;be<=4;be++)Sn(Z,me,ae+be)!==re&&(ge=!1);if(ge){Z.walker={x:me,y:re,z:ae,home:ae,phase:Z.id*1.7,fall:-1/0,k:Z.style};return}}}function P(Z){b.time-Z.fall<3.1||Z.out||(Z.phase+=Math.min(.05,b.time-Z.last)*.45,Z.last=b.time,Z.z=Z.home+3.4*Math.sin(Z.phase))}function L(Z){if(!Z||Z.out||b.down||b.time-Z.fall<3.1||Math.abs(b.y-Z.y)>.65)return;let j=Z.x-b.x,me=Z.z-b.z,ae=Math.hypot(j,me);if(ae>.73)return;let re=j/(ae||1),ge=me/(ae||1),be=Math.hypot(b.vx,b.vz),Oe=Math.max(0,b.vx*re+b.vz*ge);Z.fall=b.time,Z.angle=Math.atan2(j,me),b.side=b.vz*re-b.vx*ge>0?1:-1,b.bump=.33,b.shock=Yl(.12+Oe*.028+be*.007,.13,.62),b.vx-=re*(2.1+.82*Oe),b.vz-=ge*(2.1+.82*Oe),Oe>11?(b.roll=.68,b.stumble=.74,b.slide=!1,b.vx=re*5,b.vz=ge*5,s("\uC2DC\uBBFC\uACFC \uCDA9\uB3CC \xB7 \uAD6C\uB974\uAE30")):(Oe>4||be>10)&&(b.stumble=.35,b.dip=.36,s("\uADE0\uD615 \uC783\uC74C")),b.city?.push(Z,re,ge,Oe),n(84+Oe*5,44,.18)}let F=new dt;if(!r){i.add(F),F.position.set(-3,1200,4);for(let[Z,j,me,ae,re]of[[.43,1.26,.83,.68,16742181],[.45,1.28,.16,.71,2306374],[.44,.52,.12,.73,16777215],[.44,.12,.48,.73,16777215],[.88,.47,.11,.12,2372421]]){let ge=new tt(d,new qe({color:re}));ge.scale.set(j,me,ae),ge.position.y=Z,F.add(ge)}}let b={story:r,walk:P,bumpActor:L,visited:new Set,reset:$,step:V,jump:le,release:se,update:W,roofs:a},G=1/0,ie=1/0,J=!1,X=!1;function W(Z=!1){if(!(X===!!b.realistic&&Z===J&&Math.abs(b.x-G*gi)<19&&Math.abs(b.z-ie*gi)<19)){X=!!b.realistic,G=Math.round(b.x/gi),ie=Math.round(b.z/gi),J=Z;for(let j of g)j.count=0;for(let j of u){if(J&&!r&&j.d>49)break;let me=G+j.i,ae=ie+j.j;if(Math.max(Math.abs(me),Math.abs(ae))>(r?Mr:o))continue;let re=a.get(me*100+ae),{x:ge,z:be,h:Oe,size:Be}=re,H=re.base;if(re.parkland)continue;if(!re.sky&&(!re.round&&!re.open&&!re.atrium&&(v(ge,H-.36,be,Be*2,.72,Be*2,re.top,re.slope),(!r||Oe<=60)&&_(ge,H/2-.3,be,Be*2-.5,H-.6,Be*2-.5,re.tint,re.slope)),r||j.d<=(J?25:64)))for(let q of re.wings){let pe=q.h-H;_(q.x,H+pe*.5-.32,q.z,q.w*2-.06,pe-.56,q.d*2-.06,re.tint),v(q.x,q.h-.36,q.z,q.w*2,.72,q.d*2,re.top)}if(r?j.d>64:j.d>(J?10:20))continue;let z=j.d<=(J?2:5),Q=[16750692,16760411,6018815,16157548,7005643][re.style];if(!re.round&&!re.atrium&&!re.open&&(r||j.d<=10)&&!re.wings.length)for(let q of[-1,1])T(ge+q*(Be-.25),Oe-9,be,.36,16,1.4,re.style%2?14279398:R,re.slope),re.slope||E(ge,Oe-1.1,be+q*(Be-.14),Be*1.9,.24,.2,Q,re.slope),z&&!J&&(T(ge+q*(Be-1),Oe-10,be,1.42,19,Be*2-.3,3491927,re.slope),re.slope||E(ge+q*(Be-1),Oe-9.4,be,.28,17.8,Be*2-.26,Q,re.slope));if(re.bridge){let q=re.bridge;w(q.x,q.h-.51,q.z,q.w*2,1,1,X?7820100:16749357),E(q.x,q.h,q.z,q.w*2,.025,.12,B)}for(let q of re.ledges)T(q.x,q.h-.21,q.z,q.w*2,.42,q.d*2,R),E(q.x,q.h-.04,q.z,q.w*2+.04,.1,q.d*2+.04,5111791);if(re.slope&&!re.sky){for(let q of[-1,1])if(E(ge+q*3.3,Oe+.022,be,.22,.03,Be*1.9,2747903,re.slope),z)for(let pe=-2;pe<=2;pe++)E(ge+q*2,Oe+re.slope*pe*4+.03,be+pe*4,1,.02,.25,14286847,re.slope)}for(let q of re.items){if(T(q.x,q.h-q.height/2,q.z,q.width,q.height,q.depth,q.c),!z)continue;E(q.x,q.h-.08,q.z,q.width+.03,.15,q.depth+.03,16739368);let pe=re.style===4,ce=re.style===2;if(!J&&j.d<=2&&q.width>1&&q.depth>1){T(q.x,q.h+.025,q.z,q.width*.91,.045,q.depth*.9,pe?4350280:ce?1521504:3425620);for(let ve=-1;ve<=1;ve++){let he=pe?[7776346,9550695,5871461][ve+1]:ce?5536933:8624288;T(q.x+ve*q.width*.27,q.h+.07,q.z,q.width*(pe?.24:.045),pe?.15:.055,q.depth*.8,he)}if(ce)for(let ve=-1;ve<=1;ve++)T(q.x,q.h+.07,q.z+ve*q.depth*.28,q.width*.9,.03,.05,6785977);T(q.x-.24,q.h-q.height+.009,q.z+.14,q.width+.66,.015,q.depth+.34,5792106)}if(!J&&q.height>=1.5)for(let ve=-1;ve<=1;ve++)T(q.x,Oe+q.height*.5+ve*.26,q.z+q.depth/2,q.width*.72,.12,.04,R)}if(!(!r&&j.d>(J?5:16))&&!(r&&j.d>(J?16:36))){for(let q of re.pipes){if(X){if(S(q.x,q.h-(r?q.h/2:30),q.z,1,r?q.h+2:62,1,re.style%2?8672832:7635075),z)for(let pe=1;pe<Math.min(32,r?q.h:60);pe+=5)S(q.x,q.h-pe,q.z,1.23,.16,1.23,R);continue}if(C(q.x,q.h-(r?q.h/2:30),q.z,1,r?q.h+2:62,1,k),!!z){for(let pe=0;pe<3;pe++)T(q.x,q.h-(pe===0?1:pe===1?9:22),q.z,q.w?.55:1.15,.24,q.u?.55:1.15,R);E(ge+q.u*(Be-.23),q.h+.014,(q.u?q.z:be)+q.w*(Be-.23),q.u?.35:6,.022,q.w?.35:6,B,re.slope),E(ge+q.u*(Be-.08),q.h-.35,(q.u?q.z:be)+q.w*(Be-.08),q.u?.21:7,.38,q.w?.21:7,16738588,re.slope)}}if(z&&!re.atrium&&!re.open&&!re.slope&&!re.wings.length)for(let q=-1;q<=1;q++)E(ge+q*1.2,Oe+.012,be-6,.1,.02,5,15331823)}}for(let j of g){if(j.count>j.instanceMatrix.count)throw Error("park instance overflow "+j.count);for(let me of[j.instanceMatrix,j.instanceColor])!me||j.count===0||(me.clearUpdateRanges(),me.addUpdateRange(0,j.count*me.itemSize),me.needsUpdate=!0)}}}function $(){F.visible=!0,b.visited.clear();for(let Z of a.values())Z.walker&&Object.assign(Z.walker,{last:0,out:!1,fall:-1/0,phase:Z.id*1.7,z:Z.walker.home});Object.assign(b,{x:0,z:6,y:1222,v:0,vx:0,vz:0,ground:!1,pipe:null,checkpoint:I(0,0),cool:0,buffer:0,grace:0,near:!1,bob:0,dip:0,climbs:0,steps:0,inside:null,stumble:0,shock:0,time:0,down:0,rising:0,getUp:!1,hold:0,bump:0,side:1,rollReady:0,catches:0,pack:!1,canopy:!1,dead:"",landedFatal:!1,protection:0,exit:null,anchor:1200,grab:0,mantle:0,wall:0,kick:0,slide:!1,crouch:0,roll:0,vault:0,kind:"",slideDistance:0,slope:0,slideTime:0}),r&&Object.assign(b,{x:64,z:-64,y:84,anchor:84,ground:!0,kind:"\uC625\uC0C1",checkpoint:a.get(198)}),W()}function le(){b.down?b.getUp=!0:b.roll||(b.buffer=.19)}b.knockDown=(Z,j)=>{b.down=.001,b.rising=b.hold=b.buffer=b.kick=b.vault=b.roll=b.rollReady=b.crouch=0,b.getUp=b.slide=!1,b.exit=null,b.side=Z>0?1:-1,b.vx=Z*9,b.vz=j*9,n(170,39,.23)};function se(){b.pipe&&(r&&(b.anchor=Math.max(0,b.y)),b.vx=b.pipe.u*4,b.vz=b.pipe.w*4,b.pipe=null,b.cool=.5,b.grab=b.mantle=0)}function Se(Z,j){se(),b.wall=b.grace=b.buffer=0,b.cool=.58,b.kick=.55,b.v=-11.7,b.vx=Z*15,b.vz=j*15,b.kx=Z,b.kz=j,b.ground=!1,n(145,450,.18),s("\uBCBD\uCC28\uAE30")}function oe(Z,j,me){let{roof:ae,u:re,w:ge,h:be}=b.pipe;if(!b.normal&&!b.hard&&b.buffer>0&&!b.mantle){Se(re,ge);return}if(b.grab<1){b.grab=Math.min(1,b.grab+Z/.32);let Be=b.grab*b.grab*(3-2*b.grab);b.x=b.gx+(b.pipe.x+re*.93-b.gx)*Be,b.z=b.gz+(b.pipe.z+ge*.93-b.gz)*Be,b.y=b.gy-.28*Math.sin(b.grab*Math.PI),b.grab===1&&n(225,84,.14);return}if(!b.mantle){let Be=-j*(me?10:6);b.handCycle=(b.handCycle||0)+Be*Z/(me?14:10),b.y+=Be*Z,b.bob+=Math.abs(Be)*Z*1.65,b.y>=be-.06?(b.mantle=.001,b.y=be):b.y<(r?0:be-62)&&se();return}b.mantle=Math.min(1,b.mantle+Z/.32);let Oe=b.mantle*b.mantle*(3-2*b.mantle);b.x=ae.x+re*(ae.size+1.41-2.61*Oe),b.z=(re?b.pipe.z:ae.z)+ge*(ae.size+1.41-2.61*Oe),b.y=un(ae,b.z,b.x)+.48*Math.sin(Math.PI*Oe),b.mantle===1&&(b.exit=b.pipe,b.protection=2.5,b.anchor=b.y,b.ground=!0,b.pipe=null,b.checkpoint=ae,b.visited.add(ae.id),b.climbs++,b.cool=.35,b.grab=b.mantle=0,b.dip=.28,b.kind="\uC625\uC0C1",b.slope=ae.slope,s("\uB4F1\uBC18 \uC131\uACF5"),n(360,720))}function V(Z,j,me,ae,re,ge){if(b.dead||r&&b.city?.ops.control(Z,j,me,re,ge))return;if(b.keys=re,b.yaw=ge,b.sprint=ae,b.stumble=Math.max(0,b.stumble-Z),b.time+=Z,b.bump=Math.max(0,b.bump-Z),b.rollReady-=Z,b.down&&(b.down+=Z,(b.getUp&&b.down>.33||b.down>2.5)&&(b.rising+=Z),b.rising>.32&&(b.down=b.hold=b.rising=0,b.protection=1.25,b.exit=null,n(150,320,.13))),b.protection=Math.max(0,b.protection-Z),b.cool-=Z,b.buffer-=Z,b.grace-=Z,b.dip*=Math.exp(-7*Z),b.near=!1,b.wall=Math.max(0,b.wall-Z),b.kick=Math.max(0,b.kick-Z),b.roll=Math.max(0,b.roll-Z),b.vault=Math.max(0,b.vault-Z),b.crouch+=((b.slide||b.roll?1:0)-b.crouch)*Z*14,b.pipe){oe(Z,me,ae);return}b.ground&&(b.grace=.125),b.buffer>0&&b.grace>0?(b.v=-10.5,b.ground=!1,b.grace=b.buffer=0,n(125,240,.11)):!b.normal&&!b.hard&&b.buffer>0&&b.wall>0&&!b.kick&&Se(b.nx,b.nz);let be=(r&&re.KeyZ?3.6:ae?15:10)/Math.max(1,Math.hypot(j,me)),Oe=Math.cos(ge),Be=Math.sin(ge),H=b.ground?19:j||me?5.6:1.15,z=r&&b.checkpoint.id===-498&&b.slope&&b.vz>5&&b.z<64&&me*Oe-j*Be>.25,Q=!b.down&&!b.roll&&b.ground&&(re.KeyF||z)&&(b.slope||Math.hypot(b.vx,b.vz)>4);if(Q&&!b.slide&&(b.slideTime=0,n(180,55,.25)),b.slide=!!Q,b.down||b.roll||b.stumble){let Me=Math.exp(-Z*(b.down?2.9:1.08));b.vx*=Me,b.vz*=Me}else if(Q){b.slideTime+=Z,b.slope&&b.slope*b.vz<0&&(b.slideDistance+=Math.abs(b.vz)*Z);let Me=b.slope?.45:1.05;b.vx+=((j*Oe+me*Be)*7-b.vx*Me)*Z,b.vz+=((me*Oe-j*Be)*7-b.vz*Me-b.slope*68)*Z;let Ie=Math.max(1,Math.hypot(b.vx,b.vz)/(r?23:29));b.vx/=Ie,b.vz/=Ie}else b.kick||(!b.ground&&Math.hypot(b.vx,b.vz)>16&&(H=.75),b.vx+=((j*Oe+me*Be)*be-b.vx)*H*Z,b.vz+=((me*Oe-j*Be)*be-b.vz)*H*Z);let q=b.x,pe=b.z,ce=b.y,ve=b.ground;if(b.x+=b.vx*Z,b.z+=b.vz*Z,b.down&&ve&&(!r||ce>=b.checkpoint.h||b.kind==="\uC625\uC0C1")){let Me=b.checkpoint,Ie=(xe,we)=>Math.max(Math.abs(xe-Me.x),Math.abs(we-Me.z))<=Me.size+.12&&Sn(Me,xe,we)>=ce-.28;Ie(b.x,pe)||(b.x=q,b.vx=0),Ie(b.x,b.z)||(b.z=pe,b.vz=0)}b.pack&&(!(b.normal||b.hard)||re.KeyB)&&!b.inside&&!b.down&&b.v>0&&b.anchor-b.y>(re.KeyB?1:7)&&(b.canopy=!0),b.canopy?b.v+=(5.4-b.v)*(1-Math.exp(-Z*7)):b.v+=Z*21*(1-b.v*Math.abs(b.v)/11236),b.y-=b.v*Z,b.ground=!1,r&&(b.x=Yl(b.x,-430,430),b.z=Yl(b.z,-430,430));let he=I(b.x,b.z);if(he){let xe=function(ue,Ae){(ue>Me||ue===0&&Ie==="\uAC70\uB9AC")&&(Me=ue,Ie=Ae)},we=function(ue,Ae,ye,_e,Le,Ge,xt){if(Math.abs(b.x-ue)>ye||Math.abs(b.z-Ae)>_e)return;let ut=Ge||!he.slope?Le:un(he,pe),jn=!Ge&&he.slope&&ve&&b.checkpoint===he&&Math.abs(ce-ut)<.08;if(ce>=ut-.003||jn){xe(Le,xt||(Ge?"\uBC1C\uD310":"\uC625\uC0C1"));return}if(Ge&&ve&&ae&&!b.down&&!b.roll&&Le-ce<=1.55&&!Q){b.y=Le,b.v=-3.5,b.vault=.32,b.grace=0,n(135,255,.1);return}let _n=Math.abs(q-ue)-ye,cs=Math.abs(pe-Ae)-_e,Qn=_n>=0?cs<0||_n*Math.abs(b.z-pe)>=cs*Math.abs(b.x-q):cs<0&&_n>cs;if(Qn){let vi=Math.sign(q-ue)||1;b.x=ue+vi*(ye+5e-4),b.vx*vi<0&&(b.vx=0)}else{let vi=Math.sign(pe-Ae)||1;b.z=Ae+vi*(_e+5e-4),b.vz*vi<0&&(b.vz=0)}!ve&&!b.kick&&(b.nx=Qn?Math.sign(q-ue):0,b.nz=Qn?0:Math.sign(pe-Ae),b.wall=.22)},Pe=function(ue,Ae){ue&&ce>=ue.h-.13&&Math.abs(b.x-ue.x)<=ue.w&&Math.abs(b.z-ue.z)<=ue.d&&xe(ue.h,Ae)},Me=r?0:-1/0,Ie=r?"\uAC70\uB9AC":"",Ne=un(he,b.z,b.x);if(he.open||(b.inside=null),he.open)b.city.rooms.resolve(he,b,q,pe,ce,ve,xe);else if(he.round){let ue=b.x-he.x,Ae=b.z-he.z,ye=Math.hypot(ue,Ae),_e=he.size+.26;if(ye<=_e)if(ce>=he.h-.003)xe(he.h,"\uC625\uC0C1");else{let Le=ye?ue/ye:1,Ge=ye?Ae/ye:0,xt=Math.min(0,b.vx*Le+b.vz*Ge);b.x=he.x+Le*_e,b.z=he.z+Ge*_e,b.vx-=xt*Le,b.vz-=xt*Ge,ve||(b.wall=.22,b.nx=Le,b.nz=Ge)}}else if(!he.parkland){let ue=he.sky&&he.wings.length?.24:.28;we(he.x,he.z,he.size+ue,he.size+ue,he.slope?Ne:he.base,!1)}for(let ue of he.wings)we(ue.x,ue.z,ue.w+.25,ue.d+.25,ue.h,!0,"\uC625\uC0C1");for(let ue of he.props){if(Math.abs(b.x-ue.x)>ue.w||Math.abs(b.z-ue.z)>ue.d)continue;let Ae=1.8-.75*b.crouch;if(ce+Ae<=ue.bottom+.001){b.y+Ae>ue.bottom&&(b.y=ue.bottom-Ae,b.v=0);continue}we(ue.x,ue.z,ue.w,ue.d,ue.h,!0,ue.kind)}for(let ue of he.items)we(ue.x,ue.z,ue.w,ue.d,ue.h,!0);Pe(he.bridge,"\uAC00\uB85C \uD30C\uC774\uD504"),Pe(he.incoming,"\uAC00\uB85C \uD30C\uC774\uD504");for(let ue of he.ledges)Pe(ue,"\uBC1C\uCF54\uB2C8");let Ce=Ie==="\uC625\uC0C1"&&he.slope!==0,We=Ce&&ce>=un(he,pe)-.003&&b.y<=Me,K=Ce&&ve&&b.checkpoint===he&&Math.abs(ce-un(he,pe))<.08;if(We||K||b.v>=0&&(b.y<=Me||ve&&b.y<=Me+.16)){if(!ve&&b.v>5){if(b.anchor-Me>(r?13:26)&&!(b.canopy&&b.v<10)){b.y=Me,b.vx=b.vz=0,b.ground=!0,b.landedFatal=!0,b.dead="\uCD94\uB77D",b.city?.incident(b);return}if(!b.down&&!Ce&&(re.KeyF||b.rollReady>0)&&b.v>7){b.roll=.68,b.rollReady=b.buffer=0;let ue=Math.hypot(b.vx,b.vz),Ae=Yl(ue,6,13);b.vx=ue>1?b.vx*Ae/ue:-Be*Ae,b.vz=ue>1?b.vz*Ae/ue:-Oe*Ae,n(102,48,.34)}b.dip=Math.min(.6,b.v*.022),n(Math.min(175,b.v*6+40),46,.17),!b.roll&&!b.down&&!b.visited.has(he.id)&&b.visited.size&&s("\uC0C8 \uC625\uC0C1  +1")}b.canopy=!1,b.kind=Ie,b.slope=Ie==="\uC625\uC0C1"?he.slope:0,b.wall=0,b.ground=!0,b.v=0,b.y=b.anchor=Me,b.checkpoint=he,(Ie==="\uC625\uC0C1"||Me>=he.h||!r)&&b.visited.add(he.id),!r&&!b.pack&&he.id===0&&Math.hypot(b.x+3,b.z-4)<1.45&&(b.pack=!0,F.visible=!1,s("\uB099\uD558\uC0B0 \uC7A5\uCC29")),he.walker&&(P(he.walker),L(he.walker)),b.bob+=Math.hypot(b.vx,b.vz)*Z*1.45,Math.floor(b.bob/Math.PI)>b.steps&&(b.steps=Math.floor(b.bob/Math.PI),Q||n(92,45,.08))}let Te=r&&b.ground&&!b.inside&&he.h>0&&b.y>=Ne-.05&&re.KeyE&&re.KeyS;if(b.cool<=0&&(!b.ground||Te||r&&b.y===0&&!b.inside)){let ue=Math.abs(b.x-he.x),Ae=Math.abs(b.z-he.z);!he.round&&!b.ground&&b.y<Ne-.1&&Math.max(ue,Ae)<he.size+1.35&&!b.kick&&(b.nx=ue>Ae?Math.sign(b.x-he.x):0,b.nz=ue>Ae?0:Math.sign(b.z-he.z),b.wall=.18);for(let ye of he.pipes)if(!(b.inside||!Te&&b.y>ye.h-.25||b.y<(r?0:ye.h-61)||Math.hypot(b.x-ye.x,b.z-ye.z)>2.35)){b.near=!0,b.cool<=0&&!b.down&&re.KeyE&&b.buffer<=0&&(Te&&(b.y=ye.h-.18,b.ground=!1),b.canopy=!1,b.ground=!1,b.pipe=ye,b.handCycle=0,b.gx=b.x,b.gy=b.y,b.gz=b.z,b.grab=0,b.mantle=0,b.anchor=b.y,b.v=b.vx=b.vz=b.grace=b.buffer=b.wall=0,b.slide=!1,n(490,190,.25));break}}}if(!r&&!b.ground&&!b.pipe&&b.anchor-b.y>32){let Me=Math.round(b.x/gi),Ie=Math.round(b.z/gi),xe=b.anchor-32;for(let we=Me-1;we<=Me+1;we++)for(let Ne=Ie-1;Ne<=Ie+1;Ne++){let Pe=a.get(we*100+Ne);Pe&&(xe=Math.min(xe,Pe.base-10))}(b.y<xe||b.y<=0)&&(b.dead="\uCD94\uB77D")}}return $(),b}var gi,B_,O_,Yl,Bh=yt(()=>{bo();zh();Ft();ql();gi=32,B_=20,O_=[[0,1],[1,0],[0,-1],[-1,0]],Yl=rt.clamp});function Oh(i,e,t,n=Math.random){let s=[{speed:5.2,spread:1.2,chance:.48,range:7.3,think:.95,interval:2.4},{speed:6.9,spread:1.45,chance:.72,range:8.25,think:.65,interval:1.5},{speed:12.1,spread:1.65,chance:.955,range:11.6,think:.23,interval:.59}];e.story&&Object.assign(s[1],{range:9.35,chance:.82,think:.42});let r=e.story?52:12,o=s[1],a=new Zt(new Tt,new lt,31*r);a.setColorAt(0,new Ue(16777215)),a.frustumCulled=!1,a.count=0,a.instanceMatrix.setUsage(Xn),i.add(a);let c=new _t,l=new Ue,d=0,f=Array.from({length:r},(h,P)=>({slot:P,role:e.story&&P>=4?["pursuit","block","flank","pursuit","block"][(P-4)%5]:["pursuit","roof","flank","block"][P%4]})),p={actors:f,deploy:S,configure:E,count:4,difficulty:1,reset:C,step:N,draw:I,nearest:null,distance:1/0,misses:0,leaps:0},m=e.roofs,M=[...m.values()],x=new Map(M.map((h,P)=>[h,P])),g=new Int16Array(M.length),u=new Int16Array(M.length),y=new Uint32Array(M.length),A=0,v=[1,-1,100,-100],_=(h,P)=>m.get(Math.round(h/32)*100+Math.round(P/32)),T=0;function E(h,P){p.count=rt.clamp(Math.trunc(h),0,r),p.difficulty=rt.clamp(Math.trunc(P),0,2),o=s[p.difficulty],C()}function C(){p.distance=1/0,p.nearest=null,p.misses=p.leaps=0,T=0,a.count=0;for(let h=0;h<f.length;h++)f[h].strike=f[h].grip=0,f[h].direct=!1,f[h].plan=null,f[h].predictAt=0,f[h].state="wait",f[h].delay=(p.difficulty===2?2.1:2.8)+h*o.interval}function S(){let h=[1,2,3,4,5,6,7,8,9,10,12,13,14,15,17,18,19,21,22,23,25,27,29,31];for(let P=28;P<p.count;P++){let L=P-28,F=h[L],b=L%4===1||L%4===3,G=Ui[F]+(b&&F>=7&&F<=22?L%4===1?-100:100:b&&F>22?1:0),ie=m.get(G),J=L%4===2?"block":b?"flank":"pursuit",X=ie.x+(L%3-1)*3,W=ie.z+(L%2?3:-3);Object.assign(f[P],{police:!1,wave:!0,role:J,state:"patrol",roof:ie,post:F,x:X,z:W,y:un(ie,W,X),heading:Math.PI,phase:L,moving:!1,next:null,wait:0,rethink:0,panic:!1,speed:(e.hard?12.55:e.normal?11.4:10.25)+(J==="pursuit"?1.3:J==="flank"?.65:0)})}}function w(h,P,L){if(e.onScreen?.(h,L,P))return!1;if(e.yaw===void 0)return!0;let F=h-e.x,b=P-e.z;return F*Math.sin(e.yaw)+b*Math.cos(e.yaw)>-.14*Math.hypot(F,b)}function D(h,P){let L=_(e.x,e.z)||e.checkpoint;for(let F=0;F<28;F++){let b=P===0?1:2+Math.floor(n()*2),ie=(h.role==="block"||h.role==="roof")&&F<6&&Math.hypot(e.vx,e.vz)>5?Math.atan2(e.vz,e.vx)+(n()-.5)*1.25:n()*Math.PI*2+F*2.4,J=m.get(L.id+Math.round(Math.cos(ie)*b)*100+Math.round(Math.sin(ie)*b));if(!(!J||J.parkland||!w(J.x+(J.open?5:0),J.z,J.h)||!e.story&&(J.h<L.h-3||J.h>L.h+14)||Math.hypot(J.x-e.x,J.z-e.z)<25)&&!f.some(X=>X!==h&&!X.police&&X.state!=="wait"&&X.roof===J)&&!(!B(J,L)&&(!e.story||b>2))){if(Object.assign(h,{nav:null,direct:!1,plan:null,predictAt:0,roof:J,x:J.x+(J.open?5:0),z:J.z,y:J.h,state:"run",speed:o.speed+n()*o.spread,strike:0,grip:0,phase:0,heading:0,next:null,rethink:0,wait:0,moving:!1}),e.story&&J.pipes.length){let X=J.pipes.find(W=>w(W.x,W.z,W.h)&&Math.hypot(W.x-e.x,W.z-e.z)>24);if(!X)continue;Object.assign(h,{state:"climb",next:J,time:0,duration:1.24,x:X.x+X.u*.6,z:X.z+X.w*.6,y:X.h-5.7,heading:Math.atan2(-X.u,-X.w)}),Object.assign(h,{ax:h.x,ay:h.y,az:h.z,bx:X.x-1.85*X.u,by:X.h,bz:X.z-1.85*X.w})}return}}h.state="wait",h.delay=1}function k(h){h.wave||(h.state="wait",h.delay=p.difficulty===2?.7+n():1.2+n()*2.3)}function B(h,P){if(h===P)return null;let L=x.get(h);A++,y[L]=A,g[0]=L;let F=1,b=-1,G=Math.hypot(h.x-P.x,h.z-P.z);for(let ie=0;ie<F&&ie<28;ie++){let J=g[ie],X=M[J];for(let W of v){let $=m.get(X.id+W),le=x.get($);if(!$||$.parkland||y[le]===A)continue;let se=Math.sign($.z-X.z),Se=Math.sign($.x-X.x),oe=un(X,X.z+se*X.size,X.x+Se*X.size)-un($,$.z-se*$.size,$.x-Se*$.size);if(!(e.story&&$===P&&oe<-8&&$.pipes.some(j=>j.u===-Se&&j.w===-se))&&oe<(p.difficulty===2?-13:e.story?-8.2:-1.3)||oe>(p.difficulty===2?24:16)||32.44-X.size-$.size>o.range)continue;if(y[le]=A,u[le]=J===L?le:u[J],g[F++]=le,$===P)return M[u[le]];let Z=Math.hypot($.x-P.x,$.z-P.z);Z<G&&(G=Z,b=u[le])}}return b<0?null:M[b]}function R(h,P,L){let F=h.roof;if(h.state==="climb"){let oe=Math.min(1,(h.time+=P)/h.duration);h.y=h.ay+(h.by-h.ay)*oe,h.x=h.ax+(h.bx-h.ax)*oe,h.z=h.az+(h.bz-h.az)*oe,h.phase+=P*10,oe===1&&(h.roof=h.next,h.next=null,h.state="run",h.rethink=0);return}if(h.state==="miss"){h.time+=P,h.y-=P*(3+20*h.time);let oe=P*4.2*Math.exp(-3.8*h.time);h.x+=h.mx*oe,h.z+=h.mz*oe,h.heading+=P*(h.slot%2?1.7:-1.35),e.story?h.y<=0&&(h.y=0,h.state="fallen",h.time=0,h.moving=!1,h.wave||e.city.incident(h)):h.time>Math.min(10,Math.sqrt(h.ay/11))&&w(h.x,h.z,h.y)&&k(h);return}if(h.state==="leap"){h.time+=P;let oe=Math.min(1,h.time/h.duration);if(h.x=h.ax+(h.bx-h.ax)*oe,h.z=h.az+(h.bz-h.az)*oe,h.y=h.ay+(h.by-h.ay)*oe+7.4*oe*(1-oe),h.fail&&oe>.53){h.state="miss",h.time=0,h.mx=Math.sign(h.bx-h.ax),h.mz=Math.sign(h.bz-h.az),h.panic=!0,h.fallId=(h.fallId||0)+1,p.misses++;return}oe===1&&(h.ascend?(h.state="climb",h.time=0,h.duration=.42+(h.top-h.y)/5.8,h.ax=h.x,h.az=h.z,h.ay=h.y,h.bx=h.ex,h.bz=h.ez,h.by=h.top):(h.roof=h.next,h.next=null,h.state="run",h.rethink=0));return}if(h.strike>0){h.strike=Math.max(0,h.strike-P),h.moving=!1;return}if(h.wave&&h.role==="block"&&L!==F&&Ui.indexOf(L)<h.post&&Math.hypot(e.x-h.x,e.z-h.z)>12){let oe=m.get(Ui[h.post-1]),V=oe.x!==F.x,Z=rt.clamp(V?e.z-F.z:e.x-F.x,-5,5),j=F.x+(V?Math.sign(oe.x-F.x)*6:Z)-h.x,me=F.z+(V?Z:Math.sign(oe.z-F.z)*6)-h.z,ae=Math.min(1,P*6/Math.max(.001,Math.hypot(j,me)));h.x+=j*ae,h.z+=me*ae,h.y=un(F,h.z,h.x),h.heading=Math.atan2(e.x-h.x,e.z-h.z),h.moving=ae<1,h.phase+=P*8;return}if(h.rethink-=P,h.rethink<=0){let oe=Math.hypot(e.vx,e.vz),V=!e.pipe&&oe>3&&h.role!=="pursuit"&&F!==L,Z=h.role==="block"?2.35:h.role==="roof"?1.8:.75,j=h.role==="flank"?h.slot%2?17:-17:0,me=L;if(V){let ae=_(e.x+e.vx*Z-e.vz*j/oe,e.z+e.vz*Z+e.vx*j/oe);ae&&!ae.parkland&&(me=ae)}if(h.plan=me,h.next=F===L||F===me?null:B(F,me)||B(F,L),h.rethink=e.hard?.14:Math.min(.38,o.think),!h.next&&F!==L&&F!==me){if(h.wait+=o.think,h.wait>(e.story?2:4)&&w(h.x,h.z,h.y)&&Math.hypot(h.x-e.x,h.z-e.z)>38){k(h);return}}else h.wait=0}let b=h.next;F===L&&(b=h.next=null);let G=b?Math.sign(b.x-F.x):0,ie=b?Math.sign(b.z-F.z):0,J=b?F.x+G*(F.size-.22):rt.clamp(e.x,F.x-F.size+.3,F.x+F.size-.3),X=b?F.z+ie*(F.size-.22):rt.clamp(e.z,F.z-F.size+.3,F.z+F.size-.3);if(F===L&&p.difficulty>0){let oe=Math.hypot(e.x-h.x,e.z-h.z),V=Math.min(1,Math.max(0,(oe-2)/9))*(h.role==="block"?1.05:h.role==="pursuit"?.1:p.difficulty===2?.64:.32),Z=h.role==="flank"?Math.min(4,Math.max(0,oe-3)*.5)*(h.slot%2?1:-1):0,j=Math.max(1,Math.hypot(e.vx,e.vz));J=rt.clamp(e.x+V*e.vx-Z*e.vz/j,F.x-F.size+.3,F.x+F.size-.3),X=rt.clamp(e.z+V*e.vz+Z*e.vx/j,F.z-F.size+.3,F.z+F.size-.3)}if(!b&&F!==L&&h.plan===F){let oe=(F.size-2.8)/Math.max(1,Math.abs(e.x-F.x),Math.abs(e.z-F.z));J=F.x+(e.x-F.x)*oe,X=F.z+(e.z-F.z)*oe}let W=e.pipe||(e.protection>1.1?e.exit:null);if(W&&W.roof===F){let oe=(h.slot%2?1:-1)*(3.8+Math.floor(h.slot/2)*.63);J=F.x+W.u*(F.size-6)+W.w*oe,X=F.z+W.w*(F.size-6)-W.u*oe}if(F.round&&!b){let oe=Math.hypot(J-F.x,X-F.z);oe>11.85&&(J=F.x+(J-F.x)*11.85/oe,X=F.z+(X-F.z)*11.85/oe)}if(b&&(G&&Math.abs(h.z-F.z)>1.6||ie&&Math.abs(h.x-F.x)>1.6)&&(J=F.x,X=F.z),e.story&&F.open){let oe=(h.x<F.x?-1:1)*3.6;if(Math.abs(h.z-F.z)<5.7&&Math.abs(h.x-F.x)<3.2?(J=F.x+oe,X=h.z):Math.abs(h.z-F.z)>5.55&&Math.abs(J-F.x)<3.2&&Math.abs(X-F.z)<5.55&&(J=F.x+oe),b&&ie&&(J=F.x+oe,X=Math.abs(h.x-J)>1.25?h.z:F.z+ie*(F.size-.22)),b&&G){let V=F.z+(h.z<F.z?-6:6);J=Math.abs(h.z-V)>1?h.x:F.x+G*(F.size-.22),X=V}}let $=J-h.x,le=X-h.z,se=Math.hypot($,le);if(h.moving=se>.06,h.moving){h.heading=Math.atan2($,le);let oe=p.difficulty===2&&F===L&&se<11?1.065:1,Z=Math.min(Math.max(0,1-(!b&&F===L&&!W?.78:0)/se),P*h.speed*oe/se);h.x+=$*Z,h.z+=le*Z,h.phase+=P*h.speed*1.44}let Se=un(F,h.z,h.x);for(let oe of F.items)Math.abs(h.x-oe.x)<oe.w&&Math.abs(h.z-oe.z)<oe.d&&(Se=Math.max(Se,oe.h));for(let oe of F.props)Math.abs(h.x-oe.x)<oe.w&&Math.abs(h.z-oe.z)<oe.d&&oe.bottom<h.y+1.8&&(Se=Math.max(Se,oe.h));if(h.y+=rt.clamp(Se-h.y,-10*P,10*P),b&&se<.13&&(h.x-F.x)*G+(h.z-F.z)*ie>F.size-1){if(h.ax=h.x,h.az=h.z,h.ay=h.y,h.bx=b.x-G*(b.size-.22),h.bz=b.z-ie*(b.size-.22),e.story&&(G?h.bz=h.z:h.bx=h.x),h.by=un(b,h.bz,h.bx),h.ascend=h.by-h.ay>1.5,h.ascend&&(h.ex=h.bx,h.ez=h.bz,h.top=h.by,h.bx-=G*1.32,h.bz-=ie*1.32,h.by=h.ay+.8),e.story&&h.ascend&&h.top-h.ay>8){let Z=b.pipes.find(j=>j.u===-G&&j.w===-ie);Z&&(h.bx=Z.x-G*.6,h.bz=Z.z-ie*.6,h.ex=Z.x+G*1.6,h.ez=Z.z+ie*1.6)}let oe=Math.hypot(h.bx-h.ax,h.bz-h.az),V=h.wave?(h.role==="pursuit"?.72:h.role==="flank"?.82:.9)+(e.hard?.055:0):o.chance;h.fail=!(F.bridge&&b.incoming===F.bridge||F.incoming&&b.bridge===F.incoming)&&(oe>o.range||n()>V),h.time=0,h.duration=Math.max(.42,oe/h.speed),h.state="leap",p.leaps++}}function U(h,P){if(e.car||P>1.06||!e.ground||e.pipe||e.protection>0||h.state!=="run"||h.strike>0||!e.story&&h.roof!==e.checkpoint||Math.abs(h.y-e.y)>.5)return!1;let L=h.roof,F=(e.x+h.x)*.5,b=(e.z+h.z)*.5,G=e.y+.53;if(e.story&&!e.city.canTouch(h)||!e.story&&un(L,b,F)>G)return!1;for(let ie of L.props)if(ie.bottom<G&&ie.h>G&&Math.abs(F-ie.x)<ie.w&&Math.abs(b-ie.z)<ie.d)return!1;for(let ie of L.items)if(ie.h>G&&Math.abs(F-ie.x)<ie.w&&Math.abs(b-ie.z)<ie.d)return!1;return!0}function N(h){if(e.dead||!p.count||e.under)return;let P=e.pipe?.roof||_(e.x,e.z)||e.checkpoint;e.hold=0;let L=1/0,F=null;for(let b=0;b<p.count;b++){let G=f[b];if(e.city?.task.jammed&&!G.wave&&G.state==="run"&&(G.police||G.nav)){G.moving=!1,G.grip=0,G.heading+=h*.62;continue}if(G.state==="patrol"){let le=Math.hypot(G.x-e.x,G.z-e.z,G.y-e.y);if(e.city.task.skyActive&&le<(G.role==="flank"?94:74))G.state="run",G.rethink=0;else{if(le<140){let se=e.time*.68+G.slot;G.x=G.roof.x+4*Math.sin(se),G.z=G.roof.z+3*Math.cos(se),G.heading=Math.atan2(4*Math.cos(se),-3*Math.sin(se)),G.y=un(G.roof,G.z,G.x),G.phase+=h*4,G.moving=!0}continue}}if(G.roadTime>0){G.roadTime=Math.max(0,G.roadTime-h);continue}if(G.state==="fallen"){!G.wave&&(G.time+=h)>45&&w(G.x,G.z,G.y)&&k(G);continue}if(G.state==="drive"||G.state==="standby")continue;if(G.state==="wait"){G.delay-=h,G.delay<=0&&D(G,b);continue}if(G.police&&e.y>80&&G.y<32&&G.state==="run"){G.coarse=(G.coarse||0)+h,G.coarse>=.125&&(e.city.pursue(G,G.coarse,P),G.coarse=0);continue}let ie=G.wave||G.role==="roof"&&!G.police&&!G.nav;if((!e.story||ie||!e.city.pursue(G,h,P))&&R(G,h,P),G.state==="miss"||G.state==="wait"||G.state==="fallen")continue;let J=Math.hypot(G.x-e.x,G.z-e.z,G.y-e.y);if(!G.wave&&!G.police&&!G.nav&&J>150&&w(G.x,G.z,G.y)){k(G);continue}if(J<L&&(L=J,F=G),!U(G,J)){G.grip=0;continue}let X=e.x-G.x,W=e.z-G.z;if(Math.hypot(X,W)>.001&&(G.heading=Math.atan2(X,W)),e.story&&e.slope&&e.slide&&Math.abs(e.vz)>12){G.strike=.85,G.grip=0,G.moving=!1;continue}if(e.hard){if(e.down||e.rising)continue;if(++e.catches>=3){e.dead="\uC138 \uBC88\uC9F8 \uCCB4\uD3EC",e.vx=e.vz=0,t(132,36,.35);break}e.protection=1.6}if(!e.down)G.strike=.97,G.moving=!1,e.knockDown(Math.sin(G.heading),Math.cos(G.heading)),e.attacker=G;else if(e.down>.78&&!e.rising&&(G.grip+=h,G.moving=!1,G.grip>e.hold&&(e.hold=G.grip,e.attacker=G),G.grip>=.32)){e.dead=G.police?"\uACBD\uCC30\uC5D0 \uCCB4\uD3EC\uB428":"\uB118\uC5B4\uC9C4 \uB4A4 \uCD94\uACA9\uC790\uC5D0\uAC8C \uBD99\uC7A1\uD798",e.vx=e.vz=0,t(132,36,.35);break}}p.nearest=F,p.distance=L,T-=h,L<18&&T<=0&&(t(95,38,.115),T=.18+L*.018)}function I(h){if(a.count=0,a.visible=h&&p.count>0,!!a.visible){for(let P of f){let $=function(Se,oe,V,Z,j,me,ae,re=0){if(oe*=1-.27*J-.38*L,V+=Math.max(0,oe-.64)*(.36*J+.19*X),P.roadTime>0||P.state==="fallen"||P.state==="miss"){let ge=P.roadTime>0?1.56*Math.min(1,(4.2-P.roadTime)*4,P.roadTime*2):P.state==="fallen"?1.57:Math.min(1.48,P.time*2),be=oe*Math.cos(ge)-V*Math.sin(ge);V=V*Math.cos(ge)+oe*Math.sin(ge),oe=be+.26,re+=ge}c.position.set(P.x+Se*F+V*b,P.y+oe+W,P.z+V*F-Se*b),c.rotation.set(re,P.heading,0,"YXZ"),c.scale.set(Z,j,me),c.updateMatrix(),a.setMatrixAt(a.count,c.matrix),(e.story||a.count>=d)&&a.setColorAt(a.count,l.set(ae)),a.count++};if(P.state==="wait"||P.state==="drive"||P.state==="standby"||e.onScreen&&!e.onScreen(P.x,P.y+1,P.z,2.5))continue;let L=P.police&&P.exitCar?Math.max(0,1-(e.time-P.exitCar)/.46):0,F=Math.cos(P.heading),b=Math.sin(P.heading),G=P.state!=="run"&&P.state!=="patrol",ie=P.state==="fallen"?0:P.state==="miss"?Math.sin(P.time*11):G?.9:P.moving?Math.sin(P.phase):0,J=Math.min(1,(P.grip||0)*6),X=Math.min(1,(P.strike||0)*1.7),W=.06*Math.abs(ie),le=P.guard?9970486:P.police?P.role==="block"?2708104:P.role==="flank"?2323584:2585790:P.role==="roof"?13600035:P.role==="flank"?12535118:16398628,se=1581107;if(e.story&&P.state!=="miss"&&P.state!=="fallen"&&(P.x-e.x)**2+(P.y-e.y)**2+(P.z-e.z)**2>65**2){$(0,1.18,0,.52,.72,.36,le,.16),$(0,1.73,.08,.36,.39,.38,se);for(let Se of[-1,1])$(Se*.13,.47,0,.19,.91,.22,se,-.54*Se*ie),$(Se*.33,1.09,0,.15,.72,.16,le,.69*Se*ie);continue}P.wave&&(P.role==="block"?$(0,1.42,.22,.85,.28,.11,15971383,.09):P.role==="flank"?$(0,1.79,-.02,.47,.18,.45,16289335):$(0,1.24,-.27,.31,.52,.13,12400932,.1)),$(0,1.19,0,.49,.62,.3,le,.16),$(0,1.25,-.18,.34,.45,.16,se,.16),$(0,.91,0,.42,.17,.3,se),$(0,1.39,.158,.45,.22,.095,2570314,.16),$(0,1.87,.09,.38,.095,.42,se),$(0,1.81,.29,.39,.05,.17,se),$(0,1.69,.09,.34,.37,.35,le),$(0,1.67,.208,.31,.26,.16,se),$(0,1.72,.294,.29,.061,.025,P.police?8126463:16769864),$(0,1.26,.165,.34,.09,.04,16768130,.16);for(let Se of[-1,1]){$(Se*.18,1.16,.154,.085,.49,.063,4413034,.16),$(Se*.15,.924,.176,.14,.162,.09,3293777),$(Se*.19,1.65,.066,.06,.14,.116,se);let oe=ie*Se,V=-.83*oe-.17,Z=V+.35+.62*Math.max(0,-oe),j=.91-.43*Math.cos(V),me=-.43*Math.sin(V);$(Se*.13,(.91+j)/2,me/2,.19,.47,.21,se,V),$(Se*.13,j-.205*Math.cos(Z),me-.205*Math.sin(Z),.16,.42,.16,3424859,Z),$(Se*.13,j-.41*Math.cos(Z),me-.41*Math.sin(Z)+.05,.19,.13,.31,le,Z);let ae=P.state==="miss"?-2.2+.65*Se*Math.sin(P.time*14):P.state==="fallen"?-1.36+Se*.19:P.state==="climb"?-2.6+.42*oe:J?-.98:Se===1&&X?-1.96*X:oe*.92-.13,re=P.state==="fallen"?-1.53:P.state==="miss"?ae-.3:J?-.82:Se===1&&X?ae-1.09*(1-X):ae-1.09,ge=1.42-.32*Math.cos(ae),be=-.32*Math.sin(ae);$(Se*.325,(1.42+ge)/2,be/2,.165,.37,.18,le,ae),$(Se*.325,ge-.387*Math.cos(re),be-.387*Math.sin(re),.16,.15,.16,2306885,re),$(Se*.325,ge-.17*Math.cos(re),be-.17*Math.sin(re),.15,.36,.16,se,re)}}if(e.story)for(let P of[a.instanceMatrix,a.instanceColor])P.clearUpdateRanges(),P.addUpdateRange(0,a.count*P.itemSize);a.instanceMatrix.needsUpdate=!0,(e.story||a.count>d)&&(d=a.count,a.instanceColor.needsUpdate=!0)}}return C(),p}var fp=yt(()=>{bo();Ft();Bh()});function dp(i,e,t){let o=new Map,a=new Tt,c=new _t,l=new Ue;function d(u,y){let A=new Zt(a,u,y);A.frustumCulled=!1,A.count=0,i.add(A);let v=u.onBeforeCompile;return u.onBeforeCompile=function(_,T){v.call(this,_,T),_.vertexShader=_.vertexShader.replace("#include <project_vertex>",`
    vec3 offset=instanceMatrix[3].xyz-cameraPosition;
    vec3 shift=1800.*floor(offset/1800.+.5);
    vec3 closest=max(abs(offset-shift)-.5*vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z),vec3(0.));
    // At 730 m fog has already removed over 99.8% of the contrast.
    if(dot(closest,closest)>532900.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
    mvPosition.xyz-=shift;
    mvPosition=viewMatrix*mvPosition;
    gl_Position=projectionMatrix*mvPosition;`)},(_,T,E,C,S,w,D)=>{c.position.set(_,T,E),c.scale.set(C,S,w),c.updateMatrix(),A.setMatrixAt(A.count,c.matrix),A.setColorAt(A.count++,l.set(D))}}let f=new lt({map:e});wo(f,t);let p=d(f,675),m=d(new qe,2025),M=d(new lt,2700),x=731,g=()=>(x=x*16807%2147483647)/2147483647;for(let u=-7;u<=7;u++)for(let y=-7;y<=7;y++){if(!u&&!y)continue;let A=u*120,v=y*120,_=36+g()*40,T=36+g()*40,E=[];o.set(u*100+y,{x:A,z:v,w:_/2+2,d:T/2+2,pieces:E});for(let C=-1;C<=1;C++){let S=C*600+g()*90,w=250+g()*235;E.push({y:S,h:w/2+8}),p(A,S,v,_,w,T,[11917288,16771796,7838911,11258580][Math.floor(g()*4)]);let D=[16741685,5439477,16763719,6075903][Math.floor(g()*4)];for(let k of[-1,1])M(A,S+k*w*.5,v,_+2,9,T+2,4281194),m(A,S+k*(w*.5-6),v,_+2.1,2.2,T+2.1,D),M(A+k*(_/2-.9),S,v,3,w,3,9675438);m(A,S,v,_+1,1,T+1,D)}}return(u,y,A,v=0)=>{let _=Yn(u,1800),T=Yn(A,1800),E=o.get(Math.round(_/120)*100+Math.round(T/120));if(!(!E||Math.abs(_-E.x)>=E.w+v||Math.abs(T-E.z)>=E.d+v)){for(let C of E.pieces)if(Math.abs(Yn(y-C.y,1800))<C.h)return E}}}function V_(){let i=document.createElement("canvas");i.width=2048,i.height=256;let e=i.getContext("2d"),t=347,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<65;r++){let o=n()*2048,a=n()*102+12,c=e.createRadialGradient(o,a,0,o,a,86);c.addColorStop(0,"#fff5df68"),c.addColorStop(1,"#ffffff00"),e.save(),e.translate(0,a*.87),e.scale(1,.13),e.fillStyle=c,e.fillRect(o-86,a-86,172,172),e.restore()}for(let r=0;r<2;r++)for(let o=0;o<2048;){let a=6+Math.floor(n()*18),c=12+Math.floor(n()*48)+(n()<.12?35:0),l=205+r*22-c;e.fillStyle=r?"#445d80ae":"#647a995c",e.fillRect(o,l,a,256-l),n()<.55&&(e.fillRect(o+2,l-4,a-5,4),e.fillRect(o+3,l-14,1,11)),e.fillStyle="#ffda9956",e.fillRect(o,l,2,c);for(let d=l+4;d<216;d+=4)e.fillStyle=n()>.82?"#ffe8ab85":"#24395a38",e.fillRect(o+3,d,a-5,1);o+=a+Math.floor(n()*4)}let s=new $t(i);return s.wrapS=si,s.colorSpace=wt,s}function pp(i,e,t,n){let s=new tt(new Ri(1550,32,16),new nn({side:jt,depthWrite:!1,uniforms:{solar:{value:0},night:e,midnight:{value:0},panorama:{value:V_()},parkSky:{value:0},horizon:{value:new Ue},zenith:{value:new Ue}},vertexShader:`varying vec3 dir;
  void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform vec3 horizon,zenith;uniform float night,parkSky,midnight,solar;uniform sampler2D panorama;
   void main(){
    vec3 d=normalize(dir);float height=smoothstep(-.14,.85,d.y);
    vec3 col=mix(horizon,zenith,height);
    float disk=distance(d,normalize(vec3(.78,solar,-.5)));
    float stripe=sin(d.x*17.+d.z*5.+d.y*91.)*.28+sin(d.z*13.-d.y*134.)*.16+sin(d.y*247.+d.x*12.)*.11;
    col=mix(col,vec3(1.,.79,.65),.36*(1.-night)*smoothstep(.18,.52,stripe)*smoothstep(-.01,.17,d.y)*(1.-smoothstep(.26,.63,d.y)));
    col+=vec3(1.,.46,.12)*exp(-disk*4.)*.54*(1.-night);
    col+=(1.-night)*vec3(1.,.9,.75)*(1.-smoothstep(.038,.043,disk)+.32*exp(-8.*disk));
    vec3 grid=floor(d*320.);
    col+=night*height*step(.998,fract(sin(dot(grid,vec3(31.1,17.7,59.3)))*43758.54))*.8;
    if(parkSky>0. && d.y>-.17){
     vec4 skyline=texture2D(panorama,vec2(atan(d.x,d.z)*.159155+.5,clamp(.23+d.y*1.6,0.,1.)));
     col=mix(col,skyline.rgb*mix(1.,.14,night),skyline.a*parkSky*smoothstep(-.17,-.055,d.y));
    }
    if(midnight>.001){
     float moon=distance(d,normalize(vec3(.38,.28,-.93)));
     col+=midnight*vec3(.35,.55,1.)*(.22*exp(-moon*9.)+.55*(1.-smoothstep(.044,.046,moon)));
     vec3 a=d*162.,b=floor(a);
     float n=fract(sin(dot(b,vec3(57.5,29.3,83.1)))*14751.);
     float pin=1.-smoothstep(.025,.34,length(fract(a)-.5));
     col+=midnight*smoothstep(.04,.22,d.y)*step(.954,n)*pin*vec3(.77,.86,1.);
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`}));s.renderOrder=100,i.add(s);let r=new Float32Array(2500*3);for(let u=0;u<r.length;u++)r[u]=Math.random()*54-27;let o=new Pt;o.setAttribute("position",new Gt(r,3));let a=new jr(o,new nn({transparent:!0,depthWrite:!1,uniforms:{amount:{value:1},clock:{value:0},rain:{value:0},drift:{value:new Y}},vertexShader:`uniform float clock,rain;uniform vec3 drift;varying float fade;
  void main(){
   vec3 p=position+vec3(clock*2.+sin(clock+position.z),-clock*mix(3.,25.,rain),0.)-drift;
   p=mod(p+27.,54.)-27.;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(mix(58.,170.,rain)/max(1.,-mv.z),2.,mix(9.,23.,rain));
   fade=smoothstep(.5,3.,-mv.z)*(1.-smoothstep(16.,27.,length(p)));
  }`,fragmentShader:`uniform float rain,amount;varying float fade;
  void main(){vec2 q=gl_PointCoord-.5;q.x+=rain*q.y*.17;q.x*=1.+rain*6.;
   gl_FragColor=vec4(.89,.95,1.,fade*amount*(1.-smoothstep(.22,.5,length(q)))*mix(.95,.65,rain));}`}));a.frustumCulled=!1,i.add(a);let c=0;function l(u,y,A=!1){c=u,u=u===5?0:u,a.material.uniforms.amount.value=1,e.value=+(u===1||u===4),s.material.uniforms.midnight.value=+(u===4);let[v,_,T,E]=[[11852010,3767226,1,.00185],[1517379,132633,.15,.0023],[7374745,3556700,.5,.0034],[14214383,10402001,.88,.0038],[527137,66059,.063,.0031]][u];s.material.uniforms.parkSky.value=A?u===4?.69:u>1?.4:1:0,A&&u===0&&(v=16768449,_=4819906),i.fog.color.set(v),i.fog.density=Math.max(E,y?.0035:0),s.material.uniforms.horizon.value.set(v),s.material.uniforms.zenith.value.set(_),n.intensity=1.67*T,t.intensity=2.25*T,t.color.set(u===4?8549631:A&&u===0?16764831:u===1?9418495:u===0?16768171:13822719),a.visible=u===2||u===3,a.material.uniforms.rain.value=+(u===2)}function d(u,y,A){s.position.copy(u.position),a.position.copy(u.position),a.material.uniforms.clock.value=y,a.material.uniforms.drift.value.copy(A)}let f=new Ue,p=s.material.uniforms,m=a.material.uniforms,M=new ar(new Pt().setFromPoints(Array.from({length:19},(u,y)=>new Y(y*1.4+Math.random()*8,120-6*y,-100))),new ji({color:15465215,fog:!1}));M.visible=!1,i.add(M);let x={hour:16,rain:0,flash:0,label:"",set:l,update:d,cycle:g};function g(u,y,A,v,_){let T=c===5,E=T?(16+u/7.5)%24:c===4?0:c===1?22:14;x.hour=E,p.solar.value=T?.035+.64*Math.max(0,Math.cos((E-12)*Math.PI/12)):.48;let C=u%180,S=Math.floor(u/180),w=rt.smoothstep,D=(L,F)=>w(C,L,L+6)*(1-w(C,F-7,F)),k=S%2===1,B=T?D(17+5*Math.sin(S),79)+D(107+8*Math.cos(S),143):+(c===2||c===3),R=T?C>90&&k:c===3,U=x.rain=R?0:B,N=T?1-w(Math.abs(E-12),4,8):0,I=T?1-Math.abs(2*N-1):0,h=u%13.75,P=U*(Math.exp(-h*12)+.47*Math.exp(-Math.abs(h-.21)*29));if(x.flash=P,T){e.value=1-N,p.midnight.value=e.value*(1-B*.64),p.parkSky.value=y?.81-.35*B:0;let L=N*(1-B*.5),F=(b,G,ie,J,X)=>b.setHex(J).lerp(f.setHex(G),N).lerp(f.setHex(ie),I*.84).lerp(f.setHex(X).multiplyScalar(.05+.95*N),B*.72);F(p.horizon.value,12378623,16749915,1053996,9348780),F(p.zenith.value,4362189,5725847,264224,3491160),F(t.color,16770498,16749929,8823807,12507117),i.fog.density=y?(A?.009:.0065)+B*.0035:.002+B*.0019,n.intensity=.39+1.35*L,t.intensity=.35+1.97*L,m.rain.value=+!R}else c===2&&(p.horizon.value.setHex(7374745),n.intensity=.83);(T||c===2)&&(p.horizon.value.addScalar(P*.61),n.intensity+=P*2.8,i.fog.color.copy(p.horizon.value)),_&&(p.parkSky.value=0),M.visible=P>.22&&!v,M.position.copy(s.position),m.amount.value=B,a.visible=!v&&B>.002,x.label=String(Math.floor(E)).padStart(2,"0")+":"+String(Math.floor(E%1*60)).padStart(2,"0")+"  "+(B>.12?R?"\uB208":"\uB1CC\uC6B0":e.value>.6?"\uC57C\uAC04":"\uB9D1\uC74C")}return x}var Yn,mp=yt(()=>{Ft();ql();Yn=(i,e)=>i-e*Math.floor(i/e+.5)});var iy={};function bp(i){let e=ze("startup");e.hidden=!1,ze("startupText").textContent=(0,gn.tr)(i),e.querySelector("a").hidden=!1,ze("ui").inert=!0}function G_(){try{return new Gl({canvas:nu,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{throw bp("WebGL 2\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."),new Error("WebGL 2 unavailable")}}function q_([i,e,t]){let n=new dt;n.position.set(e,i,t),sc.add(n);function s(r,o,a,c=2*Math.PI,l=0){let d=new tt(new Ii(r,o,6,64,c),new qe({color:a}));d.rotation.x=-Math.PI/2,d.rotation.z=l,n.add(d)}s(9,.64,16733715),s(8.34,.14,16775627);for(let r=0;r<4;r++)s(9,.68,16777185,.23,r*Math.PI/2-.115);return n}function Oi(){return Po||au}function ls(){Bs=!0,je.aspect=innerWidth/innerHeight,je.updateProjectionMatrix();let i=br?Oi()?48e4:zo?81e4:1024e3:21e5,e=Math.min(devicePixelRatio,br?1:1.4,Math.sqrt(i/(innerWidth*innerHeight)));Io.setDrawingBufferSize(innerWidth,innerHeight,e*(br?1:zs))}function Y_(){if(Ct){Ct.resume();return}if(!window.AudioContext)return;try{Ct=new AudioContext}catch{return}let i=Ct.createBuffer(1,Ct.sampleRate*4,Ct.sampleRate),e=i.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;Jh=cp(Ct,i);let t=Ct.createBufferSource();t.buffer=i,t.loop=!0,Kh=Ct.createBiquadFilter(),Sr=Ct.createGain(),Sr.gain.value=0,t.connect(Kh).connect(Sr).connect(Ct.destination),t.start(),Eo=Ct.createOscillator(),Eo.type="triangle",Ql=Ct.createGain(),Ql.gain.value=0,Eo.connect(Ql).connect(Ct.destination),Eo.start()}function En(i,e,t=.22){if(!Ct||ki)return;let n=Ct.createOscillator(),s=Ct.createGain(),r=Ct.currentTime;n.frequency.value=i,n.frequency.exponentialRampToValueAtTime(e,r+t),s.gain.value=.105,s.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(s).connect(Ct.destination),n.start(),n.stop(r+t)}function ac(i=!1){ec=Ls==="hard",ne.normal=Ut||Ls==="normal",ne.hard=ec&&!Ut,ne.realistic=Bi&&!Ut,Ot.ops.drain.setRealistic(Bi&&!Ut);for(let e of Ap)e.color.set(Bi?11773845:16777215);document.body.toggleAttribute("data-quiet",!yi&&!Ut),document.body.toggleAttribute("data-hard",ne.hard),document.body.toggleAttribute("data-tutorial",Ut);for(let[e,t]of Object.entries({easy:Ls==="easy",normal:Ls==="normal",hard:ec,hints:yi,real:Bi}))ze(e).setAttribute("aria-pressed",String(t));if(ze("hints").textContent=(0,gn.tr)("\uD0A4 \uD78C\uD2B8 "+(yi?"ON":"OFF")),ze("real").textContent="Realistic "+(Bi?"ON":"OFF"),i)try{localStorage.freefallOptions=JSON.stringify({rank:Ls,hints:yi,real:Bi})}catch{}Cr(!1),Bs=!0}function fu(i){Vi=i,mn={},document.body.toggleAttribute("data-photo",i)}function Cr(i=!0){let e=!Ut&&dn?Kn:0,t=ec?2:Fs;if((Tr.chase.count!==e||Tr.chase.difficulty!==t)&&Tr.chase.configure(e,t),zo!==Nn.count>7&&(zo=Nn.count>7,br&&ls()),ze("toggle").textContent=(0,gn.tr)(dn?"\uCD94\uACA9\uC790 \uCF1C\uC9D0":"\uCD94\uACA9\uC790 \uAEBC\uC9D0"),ze("toggle").classList.toggle("selected",dn),ze("toggle").setAttribute("aria-pressed",String(dn)),ze("count").textContent=(0,gn.tr)((dn?Kn:0)+"\uBA85"),ze("less").disabled=!dn||Kn<=1,ze("more").disabled=!dn||Kn>=12,Rp.forEach((n,s)=>{n.disabled=!dn,n.classList.toggle("selected",s===Fs),n.setAttribute("aria-pressed",String(s===Fs))}),i)try{localStorage.parkChase=JSON.stringify({enabled:dn,count:Kn,difficulty:Fs})}catch{}Bs=!0}function K_(){let i=ne.pipe,e=Qe&&!Ut&&(Ke||dn)&&!!i;if(ze("lookout").classList.toggle("open",e),!e)return;let t=i.roof,n=13/t.size,s=0;for(let r of Nn.actors){if(r.state==="wait"||r.state==="standby"||r.state==="drive"||r.state==="miss"||r.police||r.roof!==t&&!(r.state==="leap"&&r.next===t))continue;let o=(r.x-t.x)*n,a=(r.z-t.z)*n,c=Wh[s++];c.setAttribute("cx",Jn(o*i.w-a*i.u,-13,13)),c.setAttribute("cy",Jn(o*i.u+a*i.w,-13,13))}for(let r=0;r<Wh.length;r++)Wh[r].style.display=r<s?"":"none";Fi("warning",s?"\uC704\uC5D0 "+s+"\uBA85 \xB7 \uC9C4\uC785 \uC2DC 2.5\uCD08 \uBCF4\uD638":"\uC625\uC0C1\uC5D0 \uC801 \uC5C6\uC74C")}function Ro(i,e,t){Ar=!1,Qh=Math.atan2(Math.sin(i-Rt),Math.cos(i-Rt)),as=t,Ip=e}function Uo(i){pn=i,Bs=!0,ss.set(i,Bt,Qe),Qe&&(xn.fog.density=Oi()?.011:pn===4?.006:.0076),Lo.forEach((e,t)=>e.classList.toggle("selected",t===i)),ze("weatherNow").textContent=Lo[i].textContent+"\u3000T"}function lc(i){Ds=+i,Ut=Ds===4,Ke=Ds===3||Ut,Qe=Ds===2||Ke||Ut,Bt=Ds===1,ne=Ke?Gi:Tr.runner,hu=Ke?Z_:Tr.scenery,Nn=Ke?oc:Tr.chase,ac(),document.body.toggleAttribute("data-story",Ke);let e=Ot.task.saved;ze("label").textContent=(0,gn.tr)(Ut?"\uC5F0\uC2B5 \uC2DC\uC791 \u2197":Ke?e&&e.stage<Ot.task.steps.length?"\uACC4\uC18D\uD558\uAE30 \u2197":"\uC784\uBB34 \uC2DC\uC791 \u2197":"\uB6F0\uC5B4\uB0B4\uB9AC\uAE30 \u2198"),ze("fresh").hidden=Ut||!Ke||!e,ze("fresh").textContent=(0,gn.tr)("\uCC98\uC74C\uBD80\uD130"),ze("heading").textContent=Ut?"TRAINING":Ke?"LOCKDOWN":"FREEFALL",zo=Nn.count>7,document.body.toggleAttribute("data-park",Qe),Qe!==br&&(br=Qe,zs=1,ci=Ao=Co=0,ls()),Pp.forEach((t,n)=>t.classList.toggle("selected",n===Ds)),ze("tag").textContent=Ke?"":Qe?"03   /   ROOFTOP   +1,200 M":Bt?"02   /   ENDLESS   \u221E":"01   /   SKYLINE   +1,200 M",ze("desc").textContent="",Uo(pn)}function Dp(){if(!(document.pointerLockElement||et!=="play"))try{document.body.requestPointerLock()?.catch(()=>hi("\uB9C8\uC6B0\uC2A4\uB97C \uB4DC\uB798\uADF8\uD574 \uB458\uB7EC\uBCF4\uC138\uC694"))}catch{}}function du(){ze("home").removeAttribute("data-paused"),et="play",document.body.className="live",jh=performance.now(),Y_(),Dp()}function zp(){Gi.training=null,document.body.removeAttribute("data-flight"),xi.reset(),fu(!1),pt=mt=Mt=fn=Qt=_i=Er=it=nc=lu=Ns=os=cu=It=Rt=Jt=wr=rc=0,rn=-1.51,ht=1200,Zn=!1,mn={},No=Fo=!1,ze("impact").style.opacity=0}function cc(){if(zp(),Qe&&(ne.reset(),Nn.reset(),as=0,Ar=!Ke,rn=Ke?-.19:-1.08,Ke&&(Ot.reset(),Ut||Ot.task.restore(),pt=ne.x,ht=ne.y,mt=ne.z,!Ut))){let i=Ot.task.guide(Ot.task.target());Rt=Math.atan2(pt-i.x,mt-i.z)}Ut&&(uu.start(),{x:pt,y:ht,z:mt}=ne),du(),En(340,60,.65)}function Do(i,e,t,n){Bs=!0,ze("home").toggleAttribute("data-paused",et==="pause"),document.body.className="",ze("tag").textContent=i,ze("heading").textContent=e,ze("desc").innerHTML=(0,gn.tr)(t),ze("label").textContent=(0,gn.tr)(n),mn={},No=!1,document.exitPointerLock?.()}function hc(){fu(!1),et==="play"?(et="pause",Do(Qe?"ROOFTOP   /   "+ne.visited.size+" ROOFS":Bt?"ENDLESS   /   "+Math.floor(rc)+" M":"SKYLINE   /   "+Math.ceil(ht)+" M","PAUSED","","\uACC4\uC18D\uD558\uAE30 \u25B6")):et==="pause"&&du()}function Lp(){et==="pause"?du():et!=="landing"&&cc()}function hi(i){!yi&&!Ut&&/(?:[QZBE]|Shift|Space)(?:\s|$|로|를)/i.test(i)||(ze("flash").textContent=(0,gn.tr)(i),cu=it+1.1)}function Zl(i){if(Bt)It===i&&(i=0);else{if(i!==1||Zn)return;if(ht>200){hi("\uACE0\uB3C4 200m\uBD80\uD130 \uD3BC\uCE60 \uC218 \uC788\uC2B5\uB2C8\uB2E4");return}}It=i,Zn=It===1||It===2,lu=it,Fo=It>=2&&rn<-.9,En(It===3?100:230,It===3?520:55,.5),hi(Ep[It])}function Xh(i){wr=i,ht=i,Jt=0,et="landing",document.body.className="live landing",document.exitPointerLock?.(),mn={},En(Mt<10?125:85,28,Mt<10?.25:.8)}function $_(){if(et="end",Qe){if(Ke){Do("LOCKDOWN    /    "+Ot.task.stage+" GOALS","RETRY",ne.dead,"\uC774\uC5B4\uD558\uAE30 \u2197");return}Do("ROOFTOP   /   "+it.toFixed(1)+" S","GAME OVER",ne.dead+(ne.dead.includes("\uCCB4\uD3EC")?"":" \xB7 \uC0AC\uB9DD")+"<br>\uBC29\uBB38 \uC625\uC0C1 "+ne.visited.size+"\uAC1C\u3000\xB7\u3000\uB4F1\uBC18 "+ne.climbs+"\uD68C\u3000\xB7\u3000\uC0DD\uC874 "+it.toFixed(1)+"\uCD08","\uB2E4\uC2DC \uB3C4\uC804 \u21BB"),En(114,38,.62);return}let i=Mt<10,e=Math.round(Math.hypot(pt,mt)),t=Er*100+(i?Math.max(0,300-e*12):0),n=t;try{n=Math.max(t,Number(localStorage.skybest)||0),localStorage.skybest=n}catch{}Do("SCORE  "+t+"    /    BEST  "+n,i?"LANDED":"RETRY",(i?wr?"\uC625\uC0C1\uC5D0 \uC548\uC804\uD558\uAC8C \uCC29\uB959\uD588\uC2B5\uB2C8\uB2E4.":e<=21?"\uCC29\uB959 \uC9C0\uC810 \uB3C4\uCC29 \xB7 \uC911\uC2EC\uC5D0\uC11C "+e+"m":"\uCC29\uB959 \uC9C0\uC810 \uBC16 \xB7 \uC911\uC2EC\uC5D0\uC11C "+e+"m":"\uCDA9\uACA9\uC73C\uB85C \uC911\uC0C1 \xB7 200m\uC5D0\uC11C E\uB97C \uB204\uB974\uC138\uC694.")+"<br>\uB9C1 "+Er+" / 9 &nbsp; \xB7 &nbsp; \uCD5C\uACE0 "+Math.round(nc*3.6)+" km/h &nbsp; \xB7 &nbsp; "+it.toFixed(1)+"\uCD08","\uB2E4\uC2DC \uB6F0\uAE30 \u21BB"),En(i?520:120,i?1040:35,.7)}function j_(i){let e=Mt<10,t=Jt;Jt+=i,e||(t<.48&&Jt>=.48&&En(85,33,.35),ze("impact").style.opacity=.74+.2*Math.cos(Jt*8)),Jt>(e?1.65:2.65)&&$_()}function Q_(i){it+=i,Fo&&(rn+=(-.32-rn)*i*5);let e=To("KeyD","ArrowRight")-To("KeyA","ArrowLeft"),t=To("KeyS","ArrowDown")-To("KeyW","ArrowUp"),n=To("ShiftLeft","ShiftRight");if(Qe){let g=ne.pipe,u=ne.kick;if(ne.step(i,e,t,n,mn,Rt),Ut&&(uu.update(i,mn),!Ut))return;if(Ke&&ne.car&&(Rt=ne.car.angle,rn=-.08,as=0),Ar&&(rn=-1.08+.79*Math.min(1,it/1.65)**2),ne.pipe&&!g?Ro(Math.atan2(ne.pipe.u,ne.pipe.w),.16,.32):ne.kick>u?Ro(Math.atan2(-ne.kx,-ne.kz),-.27,.34):g&&!ne.pipe&&Ro(Rt,-.29,.22),as>0){let v=Math.min(1,i/as);Rt+=Qh*v,Qh*=1-v,rn+=(Ip-rn)*v,as-=i}({x:pt,y:ht,z:mt,v:Mt,vx:fn,vz:Qt}=ne);let y=ne.down,A=ne.hold;if(Ke&&!ne.dead&&(Ot.step(i),Ot.task.done)){et="flight",document.body.setAttribute("data-flight",""),mn={},xi.start(je);return}if(!Ut&&!ne.dead&&!ne.under&&Nn.step(i),!y&&ne.down||!A&&ne.hold){let v=ne.attacker;Ro(Math.atan2(pt-v.x,mt-v.z),ne.hold?.27:-.12,.16)}ne.dead&&(Mt=Math.max(Mt,15),Xh(ht));return}let s=!It&&mn.Space?1:0,r=!s&&!It&&n?1:0;Ns+=(s-Ns)*i*7,os+=(r-os)*i*5;let o=Bt?100+55*os-58*Ns:55+27*os-22*Ns,a=n&&(Bt||ht>28)?24:7;It===3?Mt+=i*Jn((n*80-(mn.Space?80:0)-Mt)*4,-95,95):It===2?Mt+=i*Jn(((n?14:3.5)-Mt)*2,-42,42):Zn?Mt+=i*Jn((a-Mt)*2.6,-47,47):Mt+=i*(Bt?22+12*os:9.81)*(1-Mt*Math.abs(Mt)/(o*o)),nc=Math.max(nc,Mt);let c=It===3?112:It===2?54:Zn?Bt?25:15:Bt?65:29-5*os;It===2&&(t=-.84+t*.54,e*=.79),c/=Math.max(1,Math.hypot(e,t));let l=Math.cos(Rt),d=Math.sin(Rt),f=It===2?1.6:3.8;fn+=((e*l+t*d)*c-fn)*i*f,Qt+=((t*l-e*d)*c-Qt)*i*f;let p=pt,m=mt,M=ht;if(pt+=fn*i,mt+=(it<.8?Math.min(Qt,0):Qt)*i-Math.max(0,1-it/1.6)*i*6,ht-=Mt*i,rc+=Math.max(0,Mt*i),Bt){let g=kh(pt,ht,mt,15);if(g){let A=Yn(pt,1800)-g.x,v=Yn(mt,1800)-g.z,_=Math.abs(A)-g.w,T=Math.abs(v)-g.d,E=Jn((15-Math.max(_,T))/12,0,1);_>T?(pt+=Math.sign(A)*E*i*12,fn*A<0&&(fn*=1-E*i*14,Qt+=(Math.sign(v)||1)*E*i*135)):(mt+=Math.sign(v)*E*i*12,Qt*v<0&&(Qt*=1-E*i*14,fn+=(Math.sign(A)||1)*E*i*135))}let u=kh(pt,ht,mt),y=u||kh(pt,ht-Math.sign(Mt)*80,mt);if(y){let A=Yn(pt,1800)-y.x,v=Yn(mt,1800)-y.z,_=y.w-Math.abs(A),T=y.d-Math.abs(v),E=u?1/0:i*120;_<T?(pt+=(Math.sign(A)||1)*Math.min(_+.001,E),fn=0):(mt+=(Math.sign(v)||1)*Math.min(T+.001,E),Qt=0)}return}pt=Jn(pt,-834,834),mt=Jn(mt,-834,834);let x=W_.get(Math.round(pt/80)*100+Math.round(mt/80));if(x&&Math.abs(pt-x.x)<x.w&&Math.abs(mt-x.z)<x.d){let g=x.h;if(Math.abs(pt-x.x)<8&&Math.abs(mt-x.z)<12&&(g+=5.5),ht<=g){if(M>=g){Xh(g);return}Math.abs(p-x.x)>=x.w?(pt=p,fn=0):Math.abs(m-x.z)>=x.d?(mt=m,Qt=0):(pt=p,mt=m,fn=Qt=0)}}if(_i<9&&ht<=tc[_i][0]){let[,g,u]=tc[_i];Math.hypot(pt-g,mt-u)<=8.35?(Er++,hi("\uD1B5\uACFC  +100"),En(600+Er*40,1250)):(hi("\uB9C1\uC744 \uB193\uCCE4\uC2B5\uB2C8\uB2E4"),En(170,100)),wp[_i++].visible=!1}ht<=0&&Xh(0)}function Fi(i,e){e=(0,gn.tr)(e);let t=ze(i);t.textContent!==e&&(t.textContent=e)}function ty(i,e,t,n=2.2){return Yh.radius=n,Yh.center.set(i,e+1,t),eu.intersectsSphere(Yh)}function ny(){let i=et==="menu",e=Ns*Math.sin(12*it),t=Zn?Math.exp(-2*(it-lu)):0,n=Bt&&!i,s=et==="landing"||et==="end",r=Mt<10,o=Math.hypot(Mt,fn,Qt);if(Bo.visible=Qe&&!Ke,$n.visible=Ke,sc.visible=!n&&!Qe,su.visible=n,ss.cycle(i?Ke&&pn===5?11+Math.sin(rs*.15)*1.7:rs:it,Qe,Oi(),Ke&&!!ne.inside,Ke),Ke){let x=rt.smoothstep(ne.y,28,142),g=pn===5?xn.fog.density:Oi()?.011:pn===4?.006:.0076;xn.fog.density=g*(1-x*.47),Ot.hour=ss.hour,i&&(ne.time=rs,Ot.step(0))}if(Jh&&Jh((Qe||ss.rain>.01)&&et==="play"&&!Vi&&!ki,it,ne,Nn,Rt,ss.rain,Ke&&ne.inside,Qe),H_.visible=i||it<.78,_p.set(pt,ht,mt),n?je.position.set(Yn(pt,1800),Yn(ht,1800),Yn(mt,1800)):je.position.set(pt,ht+1.6*(1-Math.min(1,Math.max(0,ht-wr)/8)),mt),Qe&&i)Ke?je.position.set(-81,54,59):je.position.set(11,1231,22),je.rotation.set((Ke?-.32:-.61)+.015*Math.sin(rs),Ke?-1.06:-.23,0,"YXZ");else if(i)je.position.set(0,1200,-.85),je.rotation.set(-1.04+.012*Math.sin(rs*.65),.22,.08,"XYZ");else{je.position.z-=.85*Math.exp(-it*2);let x=rn+.47*Math.exp(-it*2)+.27*t+.017*Math.sin(it*3)+e*.046+Qt*.002,g=.08*Math.exp(-it*3)-(fn*Math.cos(Rt)-Qt*Math.sin(Rt))*.005+e*.065+.008*Math.sin(it*5);if(Qe){let u=ne.ground?Math.min(1,o/10):0;je.position.set(pt,ht+1.65-ne.dip-.82*ne.crouch+u*Math.sin(ne.bob)*.057,mt),x=rn-.19*ne.crouch-.12*Math.sin(ne.grab*Math.PI)-.15*ne.dip+.007*u*Math.cos(ne.bob),g=-.14*ne.crouch+ne.shock*ne.side*Math.sin(ne.bump*9.52)+.012*u*Math.sin(ne.bob*.5)-(fn*Math.cos(Rt)-Qt*Math.sin(Rt))*.003}if(Qe&&ne.roll){let u=1-ne.roll/.68;x-=Math.PI*2*u*u*(3-2*u),g+=.29*Math.sin(u*Math.PI)}if(Qe&&ne.down){let u=ne.down,y=rt.smoothstep(u,0,.39)*(1-rt.smoothstep(ne.rising,0,.32));je.position.y=ht+1.64-1.18*y+.14*Math.sin(22*u)*Math.exp(-4*u),x+=.32*y+.29*Math.sin(21*u)*Math.exp(-5*u),g+=ne.side*(1.07*y+.49*Math.sin(u*13)*Math.exp(-2.9*u))}if(Qe&&!s&&(ze("impact").style.opacity=ne.down?.19+.53*Math.exp(-ne.down*5)+ne.hold:0),s&&Qe&&ne.hold)je.position.y=ht+.45,g+=.09*Math.sin(23*Jt)*Math.exp(-3*Jt);else if(s&&Qe&&ne.landedFatal){let u=Jt,y=Math.exp(-5*u),A=1-Math.exp(-3.5*u);je.position.set(pt,wr+.38+1.22*Math.exp(-13*u)+.52*Math.abs(Math.sin(9*u))*Math.exp(-2.8*u),mt),x=x*(1-A)-.2*A+.48*Math.sin(24*u)*y,g+=1.39*A+.36*Math.sin(32*u)*y}else if(s&&Qe&&ne.dead==="\uCD94\uB77D")je.position.set(pt,ht-Math.min(110,Jt*36),mt),x=-1.35+(x+1.35)*Math.exp(-3*Jt),g+=Jt*1.5;else if(s){let u=Jt,y=1-Math.exp(-4*u),A=Math.sin(10*u)*Math.exp(-3*u);je.position.y=wr+(r?1.6-1.05*A:.48+1.12*Math.exp(-10*u)+.75*Math.abs(Math.sin(8*u))*Math.exp(-2*u));let v=(r?.15:.38)*y;je.position.x+=fn*v-Math.sin(Rt)*y*(r?1:4),je.position.z+=Qt*v-Math.cos(Rt)*y*(r?1:4),x=x*(1-y)-.18*y+(r?-.49:1.35)*A,g=r?.12*A:7.66*(1-Math.exp(-2.5*u))+.23*A}Ke&&ne.car?(je.position.y=1.39,x=-.066,g=0):Ke&&ne.under?(je.position.y=-5.43-(ne.hidden?.63:0),Ot.ops.drain.draw(Rt,rn)):Ke&&ne.crash&&(g+=ne.crash*.32*Math.sin(it*40),x+=ne.crash*.23*Math.sin(it*31)),je.rotation.set(x,Rt,g,"YXZ")}Ke&&xi.view(je,ne,i),ss.update(je,i?rs:it,i?je.position:_p);let a=i?74:74+(Bt?Math.min(34,o*.245):Math.min(88,o)*.29)*(s?Math.exp(-4*Jt):1)+e*.9;if(je.fov=xi.playing?xi.fov:a,je.updateProjectionMatrix(),je.updateMatrixWorld(),Qe&&(eu.setFromProjectionMatrix(ey.multiplyMatrices(je.projectionMatrix,je.matrixWorldInverse)),ne.onScreen=ty),Ke&&(ne.under||J_(eu,je.position),Ot.draw(tu,Oi(),Rt,i)),Qe&&!ne.under&&(ne.update(Oi()),hu(i?rs:it,Oi()||zo,Os.value>.65),Nn.draw(!i)),Qe&&ne.pipe&&Gh.copy(je.quaternion).invert(),ou.forEach((x,g)=>{let u=g*2-1,y=je.aspect*Math.tan(a*Math.PI/360),A=Math.tan(a*Math.PI/360);x.visible=!i&&!Vi&&!ne.car&&!xi.playing;let v=s?-.68*Math.min(Jt,1)+.22*Math.sin(Jt*9):It===2?.33:Zn?.23:It===3?.1:0;if(x.position.set(u*(y*.49+.045*Math.sin(4*it+g)+.09*e),A*(-.36+.1*Math.sin(it*5+g)+.19*e+v-.14*os),-.68),x.rotation.set(-.35+e*.4,u*.25,u*(.29+.12*Math.sin(4*it)+e*.64)),Qe&&!i){let E=Math.sin(ne.bob*.5)*u;if(ne.canopy)x.position.set(u*y*.34,A*.01,-.63),x.rotation.set(-.06,u*.51,u*.26);else if(ne.pipe)x.rotation.z=u*.4;else if(ne.down||ne.roll){let C=ne.down?1:Math.sin(Math.PI*ne.roll/.68);x.position.set(u*y*(.36-.14*C),A*(-.49+.31*C),-.65),x.rotation.set(-.95*C,u*.28,u*(.6+.72*C))}else if(ne.ground||ne.vault){let C=Math.sin(ne.vault/.32*Math.PI);x.position.set(u*y*(.38-.11*C),A*(-.52+.065*E+.22*C+.1*ne.crouch),-.71+.1*E),x.rotation.z=u*(.58+.72*ne.crouch)}}let _=x.userData,T=Qe?ne.pipe?ne.grab*.94:ne.canopy?.95:ne.down||ne.roll?.7:ne.vault?.07:ne.ground?ne.sprint?.77:.39:.09:Zn?.93:.12;if(!_.pos||i)_.pos=x.position.clone(),_.rot=x.quaternion.clone(),_.curl=T;else{let E=1-Math.exp(-tu*16);_.pos.lerp(x.position,E),_.rot.slerp(x.quaternion,E),_.curl+=(T-_.curl)*E,x.position.copy(_.pos),x.quaternion.copy(_.rot)}if(Qe&&ne.pipe){let E=ne.pipe,C=rt.smoothstep(ne.grab,g*.15,.8+g*.15)*(1-rt.smoothstep(ne.mantle,.05,.62)),S=(ne.handCycle||0)*Math.PI*2+g*Math.PI,w=.5+.5*Math.cos(S),D=.195*Math.sin(S),k=Math.min(ne.y+1.59,E.h+.63)+D,B=.154+.048*w;Vh.set(E.x+E.u*B+u*E.w*.15,k,E.z+E.w*B-u*E.u*.15),Vh.sub(je.position).applyQuaternion(Gh),xp.setFromEuler(X_.set(-.16+D*.47,Math.atan2(E.u,E.w)+u*(.73-.1*w),u*.22,"YXZ")).premultiply(Gh),x.position.lerp(Vh,C),x.quaternion.slerp(xp,C)}x.visible&&_.pose(_.curl),Hh[g].visible=!Vi&&!i&&(Qe?ne.canopy:Zn&&(!s||Jt<.16)),Hh[g].position.copy(x.position),Hh[g].rotation.z=It===2?-u*.38:0}),Un.scale.y=jl.scale.y=Bt?1+Math.max(0,Mt-60)*.009:1,Un.visible=!i&&!s&&Mt>15,Un.material.opacity=Math.min(.42,(Mt-15)*.006),Un.position.set(je.position.x,je.position.y+(-50+Yn((1200-ht)/Un.scale.y-50,100))*Un.scale.y,je.position.z),jl.visible=Un.visible,jl.position.set(Un.position.x,Un.position.y-100*Un.scale.y,Un.position.z),wp.forEach((x,g)=>{x.visible=g>=_i&&g<_i+3}),Ct){let x=Ke&&!ki&&(et==="play"||et==="flight")&&xi.volume>0;Eo.frequency.setTargetAtTime(x?64+Math.sin(it*6)*3:68+o*1.2+3*Math.sin(it*16),Ct.currentTime,.06),Ql.gain.setTargetAtTime(x?.069*xi.volume*(1+.56*Math.sin(it*83)):et==="play"&&It===3&&!ki?.065:0,Ct.currentTime,.08),Sr.gain.setTargetAtTime((x?.24*xi.volume*(1+.7*Math.sin(it*83)):0)+(et==="play"&&!Vi&&!ki?.042+Math.min(o,105)*.007+t*.48+(pn===2?.115:0):0),Ct.currentTime,.08),Kh.frequency.setTargetAtTime(230+o*14+Ns*300+120*Math.sin(it*4)+(pn===2?700:0),Ct.currentTime,.07)}if(et!=="play")return;!Qe&&pn===5&&Fi("weatherNow",ss.label+"\u3000T"),K_();let c=Nn.distance,l="<b>"+Math.ceil(Bt?rc:ht)+"</b> m<br><b>"+Math.round(o*3.6)+"</b> km/h<br>"+(Qe?"\uBC29\uBB38 \uC625\uC0C1\u3000"+ne.visited.size+(!dn&&!Ke?"<br>\uC790\uC720 \uC5F0\uC2B5":'<br><span style="color:'+(c<14?"#ff9274":"#ffcfad")+'">\uCD94\uACA9\uC790\u3000'+(c<90?Math.ceil(c)+" m":"\u2014")+"</span>"):Bt?"\uB204\uC801 \uB099\uD558\u3000"+(Mt<-.3?"\u2191":Mt>.3?"\u2193":"\u2013")+Math.abs(Mt).toFixed(0)+" m/s":"\uB9C1 &nbsp; "+Er+" / 9");if(Ke&&(l=Math.round(o*3.6)+" km/h"+(c<30?"\u3000\uCD94\uACA9 "+Math.ceil(c)+"m":"")),Ke&&ne.car?l="<b>"+Math.round(o*3.6)+"</b> km/h<br>\uC21C\uCC30\uCC28 \xB7 "+(ne.car.speed<0?"\uD6C4\uC9C4":"\uC8FC\uD589")+"<br>\uB0B4\uAD6C\uB3C4 "+Math.ceil(100-(ne.car.damage||0))+"%":Ke&&ne.under?l="\uD558\uC218\uB3C4\u3000\u22127m<br>\uBC1C\uC18C\uB9AC "+ne.noise+" m":Qe&&ne.pack&&!ne.canopy&&(l+="<br>\uB099\uD558\uC0B0 "+(ne.hard||ne.normal?"\uC218\uB3D9":"\uC790\uB3D9")+(yi?" \xB7 B":"")),Qe&&ne.hard&&(l+="<br>\uCCB4\uD3EC "+ne.catches+" / 3"),l!==vp&&(it<qh||it-qh>=.045||ht<210&&!Bt)&&(vp=l,ze("stats").innerHTML=(0,gn.tr)(l),qh=it),ze("flash").style.display=it<cu?"":"none",ze("cue").style.color=!Bt&&ht<=200&&!Zn?"#dcff41":"white",Qe){if(Fi("weatherNow",pn===5?ss.label:Lo[pn].textContent),ze("arrow").style.color="#ff633c",ze("arrow").style.display=c<32?"":"none",c<32){let g=Nn.nearest,u=Math.atan2(g.x-pt,mt-g.z)+Rt;ze("arrow").style.transform="translate(-50%,-50%) rotate("+u+"rad) translateY(-84px)"}ze("cue").style.color=(Ke||dn)&&ne.protection>0?"#dcff41":ne.down?"#ffac84":"white";let x=ne.capture?"\uBD99\uC7A1\uD788\uB294 \uC911":ne.down?ne.rising?"\uC77C\uC5B4\uB098\uB294 \uC911":"\uD53C\uACA9":ne.pipe?ne.mantle?"\uC625\uC0C1 \uC9C4\uC785":ne.grab<1?"\uC7A1\uB294 \uC911":"\uB0A8\uC740 \uB192\uC774 "+Math.ceil(ne.pipe.h-ht)+" m":ne.protection>0?"\uBCF4\uD638 "+ne.protection.toFixed(1)+"\uCD08":ne.canopy?"\uD65C\uACF5":ne.slide?"\uC2AC\uB77C\uC774\uB4DC":ne.roll?"\uB099\uBC95":ne.kick?"\uBCBD\uCC28\uAE30":"";Fi("cue",Ut?"":x),Fi("help",Ut?uu.text:ne.capture?"":ne.down?"Space \uC77C\uC5B4\uB098\uAE30":ne.pipe?"W / S \uB4F1\uBC18\u3000Q \uB193\uAE30"+(ne.hard||ne.normal?"":"\u3000Space \uBCBD\uCC28\uAE30"):ne.near&&!Ke?"E \uD30C\uC774\uD504 \uC7A1\uAE30":ne.wall&&!ne.normal&&!ne.hard?"Space \uBCBD\uCC28\uAE30":ne.ground&&ne.slope&&!Ke?"F \uC2AC\uB77C\uC774\uB4DC":"");return}if(Bt){ze("arrow").style.display="none",Fi("cue","\u221E\u3000"+Ep[It]+"\u3000\xB7\u3000"+Math.floor(it/60)+":"+String(Math.floor(it%60)).padStart(2,"0")),Fi("help",It===3?"SPACE \uC0C1\uC2B9\u3000 SHIFT \uD558\uAC15\u3000 WASD \uBE44\uD589\u3000 Q \uD574\uC81C":It===2?"\uB9C8\uC6B0\uC2A4 \uC120\uD68C\u3000 W \uAC00\uC18D\u3000 S \uAC10\uC18D\u3000 Q \uD574\uC81C":It===1?"WASD \uC774\uB3D9\u3000 SHIFT \uBE60\uB978 \uD558\uAC15\u3000 Q \uD574\uC81C":"E \uB099\uD558\uC0B0\u3000 G \uD328\uB7EC\uAE00\uB77C\uC774\uB354\u3000 J \uC81C\uD2B8\uD329\u3000 P \uBA54\uB274");return}ze("arrow").style.color="";let[d,f,p]=tc[_i]||[0,0,0],m=Math.hypot(pt-f,mt-p),M=Math.atan2(f-pt,mt-p)+Rt;ze("arrow").style.transform="translate(-50%,-50%) rotate("+M+"rad) translateY(-48px)",ze("arrow").style.display=m<(_i===9?2:5)?"none":"",Fi("cue",Zn?"\uCC29\uB959 \uC911\uC2EC\uAE4C\uC9C0 "+Math.round(m)+" m":ht<=200?yi?"E  \xB7  \uB099\uD558\uC0B0 \uC804\uAC1C":"\uB099\uD558\uC0B0 \uC804\uAC1C \uAC00\uB2A5":_i===9?"\uB099\uD558\uC0B0 \uC900\uBE44":"\uB2E4\uC74C \uB9C1\uAE4C\uC9C0 "+Math.ceil(ht-d)+" m"),Fi("help",Zn?ht>28?"W A S D  \uCC29\uB959 \uC9C0\uC810 \uC870\uC900\u3000 SHIFT  \uBE60\uB978 \uD558\uAC15":"\uCC29\uB959 \uC900\uBE44  \xB7  \uC790\uB3D9 \uAC10\uC18D":ht<340?"\uACE0\uB3C4 200m \uC774\uD558\uC5D0\uC11C E  \xB7  \uB099\uD558\uC0B0":"\uB9C8\uC6B0\uC2A4 \uC2DC\uC120\u3000 C \uC544\uB798 \uBCF4\uAE30\u3000 SPACE \uD5C8\uC6B0\uC801\uB300\uAE30\u3000 SHIFT \uAE09\uAC15\uD558")}function Up(i){requestAnimationFrame(Up);let e=Math.max(0,(i-jh)/1e3);if(jh=i,rs+=e,!Bs&&(et==="pause"||et==="end"))return;if(Bs=!1,et==="landing"&&(Ke&&(ne.time+=Math.min(e,.1),Ot.step(Math.min(e,.1))),j_(Math.min(e,.1))),et==="play"){let n=Vi?0:Math.min(.1,e);for(;n>0&&et==="play";){let s=Math.min(n,.008333333333333333);Q_(s),n-=s}}et==="flight"&&(it+=Math.min(.08,e),xi.tick(Math.min(.08,e))&&(et="end",document.body.removeAttribute("data-flight"),Do("FREEFALL    /    LOCKDOWN","CLEAR",Math.floor(Ot.task.elapsed/60)+"\uBD84 "+Math.floor(Ot.task.elapsed%60)+"\uCD08","\uB2E4\uC2DC \uD50C\uB808\uC774 \u21BB"))),(et==="pause"||et==="end")&&Sr&&Sr.gain.setTargetAtTime(0,Ct.currentTime,.06),tu=Math.min(.1,e),ny();let t=Ke&&ne.car&&!Vi;if(ze("cockpit").hidden=!t,ze("cracked").style.opacity=Ke?ne.crash*.8:0,Io.render(Ke&&ne.under?Ot.ops.drain.scene:xn,je),gp&&(ze("startup").hidden=!0,gp=!1),Co+=e,Ao++,e<.021&&Zh++,e>.034&&$l++,Co>=1){let n=Ao/Co;ze("fps").textContent=$h?Math.round(n)+" FPS \xB7 "+Io.domElement.width+"\xD7"+Io.domElement.height:"",Qe?(ci=et==="play"&&(n<52||$l>=3)?ci+1:Math.max(0,ci-.35),!Oi()&&(ci>=1.6||$l>=7)&&(au=!0,ls(),Uo(pn),ci=0),Jl=0,Kl=!1):Jl?--Jl===0&&n<Mp*1.09&&(zs=Math.min(1,zs+.2),ls(),Kl=!0):(n>55&&(Kl=!1),ci=n<49&&(!Kl||Zh>Ao*.25)?ci+1:0,ci>=2&&zs>.61&&(Mp=n,Jl=2,zs=Math.max(.6,zs-.2),ls(),ci=0)),Ao=Co=Zh=$l=0}}var gn,ze,nu,Io,gp,xn,je,Sp,iu,Os,sc,su,H_,W_,ru,kh,ss,Us,Vh,xp,X_,Gh,ou,Hh,tc,wp,Ni,Tp,Un,jl,zo,zs,Bs,br,Po,au,Jh,Ct,Sr,Kh,ki,Eo,Ql,et,pt,ht,mt,Mt,fn,Qt,_i,Er,it,nc,Zn,lu,Ns,os,mn,cu,$h,Qe,Ds,Ar,Bt,It,pn,Rt,rn,rc,Jt,wr,No,Fo,rs,jh,Ao,Co,ci,To,Jn,_p,Ep,Bo,ne,hu,Nn,Tr,$n,Gi,oc,Ot,Z_,J_,xi,Ap,Ke,Vi,Ut,Ls,ec,yi,Bi,Cp,ic,uu,dn,Kn,Fs,Rp,Wh,Qh,as,Ip,Pp,Lo,yp,vp,qh,eu,ey,Yh,tu,Zh,Mp,Jl,Kl,$l,Np=yt(()=>{gn=fc(Vo());wd();Ed();Cd();Pd();zd();Vd();ap();lp();hp();fp();Bh();mp();Ft();ql();ze=i=>document.getElementById(i),nu=document.querySelector("canvas");Io=G_(),gp=!0;nu.addEventListener("webglcontextlost",()=>{et==="play"&&hc(),bp("\uADF8\uB798\uD53D \uC5F0\uACB0\uC774 \uB04A\uACBC\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC8FC\uC138\uC694.")});nu.addEventListener("webglcontextrestored",()=>{ze("startup").hidden=!0,ze("ui").inert=!1});xn=new Ms,je=new Kt(74,1,.12,2e3);xn.background=new Ue(11852010);xn.fog=new vs(11852010,.00185);Sp=new ws(16775405,11718141,1.67);xn.add(je,Sp);iu=new ho(16768171,2.25);iu.position.set(6,5,-3);xn.add(iu);Os={value:0},sc=new dt,su=new dt;xn.add(sc,su);({deck:H_,blocks:W_,win:ru}=up(sc,Os)),kh=dp(su,ru,Os),ss=pp(xn,Os,iu,Sp),Us=1;try{Us=rt.clamp(+localStorage.lookSpeed||1,.3,2.5)}catch{}Vh=new Y,xp=new Mn,X_=new cn,Gh=new Mn,ou=[Nh(-1),Nh(1)];je.add(...ou);Hh=ou.map((i,e)=>{let t=new dt;for(let n=-1;n<=1;n++){let s=new tt(new Tt(n?.006:.027,1.55,.014),new qe({color:n?15003103:2502976}));s.rotation.z=n*.16,s.position.set(n*-.12,.65,-.055),t.add(s)}return je.add(t),t}),tc=[[1080,0,-10],[970,16,-20],[860,24,4],[750,4,19],[640,-19,10],[530,-23,-15],[420,0,-24],[310,20,-8],[210,4,4]];wp=tc.map(q_),Ni=new Float32Array(360*6),Tp=new Pt;for(let i=0;i<Ni.length;i+=6){let e=Math.random()*6.28,t=2+Math.random()*27;Ni[i]=Ni[i+3]=t*Math.cos(e),Ni[i+2]=Ni[i+5]=t*Math.sin(e),Ni[i+1]=Math.random()*100,Ni[i+4]=Ni[i+1]+1.35}Tp.setAttribute("position",new Gt(Ni,3));Un=new $r(Tp,new ji({transparent:!0,opacity:.25,depthWrite:!1}));xn.add(Un);jl=Un.clone();xn.add(jl);zo=!1,zs=1,Bs=!0,br=!1,Po=!1,au=!1;try{Po=localStorage.parkSaver==="1"}catch{}window.onresize=ls;ls();ki=!1;ze("sound").onclick=()=>{ki=!ki,ze("waves").style.display=ki?"none":"",ze("sound").style.opacity=ki?.55:1,En(580,820)};ze("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{hi("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4")}};et="menu",pt=0,ht=1200,mt=0,Mt=0,fn=0,Qt=0,_i=0,Er=0,it=0,nc=0,Zn=!1,lu=0,Ns=0,os=0,mn={},cu=0,$h=!1,Qe=!1,Ds=0,Ar=!1,Bt=!1,It=0,pn=0,Rt=0,rn=-1.51,rc=0,Jt=0,wr=0,No=!1,Fo=!1,rs=0,jh=performance.now(),Ao=0,Co=0,ci=0,To=(i,e)=>+(mn[i]||mn[e]||!1),Jn=rt.clamp,_p=new Y,Ep=["\uC790\uC720\uB099\uD558","\uB099\uD558\uC0B0","\uD328\uB7EC\uAE00\uB77C\uC774\uB354","\uC81C\uD2B8\uD329"],Bo=new dt;xn.add(Bo);ne=Fh(Bo,ru,Os,En,hi),hu=Uh(Bo,ne),Nn=Oh(Bo,ne,En),Tr={runner:ne,scenery:hu,chase:Nn},$n=new dt;xn.add($n);Gi=Fh($n,ru,Os,En,hi,!0),oc=Oh($n,Gi,En),Ot=op($n,Gi,oc,En,hi),Z_=Uh($n,Gi);kd($n,Gi,Os);Dd($n,Gi);Id($n,Gi.roofs);J_=Ad($n),xi=Sd($n,Ot.task),Ap=new Set;for(let i of $n.children)i.isInstancedMesh&&i.material.isMeshBasicMaterial&&!i.material.map&&!i.material.transparent&&i.material.color.getHex()===16777215&&Ap.add(i.material);Ke=!1,Vi=!1,Ut=!1,Ls="normal",ec=!1,yi=!0,Bi=!1;try{let i=JSON.parse(localStorage.freefallOptions);Ls=["easy","normal","hard"].includes(i.rank)?i.rank:i.hard?"hard":"easy",Bi=!!i.real,yi=i.hints!==!1}catch{}Cp="freefall.training.completed",ic=!!Ot.task.saved;try{ic=ic||localStorage.getItem(Cp)==="yes"}catch{}uu=Td(Gi,oc,(i,e,t)=>{Ar=!1,t?Ro(i,e,t):(as=0,Rt=i,rn=e)},()=>{ic=!0;try{localStorage.setItem(Cp,"yes")}catch{}lc(3),cc()});for(let i of["easy","normal","hard"])ze(i).onclick=()=>{Ls=i,ac(!0)};ze("real").onclick=()=>{Bi=!Bi,ac(!0)};ze("hints").onclick=()=>{yi=!yi,ac(!0)};dn=!0,Kn=4,Fs=1;try{let i=JSON.parse(localStorage.parkChase);typeof i.enabled=="boolean"&&(dn=i.enabled),Number.isInteger(i.count)&&(Kn=Jn(i.count,1,12)),Number.isInteger(i.difficulty)&&(Fs=Jn(i.difficulty,0,2))}catch{}Rp=[...ze("levels").children];ze("toggle").onclick=()=>{dn=!dn,Cr()};ze("less").onclick=()=>{Kn=Math.max(1,Kn-1),Cr()};ze("more").onclick=()=>{Kn=Math.min(12,Kn+1),Cr()};Rp.forEach((i,e)=>i.onclick=()=>{e!==Fs&&(e===2&&Kn===4&&(Kn=8),Fs=e,Cr())});Cr(!1);Wh=oc.actors.map(()=>{let i=document.createElementNS("http://www.w3.org/2000/svg","circle");return i.setAttribute("r","1.15"),ze("dots").append(i),i});Qh=0,as=0,Ip=0;Pp=[...ze("choices").children],Lo=[...ze("weather").children];Pp.forEach((i,e)=>i.onclick=()=>lc(e));Lo.forEach((i,e)=>i.onclick=()=>Uo(e));yp=globalThis.location?.hash;pn=5;lc(yp==="#story"?3:yp==="#parkour"?2:ic?3:4);document.addEventListener("mousedown",i=>{et==="play"&&!i.target.closest("button")&&(No=!0,Dp())});document.addEventListener("mouseup",()=>No=!1);document.addEventListener("mousemove",i=>{Ke&&ne.car||et!=="play"||!document.pointerLockElement&&!No||(Ar=!1,Rt-=i.movementX*.0058*Us,Fo=!1,rn=Jn(rn-i.movementY*.0058*Us,-1.569,1.54))});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&et==="play"&&hc()});ze("fresh").onclick=()=>{if(ze("fresh").textContent===(0,gn.tr)("\uCC98\uC74C\uBD80\uD130")){ze("fresh").textContent=(0,gn.tr)("\uAE30\uB85D \uC9C0\uC6B0\uACE0 \uC2DC\uC791");return}Ot.task.clear(),cc()};ze("home").onclick=()=>{zp(),ne.reset(),Nn.reset(),Ke&&Ot.reset(),et="menu",document.body.className="menu",ze("heading").textContent="FREEFALL",ze("label").textContent=(0,gn.tr)("\uB6F0\uC5B4\uB0B4\uB9AC\uAE30 \u2198"),lc(Ds)};ze("start").onclick=Lp;window.onkeydown=i=>{let e=i.code;if(!i.target.closest?.("#language, #guide")&&((e==="Space"||e.startsWith("Arrow"))&&i.preventDefault(),!i.repeat)){if(e==="BracketLeft"||e==="BracketRight"){Us=Jn(Us+(e==="BracketLeft"?-.1:.1),.3,2.5);try{localStorage.lookSpeed=Us}catch{}hi("\uC2DC\uC810 \uAC10\uB3C4 "+Math.round(Us*100)+"%");return}if(e==="KeyV"&&Qe){Po=!Oi(),au=!1,ci=0;try{localStorage.parkSaver=Po?"1":"0"}catch{}ls(),Uo(pn),hi(Po?"\uC800\uC0AC\uC591 \uBAA8\uB4DC \uCF1C\uC9D0":"\uC800\uC0AC\uC591 \uBAA8\uB4DC \uAEBC\uC9D0")}if(e==="KeyH"&&Ke&&et==="play"){fu(!Vi);return}if(e==="KeyM"&&ze("sound").click(),e===(Qe?"KeyG":"KeyF")&&ze("full").click(),e==="KeyT"&&Uo((pn+1)%Lo.length),e==="KeyP"||e==="Escape"&&et==="play"){hc();return}if(et!=="flight"){if(e==="KeyR"){cc();return}if(!Vi){if(e==="Space"&&et!=="play"){Lp();return}if(et==="play"){if(e==="KeyC"&&(as=0,Rt=0,rn=Qe?-.29:-1.51,Fo=Ar=!1),Qe){e==="Space"&&ne.jump(),e==="KeyF"&&!ne.ground&&(ne.rollReady=.55),e==="KeyQ"&&ne.pipe&&ne.release(),mn[e]=!0;return}e==="KeyE"&&Zl(1),Bt&&e==="KeyG"&&Zl(2),Bt&&e==="KeyJ"&&Zl(3),Bt&&e==="KeyQ"&&Zl(0),mn[e]=!0}}}}};window.onkeyup=i=>mn[i.code]=!1;window.onblur=()=>{mn={},et==="play"&&hc()};vp="",qh=-1;eu=new di,ey=new at,Yh=new kn(new Y,2.2);tu=.016;Zh=0,Mp=0,Jl=0,Kl=!1,$l=0;addEventListener("keydown",i=>{i.code==="Backquote"&&($h=!$h)});Io.compile(xn,je);requestAnimationFrame(Up)});var Fp=fc(Vo());for(let i of document.querySelectorAll("[data-language]"))i.addEventListener("click",()=>{try{localStorage.setItem("freefall.language",i.dataset.language)}catch{}});for(let i of document.querySelectorAll("#language,#guide"))document.addEventListener("click",e=>{i.contains(e.target)||(i.open=!1)}),i.addEventListener("keydown",e=>{e.key==="Escape"&&(i.open=!1,i.querySelector("summary").focus())});Promise.resolve().then(()=>(Np(),iy)).catch(i=>{let e=document.getElementById("ui");e.inert||(console.error(i),e.inert=!0,document.getElementById("startupText").textContent=(0,Fp.tr)("\uAC8C\uC784\uC744 \uC2DC\uC791\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC8FC\uC138\uC694."),document.querySelector("#startup a").hidden=!1)});})();
