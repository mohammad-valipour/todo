import {Moon, Sun} from "lucide-react";

export default function HeaderActions() {
    const theme = "light";

    return (
        <section className="">
            <button className="text-primary p-2 rounded-lg bg-primary/5 hover:bg-primary/15 cursor-pointer">
                {theme === "light" ? <Moon/> : <Sun/>}
            </button>
        </section>
    );
}