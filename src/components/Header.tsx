import { Package, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header
      className={cn(
        "w-full py-4 px-6",
        "bg-card/50 backdrop-blur-lg",
        "border-b border-border/50"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 p-2 rounded-xl bg-primary/10">
          <Package className="h-6 w-6 text-primary" />
          <MapPin className="h-5 w-5 text-accent" />
        </div>
        
        <h1 className="text-xl font-bold text-foreground">
          Localizador de Productos
        </h1>
      </div>
    </header>
  );
}
