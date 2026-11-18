import { CalendarCheck, Wrench, Gauge } from "lucide-react";

const advantages = [
     { id: 1, icon: CalendarCheck, title: "Онлайн-запись 24/7", text: "Услуга, мастер и время за минуту" },
    { id: 2, icon: Wrench, title: "Мастера по JDM", text: "RB, 2JZ, 4G63, K-серия и роторы" },
    { id: 3, icon: Gauge, title: "Диагностика и диностенд", text: "Consult, Techstream, HDS, замеры мощности" },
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
                                <p className="text-sm text-muted">{adv.text}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Advantages;