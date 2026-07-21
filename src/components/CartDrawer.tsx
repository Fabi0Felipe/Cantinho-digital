import { useState } from "react";
import { ShoppingBag, Plus, Minus, Trash2, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";

const WHATSAPP = "5584999894933";

function brl(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="Abrir carrinho"
      className="fixed right-4 top-20 z-[60] grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-warm transition-transform hover:scale-110 sm:right-6 sm:top-24"
    >
      <ShoppingBag className="h-6 w-6" />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 grid min-h-6 min-w-6 place-items-center rounded-full bg-accent px-1.5 text-xs font-bold text-accent-foreground shadow-md animate-in zoom-in">
          {count}
        </span>
      )}
    </button>
  );
}

export function CartDrawer() {
  const { items, open, setOpen, increment, decrement, remove, clear, total, count } = useCart();
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const disabled = items.length === 0;

  const buildMessage = () => {
    const lines = items.map(
      (i) => `• ${i.qty}x ${i.name} — ${brl(i.qty * i.price)}`
    );
    return [
      "Olá! Gostaria de fazer um pedido.",
      "",
      `Nome:`,
      name.trim() || "(não informado)",
      "",
      "Pedido:",
      ...lines,
      "----------------------------",
      `Total: ${brl(total)}`,
      "",
      "Observações:",
      notes.trim() || "(nenhuma)",
      "",
      "Obrigado!",
    ].join("\n");
  };

  const send = () => {
    if (disabled) return;
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="flex items-center gap-2 font-display text-xl">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Seu Carrinho
            <span className="ml-auto text-sm font-normal text-muted-foreground">
              {count} {count === 1 ? "item" : "itens"}
            </span>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-20 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-muted-foreground">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-lg font-bold">Seu carrinho está vazio</p>
              <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                Explore o cardápio e adicione seus favoritos.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((i) => (
                <li
                  key={i.id}
                  className="animate-in fade-in slide-in-from-right-2 rounded-2xl border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold leading-tight">{i.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {brl(i.price)} un.
                      </p>
                    </div>
                    <button
                      onClick={() => remove(i.id)}
                      aria-label="Remover"
                      className="text-muted-foreground transition hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-border">
                      <button
                        onClick={() => decrement(i.id)}
                        aria-label="Diminuir"
                        className="grid h-8 w-8 place-items-center text-foreground hover:text-primary"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                      <button
                        onClick={() => increment(i.id)}
                        aria-label="Aumentar"
                        className="grid h-8 w-8 place-items-center text-foreground hover:text-primary"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="font-display text-base font-bold text-primary">
                      {brl(i.qty * i.price)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border bg-cream/40 px-5 py-4">
            <button
              onClick={clear}
              className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-destructive"
            >
              <X className="h-3.5 w-3.5" /> Limpar carrinho
            </button>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Nome do Cliente
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Observações do Pedido
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Sem cebola, ponto da carne, endereço de entrega..."
                  className="mt-1 w-full resize-none rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display text-base font-semibold">{brl(total)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold">Total</span>
                <span className="font-display text-2xl font-black text-primary">{brl(total)}</span>
              </div>

              <button
                onClick={send}
                disabled={disabled}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M20.52 3.48A11.87 11.87 0 0012.06 0C5.5 0 .2 5.3.2 11.87c0 2.09.55 4.13 1.6 5.93L0 24l6.35-1.66a11.86 11.86 0 005.71 1.45h.01c6.56 0 11.86-5.3 11.87-11.87a11.8 11.8 0 00-3.42-8.44zM12.07 21.7h-.01a9.83 9.83 0 01-5.02-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.81 9.81 0 01-1.52-5.19c0-5.44 4.42-9.86 9.87-9.86a9.8 9.8 0 016.98 2.9 9.83 9.83 0 012.89 6.97c0 5.45-4.42 9.87-9.86 9.87zm5.4-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.63.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.34.44-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.91-2.19-.24-.57-.48-.49-.66-.5l-.56-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.75-.71 2-1.4.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/>
                </svg>
                Finalizar Pedido no WhatsApp
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
