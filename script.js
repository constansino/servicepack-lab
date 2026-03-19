const elements = {
  serviceFocus: document.querySelector("#serviceFocus"),
  buyerType: document.querySelector("#buyerType"),
  baseRate: document.querySelector("#baseRate"),
  hours: document.querySelector("#hours"),
  speed: document.querySelector("#speed"),
  proof: document.querySelector("#proof"),
  proofValue: document.querySelector("#proofValue"),
  supportWindow: document.querySelector("#supportWindow"),
  revisions: document.querySelector("#revisions"),
  promise: document.querySelector("#promise"),
  deliverables: document.querySelector("#deliverables"),
  layers: [...document.querySelectorAll('.stack input[type="checkbox"]')],
  litePrice: document.querySelector("#litePrice"),
  corePrice: document.querySelector("#corePrice"),
  scalePrice: document.querySelector("#scalePrice"),
  liteMeta: document.querySelector("#liteMeta"),
  coreMeta: document.querySelector("#coreMeta"),
  scaleMeta: document.querySelector("#scaleMeta"),
  packagingNote: document.querySelector("#packagingNote"),
  paymentNote: document.querySelector("#paymentNote"),
  riskNote: document.querySelector("#riskNote"),
  upsellNote: document.querySelector("#upsellNote"),
  clientPitch: document.querySelector("#clientPitch"),
  copyPitch: document.querySelector("#copyPitch"),
  walletAddress: document.querySelector("#walletAddress"),
  copyWallet: document.querySelector("#copyWallet")
};

const speedFactor = {
  normal: 1,
  tight: 1.14,
  rush: 1.3
};

const proofFactor = {
  1: 0.9,
  2: 0.96,
  3: 1,
  4: 1.08,
  5: 1.15
};

const supportFactor = {
  none: 1,
  short: 1.05,
  medium: 1.11,
  long: 1.2
};

const buyerFactor = {
  founder: 0.96,
  operator: 1,
  agency: 1.08,
  ecommerce: 1.05
};

const focusMeta = {
  "lead generation setup": "a package tied to cleaner acquisition flow",
  "landing page sprint": "a package built around faster page conversion",
  "automation cleanup": "a package focused on removing repeated manual work",
  "offer positioning": "a package designed around sharper buyer clarity",
  "analytics reporting": "a package that improves decision visibility",
  "content engine": "a package aimed at repeatable content throughput"
};

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function titleCase(text) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildPackagingNote(buyerType, supportWindow) {
  if (buyerType === "agency") {
    return "Agency buyers respond better to tighter boundaries and visible layers. Keep the middle package framed as the easiest handoff into their workflow.";
  }

  if (supportWindow === "long") {
    return "A longer support window adds reassurance, but it must stay bounded. Tie support to fixes and optimization only, not new scope.";
  }

  return "Main packaging goal is clarity. Keep Lite narrow, make Core the safest choice, and reserve Scale for speed, access, and more premium support.";
}

function buildRiskNote(speed, proof, revisions) {
  if (speed === "rush") {
    return "Rush timing is the main risk. Keep the premium visible and lock feedback windows before confirming delivery dates.";
  }

  if (Number(proof) <= 2) {
    return "Proof is still light, so promise clarity, speed, and process quality instead of aggressive business outcomes.";
  }

  if (Number(revisions) >= 3) {
    return "Revision volume is the likely margin leak. Anything beyond the agreed rounds should trigger a paid scope change.";
  }

  return "Primary risk is silent scope drift. Keep deliverables tight and separate add-on requests into their own paid lane.";
}

