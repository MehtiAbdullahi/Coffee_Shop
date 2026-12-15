import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";

/*
  اندازه‌ها:
  همه‌ی ابعاد داخل کامپوننت بر اساس em هستند و em از روی کلاس size روی المان ریشه تعیین می‌شود.
  پس اندازه به font-size کل سایت (html) وابسته نیست و با عوض کردن size، همه‌چیز متناسب تغییر می‌کند.

  تنها استایل سفارشی لازم، keyframe مربوط به animate-breathe است (فایل CSS اصلی پروژه را ببین).
*/

export type HelpWidgetSize = "sm" | "md" | "lg" | "xl";

// کلاس‌ها باید کامل نوشته شوند تا Tailwind پیدایشان کند (ساختن اسم کلاس با رشته کار نمی‌کند)
const SIZE_CLASS: Record<HelpWidgetSize, string> = {
  sm: "text-[7px]",
  md: "text-[8px]",
  lg: "text-[9.5px]",
  xl: "text-[11px]",
};

export interface FaqItem {
  q: string;
  a: string;
}

interface HelpWidgetProps {
  FAQ?: FaqItem[];
  size?: HelpWidgetSize;
}

export default function HelpWidget({ FAQ, size = "md" }: HelpWidgetProps) {
  const [show, setShow] = useState<boolean>(true);
  const [open, setOpen] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const mouseInside = useRef<boolean>(false);
  const uid = useId();
  const panelId = `${uid}-panel`;

  const closePanel = useCallback((): void => {
    setOpen(false);
    setActiveIndex(null);
  }, []);

  // بستن با Escape یا کلیک/لمس بیرون از ویجت
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") closePanel();
    };
    const onPointerDown = (e: PointerEvent): void => {
      if (!rootRef.current?.contains(e.target as Node)) closePanel();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, closePanel]);

  // ماوس: با هاور باز و بسته می‌شود (لمس و کیبورد از این مسیر رد نمی‌شوند)
  const handlePointerEnter = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (e.pointerType !== "mouse") return;
    mouseInside.current = true;
    setOpen(true);
  };

  const handlePointerLeave = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (e.pointerType !== "mouse") return;
    mouseInside.current = false;
    closePanel();
  };

  // لمس و کیبورد: با کلیک باز و بسته می‌شود
  const handleTriggerClick = (): void => {
    if (mouseInside.current) return; // با ماوس، هاور خودش پنل را باز کرده
    if (open) closePanel();
    else setOpen(true);
  };

  const handleHide = (): void => {
    closePanel();
    setShow(false);
  };

  if (!show || !FAQ?.length) return null;

  return (
    <div
      ref={rootRef}
      dir="rtl"
      className={`fixed top-[1.4em] right-[1.4em] z-999999 font-semibold md:top-[2.2em] md:right-[2.2em] ${SIZE_CLASS[size]} font-AzarMehr`}
    >
      <div
        data-open={open}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="group/widget relative"
      >
        {/* تنفس روی لایه‌ی بیرونی است تا با transform هاور دکمه تداخل نکند */}
        <div className="animate-breathe motion-reduce:animate-none">
          <button
            type="button"
            aria-label="راهنما"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={handleTriggerClick}
            className="relative flex size-[5.6em] cursor-pointer items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffd27a_0%,#f5b841_45%,#c9861b_100%)] shadow-[0_0.4em_1.4em_rgba(197,138,22,0.45)] [transition:transform_450ms_cubic-bezier(0.34,1.56,0.64,1),box-shadow_400ms_ease,filter_400ms_ease] group-data-[open=true]/widget:scale-[1.08] group-data-[open=true]/widget:-rotate-6 group-data-[open=true]/widget:shadow-[0_0.6em_2.2em_rgba(197,138,22,0.6),0_0_0_0.8em_rgba(245,184,65,0.12)] group-data-[open=true]/widget:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5b841]"
          >
            {/* دو حلقه‌ی موجی هنگام باز بودن */}
            <span
              aria-hidden="true"
              className="pointer-events-none invisible absolute inset-0 rounded-full border-[0.2em] border-[#f5b841]/55 group-data-[open=true]/widget:visible group-data-[open=true]/widget:animate-ping motion-reduce:hidden"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none invisible absolute inset-0 rounded-full border-[0.2em] border-[#f5b841]/55 [animation-delay:0.5s] group-data-[open=true]/widget:visible group-data-[open=true]/widget:animate-ping motion-reduce:hidden"
            />

            <span
              aria-hidden="true"
              className="text-[2.4em] font-bold text-[#241300] transition-transform duration-[400ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[open=true]/widget:scale-[1.15] group-data-[open=true]/widget:rotate-[8deg]"
            >
              ?
            </span>
          </button>
        </div>

        {/* pt-[1.2em] جای bridge قبلی را می‌گیرد: فاصله‌ی دکمه تا پنل هم جزو ناحیه‌ی هاور است */}
        <div className="pointer-events-none absolute top-full right-0 w-[min(34em,calc(100vw_-_3em))] pt-[1.2em] group-data-[open=true]/widget:pointer-events-auto">
          <div
            id={panelId}
            role="region"
            aria-label="سوالات متداول"
            className="invisible max-h-[calc(100dvh_-_12em)] origin-top-right -translate-y-[1em] scale-[0.96] overflow-y-auto rounded-[1.6em] border border-[#f5b841]/[0.22] bg-linear-to-b from-[#10182b] to-[#0a1120] p-[1em] opacity-0 shadow-[0_1.8em_4.5em_rgba(0,0,0,0.5),0_0_0_0.1em_rgba(255,255,255,0.02)] transition-[opacity,transform,visibility] duration-[320ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[open=true]/widget:visible group-data-[open=true]/widget:translate-y-0 group-data-[open=true]/widget:scale-100 group-data-[open=true]/widget:opacity-100"
          >
            {/* اندازه‌ی متن روی span ها است، نه روی div، تا em ها داخل هم ضرب نشوند */}
            <div className="mb-[0.6em] flex items-center justify-between border-b border-white/[0.06] px-[1em] pt-[0.6em] pb-[1em] text-slate-400">
              <span className="text-[1.4em]">چه کمکی از دستم برمیاد؟</span>
              <button
                type="button"
                onClick={handleHide}
                className="cursor-pointer text-[1.25em] transition-colors duration-150 hover:text-red-500 focus-visible:text-red-500 focus-visible:outline-none"
              >
                مخفی کردن
              </button>
            </div>

            {FAQ.map((item, i) => {
              const isActive = activeIndex === i;
              const answerId = `${uid}-answer-${i}`;
              const staggerStyle = {
                "--d": `${0.05 + Math.min(i, 5) * 0.07}s`,
              } as CSSProperties;

              return (
                // لایه‌ی بیرونی: ورود پله‌ای (stagger) هنگام باز شدن پنل
                <div
                  key={i}
                  style={staggerStyle}
                  className="mb-[0.4em] translate-x-[1em] opacity-0 transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[open=true]/widget:translate-x-0 group-data-[open=true]/widget:opacity-100 group-data-[open=true]/widget:delay-[var(--d)]"
                >
                  {/* لایه‌ی داخلی: هاور و باز شدن جواب */}
                  <div
                    data-active={isActive}
                    className="group/item overflow-hidden rounded-[1em] transition-colors duration-[250ms] hover:bg-[#f5b841]/[0.08] data-[active=true]:bg-[#f5b841]/[0.08]"
                  >
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={answerId}
                      onClick={() =>
                        setActiveIndex((prev) => (prev === i ? null : i))
                      }
                      className="flex w-full cursor-pointer items-center justify-between gap-[0.8em] px-[1.2em] py-[1em] text-start text-[#e7ecf5] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f5b841]"
                    >
                      <span className="text-[1.6em] font-semibold">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="size-[0.8em] flex-none rotate-45 border-r-[0.2em] border-b-[0.2em] border-[#f5b841] opacity-80 transition-transform duration-300 group-hover/item:rotate-[225deg] group-data-[active=true]/item:rotate-[225deg]"
                      />
                    </button>

                    {/* grid 0fr → 1fr: ارتفاع جواب هر چقدر بود بدون بریده شدن باز می‌شود */}
                    <div
                      id={answerId}
                      role="region"
                      className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/item:grid-rows-[1fr] group-hover/item:opacity-100 group-data-[active=true]/item:grid-rows-[1fr] group-data-[active=true]/item:opacity-100"
                    >
                      <div className="overflow-hidden">
                        <div className="mt-[0.2em] border-t border-dashed border-[#f5b841]/[0.18] px-[1.2em] pt-[0.8em] pb-[1.2em]">
                          <p className="text-[1.5em] leading-[1.9] font-medium whitespace-pre-line text-[#a8b3c7]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
