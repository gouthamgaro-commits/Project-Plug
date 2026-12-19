/**
 * The ready-made projects' files: their PDF documents and how to run each one.
 *
 * A ready-made project's "Finished files" link points at its zip on the private downloads site,
 * https://<downloads site>/<secret token>/<slug>.zip. The PDFs sit next to the zip, in pdf/, so
 * their links are worked out from that link and no secret is ever written into this code.
 */

export type ProjectDoc = { file: string; label: string; about: string };

export const PROJECT_DOCS: ProjectDoc[] = [
  { file: "Setup-Guide.pdf", label: "Setup guide", about: "Install and run it, step by step, with fixes for common problems" },
  { file: "Project-Report.pdf", label: "Project report", about: "Requirements, design, diagrams, testing and results" },
  { file: "Presentation.pdf", label: "Slides", about: "The presentation for the project review" },
  { file: "Abstract.pdf", label: "Abstract", about: "The one-page summary" },
  { file: "Viva-Questions.pdf", label: "Viva questions", about: "Likely questions, with answers" },
];

export type DocLink = ProjectDoc & { href: string };

/** The folder on the downloads site that holds a project's zip, or "" if the link isn't one. */
export function filesFolder(filesUrl: string, slug: string): string {
  let u: URL;
  try {
    u = new URL(filesUrl);
  } catch {
    return "";
  }
  const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
  if (u.protocol !== "https:" && !(local && u.protocol === "http:")) return "";
  const parts = u.pathname.split("/");
  if (parts.length < 3 || parts[parts.length - 1] !== `${slug}.zip`) return "";
  return `${u.origin}${parts.slice(0, -1).join("/")}/`;
}

/** The project's PDFs, when its files link is a zip on the downloads site; otherwise none. */
export function docLinks(filesUrl: string, slug: string): DocLink[] {
  const folder = filesFolder(filesUrl, slug);
  return folder ? PROJECT_DOCS.map((d) => ({ ...d, href: `${folder}pdf/${d.file}` })) : [];
}

/** The private GitHub repository the projects are built in (only its owner can open it). */
export const LIBRARY_REPO = "gouthamgaro-commits/ProjectPlug-Library";

export const codeOnGitHub = (slug: string) => `https://github.com/${LIBRARY_REPO}/tree/main/${slug}`;

/** Opens GitHub's "create a codespace" page for the library: a computer in the browser. */
export const CODESPACES_URL = `https://codespaces.new/${LIBRARY_REPO}?quickstart=1`;

export type RunGuide = {
  /** What to install first. */
  needs: string;
  /** Steps done by hand, before any commands. */
  steps?: string[];
  /** Typed in a terminal opened in the project folder (macOS and Linux). */
  commands?: string[];
  /** The same on Windows, when it differs. */
  windows?: string[];
  /** What to open, and what should happen. */
  open: string;
  /** Demo accounts, if it has a sign-in. */
  signIn?: string;
  /**
   * Runs in GitHub Codespaces as it is: no Windows-only tools, no database to set up by hand, and
   * nothing that breaks when the page is opened at a codespace's own web address instead of localhost.
   */
  cloud: boolean;
  /** Something to know before running it in a codespace. */
  cloudNote?: string;
};

const VENV = ["python3 -m venv .venv", "source .venv/bin/activate", "pip install -r requirements.txt"];
const VENV_WINDOWS = ["py -m venv .venv", ".venv\\Scripts\\activate", "pip install -r requirements.txt"];