function calculatePackages() {
  const serviceFocus = elements.serviceFocus.value;
  const buyerType = elements.buyerType.value;
  const baseRate = Number(elements.baseRate.value) || 0;
  const hours = Number(elements.hours.value) || 0;
  const speed = elements.speed.value;
  const proof = elements.proof.value;
  const supportWindow = elements.supportWindow.value;
  const revisions = Number(elements.revisions.value);
  const promise = elements.promise.value.trim();
  const deliverables = elements.deliverables.value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const layers = elements.layers.filter((item) => item.checked).map((item) => item.value);

  const shapedBase =
    baseRate *
    hours *
    speedFactor[speed] *
    proofFactor[proof] *
    supportFactor[supportWindow] *
    buyerFactor[buyerType];
  const revisionLoad = 1 + Math.max(0, revisions - 2) * 0.06;
  const layerValue = layers.length * Math.max(baseRate * 1.05, 170);
  const core = shapedBase * revisionLoad + layerValue;
  const lite = core * 0.74;
  const scale = core * 1.34 + baseRate * 3;

  const deposit = core * 0.5;
  const midpoint = core * 0.3;
  const final = core * 0.2;

  elements.proofValue.textContent = `${proof} / 5`;
  elements.litePrice.textContent = formatMoney(lite);
  elements.corePrice.textContent = formatMoney(core);
  elements.scalePrice.textContent = formatMoney(scale);

  elements.liteMeta.textContent = "Narrowest version with fewer layers and tighter approvals.";
  elements.coreMeta.textContent = `Best anchor for ${focusMeta[serviceFocus]}.`;
  elements.scaleMeta.textContent = "Adds faster handling, broader support, and premium access.";

  elements.packagingNote.textContent = buildPackagingNote(buyerType, supportWindow);
  elements.paymentNote.textContent =
    `Suggested payment rhythm: 50% deposit ${formatMoney(deposit)}, 30% midpoint ${formatMoney(midpoint)}, and 20% final ${formatMoney(final)}.`;
  elements.riskNote.textContent = buildRiskNote(speed, proof, revisions);
  elements.upsellNote.textContent = layers.length
    ? `${layers.map(titleCase).join(", ")} can be positioned as visible value layers now and as upgrade triggers later.`
    : "No visible layers are selected yet, so the offer competes more directly on price. Add one or two support layers to widen perceived value.";

  elements.clientPitch.value = [
    `Recommended package structure for ${serviceFocus}:`,
    ``,
    `Offer promise: ${promise || "Clarify the package promise before sending the pitch."}`,
    `Core deliverables: ${deliverables.length ? deliverables.slice(0, 5).join(", ") : "To be defined"}.`,
    ``,
    `Package ladder:`,
    `Lite ${formatMoney(lite)} for a narrower version of the work.`,
    `Core ${formatMoney(core)} as the recommended package.`,
    `Scale ${formatMoney(scale)} for faster access and broader support.`,
    ``,
    `Packaging note: ${buildPackagingNote(buyerType, supportWindow)}`,
    `Risk note: ${buildRiskNote(speed, proof, revisions)}`,
    `Payment rhythm: 50% deposit, 30% midpoint, 20% final.`,
    `Visible layers: ${layers.length ? layers.map(titleCase).join(", ") : "None selected yet"}.`,
    `Commercial framing: keep Core as the safest buying choice, make Lite clearly narrower, and let Scale protect the value of speed and extra access.`
  ].join("\n");
}

async function copyText(text, button) {
  const original = button.textContent;

  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = original;
  }, 1200);
}

[
  elements.serviceFocus,
  elements.buyerType,
  elements.baseRate,
  elements.hours,
  elements.speed,
  elements.proof,
  elements.supportWindow,
  elements.revisions,
  elements.promise,
  elements.deliverables,
  ...elements.layers
].forEach((element) => {
  element.addEventListener("input", calculatePackages);
  element.addEventListener("change", calculatePackages);
});

elements.copyPitch.addEventListener("click", () => {
  copyText(elements.clientPitch.value, elements.copyPitch);
});

elements.copyWallet.addEventListener("click", () => {
  copyText(elements.walletAddress.textContent.trim(), elements.copyWallet);
});

calculatePackages();
