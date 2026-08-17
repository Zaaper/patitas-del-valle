export const site = {
  name: 'Patitas del Valle — Veterinaria Móvil',
  shortName: 'Patitas del Valle',
  whatsappNumber: '56940153459',
  phoneNumber: '+56940153459',
  phoneDisplay: '+56 9 4015 3459',
  coverage: 'Valle de Cabildo',
  base: 'La Viña',
  hours: 'Urgencias disponibles 24/7',
  whatsappMessage:
    'Hola, necesito solicitar atención veterinaria. Me encuentro en [localidad] y el animal es un/a [especie].',
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Contacto', href: '#contacto' },
  ],
  services: [
    {
      icon: 'siren',
      title: 'Urgencias veterinarias 24/7',
      description: 'Recibimos solicitudes a toda hora y te orientamos sobre los pasos a seguir mientras coordinamos la atención.',
    },
    {
      icon: 'vehicle',
      title: 'Atención veterinaria a domicilio',
      description: 'Nos trasladamos hasta donde se encuentra el animal para evaluarlo en su propio entorno.',
    },
    {
      icon: 'companions',
      title: 'Perros y gatos',
      description: 'Atención cercana para perros y gatos, desde controles hasta situaciones que requieren evaluación oportuna.',
    },
    {
      icon: 'horse',
      title: 'Caballos y animales de campo',
      description: 'Atención móvil pensada para la realidad rural del valle y para animales cuyo traslado puede ser difícil.',
    },
    {
      icon: 'followup',
      title: 'Controles y seguimiento',
      description: 'Coordinamos controles y acompañamos la evolución del animal con comunicación clara y directa.',
    },
  ],
  faqs: [
    {
      question: '¿En qué localidades atienden?',
      answer: 'Trabajamos desde La Viña y recibimos solicitudes de todas las localidades del Valle de Cabildo. Al contactarnos, comparte tu sector y ubicación para coordinar el traslado.',
    },
    {
      question: '¿Atienden urgencias durante la noche?',
      answer: 'Sí. Recibimos solicitudes de urgencia las 24 horas, todos los días. Llama o escribe por WhatsApp para contarnos qué ocurre y poder orientarte.',
    },
    {
      question: '¿Qué animales pueden atender?',
      answer: 'Atendemos perros, gatos, caballos, cerdos y otros animales del hogar o del campo. Cuéntanos la especie y la situación al solicitar la visita.',
    },
    {
      question: '¿Cómo solicito una visita?',
      answer: 'Puedes escribirnos por WhatsApp o llamar. Indica qué le ocurre al animal, la especie, tu localidad y una referencia clara para llegar.',
    },
    {
      question: '¿Debo trasladar a mi animal?',
      answer: 'Nuestro servicio es móvil: nos desplazamos hasta donde está el animal. Antes de moverlo, consúltanos para recibir una orientación prudente según la situación.',
    },
    {
      question: '¿Cómo comparto mi ubicación?',
      answer: 'Desde WhatsApp puedes adjuntar tu ubicación actual o enviar un punto del mapa. Agrega también el nombre del sector y una referencia de acceso, especialmente en zonas rurales.',
    },
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;
export const phoneHref = `tel:${site.phoneNumber}`;
