/* ===== Menu management (managers only, live mode). Uses sb, me, $, esc, money, toast from staff.js. ===== */
let mItems = [], mCats = [], editing = null, mBusy = false, previewUrl = "", renamingCatId = null;
const BUCKET = "menu-images";
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const PHOTO_MAX_BYTES = 307200;
const RAW_PHOTO_MAX_BYTES = 10 * 1024 * 1024;
const TYPE_ERROR = "That file type isn't allowed. Choose a JPG, PNG or WebP photo. No new photo is selected.";
const SIZE_ERROR = "That photo is larger than 10 MB. Please choose a smaller file.";
const HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;
const safeTileColor = c => typeof c === "string" && HEX_COLOR.test(c) ? c : "#C8A46B";

function menuAccess(allowed){
  const ok = allowed && LIVE;
  $("viewBtn").hidden = !ok; $("viewBtn").textContent = "Manage menu";
  $("menuView").hidden = true;
  if (!ok){ mItems = []; mCats = []; editing = null; renamingCatId = null; $("mItems").innerHTML = ""; $("catList").innerHTML = ""; closeCatPanel(); closeForm(); }
}
function showView(menu){
  $("menuView").hidden = !menu; $("app").hidden = menu;
  $("viewBtn").textContent = menu ? "Back to orders" : "Manage menu";
  if (menu){ closeCatPanel(); closeForm(); loadMenu(); }
}
function menuError(err, kind = "item"){
  console.error("Menu error:", err.code || err.statusCode || "", err.message);
  if (err.code === "PGRST301" || /jwt/i.test(err.message)){ endSession("Your session ended. Please sign in again."); return ""; }
  if (err.code === "42501" || err.code === "NOROW" || /row-level security/i.test(err.message)) return "Not allowed. Only a manager can do this.";
  if (err.code === "23505") return "A section with that name already exists.";
  if (err.code === "23503") return kind === "category"
    ? "This section still has items (including archived ones). Move or delete those items first."
    : "This item has past orders and cannot be permanently deleted. Keep it archived instead.";
  if (err.code === "22023" || err.code === "P0002") return err.message || (kind === "category" ? "That section could not be updated." : "That item could not be deleted.");
  if (err.code === "23514") return kind === "category"
    ? "The database refused that section name. Use 1 to 40 characters."
    : "The database refused a value. Check the name, description and price.";
  if (err.local) return err.message;
  return "That didn't work. Check your connection, then check the list before trying again.";
}

