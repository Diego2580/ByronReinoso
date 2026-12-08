import { demos } from "@/features/projects/components/homeProjectsData";

const concepts = {
  arquitectura: {
    category: "Arquitectura / estudio conceptual",
    description: "Una presencia sobria y espacial. La fotografía arquitectónica dirige la mirada y la composición busca transmitir precisión sin perder calidez.",
    tags: ["Fotografía arquitectónica", "Jerarquía editorial", "Presentación de proyectos"],
    direction: "Líneas rectas, tonos minerales y una fotografía que sitúa el edificio en su entorno.",
    captions: ["Portada y navegación del estudio", "Volumen y materialidad"],
  },
  cafeteria: {
    category: "Cafetería / negocio local",
    description: "Una presencia cercana que da protagonismo al producto y a la atmósfera del local. La composición invita a descubrir el menú y encontrar el negocio.",
    tags: ["Presencia digital", "Fotografía de producto", "Información del local"],
    direction: "Luz cálida y contrastes tostados para dar al café el peso visual de la portada.",
    captions: ["Cabecera y acceso al menú", "Café y textura del producto"],
  },
  gastronomia: {
    category: "Gastronomía / experiencia culinaria",
    description: "Una lectura editorial de la mesa y su ambiente. Los tonos cálidos y el encuadre del producto construyen una primera impresión coherente con la propuesta gastronómica.",
    tags: ["Dirección de arte", "Narrativa de marca", "Presentación del menú"],
    direction: "Tonos terracota, serif editorial y luz lateral para evocar el ambiente de la mesa.",
    captions: ["Cabecera y acción principal", "Luz y ambiente del comedor"],
  },
  moda: {
    category: "Moda / marca visual",
    description: "Una propuesta que deja respirar la fotografía y utiliza la tipografía para marcar el ritmo. La imagen y el color sostienen la identidad de la colección.",
    tags: ["Identidad visual", "Narrativa de colección", "Composición editorial"],
    direction: "Rosa apagado, serif de alto contraste y un retrato que marca el tono de la colección.",
    captions: ["Portada de la colección", "Retrato y detalle textil"],
  },
  tecnologia: {
    category: "Tecnología / servicio digital",
    description: "Una exploración de cómo presentar un servicio digital con una idea central clara. La luz guía la lectura y la jerarquía visual separa la propuesta de sus detalles.",
    tags: ["Presentación de servicios", "Jerarquía visual", "Navegación clara"],
    direction: "Contraste oscuro y un motivo luminoso que concentra la atención en la propuesta principal.",
    captions: ["Propuesta y navegación del servicio", "Motivo digital de portada"],
  },
};

export const portfolio = demos.map((demo) => ({
  ...demo,
  ...concepts[demo.id as keyof typeof concepts],
}));
