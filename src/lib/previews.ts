// Written by scripts/make-previews.mjs: the screenshot galleries of the ready-made projects.
// New databases start with these (see db.ts); after that they're edited in Admin → Projects.
import type { GalleryImage } from "./types";

export const PREVIEWS: Record<string, GalleryImage[]> = {
  "blockchain-certificate-verification": [
    {
      "src": "/previews/blockchain-certificate-verification/01.webp",
      "thumb": "/previews/blockchain-certificate-verification/01-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Anyone can check a certificate: scan its QR code, upload the PDF or type the ID"
    },
    {
      "src": "/previews/blockchain-certificate-verification/02.webp",
      "thumb": "/previews/blockchain-certificate-verification/02-sm.webp",
      "w": 1600,
      "h": 1875,
      "caption": "An edited copy caught: the changed CGPA is boxed beside the original"
    },
    {
      "src": "/previews/blockchain-certificate-verification/03.webp",
      "thumb": "/previews/blockchain-certificate-verification/03-sm.webp",
      "w": 1600,
      "h": 1131,
      "caption": "Every certificate carries a QR code that leads to its record on the blockchain"
    },
    {
      "src": "/previews/blockchain-certificate-verification/04.webp",
      "thumb": "/previews/blockchain-certificate-verification/04-sm.webp",
      "w": 1600,
      "h": 1475,
      "caption": "A revoked certificate shows the date and the college's reason"
    },
    {
      "src": "/previews/blockchain-certificate-verification/05.webp",
      "thumb": "/previews/blockchain-certificate-verification/05-sm.webp",
      "w": 983,
      "h": 2000,
      "fit": "contain",
      "caption": "Scan the QR code with any phone camera"
    },
    {
      "src": "/previews/blockchain-certificate-verification/06.webp",
      "thumb": "/previews/blockchain-certificate-verification/06-sm.webp",
      "w": 1600,
      "h": 1238,
      "caption": "The certificate office: issue a certificate with a live preview"
    },
    {
      "src": "/previews/blockchain-certificate-verification/07.webp",
      "thumb": "/previews/blockchain-certificate-verification/07-sm.webp",
      "w": 1600,
      "h": 1250,
      "caption": "Bulk issue a whole class from a CSV list: 50 certificates per transaction"
    }
  ],
  "chess-engine-minimax-web": [
    {
      "src": "/previews/chess-engine-minimax-web/01.webp",
      "thumb": "/previews/chess-engine-minimax-web/01-sm.webp",
      "w": 1600,
      "h": 1075,
      "caption": "The engine thinking at Master level: its score, search depth and best line"
    },
    {
      "src": "/previews/chess-engine-minimax-web/02.webp",
      "thumb": "/previews/chess-engine-minimax-web/02-sm.webp",
      "w": 1600,
      "h": 1075,
      "caption": "Ask for a hint and the engine draws its best move as an arrow"
    },
    {
      "src": "/previews/chess-engine-minimax-web/03.webp",
      "thumb": "/previews/chess-engine-minimax-web/03-sm.webp",
      "w": 1600,
      "h": 1075,
      "caption": "Pick up a piece and its legal moves light up"
    },
    {
      "src": "/previews/chess-engine-minimax-web/04.webp",
      "thumb": "/previews/chess-engine-minimax-web/04-sm.webp",
      "w": 1600,
      "h": 1075,
      "caption": "Checkmate, with the game ready to copy as PGN"
    },
    {
      "src": "/previews/chess-engine-minimax-web/05.webp",
      "thumb": "/previews/chess-engine-minimax-web/05-sm.webp",
      "w": 983,
      "h": 2000,
      "fit": "contain",
      "caption": "Plays just as well on a phone"
    },
    {
      "src": "/previews/chess-engine-minimax-web/06.webp",
      "thumb": "/previews/chess-engine-minimax-web/06-sm.webp",
      "w": 1600,
      "h": 1075,
      "caption": "The engine's JSON API, documented by FastAPI"
    }
  ],
  "chrome-extension-productivity": [
    {
      "src": "/previews/chrome-extension-productivity/01.webp",
      "thumb": "/previews/chrome-extension-productivity/01-sm.webp",
      "w": 680,
      "h": 1096,
      "fit": "contain",
      "caption": "The popup during a focus session: timer, blocked sites and today's progress"
    },
    {
      "src": "/previews/chrome-extension-productivity/02.webp",
      "thumb": "/previews/chrome-extension-productivity/02-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "A distracting site blocked mid-session, with the time left"
    },
    {
      "src": "/previews/chrome-extension-productivity/03.webp",
      "thumb": "/previews/chrome-extension-productivity/03-sm.webp",
      "w": 1600,
      "h": 1181,
      "caption": "Weekly stats: focus per day, the last 8 weeks and blocked visits"
    },
    {
      "src": "/previews/chrome-extension-productivity/04.webp",
      "thumb": "/previews/chrome-extension-productivity/04-sm.webp",
      "w": 1600,
      "h": 1366,
      "caption": "Settings: block list, focus schedules, Pomodoro timer and daily goal"
    },
    {
      "src": "/previews/chrome-extension-productivity/05.webp",
      "thumb": "/previews/chrome-extension-productivity/05-sm.webp",
      "w": 680,
      "h": 1096,
      "fit": "contain",
      "caption": "The popup in dark mode"
    }
  ],
  "credit-card-fraud-detection": [
    {
      "src": "/previews/credit-card-fraud-detection/01.webp",
      "thumb": "/previews/credit-card-fraud-detection/01-sm.webp",
      "w": 1600,
      "h": 1314,
      "caption": "Check any payment: the model flags it and shows which inputs pushed it towards fraud"
    },
    {
      "src": "/previews/credit-card-fraud-detection/02.webp",
      "thumb": "/previews/credit-card-fraud-detection/02-sm.webp",
      "w": 1600,
      "h": 1143,
      "caption": "Move the alert threshold and watch frauds caught, false alarms, precision and cost change"
    },
    {
      "src": "/previews/credit-card-fraud-detection/03.webp",
      "thumb": "/previews/credit-card-fraud-detection/03-sm.webp",
      "w": 1600,
      "h": 1496,
      "caption": "Nine models compared on unseen payments: three classifiers, each with no balancing, SMOTE or class weights"
    },
    {
      "src": "/previews/credit-card-fraud-detection/04.webp",
      "thumb": "/previews/credit-card-fraud-detection/04-sm.webp",
      "w": 1600,
      "h": 1314,
      "caption": "Honest about its limits: a fraud the model misses, and why it looked normal"
    },
    {
      "src": "/previews/credit-card-fraud-detection/05.webp",
      "thumb": "/previews/credit-card-fraud-detection/05-sm.webp",
      "w": 1600,
      "h": 1263,
      "caption": "Score a whole CSV file of payments and download the results"
    },
    {
      "src": "/previews/credit-card-fraud-detection/06.webp",
      "thumb": "/previews/credit-card-fraud-detection/06-sm.webp",
      "w": 1600,
      "h": 1184,
      "caption": "About the data: fraud is rare (0.17%), often tiny, and far more common at night"
    },
    {
      "src": "/previews/credit-card-fraud-detection/07.webp",
      "thumb": "/previews/credit-card-fraud-detection/07-sm.webp",
      "w": 1600,
      "h": 653,
      "fit": "contain",
      "caption": "The command line: describe the data, score a file and run the 139 tests"
    },
    {
      "src": "/previews/credit-card-fraud-detection/08.webp",
      "thumb": "/previews/credit-card-fraud-detection/08-sm.webp",
      "w": 1600,
      "h": 1644,
      "caption": "Works on a phone too"
    }
  ],
  "dao-voting-dapp": [
    {
      "src": "/previews/dao-voting-dapp/01.webp",
      "thumb": "/previews/dao-voting-dapp/01-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "Sabha, a club run as a DAO: members vote with tokens, and only a passed vote can spend its money or change its rules"
    },
    {
      "src": "/previews/dao-voting-dapp/02.webp",
      "thumb": "/previews/dao-voting-dapp/02-sm.webp",
      "w": 1600,
      "h": 1708,
      "caption": "An open proposal: the votes so far, the quorum, and whether it would pass if voting closed now"
    },
    {
      "src": "/previews/dao-voting-dapp/03.webp",
      "thumb": "/previews/dao-voting-dapp/03-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Vote For, Against or Abstain with the voting power you held when voting opened, and add a public reason"
    },
    {
      "src": "/previews/dao-voting-dapp/04.webp",
      "thumb": "/previews/dao-voting-dapp/04-sm.webp",
      "w": 1600,
      "h": 1461,
      "caption": "Write a proposal: why, and the actions it will carry out if it passes, with a preview before you send it"
    },
    {
      "src": "/previews/dao-voting-dapp/05.webp",
      "thumb": "/previews/dao-voting-dapp/05-sm.webp",
      "w": 1600,
      "h": 1616,
      "caption": "A passed proposal waits a day in the timelock; after that anyone can carry it out"
    },
    {
      "src": "/previews/dao-voting-dapp/06.webp",
      "thumb": "/previews/dao-voting-dapp/06-sm.webp",
      "w": 1600,
      "h": 1278,
      "caption": "The members: tokens, voting power, delegates, proposals made and votes cast"
    },
    {
      "src": "/previews/dao-voting-dapp/07.webp",
      "thumb": "/previews/dao-voting-dapp/07-sm.webp",
      "w": 1600,
      "h": 1515,
      "caption": "Lend your votes to another member and keep your tokens; take them back any time"
    },
    {
      "src": "/previews/dao-voting-dapp/08.webp",
      "thumb": "/previews/dao-voting-dapp/08-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "The treasury: money in and out, each payment linked to the proposal that made it"
    },
    {
      "src": "/previews/dao-voting-dapp/09.webp",
      "thumb": "/previews/dao-voting-dapp/09-sm.webp",
      "w": 1600,
      "h": 1959,
      "caption": "Results: every vote's turnout against the quorum, worked out from the blockchain with no server or database"
    },
    {
      "src": "/previews/dao-voting-dapp/10.webp",
      "thumb": "/previews/dao-voting-dapp/10-sm.webp",
      "w": 983,
      "h": 2000,
      "fit": "contain",
      "caption": "Made for phones too"
    }
  ],
  "distributed-key-value-store-raft": [
    {
      "src": "/previews/distributed-key-value-store-raft/01.webp",
      "thumb": "/previews/distributed-key-value-store-raft/01-sm.webp",
      "w": 1600,
      "h": 1178,
      "caption": "The lab dashboard: three Raft nodes, the leader in amber, a live workload"
    },
    {
      "src": "/previews/distributed-key-value-store-raft/02.webp",
      "thumb": "/previews/distributed-key-value-store-raft/02-sm.webp",
      "w": 1600,
      "h": 1178,
      "caption": "Kill the leader and watch the others elect a new one"
    },
    {
      "src": "/previews/distributed-key-value-store-raft/03.webp",
      "thumb": "/previews/distributed-key-value-store-raft/03-sm.webp",
      "w": 1600,
      "h": 1178,
      "caption": "Cut the leader off: the majority elects a new one and no write is lost"
    },
    {
      "src": "/previews/distributed-key-value-store-raft/04.webp",
      "thumb": "/previews/distributed-key-value-store-raft/04-sm.webp",
      "w": 1600,
      "h": 1125,
      "caption": "The command-line client: put, get, append and compare-and-swap"
    },
    {
      "src": "/previews/distributed-key-value-store-raft/05.webp",
      "thumb": "/previews/distributed-key-value-store-raft/05-sm.webp",
      "w": 1600,
      "h": 1262,
      "caption": "A 60-second chaos run, every answer checked for linearizability"
    },
    {
      "src": "/previews/distributed-key-value-store-raft/06.webp",
      "thumb": "/previews/distributed-key-value-store-raft/06-sm.webp",
      "w": 1600,
      "h": 1178,
      "caption": "The dashboard in dark mode"
    }
  ],
  "dsa-visualizer-sorting-graphs": [
    {
      "src": "/previews/dsa-visualizer-sorting-graphs/01.webp",
      "thumb": "/previews/dsa-visualizer-sorting-graphs/01-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Quick sort step by step, with the line of code it's running highlighted"
    },
    {
      "src": "/previews/dsa-visualizer-sorting-graphs/02.webp",
      "thumb": "/previews/dsa-visualizer-sorting-graphs/02-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Radix sort dealing the numbers into buckets"
    },
    {
      "src": "/previews/dsa-visualizer-sorting-graphs/03.webp",
      "thumb": "/previews/dsa-visualizer-sorting-graphs/03-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "A* search finding the shortest path through a maze"
    },
    {
      "src": "/previews/dsa-visualizer-sorting-graphs/04.webp",
      "thumb": "/previews/dsa-visualizer-sorting-graphs/04-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Deleting a node from a binary search tree"
    },
    {
      "src": "/previews/dsa-visualizer-sorting-graphs/05.webp",
      "thumb": "/previews/dsa-visualizer-sorting-graphs/05-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "A min-heap shown as a tree and as an array"
    },
    {
      "src": "/previews/dsa-visualizer-sorting-graphs/06.webp",
      "thumb": "/previews/dsa-visualizer-sorting-graphs/06-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Merge sort in the dark theme"
    }
  ],
  "ecommerce-product-recommendations": [
    {
      "src": "/previews/ecommerce-product-recommendations/01.webp",
      "thumb": "/previews/ecommerce-product-recommendations/01-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "Motif, a complete online shop: a new collection, what's popular right now and new arrivals"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/02.webp",
      "thumb": "/previews/ecommerce-product-recommendations/02-sm.webp",
      "w": 1600,
      "h": 1991,
      "caption": "A product page: Often bought together (all added to the cart in one click) and You may also like"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/03.webp",
      "thumb": "/previews/ecommerce-product-recommendations/03-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "A returning customer gets Recommended for you, each suggestion with its reason"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/04.webp",
      "thumb": "/previews/ecommerce-product-recommendations/04-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Test payments with test cards: this one asks the bank to confirm (3-D Secure), like a real card"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/05.webp",
      "thumb": "/previews/ecommerce-product-recommendations/05-sm.webp",
      "w": 1600,
      "h": 1515,
      "caption": "The staff dashboard: revenue per day, orders to pack and ship, best sellers and low stock"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/06.webp",
      "thumb": "/previews/ecommerce-product-recommendations/06-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "The recommender page: why each product and shopper gets their suggestions, and retraining in one click"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/07.webp",
      "thumb": "/previews/ecommerce-product-recommendations/07-sm.webp",
      "w": 1600,
      "h": 690,
      "fit": "contain",
      "caption": "Measured honestly: the hybrid recommender against seven other methods on the last 20 days"
    },
    {
      "src": "/previews/ecommerce-product-recommendations/08.webp",
      "thumb": "/previews/ecommerce-product-recommendations/08-sm.webp",
      "w": 1170,
      "h": 1992,
      "fit": "contain",
      "caption": "Made for phones too"
    }
  ],
  "hostel-management-system": [
    {
      "src": "/previews/hostel-management-system/01.webp",
      "thumb": "/previews/hostel-management-system/01-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "The warden's dashboard: beds, students, fees due, complaints and visitors"
    },
    {
      "src": "/previews/hostel-management-system/02.webp",
      "thumb": "/previews/hostel-management-system/02-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "Rooms with live bed occupancy"
    },
    {
      "src": "/previews/hostel-management-system/03.webp",
      "thumb": "/previews/hostel-management-system/03-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "Fees: bill a whole term at once and record payments"
    },
    {
      "src": "/previews/hostel-management-system/04.webp",
      "thumb": "/previews/hostel-management-system/04-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "A printable fee receipt"
    },
    {
      "src": "/previews/hostel-management-system/05.webp",
      "thumb": "/previews/hostel-management-system/05-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "Complaints: update the status and reply to the student"
    },
    {
      "src": "/previews/hostel-management-system/06.webp",
      "thumb": "/previews/hostel-management-system/06-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "The student's own portal: room, fees and complaints"
    }
  ],
  "library-management-system": [
    {
      "src": "/previews/library-management-system/01.webp",
      "thumb": "/previews/library-management-system/01-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "The librarian's dashboard: copies, loans, overdue books and fines"
    },
    {
      "src": "/previews/library-management-system/02.webp",
      "thumb": "/previews/library-management-system/02-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "The catalogue, with search and the copies on the shelf"
    },
    {
      "src": "/previews/library-management-system/03.webp",
      "thumb": "/previews/library-management-system/03-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "Issue a book by member ID and ISBN"
    },
    {
      "src": "/previews/library-management-system/04.webp",
      "thumb": "/previews/library-management-system/04-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "Overdue books, with the fine so far"
    },
    {
      "src": "/previews/library-management-system/05.webp",
      "thumb": "/previews/library-management-system/05-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "A member's loans, fines and borrowing history"
    },
    {
      "src": "/previews/library-management-system/06.webp",
      "thumb": "/previews/library-management-system/06-sm.webp",
      "w": 1280,
      "h": 720,
      "caption": "Reports, with an Excel download"
    }
  ],
  "mini-compiler-toy-language": [
    {
      "src": "/previews/mini-compiler-toy-language/01.webp",
      "thumb": "/previews/mini-compiler-toy-language/01-sm.webp",
      "w": 1600,
      "h": 938,
      "caption": "Running programs written in the new language"
    },
    {
      "src": "/previews/mini-compiler-toy-language/02.webp",
      "thumb": "/previews/mini-compiler-toy-language/02-sm.webp",
      "w": 1600,
      "h": 1130,
      "caption": "Clear compile errors, with hints, before the program runs"
    },
    {
      "src": "/previews/mini-compiler-toy-language/03.webp",
      "thumb": "/previews/mini-compiler-toy-language/03-sm.webp",
      "w": 1600,
      "h": 885,
      "fit": "contain",
      "caption": "Runtime errors with a call stack"
    },
    {
      "src": "/previews/mini-compiler-toy-language/04.webp",
      "thumb": "/previews/mini-compiler-toy-language/04-sm.webp",
      "w": 1600,
      "h": 1130,
      "caption": "The interactive REPL"
    },
    {
      "src": "/previews/mini-compiler-toy-language/05.webp",
      "thumb": "/previews/mini-compiler-toy-language/05-sm.webp",
      "w": 1600,
      "h": 1036,
      "caption": "The bytecode the compiler generates"
    },
    {
      "src": "/previews/mini-compiler-toy-language/06.webp",
      "thumb": "/previews/mini-compiler-toy-language/06-sm.webp",
      "w": 1600,
      "h": 1209,
      "caption": "The syntax tree, with the types the checker worked out"
    }
  ],
  "multiplayer-quiz-battle-game": [
    {
      "src": "/previews/multiplayer-quiz-battle-game/01.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/01-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Prashna, quiz battles in the browser: a quick 1 v 1 match against someone near your rating, or a room with friends"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/02.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/02-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Everyone gets the same question at the same moment; answer with a tap, a click or the keys 1 to 4"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/03.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/03-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "The reveal: the right answer and a short explanation, sent only once the question has closed"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/04.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/04-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "A private room for up to 8 players: share a code, a link or a QR code, add bots and choose the pack, questions and time"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/05.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/05-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Results: the podium, your points, right answers, best streak and average time"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/06.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/06-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Quick match looks for someone near your rating, and offers a bot when nobody is around"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/07.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/07-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "After a 1 v 1 match: the rating change, and a rematch if both players want one"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/08.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/08-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Leaderboards for this week, all time and the 1 v 1 rating"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/09.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/09-sm.webp",
      "w": 1600,
      "h": 1613,
      "caption": "The admin dashboard: who is playing now, games per day and the questions missed most often"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/10.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/10-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Import questions from a spreadsheet saved as CSV: every row is checked before anything is added"
    },
    {
      "src": "/previews/multiplayer-quiz-battle-game/11.webp",
      "thumb": "/previews/multiplayer-quiz-battle-game/11-sm.webp",
      "w": 983,
      "h": 2000,
      "fit": "contain",
      "caption": "Made for phones too"
    }
  ],
  "neural-network-digit-recognizer": [
    {
      "src": "/previews/neural-network-digit-recognizer/01.webp",
      "thumb": "/previews/neural-network-digit-recognizer/01-sm.webp",
      "w": 1600,
      "h": 1328,
      "caption": "Draw a digit and three networks read it as you draw"
    },
    {
      "src": "/previews/neural-network-digit-recognizer/02.webp",
      "thumb": "/previews/neural-network-digit-recognizer/02-sm.webp",
      "w": 1600,
      "h": 868,
      "fit": "contain",
      "caption": "Peek inside: the filters the CNN learned and what they see in your digit"
    },
    {
      "src": "/previews/neural-network-digit-recognizer/03.webp",
      "thumb": "/previews/neural-network-digit-recognizer/03-sm.webp",
      "w": 1600,
      "h": 1565,
      "caption": "Try real handwriting from the MNIST test set"
    },
    {
      "src": "/previews/neural-network-digit-recognizer/04.webp",
      "thumb": "/previews/neural-network-digit-recognizer/04-sm.webp",
      "w": 1600,
      "h": 1328,
      "caption": "Upload a photo of a digit written on paper"
    },
    {
      "src": "/previews/neural-network-digit-recognizer/05.webp",
      "thumb": "/previews/neural-network-digit-recognizer/05-sm.webp",
      "w": 1475,
      "h": 2000,
      "caption": "Dark mode, with the feature maps open"
    },
    {
      "src": "/previews/neural-network-digit-recognizer/06.webp",
      "thumb": "/previews/neural-network-digit-recognizer/06-sm.webp",
      "w": 1600,
      "h": 801,
      "fit": "contain",
      "caption": "The command line: predict, and a summary of the network"
    }
  ],
  "nft-marketplace-smart-contracts": [
    {
      "src": "/previews/nft-marketplace-smart-contracts/01.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/01-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "Chitra, an NFT art marketplace: artists sell their work and earn a royalty every time it's resold"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/02.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/02-sm.webp",
      "w": 1600,
      "h": 1896,
      "caption": "Every listing shows where the money goes: the seller's share, the artist's royalty and the marketplace fee"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/03.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/03-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Buying takes one transaction: the listing is checked, paid for, and the NFT is yours"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/04.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/04-sm.webp",
      "w": 1599,
      "h": 2000,
      "caption": "Resell what you own: the artist's royalty and the fee are worked out as you type the price"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/05.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/05-sm.webp",
      "w": 1600,
      "h": 1593,
      "caption": "Start a collection: your own NFT contract, with a royalty you choose that's fixed for good"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/06.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/06-sm.webp",
      "w": 1600,
      "h": 1583,
      "caption": "Mint a piece with its picture, story and traits, and put it up for sale in the same step"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/07.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/07-sm.webp",
      "w": 1600,
      "h": 1688,
      "caption": "Artist profiles: what they own, created and sold, and the royalties they've earned"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/08.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/08-sm.webp",
      "w": 1506,
      "h": 2000,
      "caption": "Every mint, listing, sale and transfer, read straight from the blockchain"
    },
    {
      "src": "/previews/nft-marketplace-smart-contracts/09.webp",
      "thumb": "/previews/nft-marketplace-smart-contracts/09-sm.webp",
      "w": 983,
      "h": 2000,
      "fit": "contain",
      "caption": "Made for phones too"
    }
  ],
  "password-manager-zero-knowledge": [
    {
      "src": "/previews/password-manager-zero-knowledge/01.webp",
      "thumb": "/previews/password-manager-zero-knowledge/01-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "The vault: every login is encrypted on your device"
    },
    {
      "src": "/previews/password-manager-zero-knowledge/02.webp",
      "thumb": "/previews/password-manager-zero-knowledge/02-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Vault health: breached, weak, reused and old passwords"
    },
    {
      "src": "/previews/password-manager-zero-knowledge/03.webp",
      "thumb": "/previews/password-manager-zero-knowledge/03-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "The breach check warns when a password has appeared in a data leak"
    },
    {
      "src": "/previews/password-manager-zero-knowledge/04.webp",
      "thumb": "/previews/password-manager-zero-knowledge/04-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "A generator for strong passwords and passphrases"
    },
    {
      "src": "/previews/password-manager-zero-knowledge/05.webp",
      "thumb": "/previews/password-manager-zero-knowledge/05-sm.webp",
      "w": 1600,
      "h": 688,
      "fit": "contain",
      "caption": "The browser extension fills in the login form"
    },
    {
      "src": "/previews/password-manager-zero-knowledge/06.webp",
      "thumb": "/previews/password-manager-zero-knowledge/06-sm.webp",
      "w": 1600,
      "h": 726,
      "fit": "contain",
      "caption": "What the server stores: only ciphertext it can't read"
    }
  ],
  "realtime-collaborative-whiteboard": [
    {
      "src": "/previews/realtime-collaborative-whiteboard/01.webp",
      "thumb": "/previews/realtime-collaborative-whiteboard/01-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Two people on one board, with each other's live cursors"
    },
    {
      "src": "/previews/realtime-collaborative-whiteboard/02.webp",
      "thumb": "/previews/realtime-collaborative-whiteboard/02-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Select anything and change its colour and style"
    },
    {
      "src": "/previews/realtime-collaborative-whiteboard/03.webp",
      "thumb": "/previews/realtime-collaborative-whiteboard/03-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Share an edit link or a view-only link"
    },
    {
      "src": "/previews/realtime-collaborative-whiteboard/04.webp",
      "thumb": "/previews/realtime-collaborative-whiteboard/04-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Keep drawing offline; changes are sent when you reconnect"
    },
    {
      "src": "/previews/realtime-collaborative-whiteboard/05.webp",
      "thumb": "/previews/realtime-collaborative-whiteboard/05-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "All your boards, with thumbnails"
    },
    {
      "src": "/previews/realtime-collaborative-whiteboard/06.webp",
      "thumb": "/previews/realtime-collaborative-whiteboard/06-sm.webp",
      "w": 1600,
      "h": 1100,
      "caption": "Export the board as a PNG"
    }
  ],
  "saas-starter-auth-subscriptions": [
    {
      "src": "/previews/saas-starter-auth-subscriptions/01.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/01-sm.webp",
      "w": 1600,
      "h": 1531,
      "caption": "Tasklane, a project board for small teams: sign up, make a team and invite people"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/02.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/02-sm.webp",
      "w": 1600,
      "h": 1268,
      "caption": "Each project is a board: add tasks with an assignee and a due date, then move them along to Done"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/03.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/03-sm.webp",
      "w": 1600,
      "h": 1413,
      "caption": "Three plans, paid monthly or yearly (two months free): Free, Pro and Business"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/04.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/04-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Upgrading to Pro: a built-in payment sandbox with test cards, or Stripe in test mode"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/05.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/05-sm.webp",
      "w": 1600,
      "h": 1000,
      "caption": "Plan limits at work: the Free plan's 3 projects are used up, so it asks to upgrade"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/06.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/06-sm.webp",
      "w": 1600,
      "h": 1294,
      "caption": "Invite people by email and choose their role: owner, admin or member"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/07.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/07-sm.webp",
      "w": 1600,
      "h": 1245,
      "caption": "The site admin's dashboard: monthly revenue, sign-ups, teams by plan and the latest payments"
    },
    {
      "src": "/previews/saas-starter-auth-subscriptions/08.webp",
      "thumb": "/previews/saas-starter-auth-subscriptions/08-sm.webp",
      "w": 983,
      "h": 2000,
      "fit": "contain",
      "caption": "Made for phones too: the same board on a small screen"
    }
  ],
  "sales-analytics-dashboard-streamlit": [
    {
      "src": "/previews/sales-analytics-dashboard-streamlit/01.webp",
      "thumb": "/previews/sales-analytics-dashboard-streamlit/01-sm.webp",
      "w": 1280,
      "h": 900,
      "caption": "Overview: revenue, orders and customers at a glance"
    },
    {
      "src": "/previews/sales-analytics-dashboard-streamlit/02.webp",
      "thumb": "/previews/sales-analytics-dashboard-streamlit/02-sm.webp",
      "w": 1280,
      "h": 900,
      "caption": "Revenue by month, region and category, with automatic insights"
    },
    {
      "src": "/previews/sales-analytics-dashboard-streamlit/03.webp",
      "thumb": "/previews/sales-analytics-dashboard-streamlit/03-sm.webp",
      "w": 1280,
      "h": 900,
      "caption": "Trends over time, by day, week or month"
    },
    {
      "src": "/previews/sales-analytics-dashboard-streamlit/04.webp",
      "thumb": "/previews/sales-analytics-dashboard-streamlit/04-sm.webp",
      "w": 1280,
      "h": 900,
      "caption": "Top customers and top products"
    },
    {
      "src": "/previews/sales-analytics-dashboard-streamlit/05.webp",
      "thumb": "/previews/sales-analytics-dashboard-streamlit/05-sm.webp",
      "w": 1280,
      "h": 900,
      "caption": "A Prophet forecast of the coming days, holidays included"
    },
    {
      "src": "/previews/sales-analytics-dashboard-streamlit/06.webp",
      "thumb": "/previews/sales-analytics-dashboard-streamlit/06-sm.webp",
      "w": 1280,
      "h": 900,
      "caption": "Exactly what the data cleaning fixed"
    }
  ],
  "sentiment-analysis-nlp": [
    {
      "src": "/previews/sentiment-analysis-nlp/01.webp",
      "thumb": "/previews/sentiment-analysis-nlp/01-sm.webp",
      "w": 1600,
      "h": 1458,
      "caption": "A positive review, with the words that pushed it there"
    },
    {
      "src": "/previews/sentiment-analysis-nlp/02.webp",
      "thumb": "/previews/sentiment-analysis-nlp/02-sm.webp",
      "w": 1600,
      "h": 1458,
      "caption": "A negative review: every word coloured by its pull"
    },
    {
      "src": "/previews/sentiment-analysis-nlp/03.webp",
      "thumb": "/previews/sentiment-analysis-nlp/03-sm.webp",
      "w": 1600,
      "h": 1458,
      "caption": "Batch mode: score a whole CSV of reviews at once"
    },
    {
      "src": "/previews/sentiment-analysis-nlp/04.webp",
      "thumb": "/previews/sentiment-analysis-nlp/04-sm.webp",
      "w": 1600,
      "h": 1458,
      "caption": "Handles mixed reviews like “not the best film ever, but genuinely funny”"
    },
    {
      "src": "/previews/sentiment-analysis-nlp/05.webp",
      "thumb": "/previews/sentiment-analysis-nlp/05-sm.webp",
      "w": 1600,
      "h": 1082,
      "caption": "The command line: accuracy, confusion matrix and predictions"
    }
  ],
  "web-vulnerability-scanner": [
    {
      "src": "/previews/web-vulnerability-scanner/01.webp",
      "thumb": "/previews/web-vulnerability-scanner/01-sm.webp",
      "w": 1600,
      "h": 1600,
      "caption": "The report: findings ranked by severity and mapped to the OWASP Top 10"
    },
    {
      "src": "/previews/web-vulnerability-scanner/02.webp",
      "thumb": "/previews/web-vulnerability-scanner/02-sm.webp",
      "w": 1600,
      "h": 1600,
      "caption": "Each finding shows where it was found and how to fix it"
    },
    {
      "src": "/previews/web-vulnerability-scanner/03.webp",
      "thumb": "/previews/web-vulnerability-scanner/03-sm.webp",
      "w": 1290,
      "h": 2000,
      "caption": "Scanning a practice site from the terminal"
    },
    {
      "src": "/previews/web-vulnerability-scanner/04.webp",
      "thumb": "/previews/web-vulnerability-scanner/04-sm.webp",
      "w": 1429,
      "h": 2000,
      "caption": "The report in dark mode"
    }
  ]
};