async function loadMenu(){
  if (!mItems.length) $("mItems").innerHTML = `<p class="empty-note">Loading menu…</p>`;
  try {
    const [c, m] = await Promise.all([
      sb.from("categories").select("id,name,sort_order").order("sort_order").order("id"),
      sb.from("menu_items").select("id,category_id,name,description,long_description,price,is_veg,icon,color,image_url,is_available,is_archived").order("sort_order")]);
    if (c.error || m.error) throw c.error || m.error;
    if (!me) return;
    mCats = c.data; mItems = m.data;
    const options = mCats.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("");
    const chosen = $("mCat").value;
    $("mCat").innerHTML = `<option value="">All categories</option>` + options;
    $("mCat").value = mCats.some(x => String(x.id) === chosen) ? chosen : "";
    if ($("mForm").hidden) $("mCategory").innerHTML = options;
    renderItems();
    renderCats();
  } catch (err){
    const text = menuError(err);
    if (!mItems.length) $("mItems").innerHTML = `<p class="empty-note">${esc(text)}</p>`; else toast(text, 4000);
  }
}
function renderItems(){
  const q = $("mSearch").value.trim().toLowerCase(), cat = $("mCat").value, st = $("mStatus").value;
  const list = mItems.filter(i => (st === "archived") === i.is_archived
    && (st !== "available" || i.is_available) && (st !== "sold" || !i.is_available)
    && (!cat || String(i.category_id) === cat) && i.name.toLowerCase().includes(q));
  const dis = mBusy ? "disabled" : "";
  const catOptions = cur => mCats.map(c =>
    `<option value="${c.id}"${c.id === cur ? " selected" : ""}>${esc(c.name)}</option>`).join("");
  $("mItems").innerHTML = list.length ? list.map(i => `<article class="m-item">
    ${i.image_url ? `<img class="m-pic" src="${esc(i.image_url)}" alt="">` : `<div class="m-pic" style="background:radial-gradient(circle at 50% 35%, color-mix(in srgb, ${safeTileColor(i.color)} 28%, #1C1814), #0E0C0A 80%)">${esc(i.icon || "🍽️")}</div>`}
    <div class="m-meta">
      <b>${esc(i.name)}</b>
      <small>${esc(mCats.find(c => c.id === i.category_id)?.name || "")} · ${money(Number(i.price))}</small>
      <i>${i.is_archived ? "Archived" : i.is_available ? "Available" : "Sold out"}</i>
    </div>
    <div class="m-actions">${i.is_archived ? `<button class="btn" type="button" data-mrestore="${i.id}" ${dis}>Restore</button>
         <button class="link danger" type="button" data-mdelete="${i.id}" ${dis}>Delete permanently</button>`
      : `<button class="btn" type="button" data-medit="${i.id}" ${dis}>Edit</button>
         <button class="btn" type="button" data-mtoggle="${i.id}" ${dis}>${i.is_available ? "Mark sold out" : "Mark available"}</button>
         <button class="link" type="button" data-march="${i.id}" ${dis}>Archive</button>`}
      ${mCats.length > 1 ? `<select class="m-cat-select" data-mcat="${i.id}" aria-label="Section for ${esc(i.name)}" ${dis}>${catOptions(i.category_id)}</select>` : ""}
    </div>
  </article>`).join("") : `<p class="empty-note">No items match.</p>`;
}