export const RUN_GUIDES: Record<string, RunGuide> = {
  "library-management-system": {
    needs: "Java 17 or newer, and MySQL 8 (the MySQL in XAMPP works)",
    steps: [
      "Start MySQL (in XAMPP: Start next to MySQL).",
      "Put your MySQL user name and password in src/main/resources/application.properties (XAMPP: root, with an empty password). The app makes its database and sample books on the first run.",
    ],
    commands: ["./mvnw spring-boot:run"],
    windows: ["mvnw.cmd spring-boot:run"],
    open: "Open http://localhost:8080 once it says Started LibraryApplication (the first run downloads libraries for a few minutes).",
    signIn: "librarian / library123",
    cloud: false,
  },
  "hostel-management-system": {
    needs: "XAMPP with PHP 8.1 or newer",
    steps: [
      "Copy the hostel-management-system folder into XAMPP's htdocs folder.",
      "Open the XAMPP Control Panel and start Apache and MySQL.",
      "Open http://localhost/phpmyadmin, choose Import and import database/schema.sql, then database/sample_data.sql.",
    ],
    open: "Open http://localhost/hostel-management-system/ in your browser.",
    signIn: "Warden: warden@hostel.local / warden123 · Student: aarav@hostel.local / student123",
    cloud: false,
  },
  "sales-analytics-dashboard-streamlit": {
    needs: "Python 3.11 to 3.15",
    commands: [...VENV, "streamlit run app.py"],
    windows: [...VENV_WINDOWS, "streamlit run app.py"],
    open: "The dashboard opens by itself at http://localhost:8501, with the sample sales data loaded.",
    cloud: true,
  },
  "chrome-extension-productivity": {
    needs: "Chrome 120 or newer (or Microsoft Edge)",
    steps: [
      "Open chrome://extensions and turn on Developer mode (top right).",
      "Click Load unpacked and choose the extension folder inside the project (the one with manifest.json in it).",
      "Click the puzzle-piece icon in the toolbar and pin Focus Mode.",
    ],
    open: "Click the Focus Mode icon in the toolbar to start a focus session.",
    cloud: false,
  },
  "distributed-key-value-store-raft": {
    needs: "Go 1.26 or newer",
    commands: ["go build -o raftkv ./cmd/raftkv", "./raftkv lab"],
    windows: ["go build -o raftkv.exe ./cmd/raftkv", ".\\raftkv.exe lab"],
    open: "Open http://127.0.0.1:8080 for the lab dashboard with a three-node cluster. In a second terminal, try ./raftkv put hello world and then ./raftkv get hello.",
    cloud: true,
  },
  "dsa-visualizer-sorting-graphs": {
    needs: "Node.js 22.22 or newer (24 or 26 recommended)",
    commands: ["npm install", "npm run dev"],
    open: "Open http://localhost:5173 in your browser.",
    cloud: false,
  },
  "mini-compiler-toy-language": {
    needs: "CMake 3.16 or newer and a C++17 compiler (Visual Studio, MinGW, GCC or Clang)",
    commands: ["cmake -S . -B build", "cmake --build build", "./build/minnow examples/hello.mn"],
    windows: ["cmake -S . -B build", "cmake --build build", "build\\Release\\minnow.exe examples\\hello.mn"],
    cloudNote: "If the codespace says cmake isn't found, run sudo apt-get update && sudo apt-get install -y cmake first.",
    open: "It prints Hello, world! Run ./build/minnow on its own for the interactive prompt; more programs to try are in the examples folder.",
    cloud: true,
  },
  "chess-engine-minimax-web": {
    needs: "Python 3.10 or newer",
    commands: [...VENV, "python run.py"],
    windows: [...VENV_WINDOWS, "python run.py"],
    open: "Open http://127.0.0.1:8000 and drag a white piece to play.",
    cloud: true,
  },
  "realtime-collaborative-whiteboard": {
    needs: "Node.js 22.18 or newer (Redis is optional)",
    commands: ["npm install", "npm run build", "npm start"],
    open: "Open http://localhost:3000, press New board, then open the board's link in a second window and draw in both.",
    cloud: false,
  },
  "password-manager-zero-knowledge": {
    needs: "Node.js 22.18 or newer (PostgreSQL is optional)",
    commands: ["npm install", "npm run build", "npm start"],
    open: "Open http://localhost:3000 and choose Create a vault.",
    cloud: false,
  },
  "web-vulnerability-scanner": {
    needs: "Python 3.10 or newer",
    commands: [
      ...VENV,
      "python -m buggybooks.app",
      "# then, in a second terminal (activate .venv there too):",
      "python -m vulnscan http://127.0.0.1:5000/ --yes --out report.html",
    ],
    windows: [
      ...VENV_WINDOWS,
      "python -m buggybooks.app",
      "# then, in a second terminal (activate .venv there too):",
      "python -m vulnscan http://127.0.0.1:5000/ --yes --out report.html",
    ],
    open: "Open report.html in a browser: every finding on the practice site, explained, with the fix.",
    cloud: true,
  },
  "ecommerce-product-recommendations": {
    needs: "Python 3.12 or newer (PostgreSQL is optional: it runs on SQLite with no setup)",
    commands: [
      ...VENV,
      "python manage.py migrate",
      "python manage.py seed_demo",
      "python manage.py runserver",
    ],
    windows: [
      ...VENV_WINDOWS,
      "python manage.py migrate",
      "python manage.py seed_demo",
      "python manage.py runserver",
    ],
    open: "Open http://127.0.0.1:8000 for the shop and http://127.0.0.1:8000/staff/ for the staff pages. Pay with the test card 4242 4242 4242 4242, any future date and any CVC.",
    signIn: "Staff: staff@motif.example / motif-staff · Customer: asha@motif.example / motif-shopper",
    cloud: true,
  },
  "credit-card-fraud-detection": {
    needs: "Python 3.11 or newer (3.10 works too)",
    commands: [...VENV, "streamlit run app.py"],
    windows: [...VENV_WINDOWS, "streamlit run app.py"],
    open: "The app opens by itself at http://localhost:8501, with the trained model and a sample of real payments loaded. The full 150 MB dataset is only needed to retrain: python -m fraud download.",
    cloud: true,
  },
  "sentiment-analysis-nlp": {
    needs: "Python 3.10 or newer",
    commands: [...VENV, "uvicorn sentiment.api:app --reload"],
    windows: [...VENV_WINDOWS, "uvicorn sentiment.api:app --reload"],
    open: "Open http://127.0.0.1:8000, type a review and press Analyse.",
    cloud: true,
  },
  "neural-network-digit-recognizer": {
    needs: "Python 3.10 or newer",
    commands: [...VENV, "python -m digitnet serve"],
    windows: [...VENV_WINDOWS, "python -m digitnet serve"],
    open: "Open http://127.0.0.1:8000 and draw a digit in the box.",
    cloud: true,
  },
  "blockchain-certificate-verification": {
    needs: "Node.js 22.18 or newer",
    commands: ["npm install", "npm run demo"],
    open: "Open http://localhost:5173 (where anyone checks a certificate) and http://localhost:5173/admin (the certificate office: pick a demo account). Certificates to try are in the demo-files folder.",
    cloud: false,
  },
  "nft-marketplace-smart-contracts": {
    needs: "Node.js 22.18 or newer (the test blockchain and the IPFS node come with it and run offline)",
    commands: ["npm install", "npm run demo"],
    open: "Open http://localhost:3000, click Connect and pick a demo account (no wallet needed). As the New visitor, buy Juice counter and list it for more; under Create, start a collection and mint a piece. Everything starts fresh each time the demo starts.",
    signIn: "Demo accounts, under Connect: New visitor · artists Meera Iyer, Arjun Rao and Tara Menon · collectors Kabir Shah and Ananya Gupta · Marketplace operator",
    cloud: false,
  },
  "dao-voting-dapp": {
    needs: "Node.js 22.18 or newer (the test blockchain comes with it and runs offline)",
    commands: ["npm install", "npm run demo"],
    open: "Open http://localhost:5173, click Sign in and pick a demo member (no wallet needed). As Sneha Kulkarni, break the tie on proposal #9; as Rahul Verma, make a new proposal. The demo clock under the menu moves time on by an hour, a day or three days to open and close votes: press +1 day and the keeper carries out proposal #8. Everything starts fresh each time the demo starts.",
    signIn: "Demo members, under Sign in: Priya Nair · Rahul Verma · Sneha Kulkarni · Imran Sheikh · Kavya Reddy · Dev Malhotra · Anjali Menon · Farhan Qureshi · New visitor (no tokens yet)",
    cloud: false,
  },
  "multiplayer-quiz-battle-game": {
    needs: "Node.js 22.18 or newer (the database runs inside the game: nothing else to install)",
    commands: ["npm install", "npm run demo"],
    open: "Open http://localhost:3000 and make a player. To play against yourself, open the game in a second window (or a private window), press Create a room in one and join with its code in the other; or press Find a match, then Play a bot instead. The admin panel is at http://localhost:3000/admin. Everything starts fresh each time the demo starts.",
    signIn: "Admin panel password: prashna-demo",
    cloud: false,
  },
  "saas-starter-auth-subscriptions": {
    needs: "Node.js 20.9 or newer, and PostgreSQL 16 (Docker Desktop starts one with a single command)",
    commands: [
      "npm install",
      "docker compose up -d",
      "cp .env.example .env",
      "# put a long random string in AUTH_SECRET in .env; this prints one:",
      "node -p \"require('crypto').randomBytes(32).toString('hex')\"",
      "npm run db:deploy",
      "npm run db:seed",
      "npm run dev",
    ],
    windows: [
      "npm install",
      "docker compose up -d",
      "copy .env.example .env",
      "# put a long random string in AUTH_SECRET in .env; this prints one:",
      "node -p \"require('crypto').randomBytes(32).toString('hex')\"",
      "npm run db:deploy",
      "npm run db:seed",
      "npm run dev",
    ],
    open: "Open http://localhost:3000. Emails (confirmation links, invitations) appear at http://localhost:3000/dev/outbox.",
    signIn: "Site admin: admin@tasklane.test · Team owner: maya@brightpath.test (password tasklane-demo for both)",
    cloud: false,
  },
};
