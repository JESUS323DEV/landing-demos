/* Textos legales de ejemplo para la demo de Brilash.
   Los datos entre [corchetes] son pendientes: hay que sustituirlos por los reales del titular.
   No son un documento legal válido hasta que se revisen. */

export const legal = {
  aviso: {
    title: 'Aviso legal',
    short: 'Aviso legal',
    updated: 'Última actualización: [fecha]',
    sections: [
      {
        h: 'Titular del sitio web',
        p: [
          'Este sitio web pertenece a Insumos Brilash, cuyo titular es [nombre o razón social], con NIF [NIF] y domicilio en [dirección], Barcelona, España.',
          'Puedes escribirnos a [correo electrónico] o por WhatsApp.',
        ],
      },
      {
        h: 'Objeto',
        p: ['Esta web presenta la actividad de Insumos Brilash, importadores directos de insumos para pestañas, con venta al por mayor y al por menor.'],
      },
      {
        h: 'Propiedad intelectual',
        p: ['Los textos, imágenes, logotipos y el diseño de este sitio son propiedad de su titular o se usan con licencia. No se pueden copiar ni reproducir sin permiso.'],
      },
      {
        h: 'Responsabilidad',
        p: ['Hacemos lo posible por mantener la información al día, pero no garantizamos que esté libre de errores. Los precios y la disponibilidad se confirman al hacer el pedido.'],
      },
      {
        h: 'Legislación aplicable',
        p: ['Este aviso se rige por la legislación española. Para cualquier conflicto serán competentes los juzgados y tribunales de Barcelona, salvo que la ley disponga otra cosa.'],
      },
    ],
  },

  privacidad: {
    title: 'Política de privacidad',
    short: 'Privacidad',
    updated: 'Última actualización: [fecha]',
    sections: [
      {
        h: 'Quién es el responsable',
        p: ['El responsable del tratamiento de tus datos es [nombre o razón social], con NIF [NIF], domicilio en [dirección] y correo [correo electrónico].'],
      },
      {
        h: 'Qué datos recogemos',
        p: [
          'Solo los que escribes en el formulario de contacto: tu nombre y tu mensaje.',
          'Esta web no guarda esos datos en ningún servidor. Al enviar el formulario se abre WhatsApp con tu mensaje ya escrito, y solo se envía si tú pulsas enviar dentro de WhatsApp. Desde ese momento, el servicio de mensajería se rige por su propia política de privacidad.',
        ],
      },
      {
        h: 'Para qué los usamos',
        p: ['Para responder a tus dudas y a tus pedidos. No los usamos para enviarte publicidad ni los cedemos a terceros.'],
      },
      {
        h: 'Base legal',
        p: ['Tu consentimiento, que das al enviar el mensaje por tu propia iniciativa (artículo 6.1.a del Reglamento General de Protección de Datos).'],
      },
      {
        h: 'Cuánto tiempo los conservamos',
        p: ['El tiempo necesario para atender tu consulta o tu pedido y, después, durante los plazos que exija la ley.'],
      },
      {
        h: 'Tus derechos',
        p: [
          'Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación y la portabilidad de tus datos escribiendo a [correo electrónico].',
          'Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
        ],
      },
    ],
  },

  cookies: {
    title: 'Política de cookies',
    short: 'Cookies',
    updated: 'Última actualización: [fecha]',
    sections: [
      {
        h: 'Qué son las cookies',
        p: ['Son pequeños archivos que una web guarda en tu dispositivo para recordar información sobre tu visita.'],
      },
      {
        h: 'Qué cookies usamos',
        p: ['Esta web no usa cookies de análisis, de publicidad ni de seguimiento. Por eso no te mostramos un aviso para aceptarlas.'],
      },
      {
        h: 'Servicios de terceros',
        p: ['Las tipografías se cargan desde Google Fonts. Al hacerlo, Google puede recibir tu dirección IP. Si en el futuro añadimos analítica, mapas u otros servicios que usen cookies, te lo diremos aquí y te pediremos permiso antes de activarlos.'],
      },
      {
        h: 'Cómo borrarlas o bloquearlas',
        p: ['Puedes eliminar o bloquear las cookies desde la configuración de tu navegador. Cada navegador lo hace de forma distinta, y su ayuda te explica los pasos.'],
      },
      {
        h: 'Cambios en esta política',
        p: ['Podemos actualizar este texto si cambia el funcionamiento de la web. La fecha de arriba indica la última revisión.'],
      },
    ],
  },
}
