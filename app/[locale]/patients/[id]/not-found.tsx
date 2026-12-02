import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 p-10 text-center">
      <h2 className="text-xl font-semibold">patient doesn't exist</h2>
      <Button asChild>
        <Link href="/patients">back to patients page</Link>
      </Button>
    </div>
  );
}
