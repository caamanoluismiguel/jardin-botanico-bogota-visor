import{d as e,f as t,h as n,l as r,m as i}from"./index-Cshb45gX.js";import{a,n as o,o as s,t as c}from"./marcas-B7GCURvM.js";var l=[[`Tropicario por dentro`,`Se conoce el contorno de cada cúpula y su altura de diseño. La colección dice qué registros van en cada una de sus siete zonas, pero no dónde está cada planta ni qué cúpula guarda cada zona. No hay datos abiertos de temperatura, humedad ni luz adentro. Falta saber si lo construido cumple las alturas de 2015.`],[`Estado sanitario`,`Ni la colección ni el censo publican cómo está cada planta hoy.`],[`Procedencia silvestre`,`No se publica de dónde vino cada planta de la colección.`],[`Copa medida`,`El censo publica altura, no el diámetro de la copa. En 3D la copa es supuesta por tipo de árbol.`],[`Grosor del tronco`,`El censo no dice qué tan grueso es el tronco, así que lo dibujamos aproximado.`],[`Horizonte de los cerros`,`La sombra en 3D toma el horizonte plano. Los cerros orientales recortan algo de sol temprano; está por verificar.`]];async function u(u,d){u.innerHTML=`<p class="cargando">Cargando fuentes…</p>`;let f,p;try{[f,p]=await Promise.all([r(`cifras.json`),r(`licencias.json`)])}catch(t){u.innerHTML=`<p>No se pudo leer: ${e(t.message)}</p>`;return}let m=(t,n)=>/^https?:\/\//.test(t)?`<a href="${e(t)}" target="_blank" rel="noopener">${n}</a>`:n,h=p.fuentes.map(n=>`<li>${m(n.enlace,e(n.fuente))}, ${m(n.licencia_texto,e(n.licencia))}. ${e(n.uso||``)}
      <span class="detalle">Atribución: «${e(n.atribucion)}». Archivos: ${n.archivos.map(e).join(`, `)}${n.en_vivo?`, más la consulta en vivo`:``}. Licencia consultada el ${t(n.fecha_consulta)}.</span></li>`).join(``),g=d.base?.resumen?.inaturalist,_=`https://bogota.gov.co/mi-ciudad/ambiente/`,v=[[_+`el-jardin-botanico-lidera-la-arborizacion-y-mantenimiento-en-bogota`,`Alcaldía de Bogotá, bogota.gov.co`,`30 ene 2025`,`El Jardín lidera la siembra y el mantenimiento del arbolado de Bogotá ${a(`jbb_lidera`)}`],[`https://jbb.gov.co/documentos/planeacion/2026/marzo/Informe_Indicadores_PMR_2025.pdf`,`Jardín Botánico de Bogotá, informe de indicadores PMR 2025, jbb.gov.co`,`30 mar 2026`,`En 2025 el Jardín les hizo mantenimiento a cerca de 500.000 árboles ${a(`jbb_mantenimiento_2025`)} y plantó 6.007 árboles y arbustos nuevos ${a(`jbb_siembra_2025`)}`],[_+`el-jardin-botanico-de-bogota-jose-celestino-mutis-celebro-sus-70-anos`,`Alcaldía de Bogotá, bogota.gov.co`,`7 ago 2025`,`Lo fundó el padre Enrique Pérez Arbeláez el 6 de agosto de 1955 ${a(`jbb_fundacion`)}`]],y=f.cifras.map(n=>`<tr>
      <td><strong>${e(n.texto)}</strong><br><span class="detalle">${e(n.fuente)}${n.nota?`. `+e(n.nota[0].toUpperCase()+n.nota.slice(1)):``}. Calculado el ${t(n.fecha)}.</span></td>
      <td class="v">${e(n.valor)}</td><td>${a(n.clave)}</td></tr>`).join(``);u.innerHTML=`
  <fieldset class="grupo"><legend>Qué significa cada marca</legend>
    <ul class="cifras marcas">
      ${o.map(t=>`<li><span class="que">${s(t)}</span><span>${e(c[t][0].toUpperCase()+c[t].slice(1))}</span></li>`).join(``)}</ul>
  </fieldset>

  <fieldset class="grupo"><legend>Las cifras del visor</legend>
    <div class="envoltura-tabla"><table class="tabla-cifras">
      <thead><tr><th scope="col">Cifra</th><th scope="col">Valor</th><th scope="col">Marca</th></tr></thead>
      <tbody>${y}</tbody></table></div>
    <p class="detalle">Datos preparados el ${t(f.generado)} con guiones del equipo que no se publican con el visor. Cada archivo servido trae su fuente, el nombre de su guion, su versión y su sha256 en <code>datos/manifiesto.json</code>.</p>
  </fieldset>

  <fieldset class="grupo"><legend>Lo que el Jardín hace por Bogotá</legend>
    <ul class="lista-jardin">${v.map(([e,t,n,r])=>`<li>${r}. <span class="detalle"><a href="${e}" target="_blank" rel="noopener">${t}</a>, ${n}. Licencia: por verificar.</span></li>`).join(``)}</ul>
  </fieldset>

  <fieldset class="grupo"><legend>Fuentes usadas</legend>
    <ul class="lista-fuentes">${h}</ul>
    ${p.pie_orto?`<p class="detalle">${e(p.pie_orto)}</p>`:``}
    ${p.pie?`<p class="detalle">${e(p.pie)}</p>`:``}
    <p class="detalle">La misma lista, legible por máquina, está en <a href="datos/licencias.json">datos/licencias.json</a>.</p>
    ${g?`<p class="detalle">iNaturalist, ${t(g.consultado)}: ${i(g.apta)} observaciones con licencia apta (CC0 ${i(g.cc0)}, CC BY ${i(g.ccby)}) y ${i(g.sin_licencia)} sin licencia ${a(`inat`)}.</p>`:``}
  </fieldset>

  <fieldset class="grupo"><legend>Cómo se arma el 3D</legend>
    <ul class="cifras">
      <li><span class="que">Posición y altura de cada árbol</span><span class="valor">${a(`arboles_censo`)}</span></li>
      <li><span class="que">Forma y tamaño de la copa, por tipo de árbol</span><span class="valor">${a(`copa`)}</span></li>
      <li><span class="que">Tipo de árbol según el nombre común</span><span class="valor">${a(`tipo_tabla`)} o ${a(`tipo_tabla_baja`)}</span></li>
      <li><span class="que">Altura de los edificios, pisos × 3 m</span><span class="valor">${a(`edificio_altura`)}</span></li>
      <li><span class="que">Huella de los edificios</span><span class="valor">${a(`huella_edificios`)}</span></li>
      <li><span class="que">Contorno de las cúpulas del Tropicario, calcado sobre la ortoimagen 2025</span><span class="valor">${a(`tropicario_contorno`)}</span></li>
      <li><span class="que">Altura de las cúpulas: de diseño (planos 2015); donde los planos dan dos cifras, la más baja</span><span class="valor">${a(`tropicario_altura`)}</span></li>
      <li><span class="que">Plantas útiles y colecciones especializadas: sin cota con su nombre en los planos, la altura se lee en el dibujo</span><span class="valor">${a(`tropicario_altura_dibujo`)}</span></li>
      <li><span class="que">Forma de casquete de las cúpulas</span><span class="valor">${a(`tropicario_forma`)}</span></li>
      <li><span class="que">Disco de cada zona</span><span class="valor">${a(`zona_disco`)}</span></li>
      <li><span class="que">Horas de sol por zona y mes</span><span class="valor">${a(`horas_sol`)}</span></li></ul>
    <p class="detalle">El tipo de árbol de cada nombre común sale de una tabla provisional de 279 nombres. Todavía no la revisa un botánico; mientras tanto, solo las palmas, las coníferas y los helechos arbóreos toman su forma; los demás árboles con especie van con la forma neutra y el color de identificado. La ficha marca el tipo inferido, o supuesto cuando la tabla dice certeza baja. Los que el censo registra como NN u Otro van con la silueta neutra.</p>
  </fieldset>

  ${d.lagos?.length?`<fieldset class="grupo"><legend>Lagos calcados</legend>
    <p class="detalle">Ficha de cada lago, con su orilla calcada sobre la ortoimagen 2025 ${a(`orilla_calcada`)}.</p>
    <ul class="lista-lagos">${d.lagos.map(t=>`<li><button type="button" class="enlace-boton" data-lago="${e(t.id)}">${e(t.nombre)}</button></li>`).join(``)}</ul>
  </fieldset>`:``}

  <fieldset class="grupo"><legend>Lo que no se usó y por qué</legend>
    <ul class="lista-fuentes">${p.no_usadas.map(t=>`<li><strong>${e(t.fuente)}.</strong> ${e(t.motivo)}</li>`).join(``)}</ul>
  </fieldset>

  <fieldset class="grupo"><legend>Lo que falta por saber</legend>
    ${l.map(([e,t])=>n(e,t)).join(``)}
  </fieldset>

  <fieldset class="grupo"><legend>Lo que este visor no es</legend>
    <p>Es una demo independiente con datos abiertos. No es un sitio del Jardín Botánico ni habla por él.</p>
    <p>Complementa el <a href="https://geoportal.jbb.gov.co/" target="_blank" rel="noopener">Geoportal Bosques Urbanos</a>, no lo reemplaza: para consultar el arbolado de la ciudad, ese es el lugar.</p>
    <p class="detalle">Las posiciones exactas de las plantas amenazadas y extintas en estado silvestre no se publican aquí; se muestran solo agregadas por zona. Ninguna de ellas se usa para ubicar los círculos de las zonas. Algunas plantas de la colección tampoco llevan punto porque están cerca de una amenazada. Los árboles del censo SIGAU van todos, tal como los publica la ciudad, sin quitarle ni ponerle árboles; el visor no marca cuáles están cerca de plantas amenazadas. Un guion de la build comprueba las dos cosas: que ninguna planta amenazada de la colección tenga punto y que el censo sea el mismo que publica la ciudad, con sus 9.013 árboles del lote, sin nada de la colección.</p>
  </fieldset>`}export{u as pintarFuentes};