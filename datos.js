window.PORTFOLIO_DATA = {
  tones: {
    nomada: {
      id: "nomada",
      label: "Irreverente / Joven",
      brand: "Nómada Eyewear",
      niche: "Gafas de sol y accesorios",
      incentiveNote: "10% OFF (NOMADA10 / VUELVE10) · Tono cercano sin postureo",
      abandonedProduct: { name: "Nómada Matte Black (Polarizadas)", price: "$89.00 USD", tag: "Producto en carrito" },
      splitRule: 'Order contains "Gafas" (YES: Gafas o combo · NO: Solo accesorios)',
      flows: {
        welcome: {
          trigger: "Added to List (Klaviyo) / Subscribed to Marketing (Omnisend) — Pop-up",
          filter: "Placed Order = 0 desde que inició el flujo",
          rule: "Entrega inmediata del código NOMADA10 (expira en 5 días), ataque a objeción de talla en el Correo 2 y cierre sin falsa prórroga.",
          nodes: [
            { type: "trigger", label: "Trigger", text: "Added to List · Pop-up Web" },
            { type: "filter", label: "Flow Filter", text: "Placed Order = 0" },
            { type: "email", label: "Correo 1 (0 min)", text: "Entrega 10% OFF + propuesta" },
            { type: "delay", text: "Delay +2 días" },
            { type: "email", label: "Correo 2 (Día 2)", text: "Medidas en mm + 30 días cambio" },
            { type: "delay", text: "Delay +2 días" },
            { type: "email", label: "Correo 3 (Día 4)", text: "Vence hoy + Matte Black" }
          ],
          emails: [
            {
              tab: "Correo 1 · Inmediato",
              subject: "Tu 10% OFF (antes de que se pierda)",
              preview: "Código adentro + nuestras gafas que no se resbalan.",
              paragraphs: [
                "Hola Sofía,",
                "Promesa cumplida. Aquí tienes tu 10% OFF para tu primer par: usa el código NOMADA10 al pagar (vence en 5 días).",
                "En Nómada hacemos gafas polarizadas que pesan casi nada y tienen agarre antideslizante en las patillas. Traducción: puedes correr, agacharte o sudar en concierto sin que terminen estampadas contra el piso.",
                "Sin logos gigantes ni precios inflados de óptica tradicional."
              ],
              cta: "Usar mi 10% OFF"
            },
            {
              tab: "Correo 2 · +2 días",
              subject: "“¿Y si no me quedan bien en la cara?”",
              preview: "La duda #1 al comprar gafas online (y cómo la resolvemos).",
              paragraphs: [
                "Hola Sofía,",
                "Seamos honestos: comprar gafas sin probártelas da nervios. Nadie quiere verse con dos televisores puestos en la cara.",
                "Por eso cada ficha tiene medidas exactas en milímetros y una guía rápida según tu tipo de rostro (estrecho, medio o ancho).",
                "¿Y si igual te llegan y sientes que no son para ti? Tienes 30 días para cambiarlas sin preguntas raras, siempre que estén sin usar. Además, tu código NOMADA10 (10% OFF) sigue activo por 3 días más."
              ],
              cta: "Encontrar mi talla"
            },
            {
              tab: "Correo 3 · +4 días",
              subject: "Hoy vence tu código NOMADA10",
              preview: "Último aviso real para tu 10% OFF.",
              paragraphs: [
                "Hola Sofía,",
                "Aviso corto y sin drama: tu código NOMADA10 (10% OFF) vence esta medianoche. No lo vamos a reactivar mañana con otro nombre.",
                "Si aún estás dudando por cuál ir, nuestras Nómada Matte Black son las más vendidas por una razón: combinan con todo, traen filtro UV400 real y el marco resiste caídas cotidianas sin partirse en dos."
              ],
              cta: "Aprovechar antes de medianoche"
            }
          ]
        },
        abandoned: {
          trigger: "Started Checkout (Klaviyo / Omnisend)",
          filter: "Placed Order = 0 · Sin entrar en este flujo los últimos 14 días · Excluir cupón Welcome vigente en Correo 3",
          rule: "Correo 1 sin descuento (protege margen) → Correo 2 resuelve ajuste/envíos → Correo 3 incentivo controlado VUELVE10 (48h reales).",
          nodes: [
            { type: "trigger", label: "Trigger", text: "Started Checkout (≠ Added to Cart)" },
            { type: "filter", label: "Flow Filter", text: "Placed Order = 0 · Frecuencia 14 días" },
            { type: "email", label: "Correo 1 (+1 h)", text: "Recordatorio ligero sin descuento" },
            { type: "delay", text: "Delay +23 horas" },
            { type: "email", label: "Correo 2 (+24 h)", text: "30 días cambio + 365 días garantía" },
            { type: "delay", text: "Delay +24 horas" },
            { type: "email", label: "Correo 3 (+48 h)", text: "Cupón VUELVE10 (48h) sin falsa escasez" }
          ],
          emails: [
            {
              tab: "Correo 1 · +1 hora",
              subject: "¿Se te cerró la pestaña?",
              preview: "Guardamos tu selección por si se fue el internet.",
              paragraphs: [
                "Hola Sofía,",
                "Vimos que dejaste tus gafas a un clic de salir de viaje. Cero presión: sabemos que a veces entra una llamada, falla el Wi-Fi o toca revisar la billetera.",
                "Aquí tienes tu selección lista para retomarla justo donde la dejaste:"
              ],
              showProduct: true,
              afterParagraphs: [
                "¿Tienes alguna duda sobre medidas o tiempos de envío antes de pagar? Responde directo a este correo y te ayudamos en minutos."
              ],
              cta: "Volver a mi carrito"
            },
            {
              tab: "Correo 2 · +24 horas",
              subject: "Por si dudas si te quedan bien",
              preview: "30 días para cambiarlas sin drama.",
              paragraphs: [
                "Hola Sofía,",
                "Tus gafas siguen esperando por ti, así que vamos directo a la duda más normal: ¿y si llegan y no me convencen en el espejo?",
                "Fácil: tienes 30 días para cambiarlas por otro modelo (mientras estén sin usar) y 365 días de garantía por defectos de fábrica en el marco. Además, los envíos salen en 24–48 horas hábiles con guía rastreable."
              ],
              showProduct: true,
              afterParagraphs: [
                "Si no hacen match con tu cara, lo resolvemos sin preguntas raras."
              ],
              cta: "Completar mi pedido"
            },
            {
              tab: "Correo 3 · +48 horas",
              subject: "Un último empujón: 10% OFF en tu pedido",
              preview: "Válido por 48 horas si todavía las quieres.",
              paragraphs: [
                "Hola Sofía,",
                "No vamos a inventar que \"soltaremos tus unidades reservadas en 15 minutos\" porque no bloqueamos stock falso.",
                "Simplemente, si todavía quieres estrenar tus Nómada esta semana, aquí tienes un 10% OFF con el código VUELVE10 (caduca en 48 horas)."
              ],
              showProduct: true,
              afterParagraphs: [
                "Si no eran para ti, este es nuestro último recordatorio sobre este carrito."
              ],
              cta: "Aplicar 10% OFF y pagar"
            }
          ]
        },
        postpurchase: {
          trigger: "Placed Order / Paid for Order",
          filter: "Ninguno · Delay logístico de +7 días calibrado a envío nacional (3–5 días hábiles)",
          rule: 'Conditional Split: Order contains "Gafas" → Rama YES: cuidado de lentes | Rama NO: ajuste y lavado de sujetagafas.',
          nodes: [
            { type: "trigger", label: "Trigger", text: "Placed Order / Paid for Order" },
            { type: "delay", text: "Delay +24 horas" },
            { type: "email", label: "Correo 1 (Alivio)", text: "Confirmación + plazos (3–5 días)" },
            { type: "delay", text: "Delay logístico (+7 días)" },
            { type: "split", label: "Conditional Split", text: 'Order contains "Gafas"' },
            {
              type: "branches",
              yesLabel: "Rama YES · Correo 2A",
              yesText: "Cuidado lentes + reseña",
              noLabel: "Rama NO · Correo 2B",
              noText: "Ajuste sujetagafas + reseña"
            }
          ],
          emails: [
            {
              tab: "Correo 1 · +24 horas",
              subject: "Tus gafas ya están en buenas manos",
              preview: "Tiempos de envío y cómo corregir cualquier dedazo.",
              paragraphs: [
                "Hola Sofía,",
                "Gracias por sumarte. Ya recibimos tu pedido y nuestro equipo lo está empacando para que salga bien protegido.",
                "El envío tarda entre 3 y 5 días hábiles. Apenas salga de bodega, te llegará tu guía de rastreo directo al correo.",
                "¿Metiste un dedazo en la dirección o te equivocaste de color? Responde directo a este mensaje antes de que el paquete salga y lo corregimos de una. Aquí no te vamos a intentar vender nada más hoy."
              ],
              cta: "Ver detalle de mi pedido"
            },
            {
              tab: "Rama YES (2A) · +7 días",
              subject: "¿Ya estrenaste? (Tip rápido para no rayarlas)",
              preview: "Nada de trapos de cocina + tu opinión en 30 seg.",
              paragraphs: [
                "Hola Sofía,",
                "Si todo salió según el plan, tus Nómada ya deberían estar contigo.",
                "Un consejo rápido antes de que salgas al sol: por favor, no limpies los lentes con el borde de la camisa ni con trapos de cocina. El polvo seco raya. Usa agua, una gota de jabón neutro y el paño suave.",
                "¿Qué te parecieron? Nos ayudaría un montón leer tu reseña honesta (sin filtros)."
              ],
              cta: "Dejar mi reseña",
              ps: "P.D.: ¿Pasaron los días y el paquete sigue sin llegar? Responde a este correo y lo rastreamos hoy mismo."
            },
            {
              tab: "Rama NO (2B) · +7 días",
              subject: "¿Ya llegó tu sujetagafas? (Tip de uso)",
              preview: "Cómo ajustarlo bien + tu opinión en 30 seg.",
              paragraphs: [
                "Hola Sofía,",
                "Si todo salió según el plan, tu sujetagafas ya debería estar contigo.",
                "Tip rápido de estreno: empuja las gomas hasta la parte firme de las patillas (no en la puntica) para que agarren bien si corres o te agachas. Si sudas mucho con él, lávalo rápido a mano; dura el doble que tirándolo a la lavadora.",
                "¿Qué tal te pareció? Cuéntanos tu opinión honesta aquí:"
              ],
              cta: "Dejar mi reseña",
              ps: "P.D.: ¿El paquete aún no aparece? Responde a este correo con tu número de orden y lo revisamos ya."
            }
          ]
        }
      }
    },

    bruma: {
      id: "bruma",
      label: "Minimalista / Premium",
      brand: "Bruma Tostadores",
      niche: "Café de especialidad",
      incentiveNote: "Envío gratis (BRUMAENVIO / BRUMALIBRE) · Protege el valor percibido del grano",
      abandonedProduct: { name: "Huila Lavado · Bolsa 340g", price: "$18.00 USD", tag: "Producto en carrito" },
      splitRule: 'Order contains "Grano Entero" (YES: Grano entero · NO: Café molido)',
      flows: {
        welcome: {
          trigger: "Added to List (Klaviyo) / Subscribed to Marketing (Omnisend) — Pop-up",
          filter: "Placed Order = 0 desde que inició el flujo",
          rule: "Uso de envío gratis (BRUMAENVIO) en lugar de descuento porcentual para proteger el posicionamiento premium.",
          nodes: [
            { type: "trigger", label: "Trigger", text: "Added to List · Pop-up Web" },
            { type: "filter", label: "Flow Filter", text: "Placed Order = 0" },
            { type: "email", label: "Correo 1 (0 min)", text: "Entrega BRUMAENVIO + frescura" },
            { type: "delay", text: "Delay +2 días" },
            { type: "email", label: "Correo 2 (Día 2)", text: "Molienda exacta + fecha de tueste" },
            { type: "delay", text: "Delay +2 días" },
            { type: "email", label: "Correo 3 (Día 4)", text: "Último día + Huila Lavado" }
          ],
          emails: [
            {
              tab: "Correo 1 · Inmediato",
              subject: "Tu envío gratis en Bruma",
              preview: "Café recién tostado, directo a tu cocina.",
              paragraphs: [
                "Hola Sofía,",
                "Bienvenida a Bruma. Como prometimos, aquí tienes envío gratis en tu primera bolsa usando el código BRUMAENVIO (válido por 5 días).",
                "No almacenamos café durante meses. Tostamos en lotes pequeños cada semana y sellamos cada bolsa el mismo día para conservar intactas las notas de origen.",
                "Elige tu grano favorito, indícanos qué cafetera usas y nosotros hacemos el resto."
              ],
              cta: "Elegir mi primer café"
            },
            {
              tab: "Correo 2 · +2 días",
              subject: "¿Sin molino en casa? No hay problema",
              preview: "Cómo elegir tu molienda exacta (y cuándo tostamos tu bolsa).",
              paragraphs: [
                "Hola Sofía,",
                "La duda más común antes de pedir café de especialidad es si hace falta tener equipo profesional en casa.",
                "La respuesta corta: no. Al elegir tu bolsa puedes seleccionar grano entero o molido exactamente para tu método (prensa francesa, cafetera italiana, filtro o espresso). Así extraes el sabor limpio desde la primera taza, sin amargor de tueste quemado.",
                "En cada etiqueta verás la fecha exacta de tueste, no una fecha de vencimiento de hace ocho meses. Tu código BRUMAENVIO sigue vigente por 72 horas."
              ],
              cta: "Ver cafés disponibles"
            },
            {
              tab: "Correo 3 · +4 días",
              subject: "Tu envío gratis vence esta noche",
              preview: "Último día para probar nuestro lote de la semana.",
              paragraphs: [
                "Hola Sofía,",
                "Solo un recordatorio breve: el código BRUMAENVIO para tu primer envío sin costo vence hoy a las 11:59 p.m.",
                "Si no sabes por cuál empezar, nuestro Huila Lavado es el favorito de quienes prueban Bruma por primera vez: cuerpo medio, notas suaves a panela y chocolate, y cero acidez agresiva. Ideal para tomar todos los días."
              ],
              cta: "Pedir con envío gratis"
            }
          ]
        },
        abandoned: {
          trigger: "Started Checkout (Klaviyo / Omnisend)",
          filter: "Placed Order = 0 · Sin entrar en este flujo los últimos 14 días",
          rule: "Recordatorio elegante sin descuento → contraste de frescura vs. supermercado → envío gratis por 48h (BRUMALIBRE).",
          nodes: [
            { type: "trigger", label: "Trigger", text: "Started Checkout (≠ Added to Cart)" },
            { type: "filter", label: "Flow Filter", text: "Placed Order = 0 · Frecuencia 14 días" },
            { type: "email", label: "Correo 1 (+1 h)", text: "Recordatorio limpio + asesoría molienda" },
            { type: "delay", text: "Delay +23 horas" },
            { type: "email", label: "Correo 2 (+24 h)", text: "Tueste semanal + válvula desgasificadora" },
            { type: "delay", text: "Delay +24 horas" },
            { type: "email", label: "Correo 3 (+48 h)", text: "Envío gratis 48h (BRUMALIBRE)" }
          ],
          emails: [
            {
              tab: "Correo 1 · +1 hora",
              subject: "Tu café quedó en espera",
              preview: "Retoma tu selección cuando tengas un minuto.",
              paragraphs: [
                "Hola Sofía,",
                "Notamos que dejaste tu pedido sin finalizar hace un momento. A veces el día interrumpe justo antes de pagar.",
                "Dejamos tu bolsa lista para que no tengas que volver a elegir el origen ni la molienda:"
              ],
              showProduct: true,
              afterParagraphs: [
                "Si tienes alguna pregunta sobre qué molienda elegir para tu cafetera o el tiempo de entrega, responde directo a este correo y nuestro equipo te orienta."
              ],
              cta: "Retomar mi pedido"
            },
            {
              tab: "Correo 2 · +24 horas",
              subject: "Tostado esta semana, no en bodega",
              preview: "Por qué vale la pena pedir café recién tostado.",
              paragraphs: [
                "Hola Sofía,",
                "Tu selección sigue lista. Si estás pensando si vale la pena pedir café online frente al del supermercado, la diferencia está en la fecha de tueste.",
                "Cada bolsa se tuesta en lotes semanales y se empaca con válvula desgasificadora para que conserve su aroma y dulzor real al prepararlo en casa."
              ],
              showProduct: true,
              afterParagraphs: [
                "Despachamos en 24–48 horas hábiles con envío rastreado hasta tu puerta."
              ],
              cta: "Finalizar compra"
            },
            {
              tab: "Correo 3 · +48 horas",
              subject: "Envío gratis para tu pedido pendiente",
              preview: "Un detalle de 48 horas para que pruebes Bruma.",
              paragraphs: [
                "Hola Sofía,",
                "Este es nuestro último mensaje sobre la bolsa que dejaste en el checkout.",
                "Para facilitarte tu primer pedido, activamos envío gratis durante las próximas 48 horas usando el código BRUMALIBRE al finalizar. Recuerda que puedes confirmar la molienda exacta para tu cafetera antes de pagar."
              ],
              showProduct: true,
              afterParagraphs: [
                "Ojalá pronto lo estés preparando en casa."
              ],
              cta: "Pedir con envío gratis"
            }
          ]
        },
        postpurchase: {
          trigger: "Placed Order / Paid for Order",
          filter: "Ninguno · Delay logístico de +7 días tras compra",
          rule: 'Conditional Split: Order contains "Grano Entero" → Rama YES: conservación de grano | Rama NO: proporción g/ml para café molido.',
          nodes: [
            { type: "trigger", label: "Trigger", text: "Placed Order / Paid for Order" },
            { type: "delay", text: "Delay +24 horas" },
            { type: "email", label: "Correo 1 (Alivio)", text: "Entrada en lote de tueste + tiempos" },
            { type: "delay", text: "Delay logístico (+7 días)" },
            { type: "split", label: "Conditional Split", text: 'Order contains "Grano Entero"' },
            {
              type: "branches",
              yesLabel: "Rama YES · Correo 2A",
              yesText: "Cuidado grano entero + reseña",
              noLabel: "Rama NO · Correo 2B",
              noText: "Receta 15g/250ml molido + reseña"
            }
          ],
          emails: [
            {
              tab: "Correo 1 · +24 horas",
              subject: "Estamos tostando tu pedido",
              preview: "Qué esperar los próximos días con tu envío.",
              paragraphs: [
                "Hola Sofía,",
                "Gracias por elegir Bruma. Tu orden ya entró en nuestro lote de tueste semanal.",
                "Como tostamos bajo demanda para garantizar frescura real, el envío tarda entre 3 y 5 días hábiles. En cuanto el paquete salga de nuestro taller recibirás el enlace de rastreo.",
                "Si necesitas ajustar la dirección de entrega o cambiar el tipo de molienda antes del empaque, responde a este correo hoy mismo."
              ],
              cta: "Revisar mi pedido"
            },
            {
              tab: "Rama YES (2A) · +7 días",
              subject: "Cómo conservar intacto tu café en grano",
              preview: "Un detalle de frescura (y una pregunta breve).",
              paragraphs: [
                "Hola Sofía,",
                "Tu café ya debería estar en tu cocina.",
                "Para que mantenga sus aromas las próximas semanas, guárdalo en su bolsa original bien cerrada, lejos de la luz y nunca en la nevera: la humedad y los olores arruinan el grano. Muélelo justo antes de preparar cada taza.",
                "¿Cómo te pareció esta cosecha? Tu reseña honesta ayuda a otros amantes del café a elegir mejor."
              ],
              cta: "Compartir mi reseña",
              ps: "P.D.: Si tu paquete aún no llega, responde a este mensaje para revisarlo enseguida."
            },
            {
              tab: "Rama NO (2B) · +7 días",
              subject: "Un tip para tus primeras tazas con Bruma",
              preview: "Proporción sugerida y cuidado del café molido.",
              paragraphs: [
                "Hola Sofía,",
                "Tu café ya debería estar contigo.",
                "Al venir molido para tu cafetera, el secreto para una taza limpia está en la proporción: prueba 15 gramos de café por cada 250 ml de agua (aprox. dos cucharadas soperas por taza) y mantén la bolsa bien sellada en un lugar fresco y seco.",
                "Nos encantaría saber qué notas sentiste en tus primeras preparaciones."
              ],
              cta: "Dejar mi reseña",
              ps: "P.D.: ¿Aún no recibes tu pedido? Responde directo a este correo y lo rastreamos hoy mismo."
            }
          ]
        }
      }
    },

    kinetix: {
      id: "kinetix",
      label: "Directo / Técnico",
      brand: "Kinetix Gear",
      niche: "Equipamiento funcional",
      incentiveNote: "10% OFF (KINETIX10 / RETOME10) · Enfoque en especificaciones y garantía",
      abandonedProduct: { name: "Rodilleras Neopreno 7 mm Pro", price: "$45.00 USD", tag: "Producto en carrito" },
      splitRule: 'Order contains "Rodilleras" (YES: Rodilleras neopreno · NO: Bandas / Muñequeras)',
      flows: {
        welcome: {
          trigger: "Added to List (Klaviyo) / Subscribed to Marketing (Omnisend) — Pop-up",
          filter: "Placed Order = 0 desde que inició el flujo",
          rule: "Comunicación sin adornos enfocada en grosor en mm, costuras reforzadas y garantía de 1 año.",
          nodes: [
            { type: "trigger", label: "Trigger", text: "Added to List · Pop-up Web" },
            { type: "filter", label: "Flow Filter", text: "Placed Order = 0" },
            { type: "email", label: "Correo 1 (0 min)", text: "Código KINETIX10 + materiales" },
            { type: "delay", text: "Delay +2 días" },
            { type: "email", label: "Correo 2 (Día 2)", text: "Durabilidad vs. látex + garantía 1 año" },
            { type: "delay", text: "Delay +2 días" },
            { type: "email", label: "Correo 3 (Día 4)", text: "Cierre + Rodilleras 7 mm Pro" }
          ],
          emails: [
            {
              tab: "Correo 1 · Inmediato",
              subject: "Código KINETIX10: tu 10% de descuento",
              preview: "Equipamiento sin adornos. Válido por 5 días.",
              paragraphs: [
                "Hola Sofía,",
                "Aquí tienes el código KINETIX10 para obtener un 10% de descuento en tu primer pedido. Expira en 5 días.",
                "En Kinetix fabricamos equipo de entrenamiento funcional pensado para aguantar carga real: rodilleras de neopreno de 7 mm, muñequeras de alta compresión y bandas textiles que no se enrollan ni pellizcan.",
                "Sin empaques innecesarios ni promesas milagrosas; solo materiales medibles y durables."
              ],
              cta: "Ver equipamiento"
            },
            {
              tab: "Correo 2 · +2 días",
              subject: "Por qué nuestras bandas no se enrollan",
              preview: "Especificaciones reales y garantía de 1 año en costuras.",
              paragraphs: [
                "Hola Sofía,",
                "Si alguna vez compraste bandas de látex barato, conoces el problema: se enrollan en mitad de la serie, resbalan con el sudor y pierden tensión en seis semanas.",
                "Nuestro set está tejido en algodón elástico grueso con doble costura reforzada y tiras internas de silicona. Resultado práctico: se mantienen fijas en sentadillas y soportan uso intenso sin deformarse.",
                "Todo el equipo cuenta con 1 año de garantía por defectos de fabricación. Tu código KINETIX10 sigue activo por 3 días más."
              ],
              cta: "Revisar especificaciones"
            },
            {
              tab: "Correo 3 · +4 días",
              subject: "Últimas horas del código KINETIX10",
              preview: "Tu 10% de descuento expira hoy.",
              paragraphs: [
                "Hola Sofía,",
                "Recordatorio final: tu descuento de bienvenida (KINETIX10) caduca hoy a medianoche.",
                "Si buscas empezar por un básico sólido, nuestras Rodilleras 7 mm Pro son el producto #1 de la tienda: compresión estable en levantamientos pesados y costura lateral reforzada para evitar roturas al ponerlas."
              ],
              cta: "Aplicar 10% OFF ahora"
            }
          ]
        },
        abandoned: {
          trigger: "Started Checkout (Klaviyo / Omnisend)",
          filter: "Placed Order = 0 · Sin entrar en este flujo los últimos 14 días",
          rule: "Despacho el mismo día antes de 2:00 p.m. → ficha técnica resumida → incentivo RETOME10 + recordatorio de tallas.",
          nodes: [
            { type: "trigger", label: "Trigger", text: "Started Checkout (≠ Added to Cart)" },
            { type: "filter", label: "Flow Filter", text: "Placed Order = 0 · Frecuencia 14 días" },
            { type: "email", label: "Correo 1 (+1 h)", text: "Acceso directo + hora de corte envío" },
            { type: "delay", text: "Delay +23 horas" },
            { type: "email", label: "Correo 2 (+24 h)", text: "Materiales + garantía 1 año + cambios" },
            { type: "delay", text: "Delay +24 horas" },
            { type: "email", label: "Correo 3 (+48 h)", text: "Código RETOME10 (48h) + tabla tallas" }
          ],
          emails: [
            {
              tab: "Correo 1 · +1 hora",
              subject: "Dejaste tu equipo en el checkout",
              preview: "Enlace directo para retomar tu pago.",
              paragraphs: [
                "Hola Sofía,",
                "Tu pedido quedó abierto antes de completar el pago. Si tuviste algún problema con la pasarela o simplemente te ocupaste, aquí tienes el acceso directo a tu selección:"
              ],
              showProduct: true,
              afterParagraphs: [
                "Los envíos salen el mismo día hábil para órdenes confirmadas antes de las 2:00 p.m., con número de guía automático. Si necesitas confirmar medidas antes de pagar, responde a este correo."
              ],
              cta: "Completar pago"
            },
            {
              tab: "Correo 2 · +24 horas",
              subject: "Especificaciones y garantía de tu equipo",
              preview: "Por qué Kinetix dura más que el promedio.",
              paragraphs: [
                "Hola Sofía,",
                "Tu selección sigue guardada para retomarla en un clic. Antes de cerrar tu compra, te resumimos el respaldo real detrás del equipo que elegiste:"
              ],
              bullets: [
                "Materiales probados: costuras reforzadas y densidad calibrada para soportar carga diaria.",
                "Garantía de 1 año: cobertura directa por defectos de fabricación.",
                "Cambios de talla: 30 días sin complicaciones si necesitas ajustar medida."
              ],
              showProduct: true,
              cta: "Volver al checkout"
            },
            {
              tab: "Correo 3 · +48 horas",
              subject: "Código RETOME10: 10% OFF por 48 horas",
              preview: "Último recordatorio de tu carrito pendiente.",
              paragraphs: [
                "Hola Sofía,",
                "Último aviso sobre el equipo que dejaste en el checkout.",
                "Si todavía lo necesitas para tu rutina esta semana, puedes aplicar un 10% de descuento con el código RETOME10 durante las próximas 48 horas. Sin extensiones ni falsos contadores de stock. Recuerda revisar la tabla de tallas si elegiste rodilleras o muñequeras."
              ],
              showProduct: true,
              cta: "Aplicar 10% OFF"
            }
          ]
        },
        postpurchase: {
          trigger: "Placed Order / Paid for Order",
          filter: "Ninguno · Delay logístico de +7 días tras compra",
          rule: 'Conditional Split: Order contains "Rodilleras" → Rama YES: cuidado de neopreno | Rama NO: lavado de bandas/silicona.',
          nodes: [
            { type: "trigger", label: "Trigger", text: "Placed Order / Paid for Order" },
            { type: "delay", text: "Delay +24 horas" },
            { type: "email", label: "Correo 1 (Alivio)", text: "Confirmación + despacho sin relleno" },
            { type: "delay", text: "Delay logístico (+7 días)" },
            { type: "split", label: "Conditional Split", text: 'Order contains "Rodilleras"' },
            {
              type: "branches",
              yesLabel: "Rama YES · Correo 2A",
              yesText: "Cuidado neopreno 7mm + reseña",
              noLabel: "Rama NO · Correo 2B",
              noText: "Cuidado bandas/silicona + reseña"
            }
          ],
          emails: [
            {
              tab: "Correo 1 · +24 horas",
              subject: "Pedido confirmado: tiempos reales de despacho",
              preview: "Estado de tu envío y canal directo de ajustes.",
              paragraphs: [
                "Hola Sofía,",
                "Tu pedido está confirmado y en fila de empaque.",
                "El tiempo estándar de entrega es de 3 a 5 días hábiles. Recibirás tu número de guía automático apenas sea recolectado por la transportadora. No enviaremos promociones innecesarias mientras tu paquete está en camino.",
                "Si detectas algún error en tu dirección o talla seleccionada, responde a este correo dentro de las próximas horas para corregirlo antes del despacho."
              ],
              cta: "Ver detalles del pedido"
            },
            {
              tab: "Rama YES (2A) · +7 días",
              subject: "Cuidado del neopreno para que no ceda",
              preview: "Evita este error común al lavar tus rodilleras.",
              paragraphs: [
                "Hola Sofía,",
                "Tu equipo ya debería estar en tus manos.",
                "Para que el neopreno de 7 mm conserve su compresión y no agarre mal olor: lávalas a mano con agua fría y déjalas secar a la sombra. Nunca las metas en secadora ni las dejes al sol directo, porque el calor degrada las fibras elásticas y debilita las costuras.",
                "¿Qué tal se sintieron en tu primera sesión? Déjanos tu valoración técnica aquí:"
              ],
              cta: "Evaluar producto",
              ps: "P.D.: ¿El pedido aún no llega? Responde a este correo con tu orden y lo revisamos hoy."
            },
            {
              tab: "Rama NO (2B) · +7 días",
              subject: "Cómo alargar la vida útil de tus bandas",
              preview: "Mantenimiento básico + valoración de compra.",
              paragraphs: [
                "Hola Sofía,",
                "Tu equipo ya debería estar contigo.",
                "Dos reglas simples de mantenimiento para que tus bandas textiles mantengan la tensión original: evita guardarlas estiradas o en lugares muy húmedos, y si las lavas después de entrenar hazlo con agua fría sin suavizante (el suavizante daña el agarre interno de silicona).",
                "Si ya las probaste entrenando, cuéntanos tu experiencia honesta:"
              ],
              cta: "Evaluar producto",
              ps: "P.D.: ¿Sigues esperando tu paquete? Responde a este correo y lo rastreamos de inmediato."
            }
          ]
        }
      }
    }
  }
};