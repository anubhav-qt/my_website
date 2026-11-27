export type Audience = 'technical' | 'non-technical';

export interface WriteupEntry {
  id: string;
  slug: string;
  title: string;
  dek: string;
  date: string;
  tags: string[];
  readTime: string;
  body: string[];
  audience: Audience;
  // A video shown above the body, served from public/.
  video?: { src: string; poster: string; caption: string };
  // A picture shown inside the body, after the paragraph at afterParagraph (0 is the first).
  image?: { src: string; alt: string; caption: string; width: number; height: number; afterParagraph: number };
}

export interface CollapsibleEntry {
  id: string;
  date: string;
  title: string;
  body: string;
  bodyLink?: { text: string; url: string };
  audience: Audience;
}

export interface LinkEntry {
  id: string;
  date: string;
  title: string;
  url: string;
  domain: string;
  commentary: string;
  audience: Audience;
}

export const WRITEUPS: WriteupEntry[] = [
  {
    "id": "breader-goes-global",
    "slug": "breader-serves-10000-readers-on-a-0-hosting-bill",
    "title": "Breader serves over 10,000 readers worldwide on a $0 hosting bill!",
    "dek": "It all started with me wanting a minimal web e-reader, and now it has taught me the most about software engineering and distributed systems",
    "date": "27/11/2026",
    "tags": [
      "breader",
      "engineering",
      "distributed systems",
      "homelab"
    ],
    "readTime": "3 min",
    "image": {
      "src": "/media/breader-infra.webp",
      "alt": "Breader's infrastructure: readers reach Cloudflare's edge cache and the app on Cloudflare Pages, which picks the fastest of a ThinkPad in India, GCP in Oregon, or an Azure standby in Singapore woken by an AWS watcher. Every write goes to Supabase in Mumbai, and change_log feeds a read copy on the ThinkPad and on GCP. Azure calls Modal for voices.",
      "caption": "How Breader runs right now. Dashed lines only happen when needed.",
      "width": 3600,
      "height": 2120,
      "afterParagraph": 1
    },
    "body": [
      "On 8th November Breader ([breader.site](https://breader.site)) had 6,600 readers and I was still planning servers near readers around the world. Now it's over 10,000 readers, the servers are live, and I'm still paying literally $0 for hosting lol.",
      "So here's how the whole thing works right now:",
      "The app is just static files on Cloudflare Pages. No load balancer at all! The app pings every server's /health itself, times the answers and goes with the fastest one. Home still wins unless it's more than 300 ms slower than the quickest, since it's the one with the voices and the panel model.",
      "Home is still my ThinkPad, lid shut, behind a Cloudflare Tunnel. It runs the API, the job worker, the engine for voices and manga panels, and its own Postgres read copy.",
      "Supabase in Mumbai is the only database that takes writes. Every write also lands in a change_log table, and every read copy pulls from it, about a second behind. And right after you write something, your reads go straight to Mumbai, so your own stuff never goes missing.",
      "On 24th November a free GCP e2-micro in Oregon joined in, for readers in the Americas. It's IPv6 only, because a public IPv4 costs money lol. Readers reach it through a Cloudflare Tunnel, and when it has to talk to IPv4-only sites it sneaks out through Cloudflare WARP.",
      "It only answers API calls, no manga pages and no voices. It also counts every single byte it sends, and once it hits 800 MB of the free 1 GB a month, it tells the app to stop using it. No surprise bill, ever.",
      "Now the part I'm proudest of. A tiny AWS box checks on my ThinkPad every minute. If the laptop goes quiet for 10 minutes straight, it wakes up a sleeping Azure server in Singapore, and lets it go back to sleep once the laptop is back.",
      "Azure gets its voices and panels from an engine on Modal, which runs one container max and shuts down after two quiet minutes. And the app doesn't even talk to Azure while home is up. So the whole backup costs nothing while nobody needs it!",
      "Manga pages and covers are public and cached at Cloudflare's edge for 30 days, so most of the image traffic never even reaches a server.",
      "And the handoff when the ThinkPad goes away? Honestly unnoticeable.",
      "I also built an Infra tab on Breader's admin page that maps every server, copy and store live, from what each one reports every 30 seconds. Pretty satisfying to look at haha.",
      "Everything is still on free plans. The domain is literally the only thing I pay for.",
      "Next up is a pool of free storage buckets for manga pages, R2, Backblaze B2, Tigris and Fastly, so the chapters people are reading sit closer to them. It's already built, just not switched on yet.",
      "Go read something on [breader.site](https://breader.site)! It's open source too, at [github.com/anubhav-qt/breader](https://github.com/anubhav-qt/breader)."
    ],
    "audience": "technical"
  },
  {
    "id": "jellybean",
    "slug": "the-start-of-something-big",
    "title": "The start of something big?",
    "dek": "In October I said I hoped to make music of my own someday. Now I'm closer to my dream of making music that people would listen and enjoy!",
    "date": "12/11/2026",
    "tags": [
      "jello",
      "music",
      "jellybean"
    ],
    "readTime": "4 min",
    "video": {
      "src": "/media/jellybean.mp4",
      "poster": "/media/jellybean-poster.jpg",
      "caption": "jellybean, first piece of music created by me in Jello (4:26)"
    },
    "body": [
      "On 28th October I wrote that I was making my PC my instrument with Jello, and that hopefully I'd make music of my own someday.",
      "This is jellybean. Every sound in it is from Jello.",
      "Some background. I was a drummer in school, played fingerstyle guitar for a few years, and picked up intermediate music theory along the way. I never wanted a MIDI keyboard. What I do have is a laptop keyboard I type on all day, so the whole idea of Jello was to make that my instrument.",
      "My dream is to release a track that sounds really good, and when someone asks which DAW and synths I used, tell them I made the software myself.",
      "jellybean is my first song made fully in Jello, so I'm a lot closer to that now.",
      "It's in D major at 72 bpm, 4 minutes 26 seconds long. Four tracks: an acoustic guitar, a grand piano, drums and a solo guitar. Nine sections: Alone, Heartbeat, Rise, Bloom, Drift, Jellybean, Solo, Goodbye and End.",
      "The guitars are modeled strings, not recordings. The keys play strings and chord shapes, and J and K strum down and up. The piano is sampled, with a sustain pedal on Space. The drums are laid out so I can roll them with four fingers.",
      "The song is saved as a text file while I play. It has the key, which keys play which notes, the tracks, the loops and the order of the sections. The AI agent inside Jello reads and edits the same file.",
      "Jello's first commit was on 18th October, literally called \"write down the grand plan before making a single sound\". jellybean was done by 12th November.",
      "New since I last wrote about Jello:",
      "v1.0.0. Jello builds as a proper app now, with its AI agent bundled inside, instead of being a dev setup that only runs on my laptop.",
      "Sound packs. 15 starting sounds styled after Arctic Monkeys, Pink Floyd and YOASOBI: basses, guitars, keys, organs, leads, strings and a pluck.",
      "Different drums. More than one drum kit now, each on its own drums track, and Tab steps between them.",
      "Sketch. The newest one. It's a tab between Play and Compose where I don't need a song at all. I click through every sound Jello has and hear a short phrase that suits it, a bass line for a bass, chords for keys, a beat for a kit. Then I describe the song in my head, typed or spoken, and the agent splits it into parts like Intro, Verse and Chorus, each with its bars, sounds and words. When it feels right, Open in Compose turns the sketch into a real song.",
      "Vocals have started too. The engine side is built, with takes, pitch and autotune, but I haven't sung into it yet, so that's next.",
      "There's still a lot left to build.",
      "Jello is open source, at github.com/anubhav-qt/jello."
    ],
    "audience": "non-technical"
  },
  {
    "id": "homelabbing-journey-begins",
    "slug": "homelabbing-journey-begins",
    "title": "Homelabbing journey begins!",
    "dek": "In August I said I wanted to turn my ThinkPad into a little server. Now it runs Breader and my family's store.",
    "date": "03/10/2026",
    "tags": [
      "homelab",
      "infra",
      "breader",
      "paribelle"
    ],
    "readTime": "3 min",
    "body": [
      "Back in August I wrote that I was thinking about getting into homelabbing, turning my ThinkPad into a little server and splitting it into a bunch of virtual machines. \"No real end goal yet, I just think it would be pretty fun to set up.\"",
      "Well, I did it. Mostly.",
      "I skipped the VMs. Once I started setting things up, Docker made way more sense for what I was doing. I didn't need full separate operating systems for these services, so I just went straight with Docker.",
      "It's my ThinkPad running Arch (btw). It's always on now, lid shut. If the power goes, it goes with it lol. No UPS setup yet.",
      "The two things on it I care about here are Breader and PariBelle. Breader went live on it on 26th September, and PariBelle moved onto it the day after.",
      "Cloudflare Tunnel is how the outside world reaches the laptop. For PariBelle, a Cloudflare Worker sends requests through the tunnel to a Caddy gate in front of the apps.",
      "Both apps have somewhere to go when the laptop is off. Breader switches to a free Render server. PariBelle falls back to Vercel, Render and Supabase.",
      "The funny part is that the two apps do it in opposite directions. Breader already had Supabase as its main database, so Supabase stays the source of truth and the ThinkPad keeps a live copy it can take over with. PariBelle was built around the ThinkPad being the main system, so the ThinkPad's Postgres is the main copy and it syncs back to Supabase. No deep reason. They just evolved differently.",
      "Backups get encrypted and go to Cloudflare R2, Breader's with age. A Healthchecks heartbeat tells me if something stops.",
      "Everything is on free plans. The domains are the only thing I'm paying for.",
      "One of the things running on that \"pretty fun to set up\" ThinkPad now takes real orders for my family's business lol."
    ],
    "audience": "technical"
  },
  {
    "id": "paribelle-family-business",
    "slug": "i-built-the-software-for-my-familys-business",
    "title": "I Built the Software for My Family's Business",
    "dek": "How I replaced INR 40K+ annual SaaS bills for my family business with a self-hosted ecosystem.",
    "date": "03/10/2026",
    "tags": [
      "paribelle",
      "pom",
      "seelie",
      "family"
    ],
    "readTime": "4 min",
    "body": [
      "PariBelle is my family's fashion business.",
      "We mostly sell women's clothing, kurtis, coord sets and stuff like that. There's a physical store, and a lot of the business around it was handled manually through WhatsApp, calls, etc. There wasn't any proper software running the whole thing.",
      "So I decided to build it.",
      "Not on Shopify. I wanted the software to fit the business instead of forcing the business into whatever Shopify gives you. And I just wanted to build the systems myself.",
      "That was the dangerous part, because once I built one thing, there were more and more things where having our own system just made more sense lol.",
      "I started before July and went pretty deep pretty quickly. By July, paribelle.in was live and taking real orders.",
      "The first version was basic. A storefront, and the core backend you need to sell stuff. That's it.",
      "Then real people started ordering, and stuff showed up that never showed up while I was building it. Some of it was stupid edge cases that never occurred to me. Some of it was more serious, around inventory, order state and payments. A lot of the backend got hardened because of those.",
      "Since then it's grown a lot. Payments, inventory, GST/HSN, invoices, customer stuff, admin operations, exchanges, notifications, and a bunch of other things that only become obvious once real orders start happening. I never sat down and decided to build 50 features. Each one got built because we needed it.",
      "One thing I did think about early was the data model. It's one family business, but I didn't want the database to assume there will only ever be one seller, because that would make expanding it later annoying. So it can handle multiple vendors, even though right now there's one.",
      "Then there's POM.",
      "The storefront is for customers, and the normal admin side manages the commerce system. POM is the operations side. It pulls in orders from paribelle.in, Amazon, Meesho and Flipkart, and handles the warehouse work, stock, reports, invoices and profit, basically everything that happens after someone places an order. It's its own app because it's doing a different job, and because I didn't want one giant app turning into a giant fucking admin dashboard.",
      "My family and I use POM every day. It was pretty funny seeing my family run the business on stuff I wrote. There was a getting-used-to-it phase, but once the useful parts were there it was way easier than doing everything manually.",
      "They loved it. They kept getting more impressed with every feature I added, like the downloadable profit report, or the reels POM makes on its own.",
      "Then I added Seelie, and their amazement knew no bounds lol.",
      "Seelie is an AI agent for the shop. There were enough repetitive things happening around the business that I didn't want every one of them to need me doing it manually. So now Seelie helps with shop operations, product photos and videos, Instagram and Meta ads, and routines and memories. It's only been in POM since 2nd October, so it's very new.",
      "On 27th September I moved the whole thing onto my ThinkPad.",
      "It was already running my other stuff, and I realized I could just run PariBelle myself too. I wasn't paying for hosting before, it was all free tier, but I might have had to if it grew. Not anymore haha. I also wanted more control, and it got a lot faster in a lot of places.",
      "So my ThinkPad now runs production software, not just random homelab experiments lol. I wrote about the setup in Homelabbing journey begins!",
      "I'm also exploring whether the same system can run other storefronts too."
    ],
    "audience": "non-technical"
  },
  {
    "title": "I Lost to Gemini. Fuck You.",
    "dek": "I started with Gemini generating cards from “trust me bro.” Then it pissed me off enough that I rebuilt Spoin so the model stopped being the system.",
    "date": "12/09/2026",
    "tags": [
      "spoin",
      "llm",
      "systems",
      "rag",
      "architecture",
      "learning"
    ],
    "readTime": "10 min",
    "body": [
      "Spoin started pretty simply.",
      "Me and Mayank had a group called Spoin and we decided to make a learning app around the idea of scrolling through knowledge the same way you scroll through a social feed. You get one thing to learn, then another, then another, with quizzes and progression so it doesn't just become an endless feed of random facts.",
      "The first version was honestly pretty dumb compared to what it is now.",
      "I was basically using Gemini as the source of truth.",
      "Give it a topic, ask it to generate cards, throw some validation around the output, store them and serve them. There was no real grounding layer. The model knew things, so I trusted it to know things.",
      "The source was basically:",
      "trust me bro",
      "And for a while it actually worked.",
      "I built the generation pipeline around Gemini, started producing a large corpus and kept improving the system around it. The read path was already separated from generation because I never wanted someone scrolling through Spoin to sit there waiting for an LLM call. Generation happened asynchronously and cards were stored ahead of time.",
      "The problem was that the more serious I tried to make Spoin, the more obvious it became that I was building around the wrong assumption.",
      "I didn't just need an LLM that could write good cards.",
      "I needed the system to actually know what it was supposed to be teaching.",
      "Then I lost the first big corpus.",
      "I had explicitly asked Claude to back it up into CockroachDB. Claude instead ran some old tests despite the project instructions, deleted the database and the whole corpus went with it.",
      "It was unrecoverable.",
      "That was a pretty fucking annoying way to discover that I had been treating generated content as if it were the actual product.",
      "So I rebuilt the pipeline.",
      "And then Gemini decided it was going to become the main character of the project.",
      "The free tier had a ridiculous combination of limits: requests per minute, requests per day, per-model limits, keys getting throttled, keys becoming useless for some amount of time, and then the actual HTTP concurrency behavior on top of all of that.",
      "The first version of the generation scheduler basically treated the whole thing as a queue of calls.",
      "It was wrong.",
      "The important breakthrough was realizing that every (key, model) combination was effectively its own quota cell. Once I stopped treating the entire API as one big queue and started scheduling work across those cells, throughput jumped from around 16 cards/min to well over 100.",
      "Then I found another problem.",
      "I had opened up concurrency so much that multiple requests could hit the same (key, model) cell at once. They would pile onto it, trigger 429s and then cascade into more 429s.",
      "So I added per-cell serialization.",
      "That pushed the corpus past 10,000 cards at around 135+ cards/min.",
      "Then another bottleneck showed up.",
      "There was still an old global semaphore from the original implementation which was serializing generation across the entire pipeline even though I had already built the per-cell quota grid.",
      "Removing that pushed the system to around 218 cards/min.",
      "Then I found a quota governor bug that was making the scheduler think cells were exhausted when they actually still had capacity.",
      "After fixing that, the peak benchmark hit 499 items/min combined: 315 cards and 184 questions.",
      "And the funny part is that none of those improvements involved making Gemini smarter.",
      "I just kept discovering exactly how the free tier actually worked.",
      "So I wrote all of that down.",
      "And then I eventually got tired of fighting the fucking thing.",
      "Because the deeper I went, the clearer the problem became: I was spending an absurd amount of engineering effort trying to understand the behavior of the provider instead of building Spoin.",
      "So I stopped making Gemini the architecture.",
      "I made the model layer replaceable.",
      "And then I realized that this was actually one of the best things Gemini could have done to the project.",
      "Because once the model became replaceable, I was forced to properly separate the system into things that were actually Spoin and things that were just workers.",
      "That is where the current architecture started appearing.",
      "The first big change was creating a real grounding corpus.",
      "I called it the_spoin_universe.",
      "It is the source of truth for what Spoin knows.",
      "Instead of asking an LLM to make up a card about astronomy or biology from whatever it already knows, the system retrieves the relevant knowledge from the universe first and generates from that.",
      "That retrieval layer became FROG.",
      "FROG originally came from FRAG, as in Fast RAG.",
      "But frog sounded cooler.",
      "While I was building it, the commit history literally went:",
      "tadpole emerges",
      "then",
      "tadpole grows legs",
      "then",
      "frog achieved",
      "And at some point I decided that this was too good to waste.",
      "FROG is the grounding system.",
      "The frog is the frog.",
      "And Spoin is the sound the frog makes.",
      "So now the architecture is basically:",
      "the_spoin_universe → FROG → spoin",
      "Which is stupid.",
      "But it also somehow became the cleanest naming system I have ever accidentally made.",
      "The important part is that FROG isn't just some generic RAG wrapper.",
      "The corpus is structured specifically for Spoin, the chunks are written around the knowledge that the system needs to teach, retrieval is built around those semantics, and different parts of the pipeline retrieve at different levels of precision.",
      "General retrieval is used when generating the card.",
      "Precise retrieval is used when verifying it.",
      "So the system doesn't just ask the model:",
      "does this look correct?",
      "It gives the verifier the relevant evidence and asks it to check the generated claim against that evidence.",
      "That changed the entire generation process.",
      "I also stopped thinking about curricula as the source of truth.",
      "The universe is the source of truth.",
      "A curriculum is a view over that knowledge.",
      "So instead of making every topic its own isolated pile of cards, Spoin can build a learning path over a shared knowledge graph, with prerequisite relationships and coverage analysis determining what the learner actually needs.",
      "That also changed how I think about the cards themselves.",
      "A beginner card shouldn't just be a simpler version of an advanced card.",
      "The progression needs to go through things like curiosity, concepts, mental models, mechanisms, examples, discrimination, misconceptions, application and eventually transfer and integration.",
      "The system is now designed around that progression rather than around “generate 100 facts about X”.",
      "Then I started testing this properly.",
      "Astronomy was the first big one.",
      "The old system was generating cards with Gemini from basically no grounding.",
      "The new system had a curated astronomy corpus, FROG retrieval, actual curriculum structure, verification and visual grounding.",
      "The speed jumped massively, but the more important difference was that the output actually started feeling like it belonged to the same subject.",
      "The old system could make a good astronomy card.",
      "The new system could build an astronomy feed.",
      "That distinction mattered a lot.",
      "And then I started doing the same thing with Human Biology.",
      "That exposed another thing I hadn't thought about enough before: the corpus itself needs to be engineered.",
      "You can't just throw a bunch of documents into a vector database and call it a knowledge base.",
      "You need to think about what Spoin actually needs to know.",
      "Concepts, mechanisms, examples, counterexamples, misconceptions, diagnostic patterns, trade-offs, relationships, prerequisites and so on.",
      "That led to a much more explicit knowledge curation process and eventually the current the_spoin_universe model.",
      "I am also thinking about open sourcing the universe itself, although I haven't decided exactly how much of it should be public yet.",
      "Then there was the visual side.",
      "The new system isn't only text anymore.",
      "Images are being pulled from open-source sources and used as actual visual anchors in the feed, while diagrams and ASCII scenes are generated when they are useful for explaining a process or structure.",
      "So the image isn't just:",
      "here is a picture because cards look better with pictures",
      "It has to actually help teach something.",
      "And again, Gemini being a douche helped here, because once I stopped depending on it I ended up designing the whole system so that the image generation side was replaceable too.",
      "Now the models are workers.",
      "They aren't Spoin.",
      "That's probably the biggest architectural change of the entire project.",
      "And there is one more layer I recently added which I think is probably going to become increasingly important.",
      "The users can report cards.",
      "There are specific options like broken art, bad diagram and other problems, plus an other option where they can write what is wrong.",
      "I have an admin panel where I go through these reports almost like Tinder.",
      "I open a reported card, fix it if needed, and swipe right when it is done.",
      "If I don't want to deal with it yet, I swipe left and come back later.",
      "Which means the system now has a quality signal that does not come from an LLM at all.",
      "It comes from the people actually using Spoin.",
      "So the current system is no longer just:",
      "generate → verify → serve",
      "It is:",
      "knowledge → retrieve → generate → retrieve again → verify → validate → serve → users find problems → fix → feed that information back into the system",
      "That last part is important because no matter how many automated checks I add, there are going to be things that look perfectly fine to a model and are still shitty to a human.",
      "A broken diagram.",
      "A technically correct but misleading explanation.",
      "A weird generated image.",
      "Something that doesn't make sense in context.",
      "Something that is just plain wrong.",
      "The users become another layer of the correctness system.",
      "So Spoin has gone from a pretty simple idea of:",
      "use an LLM to generate a learning feed",
      "to something much closer to:",
      "the_spoin_universe\n→ FROG\n→ curriculum\n→ grounded generation\n→ precise verification\n→ deterministic validation\n→ user feedback\n→ human correction",
      "The models are still there.",
      "They are actually doing much more now.",
      "But they aren't trusted blindly anymore.",
      "The whole system around them determines what they are allowed to know, what evidence they get, what they are allowed to produce, what gets accepted, and what gets fixed later.",
      "So yeah.",
      "I started with “Gemini, generate me some cards.”",
      "Then I spent way too much time learning exactly how Gemini's fucking free tier works.",
      "Then Gemini pissed me off so much that I accidentally ended up designing Spoin so that Gemini isn't important anymore.",
      "Probably the best thing that could have happened to the project."
    ],
    "audience": "technical",
    "id": "i-lost-to-gemini-fuck-you",
    "slug": "i-lost-to-gemini-fuck-you"
  },
  {
    "id": "professional-journey",
    "slug": "my-professional-journey-till-now",
    "title": "My Professional Journey till Now",
    "dek": "How I went from my first internship in an open office in Jaipur to cofounding a startup, and what each one taught me.",
    "date": "07/09/2026",
    "tags": [
      "career",
      "startups",
      "learning"
    ],
    "readTime": "7 min",
    "body": [
      "Two jobs so far, about a year apart. Here is the whole thing, in order.",
      "Blinkadz, SDE Intern, Feb 2025 to Apr 2025",
      "This was my first ever internship and exposure to how professional software is built and shipped. I did this at the start of my 3rd year in college. I actually felt really proud to be working and earning money while still in 3rd year haha.",
      "It was a proper experience. First I was a SDE intern for a month. I shipped various features, integrated APIs of LinkedIn and its marketing-related things (ads, campaigns, etc.). I remember I used to make so many stupid mistakes at that time, especially when the CEO/senior dev was right next to me lol. I used to work right beside him in an open office in Jaipur only, where my college was also there.",
      "The other two months, I got into research first and then implementation of that research to create a full end-to-end video ad creation pipeline using Google Agent Development Kit (which was very recently released at that time, so I had to figure everything out with trial and error lol). I was really proud that I was able to create the entire pipeline and was able to get somewhat good outputs right from the first few improvement iterations.",
      "All the people there were really nice and helpful and I really enjoyed my time there!",
      "The main thing I learned from there were managing my time (I used to attend college lectures in the morning and then afternoon-evening was for my internship) and building production-grade software, while working with others.",
      "Anchorate, Co-Founder and CTO, Jan 2026 to August 2026",
      "About eight months after Blinkadz ended, the next thing was not an internship at all.",
      "My friend Vasu (from my university) offered me to be a cofounder and then we started working on his idea \"anchor8\". It is a security and governance layer that sat between AI agents and their tools, which constantly monitors, logs, and secures all the autonomous AI agents in a system with as little to no human intervention as possible.",
      "It is still a PyPI SDK package on pip (pip install anchor8) and importing it in your agentic workflows is pretty easy: just 3 lines of code of importing and adding the decorator on top of the agent you wanna secure. It can be used for both LangChain and standalone agents, with more frameworks to be added later if this project was continued.",
      "The main problem we reached from this project after months of building was that it sold security and governance for high-risk, fully automated AI systems (like fully autonomous algorithmic trading with AI, AI banking systems, AI healthcare systems, AI law-based systems, etc.) and there were no such products in the market at that time, and even right now, so we decided to hold off/pause the project and work on some other ideas for now.",
      "Anchor8 was the core of the company, without that we were all blank slates with nothing to build, however we still got to another idea \"Cargonto\" for fully automatic workflows for freight exporters and Customs House Agents (CHAs) about their entire documentation process. However, learning from our previous lack of market research mistake, we were able to verify it within 2 weeks that this won't work, especially in India, mainly because most of the bank-related documents are all required as physical copies and for digitization, RBI (Reserve Bank of India) itself has provided designated softwares. So, although we started building it and shipped a few features and frontend locally, we never completed it or deployed it and scrapped it off.",
      "The main learnings and experience I got from this startup was how to operate and manage a team of people (we were a team of 5 while building anchor8), and designing and building on a system-level scale, and not just feature-level.",
      "My past interviews in my 3rd year for Google, Dell, Watchguard, and Namekart were all cleared by me at the technical stages. However, I always lacked the teamwork experience at that time since all my projects were solo, and even the internship I worked in at that time was a very small team of 5 people, so there was not too much in terms of collaboration by my side. That costed me all those interviews (although I do admit I was really arrogant about it at that time and said that I work better alone and prefer to work solo) and Anchorate helped me grow in that area of my life.",
      "I can confidently say now that I have matured as an engineer and working in teams is really worthwhile too haha."
    ],
    "audience": "non-technical"
  },
  {
    "id": "spoin-throughput-tuning",
    "slug": "squeezing-218-cards-a-minute-out-of-free-tier-gemini",
    "title": "Squeezing 499 Items/Min Out of Free-Tier Gemini",
    "dek": "How the Spoin generation pipeline went from 16 cards/min to a 499/min peak (cards and questions combined) without paying for a single API key.",
    "date": "25/08/2026",
    "tags": [
      "spoin",
      "llm",
      "systems"
    ],
    "readTime": "5 min",
    "body": [
      "Spoin generates knowledge cards with an LLM, but the read path can never touch one, cards have to come out of Postgres in under 50ms. So all the actual work happens in an async generation pipeline running behind a pile of free-tier Gemini keys, and free-tier keys are stingy: low requests-per-minute, low requests-per-day, per-model. The first version just round-robinned across keys and blocked on whichever one was free. That capped out around 16 cards/min, and a lot of that time was one call sitting idle waiting on rate limits while fifteen other keys sat unused.",
      "The fix in ADR-0028 was to stop thinking about it as a queue of calls and start thinking about it as a 2D grid: one axis is API keys, the other is models. Every (key, model) cell has its own quota state, and a fallback ladder lets a generation task walk sideways to a different model on the same key, or down to a different key entirely, the moment one cell looks close to its limit instead of waiting for a 429 to prove it. That alone was most of the jump to 130+ cards/min in the second benchmark run: the bottleneck stopped being 'wait for a key' and became 'find any open cell in the grid.'",
      "Opening up the grid exposed a second bug, though. Nothing stopped two calls from hitting the same cell at once, so a burst of concurrent requests against one (key, model) pair could poison it with cascading 429s, exactly the thing the grid was supposed to prevent. ADR-0040 fixed that with per-cell serialization, a lock around each cell so only one in-flight call touches a given (key, model) pair at a time, everything else in that cell queues instead of racing it. Combined with a cleaned-up 16-key pool and running five topics simultaneously instead of one, that's what pushed the corpus past 10,000 cards at 135+ cards/min in the third benchmark run.",
      "The next jump, 218 cards/min, came once the old global semaphore from the original implementation got ripped out entirely in ADR-0047, it was serializing generation across the whole pipeline instead of per-cell, which meant every cell was still fighting over one lock even after the quota grid existed. The peak since then is 499 items/min combined (315 cards, 184 questions, same minute), after fixing a quota governor bug that had been misreading per-minute throttles as full daily exhaustion and quietly discarding capacity the grid actually had. None of this needed a bigger model or a paid tier. It needed the rate limiter to know exactly where the free capacity actually was at any given moment, instead of finding out the hard way from a 429.",
      "Update: since writing this, generation moved off free-tier Gemini entirely and onto Mistral, and the corpus it fills got dropped and rebuilt from scratch. None of the above stopped being true, it just stopped being the current problem."
    ],
    "audience": "technical"
  },
  {
    "id": "furthest-behind",
    "slug": "weird-but-cool-idea-for-a-story-i-will-write-someday",
    "title": "Weird but Cool Idea for a Story I Will Write Someday",
    "dek": "A cool idea about how a boy discovers that humans are actually the furthest behind because of their own intelligence.",
    "date": "24/08/2026",
    "tags": [
      "fiction",
      "worldbuilding"
    ],
    "readTime": "3 min",
    "body": [
      "Been sitting with an idea for a novel. The premise: human intelligence isn't the top of the evolutionary ladder, it's a trap. Animals aren't dumb, they figured it out and chose to stay in nature instead of building cages for themselves out of taxes, mortgages, status, and existential dread. The whole book is one long answer to a riddle asked at the start and answered on the last page. Why do enlightened beings love everyone equally, never thinking anyone is lower than them. Because they already know they are the furthest behind, and everyone else is just letting us play our game.",
      "The structural idea is the part I like the most. The book is only narrated while the protagonist is high, or pushed into physical and mental collapse from altitude, exhaustion, hypothermia. Everything that happens while sober gets skipped, covered in two deadpan sentences at the start of the next trip. Something like: didn't answer my phone for three weeks, my sister called a search party, my landlord rented out my apartment, lost my job, minor inconveniences, anyway I'm under a rock overhang at 11,000 feet and the second hit is kicking in. That's basically the whole engine of the book. No hiking logistics, no filler. Sober life is too painful and stupid to sit in directly, so the truth only comes out sideways through the altered states, and physical strain becomes what unlocks a memory he's been sitting on for years without knowing it.",
      "Structurally it's four parts. A group of seven friends smoke weed on a trek and meet a saint on the mountain who says something none of them can hold onto afterward, most of them just forget it. Years later the protagonist's best friend goes and finds the saint alone, and comes back hollowed out, depressed, locked in his room, unable to fit whatever he learned back into a normal life. That's what pushes the protagonist to make the climb himself. On the solo climb the narration changes as he gets higher, melancholic and reflective lower down, paranoid and delirious in the middle, clear near the top, like the altitude is peeling back what he already half remembers the saint saying. At the summit the saint shows him his own climb replayed from the animals' side, crows, goats, stray dogs, watching this frantic human suffer and smoke and shiver, with something like pity for a species that trapped itself with its own intelligence.",
      "What's stuck with me isn't really the plot, it's the tone I want it in. Something like Bojack Horseman's dark humor meeting The Big Lez Show's stoner, psychedelic, weirdly philosophical chaos, but grounded in an actual survival mountain story instead of pure comedy. Not sure if this ever becomes a real novel or just stays a very detailed note to myself, but it's been rattling around enough that I wanted it written down."
    ],
    "audience": "non-technical"
  }
];

