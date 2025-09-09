import { QuizStep } from './types';

export const QUIZ_STEPS: QuizStep[] = [
  // 4 new questions from the last request
  {
    type: 'question',
    id: 'frequency_new',
    text: '¿Con qué frecuencia consumes pornografía?',
    options: [
      'Todos los días',
      '2 a 3 veces por semana',
      '1 vez por semana',
      'Casi nunca',
    ],
  },
  {
    type: 'question',
    id: 'hindering_life',
    text: '¿Ya sentiste que la pornografía está obstaculizando tu vida?',
    options: [
        'Sí, claramente',
        'A veces',
        'No estoy seguro',
        'No, yo controlo bien',
    ],
  },
  {
    type: 'question',
    id: 'physical_symptoms',
    text: '¿Ya sentiste alguno de estos síntomas después del uso frecuente de pornografía?',
    options: [
        'Disfunción eréctil',
        'Eyaculación precoz',
        'Falta de libido',
        'Pérdida de sensibilidad',
    ],
  },
  {
    type: 'question',
    id: 'mental_symptoms',
    text: 'Y en tu mente, ¿ya percibiste alguna de estas señales?',
    options: [
        'Dificultad de concentración/foco',
        'Procrastinación',
        'Pérdida de memoria',
        'Ansiedad o depresión',
        'Baja autoestima',
    ],
  },
  // Questions from the previous set of screenshots
  {
    type: 'question',
    id: 'triggers',
    text: '¿Qué situaciones te llevan más a consumir pornografía?',
    options: ['Redes sociales', 'Aburrimiento/soledad', 'Estrés', 'Curiosidad'],
  },
  {
    type: 'question',
    id: 'attempts_to_quit',
    text: '¿Alguna vez has intentado parar?',
    options: [
      'Sí, varias veces y no lo conseguí',
      'Sí, pero por poco tiempo',
      'No, nunca lo intenté de verdad',
    ],
  },
  {
    type: 'question',
    id: 'desire_to_stop',
    text: 'De 1 a 10, ¿cuánto te gustaría que esto dejara de suceder?',
    subtext: ['Siendo 1 = No me gustaría', 'Y 10 = Me gustaría mucho que esto parara'],
    options: ['1', '4', '7', '10'],
  },
  {
    type: 'question',
    id: 'heard_is_harmless',
    text: '¿Has oído en algún lugar que este tipo de cosa no hace mal? ¿O incluso alguien diciendo que es bueno para el cuerpo?',
    options: ['Sí, ya oí bastante eso', 'Nunca oí eso'],
  },
  // Info slide 1
  {
    type: 'info',
    id: 'industry_info',
    content: [
      "Independientemente de que ya hayas visto o no, esto **¡sucede!** Gente diciendo que la po**grafía no hace mal... que hasta puede ser 'saludable'.",
      "Pero la verdad es que existe un motivo para que oigas esto: **dinero**.",
      "La **industria po**gráfica** es una de las que más dinero mueve en el mundo — **billones de dólares todos los años**.",
      "¿Y quién se lucra con esto?",
      "• Plataformas gigantes que viven de clics y anuncios.",
      "• Sitios que necesitan que sigas adicto para generar más visualizaciones.",
      "• Empresas que saben exactamente cómo manipular tu cerebro para atraparte cada vez más.",
      "Ellos **quieren que creas que no tienes un problema**, porque así sigues atrapado en el ciclo... y ellos continúan lucrándose.",
    ],
    image: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDgwIiBoZWlnaHQ9IjcyMCIgdmlld0JveD0iMCAwIDEwODAgNzIwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ3aGl0ZSIvPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZjNmNGY2Ii8+PHBhdGggZD0iTTQwIDMwIEwxMDAgMzAgTTQwIDQwIEwxMDAgNDAgTTQwIDUwIEwxMDAgNTAiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHRleHQgeD0iMTIwIiB5PSI0OCIgZm9udC1mYW1pbHk9Ik1vbnRzZXJyYXQsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9ImJsYWNrIj5NZW7Dumk8L3RleHQ+PHJlY3QgeD0iNDkwIiB5PSIyMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI0MCIgZmlsbD0iI2ZhY2MxNSIvPjx0ZXh0IHg9IjUxMiIgeT0iNTAiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iYmxhY2siPkpCcjwvdGV4dD48dGV4dCB4PSI3NTAiIHk9IjUwIiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiNmOTczMTYiPk5PVElDSUFTPC90ZXh0PjxwYXRoIGQ9Ik05NTAgMjUgYSAxNSAxNSAwIDEgMSAwIDMwIGEgMTUgMTUgMCAxIDEgMCAtMzAgTTk3NSA1NSBsIDIwIDIwIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjQiIGZpbGw9Im5vbmUiLz48dGV4dCB4PSIxMDAwIiB5PSI0OCIgZm9udC1mYW1pbHk9Ik1vbnRzZXJyYXQsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9ImJsYWNrIj5CdXNjYXI8L3RleHQ+PGZvcmVpZ25PYmplY3QgeD0iMTAwIiB5PSIxNTAiIHdpZHRoPSI4ODAiIGhlaWdodD0iNTAwIj48cCB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94aHRtbCIgc3R5bGU9ImZvbnQtZmFtaWx5OiAnTW9udHNlcnJhdCcsIHNhbnMtc2VyaWY7IGZvbnQtc2l6ZTogNjRweDsgbGluZS1oZWlnaHQ6IDEuMjsgZm9udC13ZWlnaHQ6IDkwMDsgdGV4dC1hbGlnbjogY2VudGVyOyBjb2xvcjogYmxhY2s7IG1hcmdpbjowOyI+TGEgaW5kdXN0cmlhIGRlbCBlbnRyZXRlbmltaWVudG8gcGFyYSBhZHVsdG9zIGNyZWNlIGR1cmFudGUgbGEgcGFuZGVtaWEgeSBzdXBlcmEgYSBzaXRpb3MgY29tbyBDTk4sIE5ldGZsaXggeSBBbWF6b248L3A+PC9mb3JlaWduT2JqZWN0Pjwvc3ZnPg==',
    outro: 'Ahora que sabes quién es el verdadero enemigo, vamos a ver cómo vas a vencerlo de una vez por todas... ¿Quieres continuar?',
  },
  // Question about relationship
  {
    type: 'question',
    id: 'relationship_status',
    text: '¿Estás en una relación o noviazgo?',
    options: [
        'Sí, estoy casado',
        'Sí, estoy de novio/comprometido',
        'No, pero me gusta mucho alguien',
        'Por el momento no',
    ],
  },
  // Divorce info presented as a question
  {
    type: 'question',
    id: 'save_relationship',
    text: 'Piensa en tu relación, ¿quieres salvarla de esto?',
    subtext: ["¿Sabías que el 60% de los divorcios en EUA involucran pornografía?"],
    options: [
        '¡Sí, quiero!',
        'No me importa',
    ],
  },
  {
    type: 'question',
    id: 'knowledge_of_damage',
    text: 'Estudios muestran que cuanto antes pares, mayores son las posibilidades de revertir todos los daños de la pornografía. ¿Lo sabías?',
    options: ['Sí, ya lo sabía', 'No, me estoy enterando ahora'],
  },
  {
    type: 'question',
    id: 'desired_benefit',
    text: '¿Cuál de estos beneficios te gustaría sentir primero?',
    options: [
      'Aumento de energía y disposición',
      'Más confianza sexual',
      'Foco y disciplina',
      'Mejorar la relación',
    ],
  },
  {
    type: 'question',
    id: 'willing_to_follow_plan',
    text: '¿Estarías dispuesto a seguir un plan práctico de solo 28 días para cambiar tu vida?',
    options: ['Sí, quiero empezar ya', 'Tal vez, si es simple', 'No sé'],
  },
  {
    type: 'question',
    id: 'agree_on_method',
    text: '¿Estás de acuerdo en que solo querer parar no es suficiente, y que se necesita un método paso a paso?',
    options: ['Sí, estoy de acuerdo', 'No estoy seguro'],
  },
];