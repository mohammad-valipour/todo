const inputClassName = "w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-placeholder";

export default function RegisterForm() {
    return (
        <div className="space-y-4">
            <div className="space-y-1.5">
                <label htmlFor="firstName" className="block text-sm font-medium">
                    نام
                </label>

                <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="نام خود را وارد کنید"
                    required
                    className={inputClassName}
                />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="lastName" className="block text-sm font-medium">
                    نام خانوادگی
                </label>

                <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="نام خانوادگی خود را وارد کنید"
                    required
                    className={inputClassName}
                />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="userName" className="block text-sm font-medium">
                    نام کاربری
                </label>

                <input
                    id="userName"
                    name="userName"
                    type="text"
                    autoComplete="username"
                    placeholder="نام کاربری خود را وارد کنید"
                    required
                    className={inputClassName}
                />
            </div>

            <div className="space-y-1.5">
                <label htmlFor="password" className="block text-sm font-medium">
                    رمز عبور
                </label>

                <input
                    id="password"
                    name="password"
                    type="password"
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="رمز عبور خود را وارد کنید"
                    required
                    className={inputClassName}
                />
            </div>
        </div>
    );
}
