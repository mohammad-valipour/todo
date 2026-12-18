const inputClassName = "w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-placeholder";

export default function LoginForm() {
    return (
        <div className="space-y-4">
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
                    autoComplete="current-password"
                    placeholder="رمز عبور خود را وارد کنید"
                    required
                    className={inputClassName}
                />
            </div>
        </div>
    );
}
