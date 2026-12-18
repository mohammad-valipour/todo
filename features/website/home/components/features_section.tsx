import {FEATURES} from "@/features/website/home/data/home_data";

export default function FeaturesSection() {
    return (
        <section id="features" className="bg-surface py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="text-center">
                    <h2 className="text-2xl font-bold sm:text-3xl">
                        امکانات کارا
                    </h2>

                    <p className="mt-3 text-sm text-muted-foreground">
                        ابزارهای موردنیاز برای مدیریت بهتر کارها
                    </p>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {
                        FEATURES.map(item =>
                            <article
                                key={item.title}
                                className="rounded-xl border border-border bg-background p-5"
                            >
                                <div
                                    className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <item.icon size={22}/>
                                </div>

                                <h3 className="mt-4 font-bold">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                    {item.description}
                                </p>
                            </article>
                        )
                    }
                </div>
            </div>
        </section>
    );
}