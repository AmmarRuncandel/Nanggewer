"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X, Bot } from "lucide-react";

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

const quickPrompts = [
  "Cara ajukan surat?",
  "Jam buka kantor?",
  "Cek tagihan PBB",
  "Lapor pengaduan",
];

function getBotReply(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("surat") || q.includes("domisili") || q.includes("ktp")) {
    return "Buka menu Layanan & UMKM > Pengajuan Surat Mandiri, masukkan NIK, pilih jenis surat, lalu kirim. Surat diproses maksimal 1x24 jam kerja.";
  }
  if (q.includes("jam") || q.includes("buka") || q.includes("kantor")) {
    return "Kantor Desa Nanggewer buka Senin – Jumat pukul 08.00 – 15.00 WIB. Pengajuan online tersedia 24 jam.";
  }
  if (q.includes("pbb") || q.includes("pajak")) {
    return "Cek status PBB-P2 di halaman Layanan & UMKM bagian Cek PBB Digital dengan memasukkan NOP atau nama wajib pajak.";
  }
  if (q.includes("adu") || q.includes("lapor") || q.includes("keluh")) {
    return "Sampaikan pengaduan melalui formulir Pengaduan Warga di halaman Layanan & UMKM untuk mendapatkan kode lacak tiket.";
  }
  return "Terima kasih. Silakan jelajahi menu Profil, Penduduk, Transparansi, atau Layanan & UMKM untuk informasi lengkap Desa Nanggewer.";
}

export function VillageAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Sampurasun! Ada informasi layanan surat, APBDes, atau jadwal desa yang ingin ditanyakan?",
    },
  ]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      { sender: "bot", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[360px] rounded-3xl bg-[#0c2207]/90 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden flex flex-col"
          >
          <div className="bg-primary/60 border-b border-white/15 px-4 py-3 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-[#0c2207]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  Asisten Desa
                </p>
                <p className="text-[11px] text-white/75">
                  Informasi cepat warga
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
              aria-label="Tutup asisten"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-primary text-white rounded-br-sm"
                      : "bg-white/10 border border-white/15 text-white rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2 border-t border-white/10 flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="rounded-full bg-white/10 hover:bg-secondary hover:text-[#0c2207] px-2.5 py-1 text-[11px] font-medium text-white/90 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan..."
              className="flex-1 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />
            <button
              type="submit"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-[#0c2207] hover:bg-secondary/90 transition-colors shrink-0"
              aria-label="Kirim pesan"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-full bg-[#0c2207]/80 backdrop-blur-xl hover:bg-primary text-white px-4 py-3 shadow-xl border border-secondary/50 transition-transform hover:scale-105"
        aria-label="Buka Asisten Desa"
      >
        <MessageCircle className="h-5 w-5 text-secondary" />
        <span className="text-sm font-semibold hidden sm:inline">
          Asisten Desa
        </span>
      </button>
    </div>
  );
}
