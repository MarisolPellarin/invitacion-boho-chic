import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";

interface RSVPModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const RSVPModal = ({ open, onOpenChange }: RSVPModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    guests: "1",
    attendance: "yes",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Connect to your database here
    console.log("RSVP submitted:", formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-border bg-background sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-4xl text-foreground text-center">
            RSVP
          </DialogTitle>
          <DialogDescription className="font-body text-center text-muted-foreground text-xs uppercase tracking-[0.2em]">
            Confirmá tu asistencia
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-5">
          <div>
            <label className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Nombre completo
            </label>
            <input
              type="text"
              required
              maxLength={100}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-1 w-full border-b border-border bg-transparent px-0 py-2 font-heading text-lg text-foreground outline-none transition-colors focus:border-primary"
            />
          </div>

          <div>
            <label className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              ¿Asistirás?
            </label>
            <div className="mt-2 flex gap-4">
              {["yes", "no"].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setFormData({ ...formData, attendance: val })}
                  className={`flex-1 border py-2 font-body text-xs uppercase tracking-widest transition-all duration-300 ${
                    formData.attendance === val
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {val === "yes" ? "Sí, asistiré" : "No podré ir"}
                </button>
              ))}
            </div>
          </div>

          {formData.attendance === "yes" && (
            <div>
              <label className="font-body text-xs uppercase tracking-widest text-muted-foreground">
                Cantidad de invitados
              </label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="mt-1 w-full border-b border-border bg-transparent px-0 py-2 font-heading text-lg text-foreground outline-none focus:border-primary"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Mensaje para los novios
            </label>
            <textarea
              maxLength={500}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={3}
              className="mt-1 w-full resize-none border-b border-border bg-transparent px-0 py-2 font-heading text-lg text-foreground outline-none transition-colors focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full border border-primary bg-primary py-3 font-body text-xs uppercase tracking-[0.3em] text-primary-foreground transition-all duration-300 hover:bg-primary/90"
          >
            Enviar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RSVPModal;