/* ---------- Sections / Categories (managers only) ---------- */
function showCatErr(msg){
  $("catErr").textContent = msg || "";
  $("catErr").hidden = !msg;
}
function openCatPanel(){
  renamingCatId = null;
  showCatErr("");
  $("catAddForm").reset();
  $("menuList").hidden = true;
  $("mForm").hidden = true;
  $("catPanel").hidden = false;
  renderCats();
  scrollTo(0, 0);
  setTimeout(() => $("catNewName").focus(), 50);
}
function closeCatPanel(){
  renamingCatId = null;
  showCatErr("");
  $("catAddForm").reset();
  $("catPanel").hidden = true;
  $("menuList").hidden = false;
}
function catCounts(catId){
  let active = 0, archived = 0;
  for (const i of mItems){
    if (i.category_id !== catId) continue;
    if (i.is_archived) archived++;
    else active++;
  }
  return {active, archived, total: active + archived};
}
function renderCats(){
  const list = $("catList");
  if (!list) return;
  if (!mCats.length){
    list.innerHTML = `<p class="empty-note">No sections yet. Add your first section above (for example, Coffee, Drinks, or Desserts).</p>`;
    return;
  }
  const dis = mBusy ? "disabled" : "";
  list.innerHTML = mCats.map((c, idx) => {
    const {active, archived, total} = catCounts(c.id);
    const meta = total === 0
      ? "Empty · hidden from customers"
      : `${active} active` + (archived ? ` · ${archived} archived` : "");
    if (renamingCatId === c.id){
      return `<div class="cat-row">
        <form class="cat-rename-form" data-crenameform="${c.id}" novalidate>
          <input type="text" maxlength="40" value="${esc(c.name)}" aria-label="Rename section ${esc(c.name)}">
          <button class="btn" type="submit" ${dis}>Save</button>
          <button class="link" type="button" data-crenamecancel ${dis}>Cancel</button>
        </form>
      </div>`;
    }
    return `<div class="cat-row">
      <div class="cat-info">
        <b>${esc(c.name)}</b>
        <small>${esc(meta)}</small>
      </div>
      <div class="cat-actions">
        <button class="cat-order" type="button" data-cmove="${c.id}:-1" title="Move up" aria-label="Move ${esc(c.name)} up" ${idx === 0 || mBusy ? "disabled" : ""}>↑</button>
        <button class="cat-order" type="button" data-cmove="${c.id}:1" title="Move down" aria-label="Move ${esc(c.name)} down" ${idx === mCats.length - 1 || mBusy ? "disabled" : ""}>↓</button>
        <button class="btn" type="button" data-crename="${c.id}" ${dis}>Rename</button>
        <button class="link danger" type="button" data-cdel="${c.id}" ${total > 0 || mBusy ? "disabled" : ""} title="${total > 0 ? "Move or delete all items in this section first" : "Delete empty section"}">Delete</button>
      </div>
    </div>`;
  }).join("");
}
async function addCategory(e){
  e.preventDefault();
  if (mBusy) return;
  const name = $("catNewName").value.trim();
  if (!name) return showCatErr("Enter a section name (for example, Drinks or Desserts).");
  if (name.length > 40) return showCatErr("Section name must be 40 characters or fewer.");
  if (mCats.some(c => c.name.trim().toLowerCase() === name.toLowerCase()))
    return showCatErr("A section with that name already exists.");
  showCatErr("");
  mBusy = true; $("catAddBtn").disabled = true; renderCats();
  try {
    const { data, error } = await sb.from("categories").insert({name}).select("id").maybeSingle();
    if (error) throw error;
    if (!data) throw Object.assign(new Error("No row saved"), {code: "NOROW"});
    $("catNewName").value = "";
    toast(`Section "${name}" added`);
  } catch (err){
    const t = menuError(err, "category");
    if (t) showCatErr(t);
  } finally {
    if (me) await loadMenu();
    mBusy = false; $("catAddBtn").disabled = false;
    renderItems(); renderCats();
  }
}
async function renameCategory(id, rawName){
  if (mBusy) return;
  const name = String(rawName || "").trim();
  const cat = mCats.find(c => c.id === id);
  if (!cat) return;
  if (!name) return showCatErr("Section name cannot be empty.");
  if (name.length > 40) return showCatErr("Section name must be 40 characters or fewer.");
  if (name === cat.name){ renamingCatId = null; showCatErr(""); renderCats(); return; }
  if (mCats.some(c => c.id !== id && c.name.trim().toLowerCase() === name.toLowerCase()))
    return showCatErr("A section with that name already exists.");
  showCatErr("");
  mBusy = true; renderCats();
  try {
    const { data, error } = await sb.from("categories").update({name}).eq("id", id).select("id").maybeSingle();
    if (error) throw error;
    if (!data) throw Object.assign(new Error("No row saved"), {code: "NOROW"});
    renamingCatId = null;
    toast(`Renamed to "${name}"`);
  } catch (err){
    const t = menuError(err, "category");
    if (t) showCatErr(t);
  } finally {
    if (me) await loadMenu();
    mBusy = false;
    renderItems(); renderCats();
  }
}
async function moveCategory(id, delta){
  if (mBusy) return;
  const idx = mCats.findIndex(c => c.id === id);
  const nextIdx = idx + delta;
  if (idx < 0 || nextIdx < 0 || nextIdx >= mCats.length) return;
  const reordered = [...mCats];
  const [moved] = reordered.splice(idx, 1);
  reordered.splice(nextIdx, 0, moved);
  const updates = reordered
    .map((c, i) => ({id: c.id, oldOrder: c.sort_order, newOrder: i + 1}))
    .filter(u => u.oldOrder !== u.newOrder);
  if (!updates.length) return;
  showCatErr("");
  mBusy = true; renderCats();
  try {
    for (const u of updates){
      const { data, error } = await sb.from("categories").update({sort_order: u.newOrder}).eq("id", u.id).select("id").maybeSingle();
      if (error) throw error;
      if (!data) throw Object.assign(new Error("No row saved"), {code: "NOROW"});
    }
    toast("Section order updated");
  } catch (err){
    const t = menuError(err, "category");
    if (t) showCatErr(t);
  } finally {
    if (me) await loadMenu();
    mBusy = false;
    renderItems(); renderCats();
  }
}
async function deleteCategory(id){
  if (mBusy) return;
  const cat = mCats.find(c => c.id === id);
  if (!cat) return;
  if (catCounts(id).total > 0)
    return showCatErr("This section still has items (including archived ones). Move or delete those items first.");
  if (!confirm(`Delete empty section "${cat.name}"?`)) return;
  showCatErr("");
  mBusy = true; renderCats();
  try {
    const { data, error } = await sb.from("categories").delete().eq("id", id).select("id").maybeSingle();
    if (error) throw error;
    if (!data) throw Object.assign(new Error("No row deleted"), {code: "NOROW"});
    toast(`Section "${cat.name}" deleted`);
  } catch (err){
    const t = menuError(err, "category");
    if (t) showCatErr(t);
  } finally {
    if (me) await loadMenu();
    mBusy = false;
    renderItems(); renderCats();
  }
}

