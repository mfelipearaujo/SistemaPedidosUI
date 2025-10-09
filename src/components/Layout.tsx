import { Toaster } from "react-hot-toast";
import { NavLink } from "react-router-dom";
import { Users, Package, ShoppingCart } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <header className="h-14 bg-primary text-primary-foreground flex items-center px-6 sticky top-0 z-10 shadow-md">
        <h1 className="text-lg font-semibold">
          Sistema de Pedidos
        </h1>
        <nav className="flex gap-6 ml-auto">
          <NavLink
            to="/clientes"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-primary-foreground/20 font-semibold"
                  : "hover:bg-primary-foreground/10"
              }`
            }
          >
            <Users className="h-4 w-4" />
            <span>Clientes</span>
          </NavLink>
          <NavLink
            to="/produtos"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-primary-foreground/20 font-semibold"
                  : "hover:bg-primary-foreground/10"
              }`
            }
          >
            <Package className="h-4 w-4" />
            <span>Produtos</span>
          </NavLink>
          <NavLink
            to="/pedidos"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-primary-foreground/20 font-semibold"
                  : "hover:bg-primary-foreground/10"
              }`
            }
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Pedidos</span>
          </NavLink>
        </nav>
      </header>
      <main className="flex-1 p-6 bg-background">{children}</main>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "hsl(var(--card))",
            color: "hsl(var(--card-foreground))",
            border: "1px solid hsl(var(--border))",
          },
          success: {
            iconTheme: {
              primary: "hsl(var(--success))",
              secondary: "hsl(var(--success-foreground))",
            },
          },
          error: {
            iconTheme: {
              primary: "hsl(var(--destructive))",
              secondary: "hsl(var(--destructive-foreground))",
            },
          },
        }}
      />
    </div>
  );
}
