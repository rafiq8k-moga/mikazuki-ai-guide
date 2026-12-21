import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "docs",
  
  title: "Mikazuki AI Book",
  description: "Full Documentation and User Guide of Mikazuki AI",

    // TAMBAHKAN BAGIAN INI UNTUK FORMAT JUDUL DINAMIS
  head: [
    ['meta', { name: 'theme-color', content: '#3eaf7c' }], // Opsional: warna tema browser
  ],
  
  // Konfigurasi ini yang mengatur format judul tab browser
  titleTemplate: ' Mikazuki AI Book',


  // Konfigurasi Multibahasa (i18n)
  locales: {
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' }
        ],
        sidebar: [
          {
            text: 'Getting Started',
            collapsed: false,
            items: [
              { text: 'Introduction', link: '/en/introduction' },
              { text: 'Basic Chat', link: '/en/fitur/basic-chat' },
              { text: 'Persona & System Note', link: '/en/fitur/persona-system-note' },
              { text: 'Translation & Appearance', link: '/en/fitur/translation-appearance' },
            ]
          },
          {
            text: 'Advanced Chat',
            collapsed: false,
            items: [
              { text: 'Group Chat', link: '/en/fitur/group-chat' },
              { text: 'Message Versions', link: '/en/fitur/message-versions' },
              { text: 'Reasoning Steps', link: '/en/fitur/reasoning-steps' },
              { text: 'Emotion Images', link: '/en/fitur/emotion-images' },
              { text: 'Web Search', link: '/en/fitur/web-search' },
              { text: 'Photo Upload', link: '/en/fitur/photo-upload' },
              { text: 'Character Import', link: '/en/fitur/character-import' },
              { text: 'Character Data', link: '/en/fitur/character-data' },
              { text: 'Your Characters', link: '/en/fitur/your-characters' },
              { text: 'Lorebook', link: '/en/fitur/lorebook' },
              { text: 'Memories & Summaries', link: '/en/fitur/memories-summaries' },
            ]
          },
          {
            text: 'Bond & Events',
            collapsed: false,
            items: [
              { text: 'Bond & Calendar', link: '/en/fitur/bond-calendar' },
              { text: 'Advanced Delete', link: '/en/fitur/advanced-delete' },
            ]
          },
          {
            text: 'Account & VIP',
            collapsed: false,
            items: [
              { text: 'VIP & Payment', link: '/en/fitur/vip-payment' },
              { text: 'VIP & Backup', link: '/en/fitur/vip-backup' },
              { text: 'Settings & Account', link: '/en/fitur/settings-account' },
              { text: 'Safety', link: '/en/fitur/safety' },
              { text: 'Age Consent', link: '/en/fitur/age-consent' },
              { text: 'Ban Appeal', link: '/en/fitur/ban-appeal' },
              { text: 'HaloStory Import', link: '/en/fitur/halostory-import' },
              { text: 'Error Doctor', link: '/en/fitur/error-doctor' },
            ]
          },
          {
            text: 'Help',
            collapsed: false,
            items: [
              { text: 'FAQ', link: '/en/fitur/faq' },
              { text: 'Power User Tips', link: '/en/fitur/tips-power-user' },
            ]
          },
          {
            text: 'Bring your own AI',
            collapsed: false,
            items: [
              { text: 'BYOK Intro', link: '/en/byok/' },
              { text: 'Installation', link: '/en/byok/instalasi' },
              { text: 'Parameters', link: '/en/byok/parameter-dasar' },
              { text: 'Advanced Parameters', link: '/en/byok/parameter-lanjutan' },
              {
                text: 'Advanced Options',
                collapsed: true,
                items: [
                  { text: 'Overview', link: '/en/byok/advanced-options/' },
                  { text: 'Min P', link: '/en/byok/advanced-options/min-p' },
                  { text: 'Top K', link: '/en/byok/advanced-options/top-k' },
                  { text: 'Top A', link: '/en/byok/advanced-options/top-a' },
                  { text: 'Typical P', link: '/en/byok/advanced-options/typical-p' },
                  { text: 'Tail Free Sampling', link: '/en/byok/advanced-options/tail-free-sampling' },
                  { text: 'Smoothing', link: '/en/byok/advanced-options/smoothing' },
                  { text: 'ETA & Epsilon Cutoff', link: '/en/byok/advanced-options/cutoffs' },
                  { text: 'Penalty Alpha', link: '/en/byok/advanced-options/penalty-alpha' },
                  { text: 'Mirostat', link: '/en/byok/advanced-options/mirostat' },
                  { text: 'DRY', link: '/en/byok/advanced-options/dry' },
                  { text: 'XTC', link: '/en/byok/advanced-options/xtc' },
                  { text: 'DynaTemp', link: '/en/byok/advanced-options/dynatemp' },
                  { text: 'Token Healing', link: '/en/byok/advanced-options/token-healing' },
                  { text: 'BOS & EOS Token', link: '/en/byok/advanced-options/bos-eos-tokens' },
                  { text: 'Skip Special Tokens', link: '/en/byok/advanced-options/skip-special-tokens' },
                  { text: 'DO Sample', link: '/en/byok/advanced-options/do-sample' },
                  { text: 'Temperature Last', link: '/en/byok/advanced-options/temperature-last' },
                  { text: 'CFG Scale & Negative Prompt', link: '/en/byok/advanced-options/cfg' },
                ],
              },
              {
                text: 'Parameter Guides',
                collapsed: true,
                items: [
                  { text: 'Max Tokens', link: '/en/byok/options/max-tokens' },
                  { text: 'Context Window', link: '/en/byok/options/context-window' },
                  { text: 'Temperature', link: '/en/byok/options/temperature' },
                  { text: 'Top P', link: '/en/byok/options/top-p' },
                  { text: 'Repetition Penalty', link: '/en/byok/options/repetition-penalty' },
                  { text: 'Frequency Penalty', link: '/en/byok/options/frequency-penalty' },
                  { text: 'Stream', link: '/en/byok/options/stream' },
                  { text: 'Stop Sequences', link: '/en/byok/options/stop-sequences' },
                  { text: 'Message Parsers', link: '/en/byok/options/message-parsers' },
                  { text: 'Reasoning', link: '/en/byok/options/reasoning' },
                  { text: 'Custom System Prompt', link: '/en/byok/options/system-prompt' },
                  { text: 'Custom UJB', link: '/en/byok/options/custom-ujb' },
                  { text: 'Bot Response Prefilling', link: '/en/byok/options/prefill' },
                ],
              },
            ]
          },
          {
            text: 'AI Providers',
            collapsed: false,
            items: [
              { text: 'Mikazuki System AI', link: '/en/providers/systemai' },
              { text: 'Gemini AI', link: '/en/providers/gemini' },
              { text: 'Claude AI', link: '/en/providers/claude' },
              { text: 'DeepSeek', link: '/en/providers/deepseek' },
              { text: 'Mistral AI', link: '/en/providers/mistral-ai' },
              { text: 'OpenRouter', link: '/en/providers/openrouter' },
              { text: 'Z.AI / GLM', link: '/en/providers/zai' },
              { text: 'Groq', link: '/en/providers/groq' },
              { text: 'Featherless AI', link: '/en/providers/featherless' },
              { text: 'NanoGPT', link: '/en/providers/nanogpt' },
              { text: 'Venus Chub AI', link: '/en/providers/venus' },
              { text: 'Chutes', link: '/en/providers/chutes' },
              { text: 'Arli AI', link: '/en/providers/arli' },
              { text: 'Mancer', link: '/en/providers/mancer' },
              { text: 'AI Horde', link: '/en/providers/horde' },
              { text: 'NovelAI', link: '/en/providers/novelai' },
              { text: 'OpenAI Compatible', link: '/en/providers/openaicompat' },
            ]
          },
          {
            text: 'Legal',
            collapsed: false,
            items: [
              { text: 'Privacy Policy', link: '/en/privacy-policy' },
              { text: 'Terms of Service', link: '/en/terms-of-service' },
              { text: 'Refund Policy', link: '/en/refund-policy' },
              { text: 'FAQ', link: '/en/faq' },
              { text: 'Contact', link: '/en/contact' },
              { text: 'SFW Policy', link: '/en/sfw-policy' },
              { text: 'Emotion Images Permission', link: '/en/emotion-images-creator-permission' }
            ]
          }
        ]
      }
    },
    root: {
      label: 'Indonesia',
      lang: 'id-ID',
      link: '/',
      themeConfig: {
        nav: [
          { text: 'Beranda', link: '/' }
        ],
        sidebar: [
          {
            text: 'Memulai',
            collapsed: false,
            items: [
              { text: 'Pengenalan', link: '/pengenalan' },
              { text: 'Chat Dasar', link: '/fitur/chat-dasar' },
              { text: 'Persona & System Note', link: '/fitur/persona-system-note' },
              { text: 'Terjemahan & Tampilan', link: '/fitur/terjemahan-tampilan' },
            ]
          },
          {
            text: 'Chat Lanjutan',
            collapsed: false,
            items: [
              { text: 'Group Chat', link: '/fitur/group-chat' },
              { text: 'Versi Pesan', link: '/fitur/versi-pesan' },
              { text: 'Tahap Berpikir', link: '/fitur/tahap-berpikir' },
              { text: 'Gambar Emosi', link: '/fitur/gambar-emosi' },
              { text: 'Pencarian Web', link: '/fitur/pencarian-web' },
              { text: 'Upload Foto', link: '/fitur/upload-foto' },
              { text: 'Impor Karakter', link: '/fitur/impor-karakter' },
              { text: 'Data Karakter dan Memori', link: '/fitur/data-karakter' },
              { text: 'Karakter Buatanmu', link: '/fitur/karakter-buatanmu' },
              { text: 'Lorebook', link: '/fitur/lorebook' },
              { text: 'Memori & Ringkasan', link: '/fitur/memori-dan-ringkasan' },
            ]
          },
          {
            text: 'Bond & Event',
            collapsed: false,
            items: [
              { text: 'Bond & Kalender', link: '/fitur/bond-dan-kalender' },
              { text: 'Hapus Lanjutan', link: '/fitur/hapus-lanjutan' },
            ]
          },
          {
            text: 'Akun & VIP',
            collapsed: false,
            items: [
              { text: 'VIP & Pembayaran', link: '/fitur/vip-pembayaran' },
              { text: 'VIP & Backup', link: '/fitur/membership-backup' },
              { text: 'Pengaturan & Akun', link: '/fitur/pengaturan' },
              { text: 'Keamanan', link: '/fitur/keamanan' },
              { text: 'Persetujuan Usia', link: '/fitur/persetujuan-usia' },
              { text: 'Banding Ban', link: '/fitur/banding-ban' },
              { text: 'Impor HaloStory', link: '/fitur/impor-halostory' },
              { text: 'Error Doctor', link: '/fitur/error-doctor' },
            ]
          },
          {
            text: 'Bantuan',
            collapsed: false,
            items: [
              { text: 'FAQ', link: '/fitur/faq' },
              { text: 'Tips Power User', link: '/fitur/tips-power-user' },
            ]
          },
          {
            text: 'Bring your own AI',
            collapsed: false,
            items: [
              { text: 'Pengenalan', link: '/byok/' },
              { text: 'Instalasi & Aktivasi', link: '/byok/instalasi' },
              { text: 'Opsi Parameter', link: '/byok/parameter-dasar' },
              { text: 'Parameter Lanjutan', link: '/byok/parameter-lanjutan' },
              {
                text: 'Opsi Parameter Lanjutan',
                collapsed: true,
                items: [
                  { text: 'Overview', link: '/byok/advanced-options/' },
                  { text: 'Min P', link: '/byok/advanced-options/min-p' },
                  { text: 'Top K', link: '/byok/advanced-options/top-k' },
                  { text: 'Top A', link: '/byok/advanced-options/top-a' },
                  { text: 'Typical P', link: '/byok/advanced-options/typical-p' },
                  { text: 'Tail Free Sampling', link: '/byok/advanced-options/tail-free-sampling' },
                  { text: 'Smoothing', link: '/byok/advanced-options/smoothing' },
                  { text: 'ETA & Epsilon Cutoff', link: '/byok/advanced-options/cutoffs' },
                  { text: 'Penalty Alpha', link: '/byok/advanced-options/penalty-alpha' },
                  { text: 'Mirostat', link: '/byok/advanced-options/mirostat' },
                  { text: 'DRY', link: '/byok/advanced-options/dry' },
                  { text: 'XTC', link: '/byok/advanced-options/xtc' },
                  { text: 'DynaTemp', link: '/byok/advanced-options/dynatemp' },
                  { text: 'Token Healing', link: '/byok/advanced-options/token-healing' },
                  { text: 'BOS & EOS Token', link: '/byok/advanced-options/bos-eos-tokens' },
                  { text: 'Skip Special Tokens', link: '/byok/advanced-options/skip-special-tokens' },
                  { text: 'DO Sample', link: '/byok/advanced-options/do-sample' },
                  { text: 'Temperature Last', link: '/byok/advanced-options/temperature-last' },
                  { text: 'CFG Scale & Negative Prompt', link: '/byok/advanced-options/cfg' },
                ],
              },
              {
                text: 'Panduan Parameter',
                collapsed: true,
                items: [
                  { text: 'Max Tokens', link: '/byok/options/max-tokens' },
                  { text: 'Context Window', link: '/byok/options/context-window' },
                  { text: 'Temperature', link: '/byok/options/temperature' },
                  { text: 'Top P', link: '/byok/options/top-p' },
                  { text: 'Repetition Penalty', link: '/byok/options/repetition-penalty' },
                  { text: 'Frequency Penalty', link: '/byok/options/frequency-penalty' },
                  { text: 'Stream', link: '/byok/options/stream' },
                  { text: 'Stop Sequences', link: '/byok/options/stop-sequences' },
                  { text: 'Message Parsers', link: '/byok/options/message-parsers' },
                  { text: 'Reasoning', link: '/byok/options/reasoning' },
      { text: 'Custom System Prompt', link: '/byok/options/system-prompt' },
      { text: 'Custom UJB', link: '/byok/options/custom-ujb' },
      { text: 'Bot Response Prefilling', link: '/byok/options/prefill' },
                ],
              },
            ]
          },
          {
            text: 'Jenis-Jenis Provider AI',
            collapsed: false,
            items: [
              { text: 'Mikazuki System AI', link: '/providers/systemai' },
              { text: 'Gemini AI', link: '/providers/gemini' },
              { text: 'Claude AI', link: '/providers/claude' },
              { text: 'DeepSeek', link: '/providers/deepseek' },
              { text: 'Mistral AI', link: '/providers/mistral-ai' },
              { text: 'OpenRouter', link: '/providers/openrouter' },
              { text: 'Z.AI / GLM', link: '/providers/zai' },
              { text: 'Groq', link: '/providers/groq' },
              { text: 'Featherless AI', link: '/providers/featherless' },
              { text: 'NanoGPT', link: '/providers/nanogpt' },
              { text: 'Venus Chub AI', link: '/providers/venus' },
              { text: 'Chutes', link: '/providers/chutes' },
              { text: 'Arli AI', link: '/providers/arli' },
              { text: 'Mancer', link: '/providers/mancer' },
              { text: 'AI Horde', link: '/providers/horde' },
              { text: 'NovelAI', link: '/providers/novelai' },
              { text: 'OpenAI Compatible', link: '/providers/openaicompat' },
            ]
          },
          {
            text: 'Legal',
            collapsed: false,
            items: [
              { text: 'Kebijakan Privasi', link: '/kebijakan-privasi' },
              { text: 'Syarat dan Ketentuan', link: '/syarat-ketentuan' },
              { text: 'Kebijakan Pengembalian Dana', link: '/kebijakan-refund' },
              { text: 'FAQ', link: '/faq' },
              { text: 'Kontak', link: '/kontak' },
              { text: 'Kebijakan SFW', link: '/kebijakan-sfw' },
              { text: 'Izin Gambar Emosi', link: '/izin-penggunaan-gambar-emosi' }
            ]
          }
        ]
      }
    }
  }
})