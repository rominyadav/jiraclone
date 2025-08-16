import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


export default function Home() {
  return (
    <div className="">
    <Input>
    </Input>
    <Button>
      Primary
    </Button>
    <Button size="lg" variant="secondary">
      Secondary
    </Button>
    <Button size="xs" variant="destructive">
      Destructive
    </Button>
    <Button variant="ghost">
      Ghost
    </Button>
    <Button variant="outline" size="sm">
      Outline
    </Button>
    <Button variant="link">
      Link
    </Button>
    <Button variant="muted">
      Muted
    </Button>
    <Button variant="teritary">
      Teritary
    </Button>
    </div>
    
    
  )
}
