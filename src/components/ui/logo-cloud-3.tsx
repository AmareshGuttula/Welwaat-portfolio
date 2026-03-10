import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { cn } from "@/lib/utils";

type Logo = {
    name: string;
    component: React.ReactNode;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
    logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
    return (
        <div
            {...props}
            className={cn(
                "overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black,transparent)]",
                className
            )}
        >
            <InfiniteSlider gap={42} reverse duration={80} durationOnHover={25}>
                {logos.map((logo, i) => (
                    <div
                        key={`logo-${logo.name}-${i}`}
                        className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {logo.component}
                        <span className="font-semibold text-lg md:text-xl tracking-tight">{logo.name}</span>
                    </div>
                ))}
            </InfiniteSlider>
        </div>
    );
}
