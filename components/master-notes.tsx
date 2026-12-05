const chapters = [
  { title: "SOLID & OOP", notes: [
    ["SRP", "One reason to change.", "একটি class-এর একটি নির্দিষ্ট দায়িত্ব। StudentRepository শুধু data save করবে।", "One job, one class"],
    ["OCP", "Open for extension, closed for modification.", "নতুন Payment class যোগ করো, পুরোনো payment logic বদলানোর প্রয়োজন নেই।", "Add, don't edit"],
    ["LSP", "A subtype preserves the base contract.", "Bird-এর fly() যদি বাধ্যতামূলক হয়, Penguin দিয়ে Bird replace করলে সমস্যা হবে।", "Replace without breaking"],
    ["ISP", "Clients should not depend on unused methods.", "Print, Scan ও Fax আলাদা interface বানাও।", "Small focused interfaces"],
    ["DIP", "High- and low-level modules depend on abstractions.", "PaymentService সরাসরি Bkash class-এর বদলে Payment interface ব্যবহার করবে।", "Interface, not concrete"],
    ["Cohesion / coupling", "Prefer high cohesion and low coupling.", "এক class-এর কাজগুলো সম্পর্কিত রাখো; অন্য class-এর ওপর নির্ভরতা কমাও।", "High inside, low outside"],
    ["OOP", "Encapsulation protects data; abstraction hides implementation; inheritance models is-a; polymorphism provides different behavior.", "Private field = encapsulation; interface কী করবে বলে; child extends parent; overriding-এ behavior বদলায়।", "Protect, hide, inherit, vary"]
  ]},
  { title: "Design Patterns", notes: [
    ["GoF categories", "5 creational + 7 structural + 11 behavioral = 23.", "Creational object তৈরি, Structural গঠন, Behavioral আচরণ নিয়ে কাজ করে।", "CSB = Create, Structure, Behave"],
    ["Singleton", "One instance with controlled access; Java DCL uses volatile and synchronized.", "LoggerManager-এর এক instance সবাই ব্যবহার করে। Private constructor সরাসরি new আটকায়।", "One, private, static; DCL = volatile + lock"],
    ["Factory Method", "Subclasses determine the concrete product.", "BkashFactory Bkash তৈরি করে; NagadFactory Nagad তৈরি করে।", "Factory chooses"],
    ["Builder", "Construct a complex object step by step.", "CPU, RAM, SSD configure করে build() দিয়ে Computer তৈরি করো।", "Build in steps"],
    ["Decorator", "Wrap an object to add responsibilities dynamically.", "Coffee 100 + Milk 20 + Chocolate 30 = 150। Original coffee class বদলায় না।", "Wrap and add"],
    ["Strategy", "Encapsulate interchangeable algorithms.", "একই shipping service Air, Sea বা Road algorithm ব্যবহার করে।", "Same goal, different ways"],
    ["Exam trap", "Factory Method is not the same as a simple static factory; Decorator is not Strategy.", "Factory object তৈরি করে, Builder ধাপে বানায়, Decorator extra যোগ করে, Strategy algorithm বদলায়।", "One → Create → Build → Add → Switch"]
  ]},
  { title: "UML Diagrams", notes: [
    ["UML", "Unified Modeling Language; maintained by OMG.", "Software-এর design বোঝাতে diagram ব্যবহৃত হয়, executable code নয়।", "Structure = photo; behavior = video"],
    ["Use Case", "Actors and system functions; include points to included behavior, extend points to base.", "Login বাধ্যতামূলক হলে include; optional coupon হলে extend। Actor stick figure, use case oval।", "WHO does WHAT; include required, extend extra"],
    ["Activity", "Workflow, decisions and concurrent flows.", "Start কালো dot; decision diamond; fork parallel flow ভাগ করে; join synchronize করে; bullseye শেষ।", "HOW; fork splits, join syncs"],
    ["Sequence", "Messages in time order from top to bottom.", "Lifeline participant বোঝায়; dashed arrow reply; alt if-else, opt optional, loop repeat।", "WHEN; time flows down"],
    ["Communication", "Participants, links and numbered messages.", "1: login(), 1.1: verify() — message numbering দিয়ে order বোঝায়।", "WHO talks to WHOM"],
    ["Class", "Name, attributes, operations and relationships.", "+ public, - private, # protected, ~ package; 0..* zero or more।", "NAM = Name, Attributes, Methods"],
    ["Relationships", "Association solid line; aggregation hollow diamond; composition filled diamond; generalization solid hollow triangle; realization dashed hollow triangle; dependency dashed open arrow.", "Diamond whole end-এ; generalization arrow parent-এর দিকে; realization interface-এর দিকে।", "Hollow shared, filled owned; solid extends, dashed implements"],
    ["Deployment", "Artifacts deployed on computational nodes.", "Browser, application server, database server এবং তাদের communication দেখায়।", "WHERE software runs"]
  ]},
  { title: "SDLC & Process Models", notes: [
    ["SDLC", "Plan, analyze, design, implement, test, deploy, maintain.", "ভাবি → লিখি → আঁকি → বানাই → যাচাই → ছাড়ি → সারাই।", "Plan to maintain"],
    ["Waterfall", "Primarily sequential phases; suitable for stable requirements.", "এক phase শেষে পরের phase; iterative waterfall-এ feedback দিয়ে পেছনে ফেরা যায়।", "Water flows down"],
    ["Incremental vs iterative", "Incremental adds functionality; iterative refines existing functionality.", "নতুন feature যোগ = incremental; আগের feature আরও ভালো = iterative।", "Add vs improve"],
    ["Spiral / prototyping / V-Model", "Spiral emphasizes risk, prototyping clarifies requirements, V-Model maps development to testing.", "Risk বেশি হলে spiral, requirement অস্পষ্ট হলে prototype, test traceability-তে V-Model।", "Risk, demo, test"]
  ]},
  { title: "Agile & Scrum", notes: [
    ["Agile", "People, working software, customer collaboration and responding to change are valued more.", "পরিবর্তন ও feedback গ্রহণ করা হয়; documentation-ও মূল্যবান।", "PWCA"],
    ["Scrum", "3 accountabilities, 5 events, 3 artifacts, 3 pillars.", "Product Owner value; Scrum Master effectiveness; Developers increment। Pillars transparency, inspection, adaptation।", "3533"],
    ["Events", "Sprint ≤ one month; Daily Scrum 15 minutes; Review inspects product; Retrospective improves effectiveness.", "Review product-এর জন্য; Retrospective কাজের পদ্ধতি উন্নত করে।", "Review product, retro process"]
  ]},
  { title: "SRS & Testing", notes: [
    ["SRS", "Software Requirements Specification; functional = what, non-functional = quality or constraints.", "Login functional; response 2 seconds performance requirement।", "WHAT vs HOW WELL"],
    ["Testing levels", "Unit → Integration → System → Acceptance.", "ছোট unit, একসঙ্গে module, পুরো system, user acceptance।", "UISA"],
    ["Verification / validation", "Verification checks specification; validation checks intended needs.", "ঠিকভাবে বানাচ্ছি কি না বনাম সঠিক জিনিস বানাচ্ছি কি না।", "Product right vs right product"],
    ["Black-box / white-box", "Black-box tests external behavior; white-box tests internal structure.", "Black = input-output; white = code branches ও paths।", "Outside vs inside"],
    ["Ethics / maintenance", "Protect confidentiality and intellectual property; corrective maintenance fixes defects.", "Bug ঠিক করা corrective; পরিবেশ বদল adaptive; উন্নতি perfective; ভবিষ্যৎ সমস্যা কমানো preventive।", "Fix, adapt, improve, prevent"]
  ]}
] as const;