async function saveRow(id, fields){
  const table = sb.from("menu_items");
  const { data, error } = await (id ? table.update(fields).eq("id", id) : table.insert(fields)).select("id").maybeSingle();
  if (error) throw error;
  if (!data) throw Object.assign(new Error("No row saved"), {code: "NOROW"});
}
async function quickChange(id, fields, message){
  if (mBusy) return;
  mBusy = true;
  try { await saveRow(id, fields); toast(message); }
  catch (err){ const t = menuError(err); if (t) toast(t, 4000); }
  finally { mBusy = false; if (me) loadMenu(); }
}
async function deleteItem(item){
  if (mBusy) return;
  mBusy = true;
  try {
    const { data, error } = await sb.rpc("delete_menu_item", { p_item_id: item.id });
    if (error) throw error;
    const imgUrl = data?.image_url || item.image_url;
    if (imgUrl) await removePhoto(imgUrl);
    toast(`${item.name} permanently deleted`);
  } catch (err){
    const t = menuError(err);
    if (t) toast(t, 4500);
  } finally {
    mBusy = false;
    if (me) loadMenu();
  }
}

function preview(src){
  $("mPreview").hidden = !src;
  if (src) $("mPreview").src = src;
  else $("mPreview").removeAttribute("src");
}
function clearPreviewUrl(){
  if (previewUrl){ URL.revokeObjectURL(previewUrl); previewUrl = ""; }
}
function openForm(item){
  if (!mCats.length) return toast("Add a section first using Manage sections.", 3500);
  closeCatPanel();
  clearPreviewUrl();
  editing = item;
  $("mForm").reset(); $("mErr").hidden = true;
  $("mCategory").innerHTML = mCats.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("");
  $("mTitle").textContent = item ? "Edit item" : "Add new item";
  $("mName").value = item?.name || ""; $("mDesc").value = item?.description || "";
  $("mLong").value = item?.long_description || ""; $("mPrice").value = item ? Number(item.price) : "";
  $("mCategory").value = item?.category_id || mCats[0].id;
  $("mVeg").value = String(item ? item.is_veg : true);
  $("mIcon").value = item?.icon || "🍽️"; $("mColor").value = item?.color || "#C8A46B";
  $("mAvail").checked = item ? item.is_available : true;
  $("mRemoveRow").hidden = !item?.image_url;
  preview(item?.image_url);
  $("menuList").hidden = true; $("mForm").hidden = false; scrollTo(0, 0);
}
function closeForm(){ clearPreviewUrl(); preview(""); $("mForm").reset(); $("mForm").hidden = true; $("menuList").hidden = false; }
const fail = message => Object.assign(new Error(message), {local: true});

