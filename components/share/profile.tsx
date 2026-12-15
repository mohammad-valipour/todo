import Image from "next/image";

export default function Profile() {
    return (
        <section className="flex justify-center items-center gap-4">
            {/* Avatar Image */}
            <div className="relative size-14 border border-primary rounded-lg bg-white">
                <Image
                    src="/images/avatar.png"
                    alt="profile image"
                    fill
                    className="object-cover rounded-lg"
                />
            </div>

            <div className="flex flex-col justify-center items-start">
                <span className="font-normal">محمد ولیپور</span>
                <span className="text-muted-foreground text-xs">حساب شخصی</span>
            </div>
        </section>
    );
}