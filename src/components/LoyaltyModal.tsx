import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Coffee, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LoyaltyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LoyaltyModal = ({ open, onOpenChange }: LoyaltyModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    toast({
      title: "Welcome to the family! ☕",
      description: "You've joined our loyalty program. Check your email for your welcome reward!",
    });
    setName(""); setEmail(""); setPhone("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card">
        <DialogHeader>
          <div className="flex items-center gap-2 text-accent">
            <Heart className="w-5 h-5" />
            <Coffee className="w-5 h-5" />
          </div>
          <DialogTitle className="font-heading text-2xl">Join Our Loyalty Program</DialogTitle>
          <DialogDescription>
            Earn points with every purchase. Get a free drink after your 10th visit!
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="loyalty-name">Name</Label>
            <Input id="loyalty-name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required maxLength={100} />
          </div>
          <div>
            <Label htmlFor="loyalty-email">Email</Label>
            <Input id="loyalty-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required maxLength={255} />
          </div>
          <div>
            <Label htmlFor="loyalty-phone">Phone (optional)</Label>
            <Input id="loyalty-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(555) 000-0000" maxLength={20} />
          </div>
          <Button type="submit" className="w-full rounded-full">Sign Me Up</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LoyaltyModal;
