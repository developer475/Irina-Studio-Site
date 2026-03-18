import { Link } from "wouter";
import { SiInstagram } from "react-icons/si";
import lekkerLogo from "@/assets/images/lekker-logo.png";
import lekkerBadge from "@/assets/images/lekker-badge.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 items-start">
          <div className="sm:col-span-1">
            <span className="font-serif text-xl tracking-wide text-foreground">
              Irina Studio
            </span>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Where movement meets art.
            </p>
            <a
              href="https://www.instagram.com/livax75/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-instagram-footer"
            >
              <SiInstagram className="h-5 w-5" />
              <span className="text-sm">Follow us</span>
            </a>
          </div>

          <div className="sm:col-span-1">
            <h4 className="font-medium text-sm text-foreground mb-3">Explore</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/irina-house">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-yoga">
                  Irina House
                </span>
              </Link>
              <Link href="/irina-floating-dress">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-photography">
                  Irina Flying Dress
                </span>
              </Link>
              <Link href="/contact">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-contact">
                  Contact
                </span>
              </Link>
            </nav>
          </div>

          <div className="sm:col-span-2 lg:col-span-1 flex flex-col items-center justify-center order-last lg:order-none">
            <a
              href="https://lekker.network/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:opacity-80 transition-opacity"
              data-testid="link-lekker-network"
            >
              <img
                src={lekkerLogo}
                alt="Lekker Network"
                className="h-10 w-auto mx-auto"
              />
            </a>
            <span className="text-xs text-muted-foreground mt-2 text-center">
              Powered by Lekker Network
            </span>
          </div>

          <div className="sm:col-span-1 flex flex-col items-center lg:items-start">
            <h4 className="font-medium text-sm text-foreground mb-3">Verified Badge</h4>
            <a
              href="https://lekker.network/the-lekker-network-verified"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:opacity-80 transition-opacity"
              data-testid="link-lekker-verified"
            >
              <img
                src={lekkerBadge}
                alt="Lekker Network Verified Badge"
                className="h-20 w-auto"
              />
            </a>
            <span className="text-xs text-muted-foreground mt-2">
              Lekker Network Verified
            </span>
          </div>

          <div className="sm:col-span-1">
            <h4 className="font-medium text-sm text-foreground mb-3">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/privacy">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-privacy">
                  Privacy Policy
                </span>
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {currentYear} Irina Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
