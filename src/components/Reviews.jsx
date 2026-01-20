import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
    {
        name: "Sabri Harpe",
        text: "Recomiendo al centro Esteticiens a toda persona que quiera realizarse cualquier procedimiento. Yo realicé una reducción mamaria con colocación de implantes y lipo... también estoy realizando sesiones de láser en las cicatrices, mesoterapia francesa y botox. Me cambió la vida.",
    },
    {
        name: "Valeria Martinez",
        text: "Que decir cuando todo es impecable. El Staff de la Dra. Bouvier es increíble... ella me hizo implantes mamarios hace 18 años y hoy siguen impecables. Valoro su sinceridad y profesionalismo.",
    },
    {
        name: "Lic Lali",
        text: "Todo es excelente. Me operé con Mariana y me encantó. Fue muy detallista y cuidadosa en cada paso. Me hizo sentir segura. El resto del equipo es genial. Un lugar súper profesional.",
    }
];

export default function Reviews() {
    return (
        <section className="py-24 bg-brand-light">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center mb-16">
                    <div className="flex text-brand-nude mb-4">
                        {[...Array(5)].map((_,i) => <Star key={i} fill="currentColor" size={20} />)}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif text-brand-dark text-center">Lo que dicen nuestros pacientes</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((r, i) => (
                        <div key={i} className="bg-white p-8 shadow-sm border-t-2 border-brand-nude">
                             <div className="text-brand-nude mb-4 text-2xl">“</div>
                             <p className="text-gray-600 font-light italic mb-6 min-h-[80px]">
                                {r.text}
                             </p>
                             <div className="font-serif text-brand-dark font-medium">
                                — {r.name}
                             </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