export default function MasterNotes(){
  return <section id="key-notes" className="question" aria-labelledby="notes-title">
    <h2 id="notes-title">Key notes · গুরুত্বপূর্ণ বিষয়</h2>
    <p lang="bn">প্রথমে English keyword পড়ো, তারপর সহজ বাংলা উদাহরণ। নোট বন্ধ করে নিজের ভাষায় উত্তর বলো, এরপর MCQ practice করো।</p>
    <p className="summary">Active recall: learn → cover → recall → check. Repeat missed concepts after 10 minutes and the next day.</p>
    {chapters.map(chapter=><details className="study-chapter" key={chapter.title}><summary>{chapter.title} · {chapter.notes.length} key notes</summary>{chapter.notes.map(([title,english,bangla,memory])=><article className="study-note" key={title}><h3>{title}</h3><p>{english}</p><p lang="bn">{bangla}</p><p className="memory-cue"><strong>Memory:</strong> {memory}</p></article>)}</details>)}
    <p className="summary">References: <a href="https://www.omg.org/spec/UML/">OMG UML</a> · <a href="https://refactoring.guru/design-patterns/java">Java patterns</a> · <a href="https://scrumguides.org/scrum-guide.html">Scrum Guide</a> · <a href="https://agilemanifesto.org/">Agile Manifesto</a></p>
  </section>;
}