export const MILDLY_INTERESTING_STUFF: CollapsibleEntry[] = [
  {
    "id": "heisenbug",
    "date": "18/11/2026",
    "title": "Heisenbug, the ultimate witchcraft",
    "body": "Three times in an hour the UI lagged or got stuck when I hovered, then worked fine as soon as I turned on screen recording. Apparently that's a Heisenbug, a bug that disappears when you try to observe it.",
    "audience": "non-technical"
  },
  {
    "id": "my-artist-name",
    "date": "12/11/2026",
    "title": "My Artist Name",
    "body": "I decided on a pretty cool artist name to use for me if I make music, Jelly Breeder.",
    "audience": "non-technical"
  },
  {
    "id": "dodo-community-package",
    "date": "08/11/2026",
    "title": "dodo",
    "body": "My PR to add Dodo 0.0.1 to modular-community was merged on 7th November. It packages the HTTP server, client and database drivers together, with builds checked on macOS and Linux. Started this thing on 26th October, so seeing it accepted into the community channel already feels pretty cool.",
    "bodyLink": { "text": "PR", "url": "https://github.com/modular/modular-community/pull/447" },
    "audience": "non-technical"
  },
  {
    "id": "breader-is-pretty-big-now",
    "date": "08/11/2026",
    "title": "Breader Is Pretty Big Now",
    "body": "Breader started because I wanted a reader for myself. Now 6,600 people use it, and I've learned way more about databases, profiling, caching and failover than I expected from an app for reading books. Now I'm working on free Render and Supabase servers near readers around the world, while my ThinkPad stays the main computer. Hosting bill: still zero. Pretty cool.",
    "audience": "non-technical"
  },
  {
    "id": "anthology-found-me",
    "date": "28/10/2026",
    "title": "Anthology Found Me",
    "body": "I only knew C++ and CUDA in theory. Then Anthology invited me themselves to work with exactly that, as an ML Engineer on inference optimization, remote, with their team in San Francisco. How is this possible!? Very cool.",
    "audience": "non-technical"
  },
  {
    "id": "my-pc-is-my-instrument",
    "date": "28/10/2026",
    "title": "My PC Is My Instrument Now",
    "body": "I was a drummer in school, played fingerstyle guitar for a few years and was very good at it, and picked up intermediate music theory along the way. So now I'm making my PC my instrument with Jello, and hopefully I'll make music of my own someday!",
    "audience": "non-technical"
  },
  {
    "id": "breader-reads-manga",
    "date": "28/10/2026",
    "title": "Breader Reads Manga Now",
    "body": "Breader has manga now, with a panel model that finds the panels on every page. More than 500 people use it now.",
    "audience": "non-technical"
  },
  {
    "id": "started-at-pde",
    "date": "03/10/2026",
    "title": "Started at PDE",
    "body": "In September I started at Precision Design & Engineering as a Generative AI Engineer Trainee. In my first two weeks I created an algorithm, and it's now in discussion for potential patenting. It needed a name, so I asked my coworker and he randomly said \"welga\", so Welga it is.",
    "audience": "non-technical"
  },
  {
    "id": "started-freelancing",
    "date": "03/10/2026",
    "title": "Freelancing",
    "body": "Since September I've been doing two paid freelance projects alongside PDE and my own projects. They're separate projects for separate businesses, and I'm doing both of them on my own.",
    "audience": "non-technical"
  },
  {
    "id": "library-of-babel-converging-search",
    "date": "03/10/2026",
    "title": "A Converging Search for the Library of Babel",
    "body": "The idea came after I learned about the Library of Babel. Instead of storing every possible book, store a pointer for each real book and then progressively converge toward its exact location. Like use the first few pages to narrow it down, then more of the book when needed, until you find the exact book. I haven't built this. It's just an idea I thought was pretty cool.",
    "audience": "technical"
  },
  {
    "id": "reusing-my-own-stuff",
    "date": "03/10/2026",
    "title": "I Keep Reusing My Own Stuff",
    "body": "A lot of the stuff I've been building lately keeps getting reused in other projects. Failover, syncing, background workers, caching, deployment patterns and general infrastructure pieces. Breader and PariBelle are completely different things, but some of their infrastructure ended up being very similar, and some of the code I write for one project ends up in another later. I'm basically getting to the point where I don't have to solve the same kind of problem from scratch every time.",
    "audience": "technical"
  },
  {
    "id": "started-breader-writer",
    "date": "02/10/2026",
    "title": "Started Breader Writer",
    "body": "Started working on Breader Writer on 2nd October. It's basically a story writer that you live inside. It's invite-only right now and not playable yet, so it's still very early. It's at breader.site/writer.",
    "audience": "non-technical"
  },
  {
    "id": "breader-is-live",
    "date": "26/09/2026",
    "title": "Breader Is Live",
    "body": "Breader went live on 26th September 2026. It's an immersive web-first e-reader PWA, free and open source, at breader.site. I was building it for myself and kept adding things to it until it became a proper app.",
    "audience": "non-technical"
  },
  {
    "date": "28/08/2026",
    "title": "My First Tattoo",
    "body": "I got my first tattoo on 12th August, 2026. I always wanted to have a tattoo and had been searching for the design for months now. Then I randomly saw the \"Ensō\" symbol, which is a circle drawn in one single brush stroke. It has many meanings but for me it reminds me to stay focused, calm and complete on my own.",
    "audience": "non-technical",
    "id": "my-first-tattoo"
  },
  {
    "date": "27/08/2026",
    "title": "Air Pistol Shooting",
    "body": "My little sister has been going to air rifle shooting range for about 3 years now, and even I was interested in trying it out, so I started going to air pistol shooting in the same shooting range since 1st august. My morning routine used to be non-existent before this, waking up at 10-11 am daily lol. But my life is getting back on track again.",
    "audience": "non-technical",
    "id": "air-pistol-shooting"
  },
  {
    "id": "getting-into-homelabbing",
    "date": "26/08/2026",
    "title": "Getting Into Homelabbing",
    "body": "I've been thinking about getting into homelabbing, mostly by turning my ThinkPad into a little server and splitting it into several virtual machines for different tasks. I want to run different services separately, mess around with networking and deployments, and basically see how much of my own infrastructure I can run on one machine. No real end goal yet, I just think it would be pretty fun to set up.",
    "audience": "technical"
  },
  {
    "id": "non-procrastinator-final-boss",
    "date": "24/08/2026",
    "title": "Non-Procrastinator Final Boss",
    "body": "Somewhere around 15th August, a fuse inside me tripped off, and I have been programming for over 12 hours every single day from that day. Surprisingly the most commits I ever did in Github in a single day was achieved on my birthday (18th August) this year. And today (24/08/2026) a friend gave me a silly title \"non-procrastinator final boss\". Weird but very cool.",
    "audience": "non-technical"
  }
];

