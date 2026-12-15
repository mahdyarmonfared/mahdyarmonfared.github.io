import { useEffect, useRef, useState } from "react";
import { BRAND, REPOS, SOCIALS, t } from "../content.js";
import { IconClose, IconTerminal } from "./Icons.jsx";

export function LogTerminalDrawer({
  open,
  onClose,
  logs,
  onClearLogs,
  railPos,
  lang,
  onNavigate,
  onOpenRepo,
  onToggleLang,
  onTriggerFx,
  onLog
}) {
  const [cmdInput, setCmdInput] = useState("");
  const [cliOut, setCliOut] = useState([
    {
      kind: "sys",
      text:
        lang === "fa"
          ? "ترمینال متن‌باز MONFARED آماده است — دستور `help` را بزنید."
          : "MONFARED OSS CLI ready — type `help`."
    }
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const id = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(id);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "auto" });
  }, [cliOut, open]);

  if (!open) return null;

  const pushCli = (kind, text) => {
    setCliOut((prev) => [...prev.slice(-30), { kind, text }]);
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    pushCli("in", `$ ${trimmed}`);
    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {
      case "help":
        pushCli(
          "out",
          lang === "fa"
            ? "دستورات: help · repos · open <نام یا شماره> · about · contact · lang · glitch <jump|start|wipe|err> · clear"
            : "commands: help · repos · open <name|index> · about · contact · lang · glitch <jump|start|wipe|err> · clear"
        );
        break;
      case "repos":
      case "ls":
        REPOS.forEach((r, idx) => {
          pushCli("out", `[${idx + 1}] ${r.name} (${r.license}) — ${t(lang, r.tagLine)}`);
        });
        break;
      case "open": {
        if (!arg) {
          onTriggerFx("err");
          pushCli("err", lang === "fa" ? "مثال: open pingpow یا open 1" : "Usage: open pingpow or open 1");
          break;
        }
        const byIdx = Number(arg);
        const found =
          !Number.isNaN(byIdx) && byIdx >= 1 && byIdx <= REPOS.length
            ? REPOS[byIdx - 1]
            : REPOS.find((r) => r.id.includes(arg) || r.name.toLowerCase().includes(arg));
        if (!found) {
          onTriggerFx("err");
          pushCli("err", lang === "fa" ? "مخزن پیدا نشد." : "Repository not found.");
        } else {
          pushCli("out", `${lang === "fa" ? "باز کردن" : "Opening"} ${found.name}…`);
          onOpenRepo(found);
        }
        break;
      }
      case "about":
        onNavigate("about");
        pushCli(
          "out",
          `${t(lang, BRAND.full)} — ${t(lang, BRAND.role)} (${t(lang, BRAND.location)})`
        );
        break;
      case "contact":
        pushCli("out", `Email: ${BRAND.email}`);
        SOCIALS.forEach((s) => pushCli("out", `${s.label}: ${s.href}`));
        break;
      case "lang":
        onToggleLang();
        pushCli("out", lang === "fa" ? "Switched to English." : "زبان به فارسی تغییر کرد.");
        break;
      case "glitch": {
        const mode = ["jump", "start", "ding", "wipe", "rewind", "err", "save", "cut"].includes(arg)
          ? arg
          : "jump";
        onTriggerFx(mode);
        onLog(`FX: ${mode}`);
        pushCli("out", `Triggered glitch: ${mode}`);
        break;
      }
      case "clear":
        setCliOut([]);
        onClearLogs();
        break;
      default:
        onTriggerFx("err");
        pushCli("err", `${lang === "fa" ? "دستور ناشناخته:" : "Unknown command:"} ${cmd}`);
    }
  };

  // Drawer opens on opposite side of rail
  const drawerSideStyle =
    railPos === "left"
      ? { left: "auto", right: 0 }
      : railPos === "right"
      ? { left: 0, right: "auto" }
      : { left: 0, right: "auto" };

  return (
    <aside
      aria-label={lang === "fa" ? "لاگ‌ها و ترمینال" : "Logs and Terminal"}
      className="fixed top-[46px] bottom-0 z-30 flex flex-col gap-3 p-4 bg-[#050507] border-2 border-[#FF2E93] shadow-[0_0_50px_rgba(0,0,0,0.88)] sv-scroll overflow-y-auto"
      style={{
        width: "min(360px, 90vw)",
        ...drawerSideStyle
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-[#2A2A35]">
        <div className="flex items-center gap-2 text-[#FFE600] font-mono text-xs font-bold">
          <IconTerminal className="size-4 text-[#00E5FF]" />
          <span>{lang === "fa" ? "لاگ سیستم و CLI" : "SYSTEM LOGS & CLI"}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="sv-btn sv-btn-icon"
          style={{ minHeight: "36px", minWidth: "36px", background: "#FF2E93", color: "#0A0A0D", boxShadow: "-3px 3px 0 #00E5FF" }}
          aria-label={lang === "fa" ? "بستن کشو" : "Close drawer"}
        >
          <IconClose className="size-4" />
        </button>
      </div>

      {/* Quick CLI Console */}
      <div className="flex flex-col gap-2 bg-[#0A0A0D] border-2 border-[#00E5FF] p-2.5">
        <div className="selectable font-mono text-xs space-y-1.5 max-h-56 overflow-y-auto sv-scroll" dir="ltr">
          {cliOut.map((item, idx) => (
            <div
              key={idx}
              className={
                item.kind === "in"
                  ? "text-[#FFE600] font-bold"
                  : item.kind === "err"
                  ? "text-[#FF2E93]"
                  : "text-[#CFC9E0]"
              }
            >
              {item.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(cmdInput);
            setCmdInput("");
          }}
          className="flex items-center gap-1.5 border-t border-[#2A2A35] pt-2"
          dir="ltr"
        >
          <span className="font-mono text-xs font-bold text-[#B6FF3B]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={cmdInput}
            onChange={(e) => setCmdInput(e.target.value)}
            placeholder="help / repos / open 1"
            className="selectable flex-1 bg-transparent text-xs font-mono text-[#F2EDE0] focus:outline-none placeholder:text-[#68647D]"
          />
        </form>
      </div>

      {/* UI Activity Logs */}
      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[11px] font-bold uppercase text-[#B8B2D0]">
          {lang === "fa" ? "رویدادهای اخیر رابط" : "RECENT ACTIVITY"}
        </span>
        <button
          type="button"
          onClick={() => {
            onTriggerFx("wipe");
            onClearLogs();
          }}
          className="text-[11px] font-mono text-[#00E5FF] hover:text-[#FFE600] underline cursor-pointer"
        >
          {lang === "fa" ? "پاک‌کردن" : "Clear"}
        </button>
      </div>

      <div className="flex flex-col gap-2 selectable">
        {logs.map((l, i) => (
          <div
            key={i}
            className="border-b-2 border-dashed border-[#3A3A48] pb-2 text-xs text-[#CFC9E0] flex items-center justify-between gap-2"
          >
            <span>{l.text}</span>
            <span className="font-mono text-[10px] text-[#7D7896] shrink-0" dir="ltr">
              {l.time}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
