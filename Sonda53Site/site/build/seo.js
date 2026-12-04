/* SONDA53 SEO data: domain, URL map, titles and descriptions per page and language.
   Change BASE when the final domain is known, then run: node build/build.js */
const BASE = "https://sonda53.com";
const LANGS = ["pt", "en", "es"];
const HREFLANG = { pt: "pt-BR", en: "en", es: "es" };
const LOCALE = { pt: "pt_BR", en: "en_US", es: "es_ES" };
const PREFIX = { pt: "", en: "en/", es: "es/" };
const PHONE = "+55-98-98160-3956";
const IG = { ass: "sondaassessoria", edu: "sonda53edu", esp: "sondaesports" };
const SRV = require("./servicos.json");

/* one folder per site; each section of the source page becomes its own URL */
const SITES = {
  hub: { file: "index.html", dir: "", color: "#001F34", pages: { inicio: "" } },
  ass: { file: "assessoria.html", dir: "assessoria/", color: "#001F34", list: "servicos", srvDir: "servicos/",
    pages: { inicio: "", servicos: "servicos/", portfolio: "portfolio/", sobre: "sobre/", contato: "contato/" } },
  edu: { file: "edu.html", dir: "edu/", color: "#441A1B", list: "programas", srvDir: "programas/",
    pages: { inicio: "", programas: "programas/", trilha: "monte-sua-trilha/", pratica: "na-pratica/", sobre: "sobre/", contato: "contato/" } },
  esp: { file: "esports.html", dir: "esports/", color: "#05080c", list: "eventos", srvDir: "eventos/",
    pages: { inicio: "", eventos: "eventos/", portfolio: "replays/", sobre: "sobre/", contato: "contato/" } },
};

const BRAND = {
  hub: { pt: "SONDA53", en: "SONDA53", es: "SONDA53" },
  ass: { pt: "SONDA53 Assessoria", en: "SONDA53 Agency", es: "SONDA53 Agencia" },
  edu: { pt: "SONDA53 EDU", en: "SONDA53 EDU", es: "SONDA53 EDU" },
  esp: { pt: "SONDA E-sports", en: "SONDA E-sports", es: "SONDA E-sports" },
};

/* breadcrumb labels */
const LABEL = {
  servicos: ["Serviços", "Services", "Servicios"], portfolio: ["Portfólio", "Portfolio", "Portafolio"],
  sobre: ["Sobre", "About", "Nosotros"], contato: ["Contato", "Contact", "Contacto"],
  programas: ["Programas", "Programs", "Programas"], trilha: ["Monte sua trilha", "Build your path", "Arma tu ruta"],
  pratica: ["Na prática", "In action", "En la práctica"], eventos: ["Eventos", "Events", "Eventos"],
  replays: ["Replays", "Replays", "Replays"],
};

