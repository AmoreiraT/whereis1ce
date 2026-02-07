import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appTitle: 'whereis1ce',
      appSubtitle: 'Community geolocated alerts',
      loadingAlerts: 'Loading alerts...',
      mapTokenMissing: 'Mapbox token missing. Set VITE_MAPBOX_TOKEN in .env.',
      newAlert: 'Report alert',
      alertType: 'Alert type',
      description: 'Description',
      radius: 'Precision radius',
      submitAlert: 'Publish alert',
      typeInspection: 'Inspection activity',
      typeCheckpoint: 'Checkpoint',
      typeRights: 'Rights violation',
      typeSupport: 'Support point',
      formRequired: 'Fill all required fields.',
      formSuccess: 'Alert sent successfully.',
      formError: 'Could not send alert. Try again.',
      mapPopupRadius: 'Radius',
      mapPopupTime: 'Time',
      useMyLocation: 'Use my location',
      alertsCount: 'Alerts: {{count}}',
      mapMoveHint: 'Move the map and keep the pin where the alert happened',
      centerHint: 'The alert location is the map pin at the center.',
      closeComposer: 'Close',
      selectedLocation: 'Selected location',
      descriptionPlaceholder: 'Describe what is happening and useful context for others.',
      snapHalf: '50%',
      snapFull: '100%',
      searchLocation: 'Search locations, neighborhoods or addresses',
      searchLoading: 'Searching locations...',
      searchEmpty: 'No matches found.',
      clear: 'Clear',
      hintDismiss: 'Got it',
      longPressHint: 'Press and hold to report here',
      currentTime: 'Time',
      themeDark: 'Dark mode',
      themeLight: 'Light mode',
      legalTitle: 'Legal terms',
      legalDisclaimer:
        'Important: this is an informational guide, not legal advice. Laws may change and local rules vary.',
      legalPurposeTitle: 'Political and social purpose',
      legalPurposeBody:
        'This project supports community transparency, anti-racist protection and civil rights documentation. It does not support violence, doxxing or direct interference in public operations.',
      legalBrTitle: 'Legal basis in Brazil',
      legalBrPoint1:
        'CF/88 protects freedom of expression and access to information, with dignity and equality as constitutional pillars.',
      legalBrPoint2:
        'The app is anti-racist and aligned with reporting discriminatory practices while respecting legal limits.',
      legalBrPoint3:
        'LGPD principles apply: data minimization, transparency, and response to abusive content reports.',
      legalUsTitle: 'Legal basis in the United States',
      legalUsPoint1:
        'Public-interest speech generally receives First Amendment protection when there is no direct operational interference.',
      legalUsPoint2: 'The app uses area-level reporting and avoids personal identification of officers or third parties.',
      legalUsPoint3:
        'The project does not provide evasion instructions and focuses on rights-aware community alerts.',
      legalSafeguardsTitle: 'Mandatory safeguards',
      legalSafeguard1: 'No doxxing: no personal names, plates, photos, addresses or social profiles.',
      legalSafeguard2: 'No threats or violence calls against any person or group.',
      legalSafeguard3: 'Area-level granularity only; avoid exact tactical coordinates.',
      legalSafeguard4: 'Moderation and removal flow for abusive, false or harmful content.',
      legalSafeguard5: 'Human-rights purpose with educational and civic transparency framing.',
    },
  },
  pt: {
    translation: {
      appTitle: 'whereis1ce',
      appSubtitle: 'Alertas comunitários geolocalizados',
      loadingAlerts: 'Carregando alertas...',
      mapTokenMissing: 'Token do Mapbox ausente. Defina VITE_MAPBOX_TOKEN no .env.',
      newAlert: 'Reportar alerta',
      alertType: 'Tipo de alerta',
      description: 'Descrição',
      radius: 'Raio de precisão',
      submitAlert: 'Publicar alerta',
      typeInspection: 'Fiscalização',
      typeCheckpoint: 'Checkpoint',
      typeRights: 'Violação de direitos',
      typeSupport: 'Ponto de apoio',
      formRequired: 'Preencha todos os campos obrigatórios.',
      formSuccess: 'Alerta enviado com sucesso.',
      formError: 'Não foi possível enviar o alerta. Tente novamente.',
      mapPopupRadius: 'Raio',
      mapPopupTime: 'Hora',
      useMyLocation: 'Usar minha localização',
      alertsCount: 'Alertas: {{count}}',
      mapMoveHint: 'Mova o mapa e mantenha o pin no local do alerta',
      centerHint: 'A localização do alerta é o pin no centro do mapa.',
      closeComposer: 'Fechar',
      selectedLocation: 'Local selecionado',
      descriptionPlaceholder: 'Descreva o que está acontecendo e o contexto útil para a comunidade.',
      snapHalf: '50%',
      snapFull: '100%',
      searchLocation: 'Buscar locais, bairros ou endereços',
      searchLoading: 'Buscando localizações...',
      searchEmpty: 'Nenhum resultado encontrado.',
      clear: 'Limpar',
      hintDismiss: 'Entendi',
      longPressHint: 'Pressione e segure para reportar aqui',
      currentTime: 'Hora',
      themeDark: 'Modo escuro',
      themeLight: 'Modo claro',
      legalTitle: 'Termos legais',
      legalDisclaimer:
        'Aviso importante: este conteúdo é informativo e não substitui aconselhamento jurídico profissional.',
      legalPurposeTitle: 'Finalidade política e social',
      legalPurposeBody:
        'O projeto promove transparência comunitária, proteção antirracista e documentação de violações de direitos. É proibido usar a plataforma para violência, perseguição, doxxing ou obstrução direta de operações.',
      legalBrTitle: 'Base legal no Brasil',
      legalBrPoint1:
        'A CF/88 assegura liberdade de expressão e direito à informação, com igualdade e dignidade como fundamentos centrais.',
      legalBrPoint2:
        'A proposta é antirracista e voltada à denúncia de práticas discriminatórias dentro dos limites legais.',
      legalBrPoint3:
        'Aplicam-se princípios da LGPD: minimização de dados, transparência e resposta a denúncias de conteúdo abusivo.',
      legalUsTitle: 'Base legal nos EUA',
      legalUsPoint1:
        'Discurso de interesse público tende a ter proteção da Primeira Emenda quando não há interferência operacional direta.',
      legalUsPoint2:
        'O app trabalha com granularidade por área e evita identificação pessoal de agentes ou terceiros.',
      legalUsPoint3:
        'A plataforma não fornece instruções de evasão e prioriza alertas comunitários de direitos civis.',
      legalSafeguardsTitle: 'Salvaguardas obrigatórias',
      legalSafeguard1: 'Proibido doxxing: sem nomes, placas, fotos, endereços ou perfis sociais.',
      legalSafeguard2: 'Proibido convocar violência, ameaça ou perseguição contra qualquer pessoa.',
      legalSafeguard3: 'Granularidade por área/bairro/cidade, evitando coordenadas táticas exatas.',
      legalSafeguard4: 'Fluxo de moderação para remoção de conteúdo abusivo, falso ou perigoso.',
      legalSafeguard5: 'Finalidade explícita de direitos humanos e transparência cívica.',
    },
  },
  es: {
    translation: {
      appTitle: 'whereis1ce',
      appSubtitle: 'Alertas comunitarias geolocalizadas',
      loadingAlerts: 'Cargando alertas...',
      mapTokenMissing: 'Falta el token de Mapbox. Define VITE_MAPBOX_TOKEN en .env.',
      newAlert: 'Reportar alerta',
      alertType: 'Tipo de alerta',
      description: 'Descripción',
      radius: 'Radio de precisión',
      submitAlert: 'Publicar alerta',
      typeInspection: 'Fiscalización',
      typeCheckpoint: 'Control policial',
      typeRights: 'Violación de derechos',
      typeSupport: 'Punto de apoyo',
      formRequired: 'Completa todos los campos obligatorios.',
      formSuccess: 'Alerta enviada correctamente.',
      formError: 'No fue posible enviar la alerta. Intenta nuevamente.',
      mapPopupRadius: 'Radio',
      mapPopupTime: 'Hora',
      useMyLocation: 'Usar mi ubicación',
      alertsCount: 'Alertas: {{count}}',
      mapMoveHint: 'Mueve el mapa y deja el pin sobre el lugar de la alerta',
      centerHint: 'La ubicación de la alerta es el pin en el centro del mapa.',
      closeComposer: 'Cerrar',
      selectedLocation: 'Ubicación seleccionada',
      descriptionPlaceholder: 'Describe lo que ocurre y el contexto útil para la comunidad.',
      snapHalf: '50%',
      snapFull: '100%',
      searchLocation: 'Buscar lugares, barrios o direcciones',
      searchLoading: 'Buscando ubicaciones...',
      searchEmpty: 'No se encontraron resultados.',
      clear: 'Limpiar',
      hintDismiss: 'Entendido',
      longPressHint: 'Mantén presionado para reportar aquí',
      currentTime: 'Hora',
      themeDark: 'Modo oscuro',
      themeLight: 'Modo claro',
      legalTitle: 'Términos legales',
      legalDisclaimer:
        'Aviso importante: este contenido es informativo y no reemplaza asesoría legal profesional.',
      legalPurposeTitle: 'Finalidad política y social',
      legalPurposeBody:
        'El proyecto promueve transparencia comunitaria, protección antirracista y documentación de violaciones de derechos. Se prohíbe usar la plataforma para violencia, persecución, doxxing o interferencia directa en operaciones.',
      legalBrTitle: 'Base legal en Brasil',
      legalBrPoint1:
        'La CF/88 protege la libertad de expresión y el derecho a la información, con igualdad y dignidad como ejes.',
      legalBrPoint2:
        'La propuesta es antirracista y enfocada en reportar prácticas discriminatorias dentro de límites legales.',
      legalBrPoint3:
        'Se aplican principios de la LGPD: minimización de datos, transparencia y respuesta a reportes abusivos.',
      legalUsTitle: 'Base legal en EE. UU.',
      legalUsPoint1:
        'El discurso de interés público suele estar protegido por la Primera Enmienda cuando no hay interferencia operativa directa.',
      legalUsPoint2: 'La app trabaja con granularidad por zona y evita identificación personal de agentes o terceros.',
      legalUsPoint3:
        'La plataforma no ofrece instrucciones de evasión y prioriza alertas comunitarias de derechos civiles.',
      legalSafeguardsTitle: 'Salvaguardas obligatorias',
      legalSafeguard1: 'Prohibido doxxing: sin nombres, placas, fotos, direcciones o perfiles sociales.',
      legalSafeguard2: 'Prohibido convocar violencia, amenazas o persecución contra cualquier persona.',
      legalSafeguard3: 'Granularidad por zona/barrio/ciudad, evitando coordenadas tácticas exactas.',
      legalSafeguard4: 'Flujo de moderación para remover contenido abusivo, falso o peligroso.',
      legalSafeguard5: 'Finalidad explícita de derechos humanos y transparencia cívica.',
    },
  },
};

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
