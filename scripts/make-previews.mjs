// Makes the screenshot galleries for the ready-made projects. For each project it takes the chosen
// screenshots from the library, writes a full-size WebP and a small one for the strip under
// public/previews/<slug>/, and lists them (with sizes and captions) in src/lib/previews.ts, which
// seeds new databases. Run it after changing the list below:
//
//   node scripts/make-previews.mjs ../projectplug-library [--json previews.json]
//
// The library folder holds one folder per project, with its screenshots in docs/screenshots/.
// Captions can be edited later in Admin → Projects without running this again.
import sharp from "sharp";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const GALLERIES = {
  "blockchain-certificate-verification": [
    ["01-check-a-certificate.png", "Anyone can check a certificate: scan its QR code, upload the PDF or type the ID"],
    ["03-edited-copy-caught.png", "An edited copy caught: the changed CGPA is boxed beside the original"],
    ["06-the-certificate.png", "Every certificate carries a QR code that leads to its record on the blockchain"],
    ["04-revoked.png", "A revoked certificate shows the date and the college's reason"],
    ["07-phone-scanned-qr.png", "Scan the QR code with any phone camera"],
    ["11-issue-a-certificate.png", "The certificate office: issue a certificate with a live preview"],
    ["15-bulk-issued.png", "Bulk issue a whole class from a CSV list: 50 certificates per transaction"],
  ],
  "chess-engine-minimax-web": [
    ["02-engine-thinking.png", "The engine thinking at Master level: its score, search depth and best line"],
    ["03-hint.png", "Ask for a hint and the engine draws its best move as an arrow"],
    ["04-drag.png", "Pick up a piece and its legal moves light up"],
    ["06-checkmate.png", "Checkmate, with the game ready to copy as PGN"],
    ["08-phone.png", "Plays just as well on a phone"],
    ["09-api-docs.png", "The engine's JSON API, documented by FastAPI"],
  ],
  "chrome-extension-productivity": [
    ["01-popup.png", "The popup during a focus session: timer, blocked sites and today's progress"],
    ["02-blocked-page.png", "A distracting site blocked mid-session, with the time left"],
    ["04-stats.png", "Weekly stats: focus per day, the last 8 weeks and blocked visits"],
    ["03-settings.png", "Settings: block list, focus schedules, Pomodoro timer and daily goal"],
    ["06-dark-popup.png", "The popup in dark mode"],
  ],
  "credit-card-fraud-detection": [
    ["01-check-a-payment.png", "Check any payment: the model flags it and shows which inputs pushed it towards fraud"],
    ["06-choose-the-threshold.png", "Move the alert threshold and watch frauds caught, false alarms, precision and cost change"],
    ["05-compare-models.png", "Nine models compared on unseen payments: three classifiers, each with no balancing, SMOTE or class weights"],
    ["02-missed-fraud.png", "Honest about its limits: a fraud the model misses, and why it looked normal"],
    ["04-score-a-file.png", "Score a whole CSV file of payments and download the results"],
    ["07-about-the-data.png", "About the data: fraud is rare (0.17%), often tiny, and far more common at night"],
    ["09-command-line.png", "The command line: describe the data, score a file and run the 139 tests"],
    ["08-phone.png", "Works on a phone too"],
  ],
  "dao-voting-dapp": [
    ["01-proposals.png", "Sabha, a club run as a DAO: members vote with tokens, and only a passed vote can spend its money or change its rules"],
    ["02-proposal-open.png", "An open proposal: the votes so far, the quorum, and whether it would pass if voting closed now"],
    ["10-voting.png", "Vote For, Against or Abstain with the voting power you held when voting opened, and add a public reason"],
    ["12-new-proposal.png", "Write a proposal: why, and the actions it will carry out if it passes, with a preview before you send it"],
    ["15-queued.png", "A passed proposal waits a day in the timelock; after that anyone can carry it out"],
    ["05-members.png", "The members: tokens, voting power, delegates, proposals made and votes cast"],
    ["17-delegation.png", "Lend your votes to another member and keep your tokens; take them back any time"],
    ["06-treasury.png", "The treasury: money in and out, each payment linked to the proposal that made it"],
    ["07-results.png", "Results: every vote's turnout against the quorum, worked out from the blockchain with no server or database"],
    ["20-phone-proposals.png", "Made for phones too"],
  ],
  "distributed-key-value-store-raft": [
    ["01-lab-dashboard.png", "The lab dashboard: three Raft nodes, the leader in amber, a live workload"],
    ["02-leader-killed.png", "Kill the leader and watch the others elect a new one"],
    ["03-network-split.png", "Cut the leader off: the majority elects a new one and no write is lost"],
    ["05-command-line.png", "The command-line client: put, get, append and compare-and-swap"],
    ["06-chaos-report.png", "A 60-second chaos run, every answer checked for linearizability"],
    ["07-dark-mode.png", "The dashboard in dark mode"],
  ],
  "dsa-visualizer-sorting-graphs": [
    ["01-sorting-quick.png", "Quick sort step by step, with the line of code it's running highlighted"],
    ["02-sorting-radix.png", "Radix sort dealing the numbers into buckets"],
    ["04-pathfinding-astar.png", "A* search finding the shortest path through a maze"],
    ["06-trees-bst-delete.png", "Deleting a node from a binary search tree"],
    ["07-trees-heap-extract.png", "A min-heap shown as a tree and as an array"],
    ["08-dark-theme.png", "Merge sort in the dark theme"],
  ],
  "ecommerce-product-recommendations": [
    ["01-home.png", "Motif, a complete online shop: a new collection, what's popular right now and new arrivals"],
    ["03-product.png", "A product page: Often bought together (all added to the cart in one click) and You may also like"],
    ["14-home-for-you.png", "A returning customer gets Recommended for you, each suggestion with its reason"],
    ["09-3d-secure.png", "Test payments with test cards: this one asks the bank to confirm (3-D Secure), like a real card"],
    ["16-staff-dashboard.png", "The staff dashboard: revenue per day, orders to pack and ship, best sellers and low stock"],
    ["21-staff-recommender.png", "The recommender page: why each product and shopper gets their suggestions, and retraining in one click"],
    ["22-staff-evaluation.png", "Measured honestly: the hybrid recommender against seven other methods on the last 20 days"],
    ["24-phone-home.png", "Made for phones too"],
  ],
  "hostel-management-system": [
    ["02-dashboard.png", "The warden's dashboard: beds, students, fees due, complaints and visitors"],
    ["03-rooms.png", "Rooms with live bed occupancy"],
    ["06-fees.png", "Fees: bill a whole term at once and record payments"],
    ["08-receipt.png", "A printable fee receipt"],
    ["09-complaints.png", "Complaints: update the status and reply to the student"],
    ["11-student-home.png", "The student's own portal: room, fees and complaints"],
  ],
  "library-management-system": [
    ["02-dashboard.png", "The librarian's dashboard: copies, loans, overdue books and fines"],
    ["03-books.png", "The catalogue, with search and the copies on the shelf"],
    ["04-issue.png", "Issue a book by member ID and ISBN"],
    ["05-overdue.png", "Overdue books, with the fine so far"],
    ["06-member.png", "A member's loans, fines and borrowing history"],
    ["08-reports.png", "Reports, with an Excel download"],
  ],
  "mini-compiler-toy-language": [
    ["01-run-programs.png", "Running programs written in the new language"],
    ["02-compile-errors.png", "Clear compile errors, with hints, before the program runs"],
    ["03-runtime-error.png", "Runtime errors with a call stack"],
    ["04-repl.png", "The interactive REPL"],
    ["05-bytecode.png", "The bytecode the compiler generates"],
    ["06-syntax-tree.png", "The syntax tree, with the types the checker worked out"],
  ],
  "multiplayer-quiz-battle-game": [
    ["02-menu.png", "Prashna, quiz battles in the browser: a quick 1 v 1 match against someone near your rating, or a room with friends"],
    ["08-answered.png", "Everyone gets the same question at the same moment; answer with a tap, a click or the keys 1 to 4"],
    ["09-reveal.png", "The reveal: the right answer and a short explanation, sent only once the question has closed"],
    ["05-lobby.png", "A private room for up to 8 players: share a code, a link or a QR code, add bots and choose the pack, questions and time"],
    ["10-results.png", "Results: the podium, your points, right answers, best streak and average time"],
    ["04-search.png", "Quick match looks for someone near your rating, and offers a bot when nobody is around"],
    ["13-duel-results.png", "After a 1 v 1 match: the rating change, and a rematch if both players want one"],
    ["14-leaderboard.png", "Leaderboards for this week, all time and the 1 v 1 rating"],
    ["31-admin-dashboard.png", "The admin dashboard: who is playing now, games per day and the questions missed most often"],
    ["35-admin-import.png", "Import questions from a spreadsheet saved as CSV: every row is checked before anything is added"],
    ["22-phone-question.png", "Made for phones too"],
  ],
  "neural-network-digit-recognizer": [
    ["01-draw-a-digit.png", "Draw a digit and three networks read it as you draw"],
    ["02-peek-inside.png", "Peek inside: the filters the CNN learned and what they see in your digit"],
    ["03-mnist-test-digits.png", "Try real handwriting from the MNIST test set"],
    ["04-photo-upload.png", "Upload a photo of a digit written on paper"],
    ["05-dark-mode.png", "Dark mode, with the feature maps open"],
    ["07-cli.png", "The command line: predict, and a summary of the network"],
  ],
  "nft-marketplace-smart-contracts": [
    ["01-home.png", "Chitra, an NFT art marketplace: artists sell their work and earn a royalty every time it's resold"],
    ["05-nft-for-sale.png", "Every listing shows where the money goes: the seller's share, the artist's royalty and the marketplace fee"],
    ["10-buying.png", "Buying takes one transaction: the listing is checked, paid for, and the NFT is yours"],
    ["11-sell-it.png", "Resell what you own: the artist's royalty and the fee are worked out as you type the price"],
    ["14-new-collection.png", "Start a collection: your own NFT contract, with a royalty you choose that's fixed for good"],
    ["16-mint.png", "Mint a piece with its picture, story and traits, and put it up for sale in the same step"],
    ["07-artist-profile.png", "Artist profiles: what they own, created and sold, and the royalties they've earned"],
    ["06-activity.png", "Every mint, listing, sale and transfer, read straight from the blockchain"],
    ["23-phone-home.png", "Made for phones too"],
  ],
  "password-manager-zero-knowledge": [
    ["03-vault.png", "The vault: every login is encrypted on your device"],
    ["07-health.png", "Vault health: breached, weak, reused and old passwords"],
    ["05-breach-check.png", "The breach check warns when a password has appeared in a data leak"],
    ["06-generator.png", "A generator for strong passwords and passphrases"],
    ["12-extension-fill.png", "The browser extension fills in the login form"],
    ["13-server-sees.png", "What the server stores: only ciphertext it can't read"],
  ],
  "realtime-collaborative-whiteboard": [
    ["01-board.png", "Two people on one board, with each other's live cursors"],
    ["03-select-and-style.png", "Select anything and change its colour and style"],
    ["05-share.png", "Share an edit link or a view-only link"],
    ["07-offline.png", "Keep drawing offline; changes are sent when you reconnect"],
    ["08-your-boards.png", "All your boards, with thumbnails"],
    ["10-exported.png", "Export the board as a PNG"],
  ],
  "saas-starter-auth-subscriptions": [
    ["01-home.png", "Tasklane, a project board for small teams: sign up, make a team and invite people"],
    ["17-project-board.png", "Each project is a board: add tasks with an assignee and a due date, then move them along to Done"],
    ["02-pricing.png", "Three plans, paid monthly or yearly (two months free): Free, Pro and Business"],
    ["11-checkout.png", "Upgrading to Pro: a built-in payment sandbox with test cards, or Stripe in test mode"],
    ["08-free-plan-limit.png", "Plan limits at work: the Free plan's 3 projects are used up, so it asks to upgrade"],
    ["18-members.png", "Invite people by email and choose their role: owner, admin or member"],
    ["24-admin-overview.png", "The site admin's dashboard: monthly revenue, sign-ups, teams by plan and the latest payments"],
    ["28-phone-board.png", "Made for phones too: the same board on a small screen"],
  ],
  "sales-analytics-dashboard-streamlit": [
    ["01-overview.png", "Overview: revenue, orders and customers at a glance"],
    ["02-overview-insights.png", "Revenue by month, region and category, with automatic insights"],
    ["03-trends.png", "Trends over time, by day, week or month"],
    ["04-customers-products.png", "Top customers and top products"],
    ["05-forecast.png", "A Prophet forecast of the coming days, holidays included"],
    ["06-cleaning.png", "Exactly what the data cleaning fixed"],
  ],
  "sentiment-analysis-nlp": [
    ["02-explained-positive.png", "A positive review, with the words that pushed it there"],
    ["03-explained-negative.png", "A negative review: every word coloured by its pull"],
    ["04-batch.png", "Batch mode: score a whole CSV of reviews at once"],
    ["05-dark-mode.png", "Handles mixed reviews like “not the best film ever, but genuinely funny”"],
    ["06-cli.png", "The command line: accuracy, confusion matrix and predictions"],
  ],
  "web-vulnerability-scanner": [
    ["02-report-summary.png", "The report: findings ranked by severity and mapped to the OWASP Top 10"],
    ["03-report-finding-detail.png", "Each finding shows where it was found and how to fix it"],
    ["01-terminal-scan.png", "Scanning a practice site from the terminal"],
    ["04-report-dark-mode.png", "The report in dark mode"],
  ],
};

