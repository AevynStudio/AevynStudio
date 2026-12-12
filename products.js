/* ===== EDIT THIS FILE to change brand details, contact info and software ===== */
window.SITE = {
  brand: {
    name: "AEVYN",
    tagline: "Software & digital products",
    email: "hello@yourdomain.com",            // <- your real email
    socials: [                                 // <- add your URLs; empty ones are hidden
      { label: "Instagram", url: "" },
      { label: "YouTube",   url: "" },
      { label: "X",         url: "" },
      { label: "GitHub",    url: "" }
    ]
  },
  products: [
    {
      id: "aevyn-studio",
      name: "AEVYN STUDIO",
      tag: "Creator operating system",
      desc: "One private workspace for the whole content workflow: from the first idea to scripting, editing and publishing.",
      features: [
        "Task boards, lists and calendar",
        "Ten-stage video production pipeline",
        "Notes and scripts with autosave",
        "File library that saves to your own disks",
        "Focus timer and command palette"
      ],
      version: "1.0.0",
      status: "Available",
      downloads: [
        { platform: "Windows", os: "Windows 10 / 11 (64-bit)", size: "115 MB",
          file: "downloads/AEVYN-STUDIO-Windows.zip" },
        { platform: "macOS", os: "macOS 11 or later", size: "70 KB",
          file: "downloads/AEVYN-STUDIO-Mac-Installer.zip",
          note: "Installer script — builds the app on your Mac in a few minutes" }
      ]
    }
    /* To add software, copy the block above, add a comma, and change the details. */
  ]
};
