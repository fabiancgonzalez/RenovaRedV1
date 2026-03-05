"use client";
import Link from "next/link";
import * as React from "react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import GreenPayIcon from "./icons/RenovaRed";
import ToggleTheme from "./ToggleTheme";
import { Menu, X } from "lucide-react";
import {
  useAuthActions,
  useAuthUser,
  useIsAuthenticated,
} from "@/stores/auth-store";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "./ui/dialog";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { fetcher } from "@/lib/fetcher";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [tolerancePadding, setTolerancePadding] = React.useState(0);

  const isAuthenticated = useIsAuthenticated();
  const { clearUser } = useAuthActions();

  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetcher({
        url: "/api/auth/logout",
        method: "delete",
        config: { withCredentials: true },
      });

      await clearUser();
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error((error as Error).message);
    }
  };

  React.useEffect(() => {
    if (isMenuOpen) {
      lockScroll();

      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      setTolerancePadding(scrollBarWidth);
    } else {
      unlockScroll();

      setTolerancePadding(0);
    }

    return () => {
      unlockScroll();
    };
  }, [isMenuOpen]);

  return (
    <div className="bg-sidebar flex w-full items-center justify-between border-b py-3">
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-semibold">
          <Link href="/" className="flex items-center justify-center gap-x-1">
            <GreenPayIcon className="text-primary h-8 w-8" />
            <span>
              <span className="text-primary">Renova</span>REd
            </span>
          </Link>
        </h1>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:block">
        <ul className="flex items-center justify-center text-sm lg:space-x-6 xl:space-x-12">
          <li className="hover:text-primary transition-colors">
            <Link href="/">Inicio</Link>
          </li>
          <li className="hover:text-primary transition-colors">
            <Link href="/how-it-works">Cómo funciona</Link>
          </li>
          <li className="hover:text-primary transition-colors">
            <Link href="/leaderboard">Tabla de clasificación</Link>
          </li>
          <li className="hover:text-primary transition-colors">
            <Link href="/about">Sobre nosotros</Link>
          </li>
        </ul>
      </nav>

      {/* Action + Hamburger */}
      <div className="flex items-center space-x-3">
        <ToggleTheme />
        <div className="hidden lg:flex">
          <NavbarAction
            onLogout={handleLogout}
            isAuthenticated={isAuthenticated}
          />
        </div>

        {/* Hamburger (Mobile Only) */}
        <button
          className="cursor-pointer lg:hidden"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Fullscreen Modal Menu */}
      {isMenuOpen && (
        <div
          className="bg-sidebar fixed inset-0 z-50 block *:px-6 *:sm:px-12 *:md:px-24 lg:hidden"
          style={{ paddingRight: `${tolerancePadding}px` }}
        >
          {/* Header Mobile Modal */}
          <div className="flex items-center justify-between pt-[14px] pb-3 text-sm">
            {/* Logo */}
            <div>
              <h1 className="text-2xl font-semibold">
                <Link
                  href="/"
                  className="flex items-center justify-center gap-x-1"
                >
                  <GreenPayIcon className="text-primary h-8 w-8" />
                  <span>
                    <span className="text-primary">Renova</span>REd
                  </span>
                </Link>
              </h1>
            </div>

            {/* Close Action Button */}
            <button
              className="cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Menu Content */}
          <div className="flex flex-col space-y-4 px-4 py-5">
            {/* Navigation Menu */}
            <Link
              href="/"
              className="hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Beranda
            </Link>
            <Link
              href="/how-it-works"
              className="hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Cara Kerja
            </Link>
            <Link
              href="/leaderboard"
              className="hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Leaderboard
            </Link>
            <Link
              href="/about"
              className="hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Tentang Kami
            </Link>

            <div className="border-t pt-4">
              <MobileProfileMenu
                onLogout={handleLogout}
                isAuthenticated={isAuthenticated}
                onClose={() => setIsMenuOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function NavbarAction({
  isAuthenticated,
  onLogout,
}: {
  isAuthenticated: boolean;
  onLogout: () => void;
}) {
  const user = useAuthUser();

  return (
    <div className="flex items-center space-x-3">
      {!isAuthenticated ? (
        <>
          <Button className="cursor-pointer" variant="outline" asChild>
            <Link href="/login" aria-label="Iniciar sesión en RenovaRED">
              Iniciar sesión
            </Link>
          </Button>
          <Button
            className="cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
            asChild
          >
            <Link href="/register" aria-label="Registrarse en RenovaRED">
              Registrarse
            </Link>
          </Button>
        </>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              aria-label="Menu Profil"
              className="cursor-pointer bg-[linear-gradient(270deg,var(--chart-1),var(--chart-2),var(--chart-3),var(--chart-4))] bg-[length:200%_200%] shadow transition-all duration-300 hover:shadow-[0_0_10px_4px_rgba(166,255,0,0.4)]"
            >
              Profile
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="p-3" align="end">
            {user?.rol === "ADMIN" && (
              <>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/admin/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/admin/users">Gestionar usuarios</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/admin/operarios">Gestión de personal</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/admin/update">Actualizar CRON</Link>
                </DropdownMenuItem>
              </>
            )}
            {user?.rol === "OPERARIOS" && (
              <>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/operarios/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/trash/verify">Verificar depósito</Link>
                </DropdownMenuItem>
              </>
            )}

            {user?.rol === "USUARIO" && (
              <>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/trash">Depositar basura</Link>
                </DropdownMenuItem>
              </>
            )}
            <DropdownMenuSeparator />

            <Dialog>
              <DialogTrigger asChild>
                <DropdownMenuItem
                  onSelect={(e) => {
                    e.preventDefault();
                  }}
                  variant="destructive"
                  className="cursor-pointer"
                >
                  Keluar
                </DropdownMenuItem>
              </DialogTrigger>

              <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                  <DialogTitle>SALIR?</DialogTitle>
                  <DialogDescription>
                    ¿Estás seguro de que quieres salir? Tendrás que iniciar sesión de
                    nuevo para acceder al panel.
                  </DialogDescription>
                </DialogHeader>

                <DialogFooter className="pt-4">
                  <DialogClose asChild>
                    <Button variant="outline" className="cursor-pointer">
                      Cancelar
                    </Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button
                      variant="destructive"
                      onClick={onLogout}
                      className="cursor-pointer"
                    >
                      Sí, salir
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}

function MobileProfileMenu({
  isAuthenticated,
  onClose,
  onLogout,
}: {
  isAuthenticated: boolean;
  onClose: () => void;
  onLogout: () => void;
}) {
  const user = useAuthUser();

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col space-y-3">
        <Button className="w-full" variant="outline" asChild>
          <Link href="/login" onClick={onClose}>
            Iniciar sesión
          </Link>
        </Button>
        <Button className="w-full" asChild>
          <Link href="/register" onClick={onClose}>
            Registrarse
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-3">
      {user?.rol=== "ADMIN" && (
        <>
          <Link
            href="/admin/dashboard"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            Dashboard
          </Link>
          <Link
            href="/admin/users"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            Gestionar Usuarios
          </Link>
          <Link
            href="/admin/operarios"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            Gestión de Operarios
          </Link>
          <Link
            href="/admin/update"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            CRON Update
          </Link>
        </>
      )}

      {user?.rol === "OPERARIO" && (
        <>
          <Link
            href="/operarios/dashboard"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            Dashboard
          </Link>
          <Link
            href="/trash/verify"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            Verificación de Depósito
          </Link>
        </>
      )}

      {user?.rol=== "USUARIO" && (
        <>
          <Link
            href="/dashboard"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
            Dashboard
          </Link>
          <Link
            href="/trash"
            className="hover:text-primary transition-colors"
            onClick={onClose}
          >
           Depositar Basura
          </Link>
        </>
      )}
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive" className="w-full cursor-pointer">
            Cerrar sesión
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>¿Salir de la cuenta?</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas cerrar sesión? Deberás iniciar sesión nuevamente para acceder al panel.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="pt-4">
            <DialogClose asChild>
              <Button variant="outline" className="cursor-pointer">
                Cancelar
              </Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={onLogout}
              className="cursor-pointer"
            >
              Sí, salir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
