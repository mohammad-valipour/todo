import {STEPS} from "@/features/website/home/data/home_data";

export default function StepsSection() {
    return (
        <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="text-center">
                    <h2 className="text-2xl font-bold sm:text-3xl">
                        شروع کار با کارا
                    </h2>

                    <p className="mt-3 text-sm text-muted-foreground">
                        تنها در سه مرحله کارهایت را مدیریت کن.
                    </p>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {
                        STEPS.map(item =>
                            <article
                                key={item.number}
                                className="rounded-xl border border-border bg-surface p-6"
                            >
                            <span className="text-3xl font-bold text-primary">
                                {item.number}
                            </span>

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