/* [title, description] per language */
const META = {
  hub: {
    inicio: {
      pt: ["SONDA53 | Assessoria de marketing, treinamentos e e-sports", "A SONDA53 reúne três operações: assessoria de marketing digital, treinamentos corporativos de marketing e cobertura ao vivo de lutas e campeonatos de e-sports."],
      en: ["SONDA53 | Marketing agency, corporate training and e-sports", "SONDA53 brings together three operations: a digital marketing agency, corporate marketing training and live coverage of fights and e-sports tournaments."],
      es: ["SONDA53 | Agencia de marketing, capacitación y e-sports", "SONDA53 reúne tres operaciones: agencia de marketing digital, capacitación corporativa en marketing y cobertura en vivo de luchas y torneos de e-sports."] } },
  ass: {
    inicio: {
      pt: ["SONDA53 Assessoria | Agência de marketing digital", "Assessoria de marketing digital: criação de sites, gestão de redes sociais, tráfego pago, design, rebranding e produção audiovisual. Peça uma proposta sob medida."],
      en: ["SONDA53 Agency | Digital marketing agency", "Digital marketing agency: website design, social media management, paid ads, design, rebranding and video production. Request a tailored proposal."],
      es: ["SONDA53 Agencia | Agencia de marketing digital", "Agencia de marketing digital: creación de webs, gestión de redes sociales, tráfico pago, diseño, rebranding y producción audiovisual. Pide una propuesta a medida."] },
    servicos: {
      pt: ["Serviços de marketing digital | SONDA53 Assessoria", "Sites, redes sociais, tráfego pago no Meta e no Google, design gráfico, rebranding e audiovisual, com método em cinco etapas e planos sob consulta."],
      en: ["Digital marketing services | SONDA53 Agency", "Websites, social media, Meta and Google ads, graphic design, rebranding and video, with a five-step method and plans on request."],
      es: ["Servicios de marketing digital | SONDA53 Agencia", "Webs, redes sociales, tráfico pago en Meta y Google, diseño gráfico, rebranding y audiovisual, con un método en cinco etapas y planes a consultar."] },
    portfolio: {
      pt: ["Portfólio de marketing digital | SONDA53 Assessoria", "Sites, campanhas, identidades visuais e vídeos criados pela SONDA53 Assessoria para marcas que querem crescer."],
      en: ["Digital marketing portfolio | SONDA53 Agency", "Websites, campaigns, visual identities and videos created by SONDA53 Agency for brands that want to grow."],
      es: ["Portafolio de marketing digital | SONDA53 Agencia", "Webs, campañas, identidades visuales y videos creados por SONDA53 Agencia para marcas que quieren crecer."] },
    sobre: {
      pt: ["Sobre a agência | SONDA53 Assessoria", "Uma agência de marketing que trabalha como missão espacial: estratégia, calendário e números acompanhados pela mesma equipe que cria."],
      en: ["About the agency | SONDA53 Agency", "A marketing agency that works like a space mission: strategy, calendar and numbers watched by the same team that creates."],
      es: ["Sobre la agencia | SONDA53 Agencia", "Una agencia de marketing que trabaja como misión espacial: estrategia, calendario y números seguidos por el mismo equipo que crea."] },
    contato: {
      pt: ["Contato e proposta | SONDA53 Assessoria", "Peça uma proposta de marketing digital sob medida: responda três perguntas ou fale com a equipe pelo WhatsApp."],
      en: ["Contact and proposal | SONDA53 Agency", "Request a tailored digital marketing proposal: answer three questions or talk to the team on WhatsApp."],
      es: ["Contacto y propuesta | SONDA53 Agencia", "Pide una propuesta de marketing digital a medida: responde tres preguntas o habla con el equipo por WhatsApp."] } },
  edu: {
    inicio: {
      pt: ["SONDA53 EDU | Treinamentos de marketing para empresas", "Treinamentos corporativos de marketing e vendas, estruturação de marketing interno, palestras e workshops para empresas de todos os portes."],
      en: ["SONDA53 EDU | Marketing training for companies", "Corporate marketing and sales training, in-house marketing set-up, talks and workshops for companies of every size."],
      es: ["SONDA53 EDU | Capacitación en marketing para empresas", "Capacitación corporativa en marketing y ventas, estructuración de marketing interno, charlas y talleres para empresas de todos los tamaños."] },
    programas: {
      pt: ["Programas de treinamento corporativo | SONDA53 EDU", "Treinamento de equipes, marketing interno e palestras: três programas em formato de palestra, workshop, mentoria ou imersão."],
      en: ["Corporate training programs | SONDA53 EDU", "Team training, in-house marketing and talks: three programs delivered as talks, workshops, mentoring or immersions."],
      es: ["Programas de capacitación corporativa | SONDA53 EDU", "Capacitación de equipos, marketing interno y charlas: tres programas en formato de charla, taller, mentoría o inmersión."] },
    trilha: {
      pt: ["Monte a trilha de treinamento da sua equipe | SONDA53 EDU", "Responda três perguntas e veja na hora a trilha de treinamento ideal para a sua empresa: objetivo, tamanho e formato."],
      en: ["Build your team's training path | SONDA53 EDU", "Answer three questions and instantly see the right training path for your company: goal, size and format."],
      es: ["Arma la ruta de capacitación de tu equipo | SONDA53 EDU", "Responde tres preguntas y mira al instante la ruta de capacitación ideal para tu empresa: objetivo, tamaño y formato."] },
    pratica: {
      pt: ["Treinamentos na prática | SONDA53 EDU", "Fotos, vídeos e depoimentos de treinamentos, palestras e mentorias da SONDA53 EDU."],
      en: ["Training in action | SONDA53 EDU", "Photos, videos and testimonials from SONDA53 EDU trainings, talks and mentoring."],
      es: ["Capacitación en la práctica | SONDA53 EDU", "Fotos, videos y testimonios de capacitaciones, charlas y mentorías de SONDA53 EDU."] },
    sobre: {
      pt: ["Sobre nós | SONDA53 EDU", "A EDU ensina o que a SONDA53 faz todos os dias: métodos testados em marcas reais, com resultado medido."],
      en: ["About us | SONDA53 EDU", "EDU teaches what SONDA53 does every day: methods tested on real brands, with measured results."],
      es: ["Sobre nosotros | SONDA53 EDU", "EDU enseña lo que SONDA53 hace todos los días: métodos probados en marcas reales, con resultados medidos."] },
    contato: {
      pt: ["Contato | SONDA53 EDU", "Peça uma proposta de treinamento para a sua equipe: responda três perguntas ou fale com a EDU pelo WhatsApp."],
      en: ["Contact | SONDA53 EDU", "Request a training proposal for your team: answer three questions or talk to EDU on WhatsApp."],
      es: ["Contacto | SONDA53 EDU", "Pide una propuesta de capacitación para tu equipo: responde tres preguntas o habla con EDU por WhatsApp."] } },
  esp: {
    inicio: {
      pt: ["SONDA E-sports | Cobertura ao vivo de lutas e Free Fire", "Cobertura esportiva completa: filmagem, transmissão ao vivo e highlights de jiu-jitsu, muay thai, taekwondo e campeonatos de Free Fire."],
      en: ["SONDA E-sports | Live coverage of fights and Free Fire", "Full sports coverage: filming, live streaming and highlights of jiu-jitsu, muay thai, taekwondo and Free Fire tournaments."],
      es: ["SONDA E-sports | Cobertura en vivo de luchas y Free Fire", "Cobertura deportiva completa: filmación, transmisión en vivo y highlights de jiu-jitsu, muay thai, taekwondo y torneos de Free Fire."] },
    eventos: {
      pt: ["Eventos e transmissões ao vivo | SONDA E-sports", "Agenda de eventos e serviços para organizadores: captação com várias câmeras, transmissão com placar, highlights e cortes para redes."],
      en: ["Events and live broadcasts | SONDA E-sports", "Event schedule and services for organisers: multi-camera capture, scoreboard streaming, highlights and social media cuts."],
      es: ["Eventos y transmisiones en vivo | SONDA E-sports", "Agenda de eventos y servicios para organizadores: varias cámaras, transmisión con marcador, highlights y cortes para redes."] },
    portfolio: {
      pt: ["Replays e highlights | SONDA E-sports", "Replays, nocautes, finais e bastidores de lutas e campeonatos de Free Fire filmados pela SONDA E-sports."],
      en: ["Replays and highlights | SONDA E-sports", "Replays, knockouts, finals and backstage from fights and Free Fire tournaments filmed by SONDA E-sports."],
      es: ["Replays y highlights | SONDA E-sports", "Replays, nocauts, finales y detrás de escena de luchas y torneos de Free Fire filmados por SONDA E-sports."] },
    sobre: {
      pt: ["Sobre nós | SONDA E-sports", "Do Free Fire ao tatame: a história da SONDA E-sports e a equipe por trás das câmeras."],
      en: ["About us | SONDA E-sports", "From Free Fire to the mat: the SONDA E-sports story and the crew behind the cameras."],
      es: ["Sobre nosotros | SONDA E-sports", "Del Free Fire al tatami: la historia de SONDA E-sports y el equipo detrás de las cámaras."] },
    contato: {
      pt: ["Contato | SONDA E-sports", "Vamos transmitir o seu evento? Peça uma proposta de cobertura ou fale com a equipe pelo WhatsApp."],
      en: ["Contact | SONDA E-sports", "Shall we broadcast your event? Request a coverage proposal or talk to the team on WhatsApp."],
      es: ["Contacto | SONDA E-sports", "¿Transmitimos tu evento? Pide una propuesta de cobertura o habla con el equipo por WhatsApp."] } },
};

/* tagline on the share image (Open Graph) */
const OG = {
  hub: { pt: "Assessoria, educação e e-sports", en: "Agency, education and e-sports", es: "Agencia, educación y e-sports" },
  ass: { pt: "Agência de marketing digital", en: "Digital marketing agency", es: "Agencia de marketing digital" },
  edu: { pt: "Treinamentos de marketing para empresas", en: "Marketing training for companies", es: "Capacitación en marketing para empresas" },
  esp: { pt: "Cobertura ao vivo de lutas e e-sports", en: "Live coverage of fights and e-sports", es: "Cobertura en vivo de luchas y e-sports" },
};

module.exports = { BASE, LANGS, HREFLANG, LOCALE, PREFIX, PHONE, IG, SRV, SITES, BRAND, LABEL, META, OG };