async function shrink(file){
  if (!PHOTO_TYPES.includes(file.type)) throw fail(TYPE_ERROR);
  if (file.size > RAW_PHOTO_MAX_BYTES) throw fail(SIZE_ERROR);
  const img = new Image(), url = URL.createObjectURL(file);
  try { img.src = url; await img.decode(); }
  catch { throw fail("That photo couldn't be opened. Use a JPG, PNG or WebP."); }
  finally { URL.revokeObjectURL(url); }
  const scale = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.naturalWidth * scale); canvas.height = Math.round(img.naturalHeight * scale);
  const g = canvas.getContext("2d");
  g.fillStyle = "#161311"; g.fillRect(0, 0, canvas.width, canvas.height);
  g.drawImage(img, 0, 0, canvas.width, canvas.height);
  for (const quality of [0.82, 0.72, 0.62, 0.52, 0.42, 0.32]){
    const blob = await new Promise(done => canvas.toBlob(done, "image/jpeg", quality));
    if (!blob) throw fail("That photo couldn't be converted. Please choose another.");
    if (blob.size <= PHOTO_MAX_BYTES) return blob;
  }
  throw fail("That photo can't be made smaller than 300 KB. It was not uploaded. Please choose another.");
}
function photoPath(url){
  const prefix = `${PROJECT_URL}/storage/v1/object/public/${BUCKET}/items/`;
  if (typeof url !== "string" || !url.startsWith(prefix)) return "";
  const name = url.slice(prefix.length);
  return /^[A-Za-z0-9_-]+\.(webp|jpg|jpeg|png)$/.test(name) ? "items/" + name : "";
}
async function removePhoto(url){
  const path = photoPath(url);
  if (!path) return;
  try {
    const used = await sb.from("menu_items").select("id").eq("image_url", url).limit(1);
    if (used.error || !used.data || used.data.length) return;
    const { error } = await sb.storage.from(BUCKET).remove([path]);
    if (error) console.error("Photo not removed:", error.message);
  } catch (err){ console.error("Photo not removed:", err.message); }
}
const definitelyNotSaved = err => /^(22|23)[0-9A-Z]{3}$|^(42501|PGRST301|NOROW)$/.test(err.code || "");

async function saveForm(e){
  e.preventDefault();
  if (mBusy) return;
  const item = editing, price = Number($("mPrice").value), file = $("mPhoto").files[0];
  const fields = {
    name: $("mName").value.trim(), description: $("mDesc").value.trim(),
    long_description: $("mLong").value.trim() || null, price, category_id: Number($("mCategory").value),
    is_veg: $("mVeg").value === "true", icon: $("mIcon").value.trim() || null, color: $("mColor").value,
    is_available: $("mAvail").checked, image_url: $("mRemove").checked ? null : item?.image_url || null
  };
  const show = t => { $("mErr").textContent = t; $("mErr").hidden = !t; };
  if (!fields.name || !fields.description) return show("Enter a name and a short description.");
  if (fields.name.length > 80) return show("Item name must be 80 characters or fewer.");
  if (fields.description.length > 200) return show("Short description must be 200 characters or fewer.");
  if (fields.long_description && fields.long_description.length > 600) return show("Long description must be 600 characters or fewer.");
  if (!Number.isInteger(price) || price < 1 || price > 100000) return show("Enter a price in whole rupees, from 1 to 100000.");
  if (!mCats.some(c => c.id === fields.category_id)) return show("Please choose a valid category.");
  if (fields.icon && [...fields.icon].length > 8) return show("Emoji must be 8 characters or fewer.");
  if (!HEX_COLOR.test(fields.color || "")) return show("Please choose a valid tile colour.");
  if (fields.image_url && !photoPath(fields.image_url)) return show("The current photo URL is invalid. Remove or replace it.");
  mBusy = true; $("mSave").disabled = true; $("mSave").textContent = "Saving…"; show("");
  let uploaded = "", saved = false;
  try {
    if (file){
      const blob = await shrink(file), path = `items/${crypto.randomUUID()}.jpg`;
      const { error } = await sb.storage.from(BUCKET).upload(path, blob, {contentType: "image/jpeg"});
      if (error) throw error;
      uploaded = fields.image_url = sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
    }
    await saveRow(item?.id, fields);
    saved = true;
    if (item?.image_url && item.image_url !== fields.image_url) await removePhoto(item.image_url);
    toast(fields.name + " saved"); closeForm(); if (me) loadMenu();
  } catch (err){
    if (uploaded && !saved && definitelyNotSaved(err)) await removePhoto(uploaded);
    show(menuError(err));
  } finally { mBusy = false; $("mSave").disabled = false; $("mSave").textContent = "Save item"; }
}

