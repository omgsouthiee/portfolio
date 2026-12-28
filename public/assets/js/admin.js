/* Admin panel — edit site identity (name, profile picture, bio, links).
   On Netlify: saves to a Netlify Blob via /api/config (requires ADMIN_TOKEN).
   Locally: saves to localStorage so you can preview edits immediately. */

(async function () {
  const cfg = await loadConfig();
  window.__CFG = cfg;
  injectHeader("admin");
  injectFooter();

  const root = document.getElementById("content");
  root.innerHTML = `
    <div class="wrap admin-shell">
      <aside class="admin-side">
        <img id="av" class="avatar" src="${esc(cfg.profileImage || "assets/images/profile.svg")}" alt="Profile preview">
        <div style="font-family:var(--mono);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--faint)">Admin</div>
        <h3 style="margin:6px 0 2px">${esc(cfg.name || "Osagie Peter Uduebor")}</h3>
        <p class="muted" style="font-size:.85rem;margin:0">Edit your public identity. Changes save to the live site on Netlify.</p>
        <a class="btn btn-ghost" style="margin-top:14px;width:100%;justify-content:center" href="index.html">← View site</a>
      </aside>

      <div class="admin-form">
        <div class="field"><label>Admin token</label>
          <input id="token" type="password" placeholder="Set ADMIN_TOKEN on Netlify, or any value locally">
          <div class="hint">On Netlify, this must match the <b>ADMIN_TOKEN</b> environment variable. Locally, edits save to this browser only.</div>
        </div>

        <div class="field"><label>Full name</label><input id="f-name" value="${esc(cfg.name||"")}"></div>
        <div class="field"><label>X handle (optional)</label><input id="f-handle" value="${esc(cfg.handle||"")}" placeholder="@username"><div class="hint">Shown in the opening profile. Leave blank if you do not have an X handle.</div></div>
        <div class="field"><label>Wordmark (header)</label><input id="f-wordmark" value="${esc(cfg.wordmark||"")}"></div>
        <div class="field"><label>Role / positioning</label><input id="f-role" value="${esc(cfg.role||"")}"></div>
        <div class="field"><label>Tagline</label><input id="f-tagline" value="${esc(cfg.tagline||"")}"></div>
        <div class="field"><label>Location</label><input id="f-location" value="${esc(cfg.location||"")}"></div>
        <div class="field"><label>Email</label><input id="f-email" value="${esc(cfg.email||"")}"></div>
        <div class="field"><label>Short bio</label><textarea id="f-bioShort">${esc(cfg.bioShort||"")}</textarea></div>
        <div class="field"><label>Long bio</label><textarea id="f-bioLong">${esc(cfg.bioLong||"")}</textarea></div>

        <div class="field"><label>Profile picture</label>
          <input id="f-img" type="file" accept="image/*">
          <div class="hint">Upload an image (stored as a data URI). To revert, click “Use default”.</div>
          <button class="btn btn-ghost" type="button" id="reset-img" style="margin-top:8px">Use default</button>
        </div>

        <div class="field"><label>GitHub URL</label><input id="f-github" value="${esc((cfg.socials&&cfg.socials.github)||"")}"></div>
        <div class="field"><label>X / Twitter URL</label><input id="f-x" value="${esc((cfg.socials&&cfg.socials.x)||"")}"></div>
        <div class="field"><label>LinkedIn URL</label><input id="f-linkedin" value="${esc((cfg.socials&&cfg.socials.linkedin)||"")}"></div>

        <div style="display:flex;gap:12px;margin-top:10px">
          <button class="btn btn-accent" id="save">Save changes</button>
          <button class="btn btn-ghost" id="export">Export config.json</button>
          <button class="btn btn-ghost" id="reset">Reset to default</button>
        </div>
        <div id="status" class="note" style="margin-top:16px;display:none"></div>
      </div>
    </div>
    <div class="toast" id="toast">Saved</div>`;

  let imageData = cfg.profileImage || "assets/images/profile.svg";

  document.getElementById("f-img").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { imageData = reader.result; document.getElementById("av").src = imageData; };
    reader.readAsDataURL(file);
  });

  document.getElementById("reset-img").addEventListener("click", () => {
    imageData = "assets/images/profile.svg";
    document.getElementById("av").src = imageData;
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
      socials: {
        github: document.getElementById("f-github").value,
        x: document.getElementById("f-x").value,
        linkedin: document.getElementById("f-linkedin").value,
        email: "mailto:" + document.getElementById("f-email").value
      }
    };
  }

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
  }

  document.getElementById("save").addEventListener("click", async () => {
    const data = collect();
    const token = document.getElementById("token").value || "local";
    // Always persist locally for preview
    try { localStorage.setItem("osagie-config", JSON.stringify(data)); } catch (e) {}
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
      toast("Saved locally"); setStatus("No live endpoint (running locally?). Changes are saved in this browser for preview.", false);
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
