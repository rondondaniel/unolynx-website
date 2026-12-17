import type { Language } from '@/lib/locales';

export type { Language };

export const MCP_ENDPOINT = 'https://mcp.unolynx.com/mcp';

export const COPY = {
  en: {
    meta_home_title: 'Unolynx — One-Prompt MCP Setup',
    meta_title_template: '%s — Unolynx MCP',
    meta_home_description:
      'One-prompt MCP setup for your AI assistant. Connect the Unolynx MCP server and complete sign-in right inside the chat.',
    meta_docs_title: 'Documentation',
    meta_docs_description:
      'Everything you need to connect Unolynx inside your AI assistant with a single prompt.',
    meta_privacy_title: 'Privacy',
    meta_privacy_description:
      'Minimal data. Zero local footprint. Learn how Unolynx handles authentication and ephemeral MCP tool calls.',
    meta_contact_title: 'Contact',
    meta_contact_description:
      'Questions about MCP setup, enterprise assistant rollouts, or security? Get in touch with Unolynx.',
    nav_primary_aria: 'Primary navigation',
    lang_toggle_aria: 'Language toggle',
    footer_lang_toggle_aria: 'Footer language toggle',
    mcp_prompt:
      'Install the Unolynx MCP server using the endpoint https://mcp.unolynx.com/mcp and guide me through signing in.',
    nav_how: 'How it works',
    nav_assistants: 'Supported Assistants',
    back_home: 'Back to Unolynx',
    footer_docs: 'Documentation',
    footer_privacy: 'Privacy',
    footer_contact: 'Contact',

    // Landing
    hero_eyebrow: 'ONE-PROMPT MCP SETUP',
    hero_headline: 'Install Unolynx in seconds. Just paste a prompt.',
    hero_subtitle:
      'Paste one prompt into your AI assistant to connect the Unolynx MCP server and complete sign-in right inside the chat.',
    prompt_label: 'MCP Setup Prompt',
    copy_prompt_aria: 'Copy setup prompt',
    hero_cta: 'Copy prompt for AI assistant',
    hero_cta_mobile: 'Copy prompt for AI assistant',
    hero_copied: 'Prompt copied to clipboard',
    hero_copied_mobile: 'Prompt copied',
    verified_label: 'Tested & verified on',
    how_heading: 'How it works',
    step1_title: 'Copy the prompt',
    step1_desc: 'Grab the Unolynx MCP setup prompt above.',
    step2_title: 'Paste in your assistant',
    step2_desc: 'Paste it into Claude, ChatGPT, Copilot, or Gemini.',
    step3_title: 'Log in & go',
    step3_desc: 'The assistant installs the server and guides you through login automatically.',
    reassurance_text: 'No terminal. No config files. No separate dashboard.',
    newsletter_heading: 'Stay in the loop',
    newsletter_subtitle:
      'Get Unolynx updates, AI assistant guides, and MCP tips in your inbox.',
    newsletter_placeholder: 'Type your email...',
    newsletter_cta: 'Subscribe',
    newsletter_subscribing: 'Subscribing...',
    newsletter_microcopy: 'No spam. Unsubscribe anytime.',
    newsletter_success: 'Subscribed. Watch your inbox for Unolynx updates.',
    newsletter_error: 'Please enter a valid email address.',

    // Docs
    docs_eyebrow: 'DOCUMENTATION',
    docs_title: 'Unolynx MCP Setup & Reference',
    docs_subtitle:
      'Everything you need to connect Unolynx inside your AI assistant with a single prompt—no CLI, no JSON configs, and no external dashboard.',
    sec1_title: '1. Endpoint & One-Prompt Install',
    copy_prompt: 'Copy prompt',
    copied: 'Copied',
    sec2_title: '2. Assistant Behavior',
    claude_desc:
      'Detects the remote MCP endpoint automatically and opens an inline authorization prompt inside your conversation.',
    chatgpt_desc:
      'Registers the Unolynx connector in your workspace and walks you through OAuth sign-in in one step.',
    copilot_desc:
      'Adds the remote MCP server to your active session and prompts for account verification without leaving chat.',
    gemini_desc:
      'Connects to the Unolynx endpoint over HTTPS and completes identity handoff directly in the assistant thread.',
    sec3_title: '3. In-Chat Sign-In & FAQ',
    faq1_q: 'Where are my credentials stored?',
    faq1_a:
      'Tokens stay scoped to your encrypted assistant session via standard MCP OAuth. Unolynx never writes local config files to your machine.',
    faq2_q: 'How do I sign out or switch accounts?',
    faq2_a:
      'Simply tell your assistant "Sign out of Unolynx" or paste the setup prompt again to re-authenticate with a different account.',

    // Contact
    contact_eyebrow: 'CONTACT',
    contact_title: 'Get in touch with Unolynx',
    contact_subtitle:
      'Questions about MCP setup, enterprise assistant rollouts, or security? Send us a note and our team will reply within one business day.',
    label_name: 'Name',
    placeholder_name: 'Alex Morgan',
    label_email: 'Work email',
    placeholder_email: 'alex@company.com',
    label_message: 'Message',
    placeholder_message: "Tell us how you're using Unolynx...",
    send_btn: 'Send message',
    sending_btn: 'Sending...',
    sent_msg: "Message received. We'll reply within one business day.",
    contact_error: 'Please fill in all fields with a valid email address.',
    support_title: 'Support',
    security_title: 'Security & Privacy',

    // Privacy
    privacy_eyebrow: 'PRIVACY POLICY',
    privacy_title: 'Minimal data. Zero local footprint.',
    privacy_subtitle:
      'Last updated December 2026. Unolynx is built so your authentication and MCP requests stay inside your AI assistant session—without tracking cookies or hidden local files.',
    p1_title: '1. What we collect',
    p1_body:
      'When you sign in through an AI assistant, Unolynx receives only the account identifier and OAuth scope required to execute your requested MCP tools. If you subscribe to our newsletter, we store only your email address.',
    p2_title: '2. How MCP session data is handled',
    p2_body:
      'Tool calls sent to https://mcp.unolynx.com/mcp are encrypted in transit with TLS and processed ephemerally. We do not use your prompts or tool payloads to train foundation models.',
    p3_title: '3. Your rights & deletion',
    p3_body:
      'You can revoke Unolynx access at any time directly inside your AI assistant chat or by emailing privacy@unolynx.com. Newsletter subscribers can unsubscribe in one click from any email.',

    // 404
    meta_not_found_title: '404 — Page Not Found',
    meta_not_found_description:
      'The page you are looking for does not exist or has been moved.',
    not_found_eyebrow: 'ERROR 404',
    not_found_title: 'Page not found',
    not_found_subtitle:
      "The page you're looking for doesn't exist or has been moved. Head back home or browse the MCP setup docs.",
  },
  fr: {
    meta_home_title: 'Unolynx — Installation MCP en un prompt',
    meta_title_template: '%s — Unolynx MCP',
    meta_home_description:
      "Installation MCP en un prompt pour votre assistant IA. Connectez le serveur MCP Unolynx et authentifiez-vous directement dans le chat.",
    meta_docs_title: 'Documentation',
    meta_docs_description:
      "Tout ce qu'il vous faut pour connecter Unolynx dans votre assistant IA avec un seul prompt.",
    meta_privacy_title: 'Confidentialité',
    meta_privacy_description:
      "Données minimales. Zéro trace locale. Découvrez comment Unolynx gère l'authentification et les appels MCP éphémères.",
    meta_contact_title: 'Contact',
    meta_contact_description:
      "Des questions sur la configuration MCP, le déploiement en entreprise ou la sécurité ? Contactez l'équipe Unolynx.",
    nav_primary_aria: 'Navigation principale',
    lang_toggle_aria: 'Sélecteur de langue',
    footer_lang_toggle_aria: 'Sélecteur de langue du pied de page',
    mcp_prompt:
      "Installe le serveur MCP Unolynx avec le point d'accès https://mcp.unolynx.com/mcp et guide-moi pour la connexion.",
    nav_how: 'Fonctionnement',
    nav_assistants: 'Assistants compatibles',
    back_home: 'Retour à Unolynx',
    footer_docs: 'Documentation',
    footer_privacy: 'Confidentialité',
    footer_contact: 'Contact',

    // Landing
    hero_eyebrow: 'INSTALLATION MCP EN UN PROMPT',
    hero_headline: 'Installez Unolynx en quelques secondes. Collez un simple prompt.',
    hero_subtitle:
      'Collez ce prompt dans votre assistant IA pour connecter le serveur MCP Unolynx et vous connecter directement dans le chat.',
    prompt_label: "Prompt d'installation MCP",
    copy_prompt_aria: "Copier le prompt d'installation",
    hero_cta: "Copier le prompt pour l'assistant IA",
    hero_cta_mobile: 'Copier le prompt IA',
    hero_copied: 'Prompt copié dans le presse-papiers',
    hero_copied_mobile: 'Prompt copié',
    verified_label: 'Testé et vérifié sur',
    how_heading: 'Comment ça marche',
    step1_title: 'Copiez le prompt',
    step1_desc: "Récupérez le prompt d'installation MCP Unolynx ci-dessus.",
    step2_title: 'Collez dans votre assistant',
    step2_desc: 'Collez-le dans Claude, ChatGPT, Copilot ou Gemini.',
    step3_title: "Connectez-vous et c'est prêt",
    step3_desc:
      "L'assistant installe le serveur et vous guide automatiquement pour la connexion.",
    reassurance_text:
      'Sans terminal. Sans fichiers de config. Sans tableau de bord séparé.',
    newsletter_heading: 'Restez informé',
    newsletter_subtitle:
      'Recevez les nouveautés Unolynx, nos guides IA et astuces MCP par e-mail.',
    newsletter_placeholder: 'Votre adresse e-mail...',
    newsletter_cta: "S'abonner",
    newsletter_subscribing: 'Inscription...',
    newsletter_microcopy: 'Zéro spam. Désinscription à tout moment.',
    newsletter_success: 'Inscrit. Surveillez votre boîte de réception.',
    newsletter_error: 'Veuillez saisir une adresse e-mail valide.',

    // Docs
    docs_eyebrow: 'DOCUMENTATION',
    docs_title: 'Installation & Référence MCP Unolynx',
    docs_subtitle:
      "Tout ce qu'il vous faut pour connecter Unolynx dans votre assistant IA avec un seul prompt—sans terminal, sans JSON et sans tableau de bord.",
    sec1_title: "1. Point d'accès & Installation",
    copy_prompt: 'Copier le prompt',
    copied: 'Copié',
    sec2_title: '2. Comportement par assistant',
    claude_desc:
      'Détecte automatiquement le serveur MCP distant et ouvre une demande d’autorisation directement dans votre conversation.',
    chatgpt_desc:
      'Enregistre le connecteur Unolynx dans votre espace et vous guide à travers la connexion OAuth en une étape.',
    copilot_desc:
      'Ajoute le serveur MCP distant à votre session active et demande la vérification du compte sans quitter le chat.',
    gemini_desc:
      "Se connecte au point d'accès Unolynx via HTTPS et finalise l'authentification directement dans le fil de discussion.",
    sec3_title: '3. Connexion dans le chat & FAQ',
    faq1_q: 'Où sont stockés mes identifiants ?',
    faq1_a:
      "Les jetons restent limités à votre session chiffrée via OAuth MCP standard. Unolynx n'écrit aucun fichier de configuration local.",
    faq2_q: 'Comment me déconnecter ou changer de compte ?',
    faq2_a:
      "Dites simplement à votre assistant « Déconnecte-moi d'Unolynx » ou collez à nouveau le prompt d'installation.",

    // Contact
    contact_eyebrow: 'CONTACT',
    contact_title: "Contacter l'équipe Unolynx",
    contact_subtitle:
      'Des questions sur la configuration MCP, le déploiement en entreprise ou la sécurité ? Écrivez-nous et nous répondrons sous 24 heures ouvrées.',
    label_name: 'Nom',
    placeholder_name: 'Alex Morgan',
    label_email: 'E-mail professionnel',
    placeholder_email: 'alex@entreprise.com',
    label_message: 'Message',
    placeholder_message: 'Expliquez-nous comment vous utilisez Unolynx...',
    send_btn: 'Envoyer le message',
    sending_btn: 'Envoi...',
    sent_msg: 'Message reçu. Nous vous répondrons sous un jour ouvré.',
    contact_error: 'Veuillez remplir tous les champs avec une adresse e-mail valide.',
    support_title: 'Support',
    security_title: 'Sécurité & Confidentialité',

    // Privacy
    privacy_eyebrow: 'CONFIDENTIALITÉ',
    privacy_title: 'Données minimales. Zéro trace locale.',
    privacy_subtitle:
      "Dernière mise à jour : décembre 2026. Unolynx garde votre authentification et vos requêtes MCP dans votre session d'assistant IA, sans cookies de suivi ni fichiers locaux.",
    p1_title: '1. Données collectées',
    p1_body:
      "Lors de votre connexion via un assistant IA, Unolynx reçoit uniquement l'identifiant et les autorisations OAuth nécessaires à vos outils MCP. Pour la newsletter, seule votre adresse e-mail est enregistrée.",
    p2_title: '2. Traitement des sessions MCP',
    p2_body:
      'Les appels vers https://mcp.unolynx.com/mcp sont chiffrés via TLS et traités de façon éphémère. Vos prompts ne sont jamais utilisés pour entraîner des modèles.',
    p3_title: '3. Vos droits et suppression',
    p3_body:
      'Vous pouvez révoquer l’accès à tout moment depuis votre assistant IA ou en écrivant à privacy@unolynx.com. Désinscription de la newsletter en un clic.',

    // 404
    meta_not_found_title: '404 — Page introuvable',
    meta_not_found_description:
      "La page que vous recherchez n'existe pas ou a été déplacée.",
    not_found_eyebrow: 'ERREUR 404',
    not_found_title: 'Page introuvable',
    not_found_subtitle:
      "La page que vous cherchez n'existe pas ou a été déplacée. Retournez à l'accueil ou consultez la documentation MCP.",
  },
} as const;

export type Copy = (typeof COPY)[Language];
