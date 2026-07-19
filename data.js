/* =========================================================
   INSPIRE SIGN — EDITABLE CONTENT
   ---------------------------------------------------------
   To update the website:
   1. Change texts here.
   2. Replace image files inside assets/images/.
   3. Add a new product by copying one product object.
   ========================================================= */

/* ---------------- ICONS ---------------- */
const icons = {
  placard: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="14" width="34" height="20" rx="2"/><line x1="14" y1="21" x2="34" y2="21"/><line x1="14" y1="27" x2="28" y2="27"/></svg>`,
  yard: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="8" width="30" height="18" rx="1"/><line x1="18" y1="26" x2="16" y2="42"/><line x1="30" y1="26" x2="32" y2="42"/></svg>`,
  banner: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10h36v22l-6-4-6 4-6-4-6 4-6-4-6 4V10z"/><circle cx="12" cy="10" r="1.6" fill="currentColor"/><circle cx="36" cy="10" r="1.6" fill="currentColor"/></svg>`,
  large: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="38" height="26" rx="1"/><circle cx="9" cy="13" r="1.3" fill="currentColor"/><circle cx="39" cy="13" r="1.3" fill="currentColor"/><circle cx="9" cy="31" r="1.3" fill="currentColor"/><circle cx="39" cy="31" r="1.3" fill="currentColor"/></svg>`,
  stake: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="24" y1="6" x2="24" y2="34"/><path d="M18 34l6 8 6-8z"/><line x1="16" y1="14" x2="32" y2="14"/></svg>`
};

/* faux "photo" backgrounds for the featured blocks — CSS gradients, no external images */
const featureBg = {
  placard: "linear-gradient(135deg,#8a6d4a 0%,#c9ab7a 45%,#e8d6b3 100%)",
  yard: "linear-gradient(135deg,#3f6b3a 0%,#6f9c52 45%,#a9c97e 100%)",
  banner: "linear-gradient(135deg,#8e2a20 0%,#c0392b 45%,#e0785f 100%)",
  stake: "linear-gradient(135deg,#5c4a2e 0%,#8a6d47 45%,#c2a878 100%)"
};

/* ---------------- PRODUCT DATA ---------------- */
const categories = [
  {id:"placard", name:"Placards", desc:"Identification plaques for offices, clinics, and desks — engraved or printed, with an interior-grade finish."},
  {id:"yard", name:"Yard Signs", desc:"Corrugated or double-sided yard signs, ready to plant with a stake in soil or grass."},
  {id:"banner", name:"Banners", desc:"Wind-resistant vinyl and mesh for storefronts, events, and job sites — with reinforced grommets."},
  {id:"large", name:"Large Format Signs", desc:"Aluminum, Dibond, and PVC foam panels for storefronts and large permanent signage."},
  {id:"stake", name:"Stakes", desc:"Metal stakes and wire frames to mount any corrugated or yard sign."}
];

const products = [
  {id:"p1", cat:"placard", name:"Standard Placard 12x18", meta:"Brushed aluminum", price:34},
  {id:"p2", cat:"placard", name:"Deluxe Engraved Placard 12x18", meta:"Aluminum + laser engraving", price:58},
  {id:"p3", cat:"placard", name:"Mini Desk Placard 8x10", meta:"Black acrylic", price:22},
  {id:"p4", cat:"yard", name:"Corrugated Yard Sign 18x24", meta:"H-stake included", price:19},
  {id:"p5", cat:"yard", name:"Real Estate Yard Sign 24x18", meta:"Double-sided, 4mm corrugated", price:27},
  {id:"p6", cat:"yard", name:"Reinforced Yard Sign 18x24", meta:"Double-sided + metal frame", price:32},
  {id:"p7", cat:"banner", name:"Vinyl Banner 3x6 ft", meta:"13oz, grommets every 24in", price:45},
  {id:"p8", cat:"banner", name:"Mesh Banner 4x8 ft", meta:"Wind-rated", price:89},
  {id:"p9", cat:"banner", name:"Event Banner 2x4 ft", meta:"Lightweight 9oz vinyl", price:29},
  {id:"p10", cat:"large", name:"Aluminum Panel Sign 4x8 ft", meta:"Heavy gauge, outdoor rated", price:310},
  {id:"p11", cat:"large", name:"PVC Foam Board Sign 4x4 ft", meta:"Lightweight, indoor/covered use", price:175},
  {id:"p12", cat:"large", name:"Dibond Storefront Sign 3x6 ft", meta:"Premium finish", price:265},
  {id:"p13", cat:"stake", name:"H-Stake Wire Frame (Pack of 10)", meta:"Galvanized wire", price:24},
  {id:"p14", cat:"stake", name:"Heavy-Duty Metal Stake 36in (Pack of 4)", meta:"Heavy-duty use", price:38},
  {id:"p15", cat:"stake", name:"Step Stake (Pack of 25)", meta:"For lightweight corrugated signs", price:42}
];

const testimonials = [
  {name:"Martinez Construction", role:"General Contractor", quote:"We ordered job-site signs for three projects in a row. None of them warped or faded after a full summer outdoors.", stars:5},
  {name:"Prairie Realty Group", role:"Real Estate Agency", quote:"We switched providers after losing yard signs in every storm. That simply stopped happening with Inspire Sign.", stars:5},
  {name:"Route 9 Diner", role:"Restaurant", quote:"The storefront banner has been up for a year and a half and still looks like day one.", stars:4},
  {name:"Lakeside Fence Co.", role:"Contractor", quote:"We ordered 40 stakes for a big project and they arrived exactly when promised — no 'business days' excuses.", stars:5},
  {name:"Downtown Chamber of Commerce", role:"Event Organizer", quote:"The mesh banners held up through strong wind during the entire festival without tearing.", stars:5},
  {name:"Vance Auto Body", role:"Shop / Retail", quote:"The engraved placard at the entrance looks more like a real metal piece than a store sign.", stars:4}
];

/*
PRODUCT IMAGE EXAMPLES
Use a relative path, for example:
image: "assets/images/standard-placard.jpg"

Leave image empty/null to keep the original icon design.
*/