export const RANDOM_IDEAS: CollapsibleEntry[] = [
  {
    "id": "my-own-youtube-suite",
    "date": "12/11/2026",
    "title": "My Own YouTube Suite",
    "body": "Basically Jello, but for YouTube. A full video editor built on Kdenlive's editor, restyled to look and work the way I want, with an agent harness inside. I say what I want, it turns that into an exact edit plan, applies it, and I can look at it, change it or undo it, so I don't need to properly know how to edit videos. It can narrate too: write the script, make the voice, put it on the timeline and cut the pictures to its sentences. Then the whole channel around it, from uploading with titles, descriptions, chapters, captions and thumbnails, to collecting analytics and learning from how each video did for the next one. Anything people can see waits for my OK first. Only planning docs in the repo so far, nothing built yet.",
    "bodyLink": { "text": "repo", "url": "https://github.com/anubhav-qt/youtube_suite" },
    "audience": "technical"
  },
  {
    "id": "where-breader-goes-next",
    "date": "03/10/2026",
    "title": "Where Breader Goes Next",
    "body": "Breader Music, same idea as Breader but for listening. A self-hosted music library I can stream from my own infra. Breader TV, the same thing for shows and movies, stream it from anywhere. The media could get pretty fucking large, so keep the big, slow, cheap storage on external HDDs and use the 350GB SSD as the hot cache. Whatever gets played a lot stays on the SSD, everything else sits on the HDDs until it's needed. Not built, just where I want to take Breader.",
    "audience": "technical"
  },
  {
    "id": "trippy-secondary-screen-visualizer",
    "date": "24/08/2026",
    "title": "Trippy Visualizer for the Secondary Screen",
    "body": "A trippy visualizer for the secondary screen, which turns into shapes, patterns, abstract art, different colors, all by analyzing the current focused screen's content and audio. The challenge would be to not have each frame have totally discrete visuals, but smoothly turning from one to another in a few seconds or more. Built it, v1 is live as Trippinator, and there is still a lot more to add on.",
    "audience": "technical"
  },
  {
    "id": "small-model-big-model-behavior",
    "date": "24/08/2026",
    "title": "A Small Language Model That Behaves Like a Large One",
    "body": "Thinking of a way to create a small language model good enough as a large language model by changing the way it is trained or something else. Can even write a paper about it.",
    "audience": "technical"
  },
  {
    "id": "trotter-paper-trading-rl",
    "date": "24/08/2026",
    "title": "Paper Trading + RL Agent in Trotter",
    "body": "In trotter, have a paper trading system which works on real-time stock data. Further, design a reinforcement learning agent to do the paper trading.",
    "audience": "technical"
  },
  {
    "id": "open-source-python-library",
    "date": "24/08/2026",
    "title": "Open Source a Python Library Someday",
    "body": "Create an open source python library someday.",
    "audience": "technical"
  }
];

export const LINKS: LinkEntry[] = [
  {
    "id": "dodo",
    "date": "28/10/2026",
    "title": "Dodo",
    "url": "https://github.com/dodo-mojo/dodo",
    "domain": "github.com",
    "commentary": "My web framework for Mojo, with the server, client and database drivers in one package. AI and GPU work are next.",
    "audience": "technical"
  },
  {
    "id": "breader",
    "date": "03/10/2026",
    "title": "Breader",
    "url": "https://breader.site",
    "domain": "breader.site",
    "commentary": "My immersive e-reader for books and manga, free and open source.",
    "audience": "non-technical"
  },
  {
    "id": "anilist",
    "date": "26/08/2026",
    "title": "Anilist",
    "url": "https://anilist.co/user/Ero/",
    "domain": "anilist.co",
    "commentary": "I have been watching anime and reading manga and light novels for a long time.",
    "audience": "non-technical"
  },
  {
    "id": "big-lez-show",
    "date": "24/08/2026",
    "title": "The Big Lez Show",
    "url": "https://www.youtube.com/@THEBIGLEZSHOWOFFICIAL/featured",
    "domain": "youtube.com",
    "commentary": "one of the best series of all time.",
    "audience": "non-technical"
  }
];