const FULL = { width: 1600, height: 2000 }; // the lightbox
const THUMB = { width: 768, height: 480 }; // the strip and the big preview: 16:10

const args = process.argv.slice(2);
const library = args.find((a) => !a.startsWith("--"));
if (!library) {
  console.error("Usage: node scripts/make-previews.mjs <library folder> [--json out.json]");
  process.exit(1);
}
const jsonOut = args.includes("--json") ? args[args.indexOf("--json") + 1] : "";

const out = {};
let bytes = 0;
for (const [slug, shots] of Object.entries(GALLERIES)) {
  const dir = path.join("public", "previews", slug);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  out[slug] = [];
  for (const [i, [file, caption]] of shots.entries()) {
    const src = path.join(library, slug, "docs", "screenshots", file);
    const meta = await sharp(src).metadata();
    const ratio = meta.height / meta.width;
    // Phone and popup shots, and very wide ones, are shown whole on a coloured tile; the rest fill
    // the 16:10 tile from the top, where pages keep their most important part.
    const whole = (ratio >= 1.55 && meta.width <= 1200) || ratio < 0.56;
    const n = String(i + 1).padStart(2, "0");
    const full = await sharp(src)
      .resize({ ...FULL, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(dir, `${n}.webp`));
    const thumb = await sharp(src)
      .resize(whole ? { width: THUMB.width, height: 640, fit: "inside", withoutEnlargement: true } : { ...THUMB, fit: "cover", position: "left top" })
      .webp({ quality: 78, effort: 6 })
      .toFile(path.join(dir, `${n}-sm.webp`));
    bytes += full.size + thumb.size;
    out[slug].push({
      src: `/previews/${slug}/${n}.webp`,
      thumb: `/previews/${slug}/${n}-sm.webp`,
      w: full.width,
      h: full.height,
      ...(whole ? { fit: "contain" } : {}),
      caption,
    });
  }
  console.log(`${slug}: ${shots.length} images`);
}

const ts = `// Written by scripts/make-previews.mjs: the screenshot galleries of the ready-made projects.
// New databases start with these (see db.ts); after that they're edited in Admin → Projects.
import type { GalleryImage } from "./types";

export const PREVIEWS: Record<string, GalleryImage[]> = ${JSON.stringify(out, null, 2)};
`;
await writeFile(path.join("src", "lib", "previews.ts"), ts);
if (jsonOut) await writeFile(jsonOut, JSON.stringify(out, null, 2));
console.log(`${Object.values(out).flat().length} images, ${(bytes / 1024 / 1024).toFixed(1)} MB in public/previews`);
