import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, MessageCircle, Send, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { ServiceId } from '../data/kreeviaData';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteCopy } from '../i18n/translations';
import { BrandIconMark } from './BrandLogo';

interface WhatsAppChatbotProps {
  onScopeService: (serviceId: ServiceId) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  suggestedService?: ServiceId;
  suggestedActionLabel?: string;
}

function getFormattedTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildBotReply(
  input: string,
  replies: SiteCopy['whatsapp']['replies'],
): {
  text: string;
  suggestedService?: ServiceId;
  suggestedActionLabel?: string;
} {
  const lower = input.toLowerCase();

  if (
    lower.includes('price') ||
    lower.includes('cost') ||
    lower.includes('budget') ||
    lower.includes('quote') ||
    lower.includes('farashi') ||
    lower.includes('kuɗi') ||
    lower.includes('kudi') ||
    lower.includes('owo') ||
    lower.includes('ọnụahịa') ||
    lower.includes('tarif') ||
    lower.includes('precio')
  ) {
    return { text: replies.pricing };
  }

  if (
    lower.includes('ai') ||
    lower.includes('ia') ||
    lower.includes('automat') ||
    lower.includes('workflow') ||
    lower.includes('agent') ||
    lower.includes('sarrafa') ||
    lower.includes('aládàáṣe')
  ) {
    return {
      text: replies.ai,
      suggestedService: 'ai-automation',
      suggestedActionLabel: replies.aiAction,
    };
  }

  if (
    lower.includes('brand') ||
    lower.includes('logo') ||
    lower.includes('ui') ||
    lower.includes('ux') ||
    lower.includes('design') ||
    lower.includes('diseño') ||
    lower.includes('zane') ||
    lower.includes('alama') ||
    lower.includes('àwòrán') ||
    lower.includes('akara') ||
    lower.includes('nhazi')
  ) {
    const isBrand =
      lower.includes('brand') ||
      lower.includes('logo') ||
      lower.includes('alama') ||
      lower.includes('akara') ||
      lower.includes('marca');
    return {
      text: replies.design,
      suggestedService: isBrand ? 'branding' : 'product-design',
      suggestedActionLabel: isBrand ? replies.brandingAction : replies.productAction,
    };
  }

  if (
    lower.includes('app') ||
    lower.includes('web') ||
    lower.includes('software') ||
    lower.includes('logiciel') ||
    lower.includes('mobile') ||
    lower.includes('móvil') ||
    lower.includes('platform') ||
    lower.includes('manhaja') ||
    lower.includes('waya') ||
    lower.includes('yanar gizo') ||
    lower.includes('sọ́fítíwẹ̀à') ||
    lower.includes('sọftụwia')
  ) {
    return {
      text: replies.software,
      suggestedService: 'software',
      suggestedActionLabel: replies.softwareAction,
    };
  }

  if (
    lower.includes('abuja') ||
    lower.includes('abuya') ||
    lower.includes('visit') ||
    lower.includes('office') ||
    lower.includes('consult') ||
    lower.includes('call') ||
    lower.includes('appel') ||
    lower.includes('meet') ||
    lower.includes('ganawa') ||
    lower.includes('ìpàdé') ||
    lower.includes('nzukọ') ||
    lower.includes('ofis')
  ) {
    return { text: replies.abuja };
  }

  if (
    lower.includes('time') ||
    lower.includes('long') ||
    lower.includes('week') ||
    lower.includes('schedule') ||
    lower.includes('lokaci') ||
    lower.includes('mako') ||
    lower.includes('àsìkò') ||
    lower.includes('oge') ||
    lower.includes('délai') ||
    lower.includes('plazo')
  ) {
    return { text: replies.timeline };
  }

  return { text: replies.fallback };
}

export function WhatsAppChatbot({ onScopeService }: WhatsAppChatbotProps) {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: t.whatsapp.welcome,
      timestamp: getFormattedTime(),
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === 'welcome' ? { ...msg, text: t.whatsapp.welcome } : msg)),
    );
  }, [language, t.whatsapp.welcome]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendUserMessage = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    const now = getFormattedTime();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: now,
    };

    const reply = buildBotReply(trimmed, t.whatsapp.replies);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      timestamp: now,
      suggestedService: reply.suggestedService,
      suggestedActionLabel: reply.suggestedActionLabel,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setDraft('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendUserMessage(draft);
  };

  const latestUserContext = [...messages].reverse().find((m) => m.sender === 'user')?.text;
  const whatsappText = encodeURIComponent(
    latestUserContext
      ? `${t.whatsapp.contextWhatsappPrefix} "${latestUserContext}"`
      : t.whatsapp.defaultWhatsappText,
  );
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${whatsappText}`;

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label={t.whatsapp.title}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex w-[calc(100vw-2.5rem)] max-w-[375px] flex-col overflow-hidden rounded-[24px] border border-white/[0.14] bg-[#131317] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B0B0D] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <BrandIconMark className="h-7 w-7" />
                <div>
                  <p className="font-[var(--font-display)] text-sm font-semibold tracking-tight text-white">
                    {t.whatsapp.title}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
                    {BRAND_CONFIG.contact.phone}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.whatsapp.closeLabel}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollContainerRef}
              className="flex max-h-[300px] min-h-[220px] flex-col gap-3 overflow-y-auto bg-[#0B0B0D] p-4"
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                        isUser
                          ? 'bg-[#FDB415] font-medium text-[#0B0B0D]'
                          : 'border border-white/[0.08] bg-[#15151A] text-zinc-200'
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.suggestedService && msg.suggestedActionLabel && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            onScopeService(msg.suggestedService!);
                          }}
                          className="mt-2.5 inline-flex items-center text-xs font-semibold text-[#FDB415] underline underline-offset-4 hover:text-[#FFD060] cursor-pointer"
                        >
                          {msg.suggestedActionLabel}
                        </button>
                      )}
                    </div>
                    <span className="mt-1 px-1 font-mono text-[10px] text-zinc-500 tabular-nums">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Quick Prompt Buttons */}
            <div className="border-t border-white/[0.08] bg-[#131317] px-3.5 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {t.whatsapp.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendUserMessage(prompt)}
                    className="rounded-full border border-white/[0.1] bg-[#0B0B0D] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-[#FDB415] hover:text-[#FDB415] cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/[0.08] bg-[#131317] px-3.5 py-2.5"
            >
              <label htmlFor="wa-chat-input" className="sr-only">
                {t.whatsapp.placeholder}
              </label>
              <input
                id="wa-chat-input"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.whatsapp.placeholder}
                className="flex-1 rounded-full border border-white/[0.12] bg-[#0B0B0D] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDB415] text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Direct WhatsApp Handoff Footer */}
            <div className="border-t border-white/[0.08] bg-[#0B0B0D] px-3.5 py-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#0B1410] transition-colors hover:bg-[#1EBE5D] whitespace-nowrap"
              >
                <span>{t.whatsapp.continueBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Sculptural Pill WhatsApp Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? t.whatsapp.closeLabel : t.whatsapp.openLabel}
        className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#FDB415]/45 bg-[#131317]/95 px-4 text-xs font-semibold text-white shadow-[0_14px_36px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-transform duration-150 hover:scale-[1.02] hover:border-[#FDB415] active:scale-[0.98] whitespace-nowrap cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4 text-[#FDB415]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.whatsapp.closeLabel}</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 text-[#FDB415]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.whatsapp.openLabel}</span>
          </>
        )}
      </button>
    </div>
  );
}
