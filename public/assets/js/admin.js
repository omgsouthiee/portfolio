/* Admin panel — edit site identity, images, bio, and links.
   On Netlify: saves to a Netlify Blob via /api/config (requires ADMIN_TOKEN).
   Locally: saves to localStorage so you can preview edits immediately. */

(async function () {
  const cfg = await loadConfig();
  window.__CFG = cfg;
  injectHeader("admin");
  injectFooter();

  // loadConfig() sets this only when the live JSON endpoint responds successfully.
  // A static local preview therefore does not ask for a Netlify token.
  const liveSaveAvailable = window.__CONFIG_API_AVAILABLE === true;
  const root = document.getElementById("content");
  const tokenBlock = liveSaveAvailable ? `
    <div class="field" id="token-field">
      <label for="token">Live Netlify token</label>
      <input id="token" type="password" autocomplete="off" placeholder="ADMIN_TOKEN">
      <div class="hint">Required only to save to the live Netlify site. Local preview edits do not require a token.</div>
    </div>` : `
    <div class="note local-save-note"><b>Local preview:</b> image and contact edits save in this browser. No token is required. A token is needed only for live Netlify saves.</div>`;

  root.innerHTML = `
    <div class="wrap admin-shell">
      <aside class="admin-side">
        <img id="av" class="avatar" src="${esc(cfg.profileImage || "assets/images/profile.svg")}" alt="Profile preview">
        <div style="font-family:var(--mono);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--faint)">Admin</div>
        <h3 style="margin:6px 0 2px">${esc(cfg.name || "Osagie Peter Uduebor")}</h3>
        <p class="muted" style="font-size:.85rem;margin:0">${liveSaveAvailable ? "Edit your public identity. Live saves require the Netlify token." : "Edit your public identity. Local preview changes save in this browser."}</p>
        <a class="btn btn-ghost" style="margin-top:14px;width:100%;justify-content:center" href="index.html">← View site</a>
      </aside>

      <div class="admin-form">
        ${tokenBlock}

        <div class="field"><label for="f-name">Full name</label><input id="f-name" value="${esc(cfg.name||"")}"></div>
        <div class="field"><label for="f-handle">X handle (optional)</label><input id="f-handle" value="${esc(cfg.handle||"")}" placeholder="@username"><div class="hint">Shown in the opening profile. Leave blank if you do not have an X handle.</div></div>
        <div class="field"><label for="f-wordmark">Wordmark (header)</label><input id="f-wordmark" value="${esc(cfg.wordmark||"")}"></div>
        <div class="field"><label for="f-role">Role / positioning</label><input id="f-role" value="${esc(cfg.role||"")}"></div>
        <div class="field"><label for="f-tagline">Tagline</label><input id="f-tagline" value="${esc(cfg.tagline||"")}"></div>
        <div class="field"><label for="f-location">Location</label><input id="f-location" value="${esc(cfg.location||"")}"></div>
        <div class="field"><label for="f-email">Email</label><input id="f-email" value="${esc(cfg.email||"")}"></div>
        <div class="field"><label for="f-bioShort">Short bio</label><textarea id="f-bioShort">${esc(cfg.bioShort||"")}</textarea></div>
        <div class="field"><label for="f-bioLong">Long bio</label><textarea id="f-bioLong">${esc(cfg.bioLong||"")}</textarea></div>

        <div class="field">
          <label for="f-img">Profile picture</label>
          <label class="upload-control" for="f-img">
            <input id="f-img" class="file-input" type="file" accept="image/*">
            <span class="btn btn-ghost upload-button">Choose profile picture</span>
            <span id="img-file-name" class="upload-name">${cfg.profileImage && String(cfg.profileImage).startsWith("data:") ? "Custom image selected" : "No custom image selected"}</span>
          </label>
          <div class="hint">Choose a JPG, PNG, WebP, or SVG image. It is stored as a data URI.</div>
          <button class="btn btn-ghost" type="button" id="reset-img" style="margin-top:8px">Use default</button>
        </div>

        <div class="field">
          <label for="f-cover">Banner / cover image</label>
          <label class="upload-control" for="f-cover">
            <input id="f-cover" class="file-input" type="file" accept="image/*">
            <span class="btn btn-ghost upload-button">Choose banner photo</span>
            <span id="cover-file-name" class="upload-name">${cfg.coverImage ? "Custom cover selected" : "Particle cover active"}</span>
          </label>
          <div id="cover-preview-wrap" class="cover-preview" style="${cfg.coverImage ? "" : "display:none"}">
            <img id="cover-preview" src="${esc(cfg.coverImage || "assets/images/profile.svg")}" alt="Banner preview">
          </div>
          <div class="hint">Choose a banner photo for the opening profile, or leave it empty to use the animated particle cover.</div>
          <button class="btn btn-ghost" type="button" id="reset-cover" style="margin-top:8px">Use particle cover</button>
        </div>

        <div class="field"><label for="f-github">GitHub URL</label><input id="f-github" value="${esc((cfg.socials&&cfg.socials.github)||"")}"></div>
        <div class="field"><label for="f-x">X / Twitter URL</label><input id="f-x" value="${esc((cfg.socials&&cfg.socials.x)||"")}"></div>
        <div class="field"><label for="f-telegram">Telegram URL</label><input id="f-telegram" value="${esc((cfg.socials&&cfg.socials.telegram)||"")}"></div>
        <div class="field"><label for="f-whatsapp">WhatsApp URL</label><input id="f-whatsapp" value="${esc((cfg.socials&&cfg.socials.whatsapp)||"")}"></div>
        <div class="field"><label for="f-linkedin">LinkedIn URL</label><input id="f-linkedin" value="${esc((cfg.socials&&cfg.socials.linkedin)||"")}"></div>

        <div style="display:flex;gap:12px;margin-top:10px;flex-wrap:wrap">
          <button class="btn btn-accent" id="save">Save changes</button>
          <button class="btn btn-ghost" id="export">Export config.json</button>
          <button class="btn btn-ghost" id="reset">Reset to default</button>
        </div>
        <div id="status" class="note" style="margin-top:16px;display:none"></div>
      </div>
    </div>
    <div class="toast" id="toast">Saved</div>`;

  let imageData = cfg.profileImage || "assets/images/profile.svg";
  let coverData = cfg.coverImage || "";
  const avatar = document.getElementById("av");
  const imageInput = document.getElementById("f-img");
  const imageFileName = document.getElementById("img-file-name");
  const coverInput = document.getElementById("f-cover");
  const coverFileName = document.getElementById("cover-file-name");
  const coverPreview = document.getElementById("cover-preview");
  const coverPreviewWrap = document.getElementById("cover-preview-wrap");

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2200);
  }

  function setStatus(msg, ok) {
    const s = document.getElementById("status");
    s.style.display = "block"; s.style.borderColor = "#000000";
    s.style.background = "#FFFFFF"; s.style.color = "#000000";
    s.textContent = msg;
    s.dataset.ok = ok ? "true" : "false";
  }

  function readImage(file, onLoad) {
    if (!file) return;
    if (file.type && !file.type.startsWith("image/")) {
      setStatus("Please choose an image file.", false);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onLoad(reader.result);
    reader.onerror = () => setStatus("The image could not be read. Please try another file.", false);
    reader.readAsDataURL(file);
  }

  imageInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    readImage(file, data => {
      imageData = data;
      avatar.src = data;
      imageFileName.textContent = file.name;
      setStatus("Profile picture ready. Click Save changes to save it.", true);
    });
  });

  document.getElementById("reset-img").addEventListener("click", () => {
    imageData = "assets/images/profile.svg";
    imageInput.value = "";
    avatar.src = imageData;
    imageFileName.textContent = "No custom image selected";
    setStatus("Default profile picture selected. Click Save changes to save it.", true);
  });

  coverInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    readImage(file, data => {
      coverData = data;
      coverPreview.src = data;
      coverPreviewWrap.style.display = "block";
      coverFileName.textContent = file.name;
      setStatus("Banner photo ready. Click Save changes to save it.", true);
    });
  });

  document.getElementById("reset-cover").addEventListener("click", () => {
    coverData = "";
    coverInput.value = "";
    coverPreviewWrap.style.display = "none";
    coverFileName.textContent = "Particle cover active";
    setStatus("Particle cover selected. Click Save changes to save it.", true);
  });

  function collect() {
    return {
      name: document.getElementById("f-name").value,
      handle: document.getElementById("f-handle").value,
      wordmark: document.getElementById("f-wordmark").value,
      role: document.getElementById("f-role").value,
      tagline: document.getElementById("f-tagline").value,
      location: document.getElementById("f-location").value,
      email: document.getElementById("f-email").value,
      bioShort: document.getElementById("f-bioShort").value,
      bioLong: document.getElementById("f-bioLong").value,
      profileImage: imageData,
      coverImage: coverData,
      socials: {
        github: document.getElementById("f-github").value,
        x: document.getElementById("f-x").value,
        telegram: document.getElementById("f-telegram").value,
        whatsapp: document.getElementById("f-whatsapp").value,
        linkedin: document.getElementById("f-linkedin").value,
        email: "mailto:" + document.getElementById("f-email").value
      }
    };
  }

  document.getElementById("save").addEventListener("click", async () => {
    const data = collect();
    let localSaved = false;
    // Always persist locally for preview, including when a live save fails.
    try {
      localStorage.setItem("osagie-config", JSON.stringify(data));
      localSaved = true;
    } catch (e) {}

    if (!liveSaveAvailable) {
      if (localSaved) {
        toast("Saved locally");
        setStatus("Saved in this browser for preview. No token is required locally. Deploy Netlify to make live edits.", true);
      } else {
        setStatus("The browser could not save this preview. Try a smaller image or enable browser storage.", false);
      }
      return;
    }

    const tokenInput = document.getElementById("token");
    const token = tokenInput ? tokenInput.value.trim() : "";
    if (!token) {
      toast("Token needed for live save");
      setStatus(localSaved ? "Saved locally for preview. Enter the live ADMIN_TOKEN to save to Netlify." : "Enter the live ADMIN_TOKEN to save to Netlify.", false);
      return;
    }

    try {
      const res = await fetch("/api/config", {
        method: "POST",
        headers: { "content-type": "application/json", "authorization": "Bearer " + token },
        body: JSON.stringify(data)
      });
      if (res.ok) { toast("Saved to live site"); setStatus("Saved to the live site via Netlify Blob.", true); }
      else if (res.status === 401) { toast("Check token"); setStatus("Unauthorized — verify the ADMIN_TOKEN environment variable on Netlify. (Saved locally for preview.)", false); }
      else { toast("Saved locally"); setStatus("Could not reach the save endpoint (" + res.status + "). Saved locally for preview only.", false); }
    } catch (e) {
      toast("Saved locally");
      setStatus("No live endpoint (running locally?). Changes are saved in this browser for preview.", false);
    }
  });

  document.getElementById("export").addEventListener("click", () => {
    const data = collect();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "config.json"; a.click();
  });

  document.getElementById("reset").addEventListener("click", async () => {
    if (!confirm("Reset all identity fields to the bundled default?")) return;
    try { localStorage.removeItem("osagie-config"); } catch (e) {}
    location.reload();
  });

  if (window.ParticleSystem) window.ParticleSystem.init();
  if (window.SiteAnim) window.SiteAnim.init();
  else observeReveal();
})();
