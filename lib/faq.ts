export const FAQ_ITEMS = [
  {
    question: "What is Padlok?",
    answer:
      "Padlok is a peer-to-peer escrow app built for buying and selling in Ghana. When a buyer pays, the payment is held in escrow instead of going straight to the seller. The seller is paid after the buyer confirms the item was delivered as agreed and applicable security checks are complete. If something goes wrong, either side can raise a dispute, and the funds stay frozen while it is reviewed.",
  },
  {
    question: "How does escrow protect buyers and sellers?",
    answer:
      "Instead of paying a stranger directly and hoping the item arrives, the buyer funds a Padlok escrow. The seller can see the payment is secured, so they can ship with confidence, and the funds are not released until the buyer confirms delivery. If something goes wrong, either side can raise a dispute. Escrow reduces the risk of scams but doesn't remove it, so always check the item and the other person before you confirm.",
  },
  {
    question: "Is Padlok on the App Store or Google Play?",
    answer:
      "Not yet. Padlok is currently in public beta. iOS users can join through Apple's TestFlight app, and Android users can install the APK directly. Official App Store and Google Play listings are on the way.",
  },
  {
    question: "How do I install the iOS beta from TestFlight?",
    answer:
      "Install the free TestFlight app from the App Store, then tap our TestFlight link to join the Padlok beta. TestFlight will install Padlok automatically and notify you of new builds.",
  },
  {
    question: "Is it safe to install the Android APK?",
    answer:
      "Yes. Because Padlok isn't on Google Play yet, Android will ask you to allow installs from your browser the first time. Download the APK from this page only, then open it to install. We publish a new APK here with every release.",
  },
  {
    question: "What payment methods does Padlok support?",
    answer:
      "Padlok uses Moolre for funding and withdrawals. Available methods are shown in the app before you confirm a transaction.",
  },
  {
    question: "How is my account secured?",
    answer:
      "Every session is protected by a PIN, with optional Face ID or Touch ID unlock. Sensitive actions like withdrawals also support two-factor authentication (TOTP), and your login tokens are stored in the device Keychain rather than app storage that other apps could read.",
  },
  {
    question: "Can I follow my delivery progress?",
    answer:
      "Yes. Padlok shows delivery milestones as they update, and on iOS you can follow them from the Lock Screen or Dynamic Island without opening the app.",
  },
] as const;
