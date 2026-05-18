import { MoveRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export const Footer = () => {
  return (
    <footer className="mx-auto p-5">
      <div className="flex items-center gap-2 text-lg">
        <MoveRight />
        Made with ❤️ by{" "}
        <Button asChild variant={"link"} className="h-auto p-0 text-xl">
          <Link href="https://xhuull.github.io/Portfolio-React/" target="_blank">
            @_XhuuLL
          </Link>
        </Button>
      </div>
    </footer>
  );
};
