import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { bookingSchema } from "@/lib/booking";
import { submitBooking } from "@/lib/booking.functions";
import { CLINIC, SERVICE_NAMES, whatsappUrl } from "@/lib/clinic";

const fieldClass =
  "h-12 w-full rounded-full border border-forest-foreground/15 bg-forest-foreground/5 px-5 text-sm text-forest-foreground placeholder:text-forest-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function BookingForm() {
  const submit = useServerFn(submitBooking);
  const [formError, setFormError] = useState<string | null>(null);
  const [sentSummary, setSentSummary] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: submit,
    onError: () => setFormError("Não foi possível enviar o pedido. Tente novamente ou use o WhatsApp."),
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const form = new FormData(event.currentTarget);
    const text = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    const date = text("preferredDate");
    const message = text("message");
    const parsed = bookingSchema.safeParse({
      fullName: text("fullName"),
      phone: text("phone"),
      service: text("service"),
      ...(date ? { preferredDate: date } : {}),
      ...(message ? { message } : {}),
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Verifique os dados do formulário.");
      return;
    }
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (!result.ok) {
            setFormError("Não foi possível enviar o pedido. Tente novamente ou use o WhatsApp.");
            return;
          }
          setSentSummary(
            `Olá! Chamo-me ${parsed.data.fullName} e gostaria de marcar uma consulta de ${parsed.data.service}.`,
          );
        },
      },
    );
  }

  if (sentSummary) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h3 className="text-2xl font-semibold text-forest-foreground">Pedido recebido</h3>
        <p className="text-sm leading-relaxed text-forest-muted">
          O seu pedido de marcação ficou registado. Para falar já com o consultório, envie também
          uma mensagem pelo WhatsApp.
        </p>
        <a
          href={whatsappUrl(sentSummary)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Abrir WhatsApp
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3 sm:grid-cols-2">
      <div>
        <label htmlFor="fullName" className="sr-only">
          Nome
        </label>
        <input id="fullName" name="fullName" autoComplete="name" placeholder="Nome" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="phone" className="sr-only">
          Telefone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Telefone (+258)"
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="service" className="sr-only">
          Serviço
        </label>
        <select id="service" name="service" defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Escolha o serviço
          </option>
          {SERVICE_NAMES.map((name) => (
            <option key={name} value={name} className="text-foreground">
              {name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="preferredDate" className="sr-only">
          Data preferida
        </label>
        <input
          id="preferredDate"
          name="preferredDate"
          type="date"
          aria-label="Data preferida"
          className={`${fieldClass} [color-scheme:dark]`}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="sr-only">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Mensagem (opcional)"
          className={`${fieldClass} h-auto rounded-3xl py-3`}
        />
      </div>
      {formError ? (
        <p role="alert" className="text-sm font-medium text-primary sm:col-span-2">
          {formError}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:col-span-2"
      >
        {mutation.isPending ? "A enviar…" : "Marcar consulta"}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </button>
      <p className="text-xs text-forest-muted sm:col-span-2">
        Ou ligue / escreva para {CLINIC.phoneDisplay}.
      </p>
    </form>
  );
}
