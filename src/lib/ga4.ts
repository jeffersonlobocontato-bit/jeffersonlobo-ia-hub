// Eventos do Google Analytics 4. O gtag só existe quando o snippet do index.html
// carregou (site no ar, fora do /admin, navegador não marcado como interno), e
// deveRastrear() repete o filtro de robôs usado nas estatísticas internas.
// Nenhum evento leva e-mail, nome ou telefone.
import { deveRastrear } from '@/lib/rastreio';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

// GA4 aceita nomes de evento com letras, números e "_", começando por letra, até 40 caracteres.
const nomeValido = (nome: string) =>
  nome
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^[^a-z]+/, '')
    .slice(0, 40) || 'evento';

export function gaEvent(nome: string, params: Record<string, string | number | undefined> = {}) {
  if (!window.gtag || !deveRastrear()) return;
  try {
    window.gtag('event', nomeValido(nome), { page_path: window.location.pathname, ...params });
  } catch {
    /* gtag bloqueado: ignora */
  }
}

const WHATSAPP = /(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i;

/** Conta cliques em qualquer link de WhatsApp do site, sem precisar marcar botão por botão. */
export function instalarCliquesWhatsApp() {
  const aoClicar = (e: MouseEvent) => {
    const link = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (link && WHATSAPP.test(link.href)) gaEvent('whatsapp_click', { link_text: link.textContent?.trim().slice(0, 100) });
  };
  document.addEventListener('click', aoClicar, { capture: true });
  return () => document.removeEventListener('click', aoClicar, { capture: true });
}
