import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AssistantComponent } from '../../shared/assistant/assistant.component';
import { SiteFooterComponent } from '../../shared/site-footer/site-footer.component';
import { RevealDirective } from '../../shared/motion/reveal.directive';
import { PointerGlowDirective } from '../../shared/motion/pointer-glow.directive';

type Specialty = {
  icon: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  intro: string;
  description: string;
  services: string[];
  whenToConsult: string[];
  faqs: { question: string; answer: string }[];
  note: string;
  image: string;
  imageAlt: string;
};

@Component({
  selector: 'app-specialty',
  standalone: true,
  imports: [CommonModule, RouterLink, AssistantComponent, SiteFooterComponent, RevealDirective, PointerGlowDirective],
  templateUrl: './specialty.component.html',
  styleUrls: ['./specialty.component.scss']
})
export class SpecialtyComponent {
  specialty!: Specialty;

  private readonly specialties: Record<string, Specialty> = {
    'amparos-de-salud': {
      icon: '✦',
      title: 'Amparos de salud',
      seoTitle: 'Amparos de Salud en Buenos Aires | Estudio Jurídico en Bs As',
      seoDescription: 'Abogados especialistas en amparos de salud en CABA y Provincia de Buenos Aires. Reclamos urgentes contra obras sociales y prepagas por medicamentos, cirugías y discapacidad.',
      eyebrow: 'Derecho de la salud · CABA y Provincia de Buenos Aires',
      intro: 'Cuando una cobertura médica se demora, se limita o se niega, el tiempo puede ser decisivo.',
      description: 'En Estudio Jurídico Bs As analizamos la indicación médica, la respuesta de la obra social o prepaga y la urgencia del caso para definir la vía de reclamo adecuada en CABA y Provincia de Buenos Aires. Cuando corresponde, iniciamos una acción de amparo de salud con medida cautelar para obtener una respuesta judicial rápida.',
      services: [
        'Medicamentos y tratamientos de alto costo',
        'Cirugías, estudios y prácticas médicas',
        'Prestaciones vinculadas a discapacidad',
        'Internaciones, rehabilitación y cuidados domiciliarios',
        'Coberturas parciales o negativas de prepagas y obras sociales',
        'Demoras de autorización que comprometen la continuidad del tratamiento',
        'Afiliación a mayores de edad',
        'Continuidad de afiliación ante despido o jubilación'
      ],
      whenToConsult: [
        'Recibiste una negativa expresa o una cobertura inferior a la indicada.',
        'La autorización se demora y existe una indicación médica vigente.',
        'Te exigen trámites reiterados sin brindar una solución concreta.',
        'La interrupción del tratamiento puede generar un perjuicio en tu salud.'
      ],
      faqs: [
        {
          question: '¿La obra social o prepaga se esta demorando o no te esta autorizando la indicacion del médico?',
          answer: 'Cuando existe riesgo para la salud y la indicación médica es clara, se puede hacer un amparo de salud  para hacer que la prepaga o obra social cumpla con sus obligaciones. Los juzgados suelen resolver las medidas cautelares en pocos días hábiles desde el inicio de la demanda.'
        },
        {
          question: '¿Qué documentación necesito para iniciar un reclamo contra mi prepaga u obra social?',
          answer: 'Credencial de afiliación, DNI, orden o receta médica actualizada con diagnóstico, presupuesto o detalle de la prestación y constancia del rechazo o demora del agente de salud.'
        },
        {
          question: '¿Puedo solicitar la continuidad de mi obra social / prepaga si fui despedido o estoy proximo a jubilarme?',
          answer: 'Sí. La normativa vigente protege el derecho a mantener la cobertura médica sin períodos de carencia ni rechazos arbitrarios por edad o preexistencias.'
        }
      ],
      note: 'La viabilidad de un amparo depende de la documentación médica, la urgencia y las circunstancias concretas de cada caso.',
      image: 'specialties/amparos-salud.svg',
      imageAlt: 'Ilustración jurídica vinculada al derecho de la salud y amparos médicos'
    },
    'derecho-del-consumidor': {
      icon: '§',
      title: 'Derecho del consumidor',
      seoTitle: 'Abogados Derecho del Consumidor en Buenos Aires | Estudio Jurídico Bs As',
      seoDescription: 'Defensa del consumidor en CABA y Provincia de Buenos Aires. Reclamos por estafas bancarias, préstamos sin consentimiento, compras online y cobros indebidos.',
      eyebrow: 'Relaciones de consumo · CABA y Provincia de Buenos Aires',
      intro: 'Defensa frente a incumplimientos, cobros indebidos y prácticas abusivas de proveedores de bienes y servicios.',
      description: 'En Lorena Córdoba Estudio Jurídico evaluamos la relación de consumo, la documentación disponible, los reclamos previos y los daños ocasionados para diseñar la estrategia adecuada en CABA y Provincia de Buenos Aires, tanto en mediaciones y audiencias conciliatorias como en sede judicial.',
      services: [
        'Estafas informáticas y vaciamiento de cuentas',
        'Préstamos bancarios sin consentimiento',
        'Incumplimientos contractuales',
        'Cobros indebidos y débitos no autorizados',
        'Servicios defectuosos o no prestados',
        'Compras, financiación y comercio electrónico',
        'Prácticas abusivas y falta de información',
        'Daño directo, daño moral y daño punitivo cuando corresponda'
      ],
      whenToConsult: [
        'El proveedor no cumplió lo ofrecido o contratado.',
        'Sufriste estafas informáticas o vaciamiento de cuentas bancarias.',
        'Hiciste reclamos y no recibiste una solución razonable.',
        'El incumplimiento te produjo un perjuicio económico o personal.',
        'Necesitás iniciar reclamos civiles contra bancos y billeteras virtuales.'
      ],
      faqs: [
        {
          question: '¿Se puede reclamar al banco si fui víctima de una estafa virtual o phishing?',
          answer: 'Sí. Las entidades financieras tienen un deber legal de seguridad sobre sus canales digitales; cuando fallan los mecanismos de prevención y validación, es posible reclamar la anulación de préstamos y la restitución de fondos.'
        },
        {
          question: '¿Qué es el daño punitivo en la Ley de Defensa del Consumidor?',
          answer: 'Es una multa civil adicional a la indemnización por daños y perjuicios sufridos, que el juez puede imponer cuando el proveedor actúa con grave indiferencia hacia los derechos del consumidor.'
        },
        {
          question: '¿Es obligatorio pasar por COPREC o mediación antes de iniciar juicio?',
          answer: 'Dependiendo de la jurisdicción (CABA o Provincia de Buenos Aires) y el monto del reclamo, existen instancias conciliatorias previas que permiten resolver el conflicto en menor tiempo.'
        }
      ],
      note: 'Conservar contratos, facturas, comprobantes, capturas y reclamos previos suele ser clave para acreditar el conflicto.',
      image: 'specialties/consumidor.svg',
      imageAlt: 'Ilustración jurídica vinculada al derecho del consumidor y reclamos bancarios'
    },
    'danos-y-perjuicios': {
      icon: '◇',
      title: 'Demanda por daños y perjuicios',
      seoTitle: 'Demandas por Daños y Perjuicios en Buenos Aires | Estudio Jurídico Bs As',
      seoDescription: 'Abogados especialistas en daños y perjuicios en CABA y Provincia de Buenos Aires. Reclamos indemnizatorios por responsabilidad civil, incumplimientos y accidentes.',
      eyebrow: 'Responsabilidad civil · CABA y Provincia de Buenos Aires',
      intro: 'Un hecho ilícito o el incumplimiento de una obligación puede provocar un daño o perjuicio que debe ser reparado. La protección de un derecho empieza por hacerlo valer.',
      description: 'En Estudio Jurídico Bs As estudiamos los hechos, la responsabilidad de las partes, la prueba disponible y los distintos rubros indemnizatorios para diseñar un reclamo fundado y proporcional al daño en CABA y Provincia de Buenos Aires.',
      services: [
        'Responsabilidad contractual y extracontractual',
        'Daños materiales y lucro cesante',
        'Daño moral y consecuencias no patrimoniales',
        'Incumplimientos que generan perjuicios indemnizables',
        'Negociaciones y mediaciones prejudiciales',
        'Demandas judiciales de reparación integral'
      ],
      whenToConsult: [
        'Sufriste un perjuicio por una conducta u omisión de otra persona o empresa.',
        'Necesitás determinar quién resulta jurídicamente responsable.',
        'Querés conocer qué daños pueden reclamarse y cómo probarlos.',
        'Recibiste una propuesta de acuerdo y necesitás evaluarla.'
      ],
      faqs: [
        {
          question: '¿Qué rubros se pueden reclamar en una demanda de daños y perjuicios?',
          answer: 'Se evalúan el daño emergente (gastos y pérdidas directas), el lucro cesante (ganancias dejadas de percibir), el daño moral y las secuelas físicas o psicológicas acreditadas.'
        },
        {
          question: '¿Cuál es el plazo para iniciar un reclamo por daños y perjuicios?',
          answer: 'El Código Civil y Comercial establece un plazo general de prescripción de 3 años para la responsabilidad civil, aunque existen supuestos especiales que conviene verificar cuanto antes.'
        },
        {
          question: '¿Fuiste victima de una estafa virtual o sufriste daños por la conducta de otra persona o empresa.',
          answer: 'El incumplimiento de una obligación puede probocar un daño o perjuicio que  debe ser reparado,  Te ayudamos a obtener la compensación económica que te corresponde. La protección de un derecho empieza por hacerlo valer.'
        }
      ],
      note: 'Los plazos para reclamar varían según el origen del daño, por lo que conviene analizar el caso con la documentación disponible.',
      image: 'specialties/danos.svg',
      imageAlt: 'Ilustración jurídica vinculada a demandas por daños y perjuicios'
    },
    'derecho-previsional': {
      icon: '⌁',
      title: 'Derecho previsional',
      seoTitle: 'Abogado Previsional y Jubilaciones en Buenos Aires | Estudio Jurídico Bs As',
      seoDescription: 'Estudio jurídico previsional en CABA y Provincia de Buenos Aires. Jubilaciones, pensiones, reajuste de haberes y reclamos frente a ANSES.',
      eyebrow: 'Jubilaciones y seguridad social · CABA y Provincia de Buenos Aires',
      intro: 'Asesoramiento en jubilaciones, haberes, reajustes y reclamos previsionales frente a organismos administrativos.',
      description: 'En Estudio Jurídico Bs As revisamos antecedentes previsionales, resoluciones, recibos de haberes y documentación laboral para detectar diferencias y definir si corresponde realizar un reclamo administrativo o judicial frente a ANSES en CABA y Provincia de Buenos Aires.',
      services: [
        'Análisis del haber jubilatorio inicial',
        'Reajustes y actualización de haberes',
        'Reconocimiento de servicios y aportes',
        'Jubilaciones y pensiones',
        'Reclamos frente a ANSES',
        'Evaluación de vías administrativas y judiciales'
      ],
      whenToConsult: [
        'Tenés dudas sobre cómo se calculó el haber inicial.',
        'Detectás diferencias o falta de actualización en tus haberes.',
        'ANSES rechazó o demoró un trámite previsional.',
        'Necesitás revisar aportes o períodos de servicios.'
      ],
      faqs: [
        {
          question: '¿Estas pensando en iniciar un juicio de reajuste de haberes?',
          answer: 'Primero tenes que iniciar el reclamo administrativo ante ANSES. Si el organismo rechaza o demora la respuesta, entonces junto a un abogado puedes iniciar la demanda judicial ante la Justicia Federal de la Seguridad Social para que te otorgen el reajuste que te corresponde.'
        },
        {
          question: '¿El ANSES te rechazo el reclamo administrativo para el reajuste jubilatorio?',
          answer: 'Entonces quedás habilitado para iniciar la demanda judicial ante la Justicia Federal de la Seguridad Social, tenes 180 días hábiles judiciales desde que te notificaron el rechazo para iniciar la demanda.'
        },
        {
          question: '¿El ANSES no responde a mi reclamo de reajuste de haberes?',
          answer: 'Si pasaron mas de 120 días, entonces estas habilitado para iniciar la demanda judicial ante la Justicia Federal de la Seguridad Social.'
        }
      ],
      note: 'Para una revisión previsional precisa suelen ser necesarios la resolución de otorgamiento, recibos de haberes y antecedentes de aportes.',
      image: 'specialties/previsional.svg',
      imageAlt: 'Ilustración jurídica vinculada al derecho previsional y jubilaciones'
    }
  };

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly titleService: Title,
    private readonly metaService: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      const specialty = this.specialties[slug];
      if (!specialty) {
        this.router.navigateByUrl('/');
        return;
      }
      this.specialty = specialty;
      this.updateSeoTags(slug, specialty);
    });
  }

  private updateSeoTags(slug: string, specialty: Specialty): void {
    const canonicalUrl = `https://lorenacordobaabogada.com.ar/especialidades/${slug}`;

    this.titleService.setTitle(specialty.seoTitle);
    this.metaService.updateTag({ name: 'description', content: specialty.seoDescription });
    this.metaService.updateTag({ property: 'og:title', content: specialty.seoTitle });
    this.metaService.updateTag({ property: 'og:description', content: specialty.seoDescription });
    this.metaService.updateTag({ property: 'og:url', content: canonicalUrl });
    this.metaService.updateTag({ name: 'twitter:title', content: specialty.seoTitle });
    this.metaService.updateTag({ name: 'twitter:description', content: specialty.seoDescription });

    let canonicalLink = this.document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = this.document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const existingSchema = this.document.getElementById('specialty-faq-schema');
    if (existingSchema) {
      existingSchema.remove();
    }

    const schemaScript = this.document.createElement('script');
    schemaScript.id = 'specialty-faq-schema';
    schemaScript.type = 'application/ld+json';
    schemaScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: specialty.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
    this.document.head.appendChild(schemaScript);
  }
}
