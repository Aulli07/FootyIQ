/* Legacy fixture data retired; retained as comments only.
import { PostType } from "@/features/posts/types/post";

export const AllPosts: PostType[] = [
  {
    id: "t-1",
    authorId: "u-1",
    type: "post",
    content: "Premier League title charge loading... 🚀⚽️",
    attachmentId: "pa-1",
    references: {
      players: ["Cristiano Ronaldo", "Lionel Messi"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-2"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-2",
    authorId: "u-3",
    type: "post",
    content: "Goals are like WiFi. You don’t see them, but you feel them.",
    attachmentId: null,
    references: {
      players: ["Erling Haaland", "Kylian Mbappe"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-3",
    authorId: "u-4",
    type: "post",
    content:
      "Man City still have the cleanest midfield rotations in Europe this month.",
    attachmentId: null,
    references: {
      players: ["Rodri", "Kevin De Bruyne"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-4",
    authorId: "u-2",
    type: "post",
    content:
      "Arsenal will compete deep, but squad depth in April is still their big test.",
    attachmentId: null,
    references: {
      players: ["Bukayo Saka", "Martin Odegaard"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-5",
    authorId: "u-3",
    type: "post",
    content:
      "Mbappe in transition is still unfair. Defenders are just guessing at this point.",
    attachmentId: "pa-2",
    references: {
      players: ["Kylian Mbappe", "Vinicius Junior"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-3"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-6",
    authorId: "u-2",
    type: "post",
    content:
      "Rice + Odegaard control is elite. They just need one more killer finisher.",
    attachmentId: null,
    references: {
      players: ["Declan Rice", "Martin Odegaard"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-7",
    authorId: "u-1",
    type: "post",
    content:
      "Who is your Ballon d'Or top 3 right now? Mine is wild this year 👀",
    attachmentId: null,
    references: {
      players: ["Jude Bellingham", "Kylian Mbappe"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-1"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-8",
    authorId: "u-5",
    type: "post",
    content:
      "Give Lautaro his flowers. Big games, big moments, every single week.",
    attachmentId: null,
    references: {
      players: ["Lautaro Martinez", "Victor Osimhen"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-9",
    authorId: "u-6",
    type: "post",
    content:
      "Young stars to watch: Doue, Yamal, and Endrick. Future is bright.",
    attachmentId: "pa-3",
    references: {
      players: ["Desire Doue", "Lamine Yamal"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-4"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-10",
    authorId: "u-4",
    type: "post",
    content:
      "If your winger can’t beat a man 1v1, your whole attack becomes predictable.",
    attachmentId: null,
    references: {
      players: ["Neymar Jr", "Lamine Yamal"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-11",
    authorId: "u-2",
    type: "post",
    content:
      "Set-pieces decide titles. Every top side should treat them like gold.",
    attachmentId: null,
    references: {
      players: ["Harry Kane", "Virgil van Dijk"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-5"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-12",
    authorId: "u-3",
    type: "post",
    content:
      "When Haaland gets one chance, defenders already know what time it is.",
    attachmentId: "pa-6",
    references: {
      players: ["Erling Haaland", "Kevin De Bruyne"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-13",
    authorId: "u-5",
    type: "post",
    content:
      "Bellingham’s late runs are genuinely unstoppable when Madrid switch tempo.",
    attachmentId: null,
    references: {
      players: ["Jude Bellingham", "Luka Modric"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-14",
    authorId: "u-6",
    type: "post",
    content:
      "Counter-attacking football is still the cleanest way to punish high lines.",
    attachmentId: "pa-7",
    references: {
      players: ["Kylian Mbappe", "Mohamed Salah"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-15",
    authorId: "u-4",
    type: "post",
    content:
      "Serie A tactical battles are underappreciated. Some of the best coaching there.",
    attachmentId: null,
    references: {
      players: ["Rafael Leao", "Lautaro Martinez"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-6"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-16",
    authorId: "u-3",
    type: "post",
    content:
      "Messi vision ages like fine wine. Decision speed still world class.",
    attachmentId: null,
    references: {
      players: ["Lionel Messi", "Angel Di Maria"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-17",
    authorId: "u-2",
    type: "post",
    content:
      "Press resistance is the new pace. Midfielders must survive chaos now.",
    attachmentId: "pa-8",
    references: {
      players: ["Pedri", "Bernardo Silva"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-18",
    authorId: "u-1",
    type: "post",
    content:
      "I still believe classic number 9s will dominate again in the next cycle.",
    attachmentId: "pa-9",
    references: {
      players: ["Harry Kane", "Victor Osimhen"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-19",
    authorId: "u-5",
    type: "post",
    content:
      "Defenders are struggling with inverted fullbacks every weekend now.",
    attachmentId: null,
    references: {
      players: ["Trent Alexander-Arnold", "Joao Cancelo"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-2"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-20",
    authorId: "u-6",
    type: "post",
    content:
      "My upset pick for UCL this season is still alive and I’m standing on it.",
    attachmentId: null,
    references: {
      players: ["Jamal Musiala", "Leroy Sane"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-21",
    authorId: "u-2",
    type: "post",
    content:
      "If your team can't defend rest-defense, transitions will kill you every weekend.",
    attachmentId: "pa-2",
    references: {
      players: ["Declan Rice", "Rodri"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-3"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-22",
    authorId: "u-3",
    type: "post",
    content:
      "Haaland is not just a finisher. His movement creates panic before the pass.",
    attachmentId: null,
    references: {
      players: ["Erling Haaland", "Phil Foden"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-23",
    authorId: "u-4",
    type: "post",
    content: "Yamal's confidence at this age is absurd. Big-stage mentality.",
    attachmentId: "pa-4",
    references: {
      players: ["Lamine Yamal", "Nico Williams"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-4"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-24",
    authorId: "u-5",
    type: "post",
    content:
      "People underrate hold-up play. It unlocks runners better than pure dribbling.",
    attachmentId: null,
    references: {
      players: ["Harry Kane", "Ollie Watkins"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-25",
    authorId: "u-6",
    type: "post",
    content:
      "This season's dark horse for UCL is still Atletico. Perfectly built for chaos.",
    attachmentId: null,
    references: {
      players: ["Antoine Griezmann", "Alvaro Morata"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-26",
    authorId: "u-2",
    type: "post",
    content:
      "Crossing accuracy is becoming a premium skill again with more compact blocks.",
    attachmentId: "pa-5",
    references: {
      players: ["Trent Alexander-Arnold", "Kieran Trippier"],
      clubs: [],
      comparisons: [],
    },
    tags: ["crossing"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-27",
    authorId: "u-3",
    type: "post",
    content:
      "Messi's body orientation before receiving still teaches football IQ in one frame.",
    attachmentId: null,
    references: {
      players: ["Lionel Messi", "Bernardo Silva"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-28",
    authorId: "u-4",
    type: "post",
    content:
      "Inter's compact shape out of possession deserves way more discussion.",
    attachmentId: null,
    references: {
      players: ["Lautaro Martinez", "Nicolo Barella"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-29",
    authorId: "u-5",
    type: "post",
    content:
      "Midfield duels decide tempo. Whoever wins second balls owns the match.",
    attachmentId: null,
    references: {
      players: ["Jude Bellingham", "Federico Valverde"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-30",
    authorId: "u-6",
    type: "post",
    content:
      "Counter-pressing only works if your backline is brave enough to hold high.",
    attachmentId: null,
    references: {
      players: ["Virgil van Dijk", "Ruben Dias"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-31",
    authorId: "u-2",
    type: "post",
    content:
      "Odegaard's scanning before touches is world-class and not talked about enough.",
    attachmentId: "pa-6",
    references: {
      players: ["Martin Odegaard", "Bruno Fernandes"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-32",
    authorId: "u-3",
    type: "post",
    content:
      "Mbappe in half-space with one defender to beat is basically a cheat code.",
    attachmentId: null,
    references: {
      players: ["Kylian Mbappe", "Achraf Hakimi"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-33",
    authorId: "u-4",
    type: "post",
    content:
      "Young midfielders should watch how Pedri controls rhythm under pressure.",
    attachmentId: null,
    references: {
      players: ["Pedri", "Gavi"],
      clubs: [],
      comparisons: [],
    },
    tags: ["control"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-34",
    authorId: "u-5",
    type: "post",
    content:
      "Bayern's chance creation is elite, but game control still swings too much.",
    attachmentId: "pa-5",
    references: {
      players: ["Jamal Musiala", "Leroy Sane"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-35",
    authorId: "u-6",
    type: "post",
    content:
      "Aerial duel numbers matter more now with teams weaponizing second phases.",
    attachmentId: null,
    references: {
      players: ["Victor Osimhen", "Dusan Vlahovic"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-36",
    authorId: "u-2",
    type: "post",
    content: "Set-piece coaching can shift an entire season's points outcome.",
    attachmentId: "pa-2",
    references: {
      players: ["James Ward-Prowse", "Kieran Trippier"],
      clubs: [],
      comparisons: [],
    },
    tags: ["u-5"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-37",
    authorId: "u-3",
    type: "post",
    content:
      "When strikers occupy both center-backs, midfield arrivals become deadly.",
    attachmentId: "pa-3",
    references: {
      players: ["Karim Benzema", "Jude Bellingham"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-38",
    authorId: "u-4",
    type: "post",
    content:
      "Defending in wide channels is the real stress test for modern fullbacks.",
    attachmentId: null,
    references: {
      players: ["Joao Cancelo", "Alphonso Davies"],
      clubs: [],
      comparisons: [],
    },
    tags: ["defending"],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-39",
    authorId: "u-5",
    type: "post",
    content:
      "Compactness between lines wins knock-out ties more than flashy possession.",
    attachmentId: null,
    references: {
      players: ["Rodri", "Toni Kroos"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
  {
    id: "t-40",
    authorId: "u-1",
    type: "post",
    content:
      "Do you prefer creators from central zones or from wide overloads?",
    attachmentId: null,
    references: {
      players: ["Kevin De Bruyne", "Martin Odegaard"],
      clubs: [],
      comparisons: [],
    },
    tags: [],
    createdAt: Date.now().toString(),
  },
];

*/