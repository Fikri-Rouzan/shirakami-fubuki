import { addMessages, init, locale } from "svelte-i18n";

export const LOCALE_OPTIONS = [
  { code: "en", label: "EN" },
  { code: "id", label: "ID" },
  { code: "ja", label: "JP" },
] as const;

export type LocaleCode = (typeof LOCALE_OPTIONS)[number]["code"];

const STORAGE_KEY = "fubuki-locale";

const messages = {
  en: {
    meta: {
      title: "Shirakami Fubuki Discord Bot",
      description: "A fan-made Fubuki bot for AI chats in your Discord server.",
    },
    a11y: {
      skipToContent: "Skip to content",
      selectLanguage: "Choose language",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mainNavigation: "Main navigation",
      mobileNavigation: "Mobile navigation",
      footerNavigation: "Footer navigation",
    },
    nav: {
      home: "Home",
      terms: "Terms",
      privacy: "Privacy",

      addToDiscord: "Add to Discord",
    },
    home: {
      title: "Fubuki joins your Discord server",
      description: "A fan-made Fubuki bot for AI chats in your Discord server.",
      heroAlt: "Shirakami Fubuki",
      termsAction: "View Terms of Service",
      features: {
        memory: {
          title: "Contextual Memory",
          description:
            "Remembers user preferences and conversation context naturally across interactions.",
        },
        languages: {
          title: "Multi-Language Support",
          description:
            "Delivers fully localized responses in English, Indonesian, and Japanese.",
        },
        privacy: {
          title: "Privacy First",
          description:
            "Offers complete control over personal data with instant memory deletion commands.",
        },
      },
      commandsTitle: "Available Commands",
      commandsAlt: "Fubuki Interactive",
      commands: {
        chat: "Start a conversation directly with Shirakami Fubuki AI.",
        language: "Set your preferred response language (EN, ID, JP).",
        clearMemory: "Delete your stored conversation history instantly.",
        help: "View available bot commands and usage guide.",
      },
    },
    footer: {
      description:
        "An independent fan-made Discord bot inspired by Shirakami Fubuki, the white fox VTuber from hololive.",
    },
    notFound: {
      imageAlt: "Confused Shirakami Fubuki",
      title: "Page Not Found, Friend!",
      description: "Looks like this page doesn’t exist or has been moved.",
      back: "Back to Home",
    },
    privacy: {
      title: "Privacy Policy",
      sections: {
        collection: {
          title: "1. Information We Collect",
          content:
            "To facilitate contextual AI conversations and maintain user preferences, the bot stores:",
          items: {
            userId: "Discord User ID and Display Name.",
            language: "Preferred language selection.",
            history:
              "Recent message history sent directly to or mentioning the bot.",
            preferences: "User preferences extracted during conversations.",
          },
        },
        usage: {
          title: "2. How Data is Used",
          content:
            "Collected data is strictly used to maintain ongoing conversation context and persona consistency. We do not sell, rent, or share user data with third parties for marketing or external purposes.",
        },
        retention: {
          title: "3. Data Retention & Control",
          before:
            "Users retain full control over their stored data and can instantly erase their personal conversation memory at any time using the",
          after: "command.",
        },
        security: {
          title: "4. Data Security",
          content:
            "Stored information is protected using industry-standard database security protocols and encrypted database connections.",
        },
      },
    },
    terms: {
      title: "Terms of Service",
      sections: {
        acceptance: {
          title: "1. Acceptance of Terms",
          content:
            "By adding or interacting with Shirakami Fubuki Bot on Discord, you agree to comply with these Terms of Service. If you disagree with any part of these terms, please remove the bot from your server.",
        },
        service: {
          title: "2. Description of Service",
          content:
            "The bot provides automated conversational responses powered by artificial intelligence. Services are provided on an “as-is” and “as-available” basis without guarantees of uninterrupted uptime.",
        },
        obligations: {
          title: "3. User Obligations",
          content:
            "Users agree not to exploit, abuse, or attempt to reverse-engineer the bot’s service, nor use the bot to generate harmful, illegal, or malicious content.",
        },
        disclaimer: {
          title: "4. Disclaimer",
          content:
            "This application is an independent fan-made project and is not officially affiliated with, endorsed by, or sponsored by Hololive, Cover Corp, or Discord Inc.",
        },
      },
    },
  },
  id: {
    meta: {
      title: "Bot Discord Shirakami Fubuki",
      description:
        "Bot Fubuki buatan penggemar untuk obrolan AI di server Discord Anda.",
    },
    a11y: {
      skipToContent: "Lewati ke konten",
      selectLanguage: "Pilih bahasa",
      switchToLight: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      mainNavigation: "Navigasi utama",
      mobileNavigation: "Navigasi seluler",
      footerNavigation: "Navigasi footer",
    },
    nav: {
      home: "Beranda",
      terms: "Ketentuan",
      privacy: "Privasi",

      addToDiscord: "Tambahkan ke Discord",
    },
    home: {
      title: "Fubuki hadir di server Discord Anda",
      description:
        "Bot Fubuki buatan penggemar untuk obrolan AI di server Discord Anda.",
      heroAlt: "Shirakami Fubuki",
      termsAction: "Lihat Ketentuan Layanan",
      features: {
        memory: {
          title: "Memori Kontekstual",
          description:
            "Mengingat preferensi pengguna dan konteks percakapan di setiap interaksi.",
        },
        languages: {
          title: "Dukungan Multi Bahasa",
          description:
            "Memberikan respons dalam bahasa Inggris, Indonesia, dan Jepang.",
        },
        privacy: {
          title: "Privasi Diutamakan",
          description:
            "Kelola data pribadi dan hapus memori percakapan kapan saja dengan perintah bot.",
        },
      },
      commandsTitle: "Perintah yang Tersedia",
      commandsAlt: "Fubuki dalam animasi interaktif",
      commands: {
        chat: "Mulai percakapan langsung dengan AI Shirakami Fubuki.",
        language: "Atur bahasa respons pilihan (EN, ID, JP).",
        clearMemory: "Hapus riwayat percakapan tersimpan seketika.",
        help: "Lihat perintah bot dan panduan penggunaannya.",
      },
    },
    footer: {
      description:
        "Bot Discord independen buatan penggemar yang terinspirasi Shirakami Fubuki, VTuber rubah putih dari hololive.",
    },
    notFound: {
      imageAlt: "Shirakami Fubuki kebingungan",
      title: "Halaman Tidak Ditemukan, Teman!",
      description: "Sepertinya halaman ini tidak ada atau telah dipindahkan.",
      back: "Kembali ke Beranda",
    },
    privacy: {
      title: "Kebijakan Privasi",
      sections: {
        collection: {
          title: "1. Informasi yang Dikumpulkan",
          content:
            "Untuk menjaga konteks percakapan AI dan preferensi pengguna, bot menyimpan:",
          items: {
            userId: "ID Pengguna dan Nama Tampilan Discord.",
            language: "Pilihan bahasa.",
            history:
              "Riwayat pesan terbaru yang dikirim langsung ke atau menyebut bot.",
            preferences:
              "Preferensi pengguna yang disimpulkan selama percakapan.",
          },
        },
        usage: {
          title: "2. Penggunaan Data",
          content:
            "Data yang dikumpulkan hanya digunakan untuk menjaga konteks percakapan dan konsistensi persona. Kami tidak menjual, menyewakan, atau membagikan data pengguna kepada pihak ketiga untuk pemasaran atau tujuan eksternal.",
        },
        retention: {
          title: "3. Penyimpanan dan Kendali Data",
          before:
            "Pengguna memiliki kendali penuh atas data tersimpan dan dapat langsung menghapus memori percakapan pribadi kapan saja dengan perintah",
          after: ".",
        },
        security: {
          title: "4. Keamanan Data",
          content:
            "Informasi yang disimpan dilindungi dengan protokol keamanan basis data standar industri dan koneksi basis data terenkripsi.",
        },
      },
    },
    terms: {
      title: "Ketentuan Layanan",
      sections: {
        acceptance: {
          title: "1. Persetujuan Ketentuan",
          content:
            "Dengan menambahkan atau menggunakan Bot Shirakami Fubuki di Discord, Anda setuju untuk mematuhi Ketentuan Layanan ini. Jika tidak setuju dengan bagian mana pun, hapus bot dari server Anda.",
        },
        service: {
          title: "2. Deskripsi Layanan",
          content:
            "Bot memberikan respons percakapan otomatis dengan dukungan kecerdasan buatan. Layanan disediakan “apa adanya” dan “selama tersedia”, tanpa jaminan waktu aktif tanpa gangguan.",
        },
        obligations: {
          title: "3. Kewajiban Pengguna",
          content:
            "Pengguna setuju untuk tidak mengeksploitasi, menyalahgunakan, atau mencoba merekayasa balik layanan bot, maupun menggunakannya untuk membuat konten berbahaya, ilegal, atau merugikan.",
        },
        disclaimer: {
          title: "4. Penafian",
          content:
            "Aplikasi ini merupakan proyek independen buatan penggemar dan tidak berafiliasi dengan, didukung oleh, atau disponsori secara resmi oleh Hololive, Cover Corp, atau Discord Inc.",
        },
      },
    },
  },
  ja: {
    meta: {
      title: "白上フブキ Discord Bot",
      description:
        "白上フブキをモチーフにした、ファンメイドのDiscord AIチャットBotです。",
    },
    a11y: {
      skipToContent: "本文へ移動",
      selectLanguage: "言語を選択",
      switchToLight: "ライトモードに切り替え",
      switchToDark: "ダークモードに切り替え",
      openMenu: "メニューを開く",
      closeMenu: "メニューを閉じる",
      mainNavigation: "メインナビゲーション",
      mobileNavigation: "モバイルナビゲーション",
      footerNavigation: "フッターナビゲーション",
    },
    nav: {
      home: "ホーム",
      terms: "利用条件",
      privacy: "プライバシー",

      addToDiscord: "Discordに追加",
    },
    home: {
      title: "フブキがあなたのDiscordサーバーに参加",
      description:
        "白上フブキをモチーフにした、ファンメイドのDiscord AIチャットBotです。",
      heroAlt: "白上フブキ",
      termsAction: "利用規約を見る",
      features: {
        memory: {
          title: "会話の記憶",
          description:
            "ユーザーの好みや会話の流れを記憶し、やり取りに反映します。",
        },
        languages: {
          title: "多言語対応",
          description: "英語、インドネシア語、日本語で応答します。",
        },
        privacy: {
          title: "プライバシーを尊重",
          description:
            "保存した会話メモリは、専用コマンドですぐに削除できます。",
        },
      },
      commandsTitle: "利用できるコマンド",
      commandsAlt: "インタラクティブな白上フブキ",
      commands: {
        chat: "白上フブキAIとの会話を始めます。",
        language: "応答言語を設定します（EN、ID、JP）。",
        clearMemory: "保存された会話履歴をすぐに削除します。",
        help: "利用できるコマンドと使い方を表示します。",
      },
    },
    footer: {
      description:
        "白上フブキをモチーフにした、独立したファンメイドのDiscord Botです。hololive所属の白狐VTuberとして知られるフブキを応援します。",
    },
    notFound: {
      imageAlt: "困った様子の白上フブキ",
      title: "ページが見つかりません",
      description: "このページは存在しないか、移動したようです。",
      back: "ホームに戻る",
    },
    privacy: {
      title: "プライバシーポリシー",
      sections: {
        collection: {
          title: "1. 収集する情報",
          content:
            "AI会話の文脈を保ち、ユーザー設定を記憶するため、Botは次の情報を保存します。",
          items: {
            userId: "DiscordのユーザーIDと表示名。",
            language: "選択した言語。",
            history:
              "Botへの直接メッセージやBotへのメンションを含む最近の履歴。",
            preferences: "会話から把握したユーザー設定。",
          },
        },
        usage: {
          title: "2. データの利用方法",
          content:
            "収集したデータは、会話の文脈とペルソナの一貫性を保つためにのみ使用します。マーケティングなどの目的で、ユーザーデータを販売、貸与、第三者と共有することはありません。",
        },
        retention: {
          title: "3. データの保存と管理",
          before:
            "ユーザーは保存データを管理でき、個人の会話メモリをいつでもすぐに削除できます。コマンド",
          after: "を使用してください。",
        },
        security: {
          title: "4. データの安全性",
          content:
            "保存された情報は、標準的なデータベースセキュリティ対策と暗号化されたデータベース接続で保護されます。",
        },
      },
    },
    terms: {
      title: "利用規約",
      sections: {
        acceptance: {
          title: "1. 規約への同意",
          content:
            "Discordに白上フブキBotを追加、または利用すると、本利用規約に同意したものとみなされます。規約に同意できない場合は、サーバーからBotを削除してください。",
        },
        service: {
          title: "2. サービス内容",
          content:
            "このBotはAIによる自動会話応答を提供します。サービスは現状有姿かつ提供可能な範囲で提供され、継続的な稼働を保証するものではありません。",
        },
        obligations: {
          title: "3. ユーザーの責任",
          content:
            "ユーザーは、サービスの悪用、妨害、リバースエンジニアリングを試みないものとします。また、有害、違法、または悪意のあるコンテンツの生成にBotを使用しないでください。",
        },
        disclaimer: {
          title: "4. 免責事項",
          content:
            "本アプリは独立したファンメイドプロジェクトです。Hololive、Cover Corp、Discord Inc.との公式な提携、承認、協賛関係はありません。",
        },
      },
    },
  },
};

function isLocaleCode(value: string | null): value is LocaleCode {
  return LOCALE_OPTIONS.some((option) => option.code === value);
}

function getInitialLocale(): LocaleCode {
  try {
    const savedLocale = localStorage.getItem(STORAGE_KEY);
    if (isLocaleCode(savedLocale)) return savedLocale;
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }

  return "en";
}

const initialLocale = getInitialLocale();

addMessages("en", messages.en);
addMessages("id", messages.id);
addMessages("ja", messages.ja);
init({ fallbackLocale: "en", initialLocale });

function updateDocumentLanguage(language: LocaleCode) {
  if (typeof document === "undefined") return;

  document.documentElement.lang = language;
  document.title = messages[language].meta.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", messages[language].meta.description);
}

updateDocumentLanguage(initialLocale);

export function setAppLocale(language: LocaleCode) {
  locale.set(language);
  updateDocumentLanguage(language);

  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The active locale still works when storage is unavailable.
  }
}
