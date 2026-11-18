import { Truck, ShieldCheck, RotateCcw } from "lucide-react";

const advantages = [
    { id: 1, icon: Truck, title: "Доставка 1–3 дня", text: "По всей России, бесплатно от 5 000 ₽" },
    { id: 2, icon: ShieldCheck, title: "Гарантия качества", text: "Проверяем каждую партию товара" },
    { id: 3, icon: RotateCcw, title: "Возврат 30 дней", text: "Без вопросов и лишних формальностей" },
];

function Advantages() {
    return (
        <section className="max-w-6xl
            mx-auto
            px-4
            mt-16">
            <div className="grid
                grid-cols-1
                md:grid-cols-3
                gap-6
                rounded-2xl
                border
                bg-surface
                p-6">
                {advantages.map((adv) => {
                    const Icon = adv.icon;
                    return (
                        <div key={adv.id} className="flex
                                gap-3">
                            <Icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-sm">{adv.title}</h3>
                                <p className="text-sm text-gray-500">{adv.text}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Advantages;