$("viewBtn").onclick = () => showView($("menuView").hidden);
$("mCatsBtn").onclick = openCatPanel;
$("catBack").onclick = closeCatPanel;
$("catAddForm").addEventListener("submit", addCategory);
$("catList").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.crename){
    renamingCatId = Number(d.crename);
    showCatErr("");
    renderCats();
    const input = $("catList").querySelector("input");
    if (input){ input.focus(); input.select(); }
  } else if ("crenamecancel" in d){
    renamingCatId = null;
    showCatErr("");
    renderCats();
  } else if (d.cmove){
    const [id, delta] = d.cmove.split(":");
    moveCategory(Number(id), Number(delta));
  } else if (d.cdel){
    deleteCategory(Number(d.cdel));
  }
});
$("catList").addEventListener("submit", e => {
  const form = e.target.closest("[data-crenameform]");
  if (!form) return;
  e.preventDefault();
  const input = form.querySelector("input");
  renameCategory(Number(form.dataset.crenameform), input ? input.value : "");
});
$("mAdd").onclick = () => openForm(null);
$("mCancel").onclick = closeForm;
$("mForm").addEventListener("submit", saveForm);
// Prevent mouse-wheel / trackpad scrolling from accidentally changing the price while focused
$("mPrice").addEventListener("wheel", e => { if (document.activeElement === e.target) e.target.blur(); }, {passive: true});
["mSearch", "mCat", "mStatus"].forEach(id => $(id).addEventListener("input", renderItems));
$("mPhoto").onchange = () => {
  clearPreviewUrl();
  let f = $("mPhoto").files[0];
  const wrongType = !!f && !PHOTO_TYPES.includes(f.type);
  const tooBig = !!f && !wrongType && f.size > RAW_PHOTO_MAX_BYTES;
  const errMsg = wrongType ? TYPE_ERROR : tooBig ? SIZE_ERROR : "";
  $("mErr").textContent = errMsg; $("mErr").hidden = !errMsg;
  if (errMsg){ $("mPhoto").value = ""; f = null; }
  previewUrl = f ? URL.createObjectURL(f) : "";
  if (f) $("mRemove").checked = false;
  preview(previewUrl || editing?.image_url);
};
$("mItems").addEventListener("click", e => {
  const d = e.target.closest("button")?.dataset; if (!d) return;
  const item = mItems.find(i => i.id === Number(d.medit || d.mtoggle || d.march || d.mrestore || d.mdelete));
  if (!item) return;
  if (d.medit) openForm(item);
  else if (d.mtoggle) quickChange(item.id, {is_available: !item.is_available}, item.name + (item.is_available ? " is sold out" : " is available"));
  else if (d.march){ if (confirm(`Archive ${item.name}? Customers will no longer see it.`)) quickChange(item.id, {is_archived: true}, item.name + " archived"); }
  else if (d.mrestore) quickChange(item.id, {is_archived: false}, item.name + " restored as sold out");
  else if (d.mdelete){
    if (!item.is_archived) return toast("Archive this item before permanently deleting it.", 4000);
    if (confirm(`Permanently delete "${item.name}"? This cannot be undone.`)) deleteItem(item);
  }
});
$("mItems").addEventListener("change", e => {
  const sel = e.target.closest("[data-mcat]"); if (!sel) return;
  const item = mItems.find(i => i.id === Number(sel.dataset.mcat));
  const nextCatId = Number(sel.value);
  const nextCat = mCats.find(c => c.id === nextCatId);
  if (!item || !nextCat || item.category_id === nextCatId) return;
  quickChange(item.id, {category_id: nextCatId}, `${item.name} moved to ${nextCat.name}`);
});
menuAccess(!!me && isManager());
