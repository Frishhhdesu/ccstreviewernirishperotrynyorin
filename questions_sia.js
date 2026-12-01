// System Architecture and Integration — 472 Unique Questions (Verified & Explained)
window.SIA_BANK = [
  {
    "id": 1,
    "domain": "Quiz 1729079",
    "title": "Question 001",
    "type": "single",
    "prompt": "In the generic maintenance process, what immediately follows the change request?",
    "choices": [
      "Implementation",
      "Impact analysis",
      "Release",
      "Regression testing"
    ],
    "answer": 1,
    "why": "Impact analysis immediately follows a change request to determine what components will be affected and what risks the change introduces before approval or implementation."
  },
  {
    "id": 2,
    "domain": "Quiz 1729079",
    "title": "Question 002",
    "type": "single",
    "prompt": "In an integrated system, impact analysis must extend to:",
    "choices": [
      "Only your own modules",
      "Systems you do not own that consume your published contract",
      "The hardware vendor",
      "The original requirements author"
    ],
    "answer": 1,
    "why": "In an integrated system, changes to a published contract affect external consumers you do not own, so impact analysis must extend across those boundaries."
  },
  {
    "id": 3,
    "domain": "Quiz 1729079",
    "title": "Question 003",
    "type": "single",
    "prompt": "A change to a published contract is effectively a change to:",
    "choices": [
      "Your internal documentation only",
      "Every consumer of that contract",
      "The deployment scripts only",
      "Nothing, if the version number is unchanged"
    ],
    "answer": 1,
    "why": "A published contract defines the expectations of all external callers, so modifying it effectively alters the interface for every consumer."
  },
  {
    "id": 4,
    "domain": "Quiz 1729079",
    "title": "Question 004",
    "type": "single",
    "prompt": "Regression testing confirms that:",
    "choices": [
      "The new feature works as specified",
      "Fixing one thing did not break another",
      "Performance targets are met",
      "Documentation is current"
    ],
    "answer": 1,
    "why": "Regression testing verifies that recent changes or bug fixes have not broken existing, previously working functionality."
  },
  {
    "id": 5,
    "domain": "Quiz 1729079",
    "title": "Question 005",
    "type": "single",
    "prompt": "Refactoring improves internal structure while:",
    "choices": [
      "Adding new features",
      "Preserving external behaviour",
      "Reducing test coverage",
      "Changing the published interface"
    ],
    "answer": 1,
    "why": "Refactoring improves internal code structure and readability without altering the system's observable external behaviour."
  },
  {
    "id": 6,
    "domain": "Quiz 1729079",
    "title": "Question 006",
    "type": "single",
    "prompt": "For a system with a long service life, maintenance typically consumes:",
    "choices": [
      "Less than a quarter of lifetime cost",
      "The majority of lifetime cost, often several times the build cost",
      "Exactly half the total",
      "A cost that cannot be estimated"
    ],
    "answer": 1,
    "why": "Long-lived software systems spend most of their lifecycle in operation and evolution, making maintenance consume the majority of total lifetime cost."
  },
  {
    "id": 7,
    "domain": "Quiz 1729079",
    "title": "Question 007",
    "type": "single",
    "prompt": "Re-engineering differs from refactoring in that it:",
    "choices": [
      "Never changes code",
      "Restructures or rewrites more substantially while preserving function",
      "Applies only to hardware",
      "Requires no testing"
    ],
    "answer": 1,
    "why": "Re-engineering involves substantial restructuring or rewriting of a system while preserving its essential functionality, whereas refactoring makes smaller internal improvements."
  },
  {
    "id": 8,
    "domain": "Quiz 1729079",
    "title": "Question 008",
    "type": "single",
    "prompt": "Using inheritance and interfaces in test code helps because:",
    "choices": [
      "It increases the number of tests",
      "Test suites survive refactoring of the code under test",
      "It removes the need for assertions",
      "It improves runtime performance"
    ],
    "answer": 1,
    "why": "Coding tests against interfaces and inheritance hierarchies decouples tests from internal implementation details, allowing test suites to survive refactoring."
  },
  {
    "id": 9,
    "domain": "Quiz 1729079",
    "title": "Question 009",
    "type": "single",
    "prompt": "Cloud deployment makes adaptive maintenance continuous because:",
    "choices": [
      "Providers never change their services",
      "Provider services deprecate on the provider's schedule, not yours",
      "Cloud systems have no dependencies",
      "It is automated by the provider"
    ],
    "answer": 1,
    "why": "Cloud providers deprecate and update underlying services on their own schedules, forcing consuming systems to perform continuous adaptive maintenance."
  },
  {
    "id": 10,
    "domain": "Quiz 1729079",
    "title": "Question 010",
    "type": "single",
    "prompt": "Adapting a generic commercial product to a specific context is:",
    "choices": [
      "System reuse",
      "Application reuse",
      "Component reuse",
      "Function reuse"
    ],
    "answer": 1,
    "why": "Application reuse adapts an existing generic commercial or off-the-shelf application to meet a specific organisation's requirements."
  },
  {
    "id": 11,
    "domain": "Quiz 1729079",
    "title": "Question 011",
    "type": "single",
    "prompt": "Incorporating an independently deployable unit with a published interface is:",
    "choices": [
      "System reuse",
      "Application reuse",
      "Component reuse",
      "Abstraction-level reuse"
    ],
    "answer": 2,
    "why": "Component reuse incorporates self-contained, independently deployable units through their published interfaces."
  },
  {
    "id": 12,
    "domain": "Quiz 1729079",
    "title": "Question 012",
    "type": "single",
    "prompt": "Reusing an architectural style as knowledge rather than code is reuse at which level?",
    "choices": [
      "Abstraction level",
      "Object level",
      "Component level",
      "System level"
    ],
    "answer": 0,
    "why": "Reusing design patterns or architectural styles applies abstract structural knowledge rather than concrete code or binaries."
  },
  {
    "id": 13,
    "domain": "Quiz 1729079",
    "title": "Question 013",
    "type": "single",
    "prompt": "Which is a genuine benefit of reuse?",
    "choices": [
      "It removes the need for testing",
      "Increased dependability, since the code has been exercised in production",
      "It eliminates maintenance cost",
      "It guarantees better performance"
    ],
    "answer": 1,
    "why": "Reusable software that has already been exercised in production has uncovered and fixed real-world defects, increasing overall dependability."
  },
  {
    "id": 14,
    "domain": "Quiz 1729079",
    "title": "Question 014",
    "type": "single",
    "prompt": "Which is a genuine problem of reuse?",
    "choices": [
      "Reduced development time",
      "Increased maintenance cost when the component cannot be changed",
      "Standards compliance built in",
      "Reduced process risk"
    ],
    "answer": 1,
    "why": "When a reused component cannot be modified (e.g., third-party or closed-source), workarounds and adapter layers increase long-term maintenance costs."
  },
  {
    "id": 15,
    "domain": "Quiz 1729079",
    "title": "Question 015",
    "type": "single",
    "prompt": "Building for reuse typically begins to pay back:",
    "choices": [
      "Immediately, on first use",
      "From about the second or third consumer",
      "Only after ten consumers",
      "Never; reuse is always a net cost"
    ],
    "answer": 1,
    "why": "Generalising, documenting, and supporting a reusable asset adds upfront cost that typically only pays back from the second or third consumer onward."
  },
  {
    "id": 16,
    "domain": "Quiz 1729079",
    "title": "Question 016",
    "type": "single",
    "prompt": "A reusable component costs more to build than a single-use one because of:",
    "choices": [
      "Longer compilation",
      "Generalisation, documentation, versioning, and a support commitment",
      "Mandatory certification",
      "Additional hardware"
    ],
    "answer": 1,
    "why": "Making a component reusable requires extra effort for generalisation, consumer-ready documentation, explicit versioning, and ongoing support."
  },
  {
    "id": 17,
    "domain": "Quiz 1729079",
    "title": "Question 017",
    "type": "single",
    "prompt": "Below the payback threshold, generalisation is best described as:",
    "choices": [
      "Sound preventive design",
      "A cost with no return",
      "A requirement of component-based development",
      "A form of refactoring"
    ],
    "answer": 1,
    "why": "Generalising a component that is never reused beyond its first consumer incurs extra upfront engineering cost with no return."
  },
  {
    "id": 18,
    "domain": "Quiz 1729079",
    "title": "Question 018",
    "type": "single",
    "prompt": "The engineering question about reuse is never \"can this be reused\" but:",
    "choices": [
      "\"Who will own it?\"",
      "\"Does the expected reuse justify the generalisation cost and the coupling it creates?\"",
      "\"Which language should it use?\"",
      "\"How many lines will it save?\""
    ],
    "answer": 1,
    "why": "Effective reuse weighs whether the expected number of consumers justifies the upfront generalisation cost and the resulting coupling between consumers."
  },
  {
    "id": 19,
    "domain": "Quiz 1729079",
    "title": "Question 019",
    "type": "single",
    "prompt": "A component's PROVIDES interface defines:",
    "choices": [
      "The services it offers to others",
      "What it needs from its environment",
      "Its internal data structures",
      "Its deployment target"
    ],
    "answer": 0,
    "why": "A component's PROVIDES interface specifies the operations and services it exposes for other components to call."
  },
  {
    "id": 20,
    "domain": "Quiz 1729079",
    "title": "Question 020",
    "type": "single",
    "prompt": "Domain engineering differs from application engineering in that domain engineering:",
    "choices": [
      "Builds the reusable core, while application engineering builds a product from it",
      "Builds a single product, while application engineering builds the core",
      "Applies only to embedded systems",
      "Is performed by the customer"
    ],
    "answer": 0,
    "why": "Domain engineering builds the shared core assets for a product family, while application engineering configures and extends those assets into specific products."
  },
  {
    "id": 21,
    "domain": "Quiz 1729079",
    "title": "Question 021",
    "type": "single",
    "prompt": "Product line engineering is justified only where:",
    "choices": [
      "The team is large enough",
      "A genuine product family exists to amortise the up-front investment",
      "The organisation uses agile methods",
      "The products share a language"
    ],
    "answer": 1,
    "why": "Product line engineering requires significant upfront investment in a shared platform, which is only justified when a genuine family of related products exists."
  },
  {
    "id": 22,
    "domain": "Quiz 1729079",
    "title": "Question 022",
    "type": "single",
    "prompt": "Services make reuse a concern at:",
    "choices": [
      "Compile time",
      "Build time",
      "Run time, since consumers bind to a running service",
      "Design time only"
    ],
    "answer": 2,
    "why": "Service-based reuse binds consumers to a live running service at run time rather than linking code at compile or build time."
  },
  {
    "id": 23,
    "domain": "Quiz 1729079",
    "title": "Question 023",
    "type": "single",
    "prompt": "Which pattern wraps an existing component with the wrong interface?",
    "choices": [
      "Adapter",
      "Strategy",
      "Template Method",
      "Composite"
    ],
    "answer": 0,
    "why": "The Adapter pattern wraps an existing component to translate its incompatible interface into the interface expected by clients."
  },
  {
    "id": 24,
    "domain": "Quiz 1729079",
    "title": "Question 024",
    "type": "single",
    "prompt": "Which pattern supports interchangeable algorithms behind one interface?",
    "choices": [
      "Strategy",
      "Facade",
      "Composite",
      "Template Method"
    ],
    "answer": 0,
    "why": "The Strategy pattern defines a family of interchangeable algorithms behind a common interface so they can be swapped without changing callers."
  },
  {
    "id": 25,
    "domain": "Quiz 1729079",
    "title": "Question 025",
    "type": "single",
    "prompt": "Corrective maintenance is the largest of the four maintenance categories.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Perfective maintenance (adding and improving capabilities) typically consumes the largest share of maintenance effort, not corrective maintenance."
  },
  {
    "id": 26,
    "domain": "Quiz 1729079",
    "title": "Question 026",
    "type": "single",
    "prompt": "Refactoring changes external behaviour to improve internal structure.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Refactoring specifically preserves external behaviour while improving internal code structure."
  },
  {
    "id": 27,
    "domain": "Quiz 1729079",
    "title": "Question 027",
    "type": "single",
    "prompt": "In an integrated system, impact analysis stops at your own system boundary.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: In an integrated system, impact analysis must extend beyond your own boundary to external systems that consume your published contract."
  },
  {
    "id": 28,
    "domain": "Quiz 1729079",
    "title": "Question 028",
    "type": "single",
    "prompt": "Program comprehension is typically the largest single cost in maintenance.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Engineers spend the largest portion of maintenance time reading and understanding existing code before making safe changes."
  },
  {
    "id": 29,
    "domain": "Quiz 1729079",
    "title": "Question 029",
    "type": "single",
    "prompt": "A tangled adapter is refactored before a fifth partner is added. This is:",
    "choices": [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    "answer": 3,
    "why": "Refactoring a tangled adapter ahead of adding a fifth partner is preventive maintenance, as it reduces future complexity and change cost."
  },
  {
    "id": 30,
    "domain": "Quiz 1729079",
    "title": "Question 030",
    "type": "single",
    "prompt": "Reuse creates coupling: every consumer becomes exposed to your release schedule and defects.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Sharing a component couples consumers to the provider's release schedule, versioning policy, and any defects introduced."
  },
  {
    "id": 31,
    "domain": "Quiz 1729079",
    "title": "Question 031",
    "type": "single",
    "prompt": "A component that works correctly is automatically reusable.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Working code is not automatically reusable; reusability also requires a clean published interface, no hidden call-site coupling, versioning, and documentation."
  },
  {
    "id": 32,
    "domain": "Quiz 1729079",
    "title": "Question 032",
    "type": "multi",
    "prompt": "Which are the four types of software maintenance?",
    "chooseCount": 4,
    "choices": [
      "Corrective",
      "Adaptive",
      "Perfective",
      "Preventive",
      "Contractual"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "The four standard categories of software maintenance are corrective (fixing defects), adaptive (environment changes), perfective (enhancements), and preventive (reducing future cost)."
  },
  {
    "id": 33,
    "domain": "Quiz 1729079",
    "title": "Question 033",
    "type": "multi",
    "prompt": "Which are stages of the generic maintenance process?",
    "chooseCount": 4,
    "choices": [
      "The change request is raised and recorded",
      "Impact analysis establishes what must change and what it risks",
      "A change control board accepts, defers, or rejects",
      "The change is implemented, tested, and documented",
      "The original requirements are discarded"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "The generic maintenance process flows from raising a change request, through impact analysis and change control board decision, to implementation, testing, and documentation."
  },
  {
    "id": 34,
    "domain": "Quiz 1729079",
    "title": "Question 034",
    "type": "single",
    "prompt": "Which maintenance type typically consumes the largest share of effort?",
    "choices": [
      "Corrective",
      "Adaptive",
      "Perfective",
      "Preventive"
    ],
    "answer": 2,
    "why": "Perfective maintenance—enhancing functionality and performance—typically consumes the largest share of total maintenance effort."
  },
  {
    "id": 35,
    "domain": "Quiz 1729079",
    "title": "Question 035",
    "type": "multi",
    "prompt": "Which organisational factors make a system expensive to maintain?",
    "chooseCount": 3,
    "choices": [
      "Original developers gone with knowledge lost",
      "No named owner for a component",
      "Documentation never updated after delivery",
      "A funded maintenance budget"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Maintenance becomes expensive organisationally when original developers leave without knowledge transfer, components lack named owners, and documentation is stale."
  },
  {
    "id": 36,
    "domain": "Quiz 1729079",
    "title": "Question 036",
    "type": "multi",
    "prompt": "Which are problems of software reuse?",
    "chooseCount": 4,
    "choices": [
      "Increased maintenance cost when the component cannot be changed",
      "The not-invented-here syndrome",
      "Cost of finding, understanding, and adapting components",
      "Dependency on someone else's roadmap and defect backlog",
      "Loss of the ability to test the system"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Reuse introduces problems such as not-invented-here resistance, effort to find and adapt components, reliance on external roadmaps, and higher maintenance cost if components are unmodifiable."
  },
  {
    "id": 37,
    "domain": "Quiz 1729079",
    "title": "Question 037",
    "type": "multi",
    "prompt": "Which design patterns support reusability?",
    "chooseCount": 4,
    "choices": [
      "Strategy",
      "Template Method",
      "Adapter",
      "Facade",
      "Singleton"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Strategy, Template Method, Adapter, and Facade promote reusability by decoupling algorithms, varying steps, adapting interfaces, and simplifying subsystems."
  },
  {
    "id": 38,
    "domain": "Quiz 1729079",
    "title": "Question 038",
    "type": "multi",
    "prompt": "Which are micro-refactorings that keep a component reusable?",
    "chooseCount": 4,
    "choices": [
      "Extract method",
      "Remove duplication",
      "Name for intent",
      "Narrow the interface",
      "Widen the interface to anticipate future needs"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Extracting methods, removing duplication, naming for intent, and narrowing interfaces keep components focused, clear, and easy to reuse."
  },
  {
    "id": 39,
    "domain": "Quiz 1729079",
    "title": "Question 039",
    "type": "single",
    "prompt": "Which is most commonly underfunded?",
    "choices": [
      "Corrective",
      "Adaptive",
      "Perfective",
      "Preventive"
    ],
    "answer": 3,
    "why": "Preventive maintenance is most commonly underfunded because it delivers no immediate visible features, even though it lowers future maintenance costs."
  },
  {
    "id": 40,
    "domain": "Quiz 1729079",
    "title": "Question 040",
    "type": "multi",
    "prompt": "Which are true about maintenance in cloud and agile environments?",
    "chooseCount": 3,
    "choices": [
      "Infrastructure patching shifts to the provider",
      "Adaptive maintenance becomes continuous",
      "Technical debt can be made visible as backlog items",
      "A separate maintenance budget is guaranteed by the approach"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "In cloud and agile environments, providers handle infrastructure patching, APIs evolve continuously, and technical debt can be tracked in the backlog—though a separate budget is not guaranteed."
  },
  {
    "id": 41,
    "domain": "Quiz 1729079",
    "title": "Question 041",
    "type": "single",
    "prompt": "Software maintenance is the modification of a product after delivery to:",
    "choices": [
      "Add developers to the team",
      "Correct faults, improve performance, or adapt it to a changed environment",
      "Increase the licence fee",
      "Recover development cost"
    ],
    "answer": 1,
    "why": "Software maintenance encompasses all post-delivery modifications made to fix faults, improve performance or features, or adapt to changing environments."
  },
  {
    "id": 42,
    "domain": "Quiz 1729079",
    "title": "Question 042",
    "type": "single",
    "prompt": "Integrated change control means no change reaches production without:",
    "choices": [
      "Finance approval",
      "Passing every gate: request, impact analysis, approval, implementation, release",
      "A full system rewrite",
      "Twelve months' notice"
    ],
    "answer": 1,
    "why": "Integrated change control ensures every production change passes through formal request, impact analysis, approval, implementation, and release gates."
  },
  {
    "id": 43,
    "domain": "Quiz 1729079",
    "title": "Question 043",
    "type": "single",
    "prompt": "Reverse engineering is used to:",
    "choices": [
      "Rewrite a system in a new language",
      "Recover design information from an existing implementation",
      "Predict future requirements",
      "Estimate project cost"
    ],
    "answer": 1,
    "why": "Reverse engineering analyses an existing implementation to recover its underlying design, architecture, and behaviour."
  },
  {
    "id": 44,
    "domain": "Quiz 1729079",
    "title": "Question 044",
    "type": "single",
    "prompt": "Under cloud deployment, infrastructure patching shifts to the provider but which remains yours?",
    "choices": [
      "Physical server replacement",
      "Configuration of the services you consume",
      "Data centre power management",
      "Hypervisor upgrades"
    ],
    "answer": 1,
    "why": "While cloud providers patch underlying infrastructure, customers remain responsible for securely and correctly configuring the cloud services they consume."
  },
  {
    "id": 45,
    "domain": "Quiz 1729079",
    "title": "Question 045",
    "type": "single",
    "prompt": "The \"not-invented-here\" syndrome refers to:",
    "choices": [
      "A defect in externally sourced components",
      "Organisational resistance to using software the team did not write",
      "A licensing restriction",
      "A form of technical debt"
    ],
    "answer": 1,
    "why": "Not-invented-here syndrome is an organisational bias against adopting external or pre-existing software in favour of building everything in-house."
  },
  {
    "id": 46,
    "domain": "Quiz 1729079",
    "title": "Question 046",
    "type": "single",
    "prompt": "A partner deprecates TLS 1.2 and you must move to 1.3. This is:",
    "choices": [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    "answer": 1,
    "why": "Upgrading from TLS 1.2 to TLS 1.3 due to a partner's deprecation is adaptive maintenance, as it responds to a change in the external operating environment."
  },
  {
    "id": 47,
    "domain": "Quiz 1729079",
    "title": "Question 047",
    "type": "single",
    "prompt": "With service-based reuse, a defect fix reaches:",
    "choices": [
      "Only consumers who rebuild",
      "Every consumer at once, and so does a newly introduced defect",
      "No consumers until they upgrade",
      "Only the provider's own systems"
    ],
    "answer": 1,
    "why": "Because consumers bind to a live shared service at run time, both bug fixes and newly introduced regressions reach every consumer simultaneously."
  },
  {
    "id": 48,
    "domain": "Quiz 1729079",
    "title": "Question 048",
    "type": "single",
    "prompt": "The trade-off between library reuse and service reuse is that:",
    "choices": [
      "Library reuse is always cheaper",
      "Library reuse gives consumers control of version; service reuse gives the provider control",
      "Service reuse removes all coupling",
      "Library reuse eliminates version drift"
    ],
    "answer": 1,
    "why": "Libraries let consumers control when to upgrade versions, whereas services give the provider control over the live deployment."
  },
  {
    "id": 49,
    "domain": "Quiz 1729079",
    "title": "Question 049",
    "type": "single",
    "prompt": "Which pattern makes a fixed process with variable steps reusable?",
    "choices": [
      "Adapter",
      "Facade",
      "Template Method",
      "Observer"
    ],
    "answer": 2,
    "why": "The Template Method pattern defines a fixed algorithm skeleton in a base class while allowing subclasses to override variable steps."
  },
  {
    "id": 50,
    "domain": "Quiz 1729079",
    "title": "Question 050",
    "type": "single",
    "prompt": "Which pattern provides a simplified entry point over several legacy calls?",
    "choices": [
      "Adapter",
      "Strategy",
      "Facade",
      "Observer"
    ],
    "answer": 2,
    "why": "The Facade pattern exposes a simplified, unified interface over a complex set of underlying or legacy calls."
  },
  {
    "id": 51,
    "domain": "Quiz 1729079",
    "title": "Question 051",
    "type": "single",
    "prompt": "Which micro-refactoring most directly improves reusability?",
    "choices": [
      "Increasing method length to reduce call overhead",
      "Removing hidden dependencies on globals and the original call site",
      "Adding more configuration options",
      "Combining unrelated responsibilities"
    ],
    "answer": 1,
    "why": "Removing hidden dependencies on globals and the original call site makes a component self-contained and safe to invoke from new contexts."
  },
  {
    "id": 52,
    "domain": "Quiz 1729079",
    "title": "Question 052",
    "type": "single",
    "prompt": "AI-generated code is a poor finished reusable component because it is:",
    "choices": [
      "Written in the wrong language",
      "Written for the immediate call site, with implicit coupling and no versioning stance",
      "Always syntactically invalid",
      "Impossible to test"
    ],
    "answer": 1,
    "why": "AI-generated snippets are typically tailored to a single immediate call site and lack interface isolation, versioning, and explicit dependency boundaries."
  },
  {
    "id": 53,
    "domain": "Quiz 1729079",
    "title": "Question 053",
    "type": "single",
    "prompt": "Under cloud deployment, configuration remains the customer's responsibility.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Even in managed cloud environments, misconfiguring services remains the customer's responsibility."
  },
  {
    "id": 54,
    "domain": "Quiz 1729824",
    "title": "Question 054",
    "type": "single",
    "prompt": "Service-based reuse allows each consumer to pin an older version indefinitely.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: In service-based reuse, all consumers call the live deployed service unless the provider explicitly maintains multiple parallel versions."
  },
  {
    "id": 55,
    "domain": "Quiz 1729079",
    "title": "Question 055",
    "type": "single",
    "prompt": "Product line engineering requires a genuine family of related products to be worthwhile.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Product line engineering only pays off when there is a genuine family of related products sharing a common core."
  },
  {
    "id": 56,
    "domain": "Quiz 1729079",
    "title": "Question 056",
    "type": "multi",
    "prompt": "Which are maintenance techniques?",
    "chooseCount": 4,
    "choices": [
      "Program comprehension",
      "Refactoring",
      "Reverse engineering",
      "Impact analysis",
      "Requirements elicitation"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Program comprehension, refactoring, reverse engineering, and impact analysis are core techniques used during software maintenance."
  },
  {
    "id": 57,
    "domain": "Quiz 1729079",
    "title": "Question 057",
    "type": "multi",
    "prompt": "Which technical factors make a system expensive to maintain?",
    "chooseCount": 4,
    "choices": [
      "High coupling",
      "Low cohesion",
      "Weak or absent test coverage",
      "Undocumented assumptions and magic values",
      "Consistent naming conventions"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "High coupling, low cohesion, weak test coverage, and undocumented assumptions or magic values make code fragile and costly to change."
  },
  {
    "id": 58,
    "domain": "Quiz 1729079",
    "title": "Question 058",
    "type": "multi",
    "prompt": "Which are levels at which software can be reused?",
    "chooseCount": 4,
    "choices": [
      "System reuse",
      "Application reuse",
      "Component reuse",
      "Object and function reuse",
      "Contractual reuse"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Software reuse occurs at multiple levels of granularity: entire systems, applications, components, and individual objects or functions."
  },
  {
    "id": 59,
    "domain": "Quiz 1729079",
    "title": "Question 059",
    "type": "multi",
    "prompt": "Which are benefits of software reuse?",
    "chooseCount": 4,
    "choices": [
      "Reduced development cost and time to market",
      "Increased dependability from production-exercised code",
      "Reduced process risk",
      "Standards compliance built in",
      "Elimination of all maintenance cost"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Reuse reduces development time and process risk, leverages production-tested code for higher dependability, and can embed standards compliance."
  },
  {
    "id": 60,
    "domain": "Quiz 1729079",
    "title": "Question 060",
    "type": "multi",
    "prompt": "What must a reusable component have beyond working code?",
    "chooseCount": 4,
    "choices": [
      "A published interface separated from implementation",
      "No implicit dependency on its original call site",
      "A stated versioning position",
      "Documentation usable without reading the source",
      "A dedicated deployment environment"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Beyond working code, a reusable component needs a separated published interface, no hidden call-site dependencies, a versioning stance, and consumer-ready documentation."
  },
  {
    "id": 61,
    "domain": "Quiz 1729079",
    "title": "Question 061",
    "type": "single",
    "prompt": "Impact analysis asks:",
    "choices": [
      "How many developers are available",
      "What else depends on the thing about to change",
      "What the change will cost the customer",
      "Which language the change should use"
    ],
    "answer": 1,
    "why": "Impact analysis identifies all modules, contracts, and external systems that depend on the element being changed."
  },
  {
    "id": 62,
    "domain": "Quiz 1729079",
    "title": "Question 062",
    "type": "single",
    "prompt": "Which technical factor most increases maintenance cost?",
    "choices": [
      "Extensive automated test coverage",
      "High coupling, so one change ripples widely",
      "Clear naming conventions",
      "Documented interfaces"
    ],
    "answer": 1,
    "why": "High coupling causes changes in one module to ripple widely across other modules, multiplying testing and modification effort."
  },
  {
    "id": 63,
    "domain": "Quiz 1729079",
    "title": "Question 063",
    "type": "single",
    "prompt": "Which organisational factor most increases maintenance cost?",
    "choices": [
      "A named owner for each component",
      "Loss of the original developers with no knowledge transfer",
      "A regular review cadence",
      "A funded maintenance budget"
    ],
    "answer": 1,
    "why": "Losing the original developers without knowledge transfer leaves maintainers struggling to understand undocumented design decisions."
  },
  {
    "id": 64,
    "domain": "Quiz 1729079",
    "title": "Question 064",
    "type": "single",
    "prompt": "Incorporating an entire application system and configuring it is reuse at which level?",
    "choices": [
      "System reuse",
      "Application reuse",
      "Component reuse",
      "Object reuse"
    ],
    "answer": 0,
    "why": "System reuse incorporates and configures an entire existing application system to meet organisational needs."
  },
  {
    "id": 65,
    "domain": "Quiz 1729079",
    "title": "Question 065",
    "type": "single",
    "prompt": "A defect corrupting timestamps from a partner feed is fixed. This is:",
    "choices": [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    "answer": 0,
    "why": "Fixing a defect that corrupts incoming timestamps is corrective maintenance because it repairs a fault in existing behaviour."
  },
  {
    "id": 66,
    "domain": "Quiz 1729079",
    "title": "Question 066",
    "type": "single",
    "prompt": "Software product line engineering systematises reuse across:",
    "choices": [
      "Unrelated systems in different domains",
      "A family of related products sharing a common core",
      "A single system over time",
      "Multiple organisations"
    ],
    "answer": 1,
    "why": "Software product line engineering systematises reuse across a family of related products built on a shared core platform."
  },
  {
    "id": 67,
    "domain": "Quiz 1729079",
    "title": "Question 067",
    "type": "single",
    "prompt": "In the component-based process model, which step distinguishes it from conventional development?",
    "choices": [
      "Outline requirements",
      "Refining requirements against what components are actually available",
      "Validation",
      "Design"
    ],
    "answer": 1,
    "why": "Component-based software engineering uniquely refines requirements based on the capabilities of available reusable components."
  },
  {
    "id": 68,
    "domain": "Quiz 1729079",
    "title": "Question 068",
    "type": "single",
    "prompt": "Users request bulk export on an existing integration. This is:",
    "choices": [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    "answer": 2,
    "why": "Adding a requested bulk export feature to an existing integration is perfective maintenance because it enhances user-facing capability."
  },
  {
    "id": 69,
    "domain": "Quiz 1729079",
    "title": "Question 069",
    "type": "single",
    "prompt": "Deferring preventive maintenance lowers total cost over a system's life.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Deferring preventive maintenance allows technical debt to accumulate, making future corrective, adaptive, and perfective work more expensive."
  },
  {
    "id": 70,
    "domain": "Quiz 1729079",
    "title": "Question 070",
    "type": "multi",
    "prompt": "What belongs in a reuse trade-off record?",
    "chooseCount": 4,
    "choices": [
      "What was generalised and what was left specific",
      "The coupling created between consumers",
      "The generalisation cost in effort",
      "The future change that would force an interface break",
      "The component's line count"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "A reuse trade-off record captures what was generalised versus left specific, coupling introduced, generalisation effort, and what future change would break the interface."
  },
  {
    "id": 71,
    "domain": "Quiz 1729079",
    "title": "Question 071",
    "type": "multi",
    "prompt": "Which are true when maintaining a component other teams consume?",
    "chooseCount": 2,
    "choices": [
      "Version explicitly and publish a deprecation policy",
      "Expand before contracting",
      "Keep a register of who depends on you",
      "Remove deprecated operations in the same release they are marked"
    ],
    "answer": [
      0,
      2
    ],
    "why": "Maintaining a shared component requires explicit versioning with a deprecation policy and a register of dependent consumers so changes can be coordinated."
  },
  {
    "id": 72,
    "domain": "Quiz 1729079",
    "title": "Question 072",
    "type": "single",
    "prompt": "Without traceability, the question you cannot answer during an incident is:",
    "choices": [
      "Who is on call",
      "What changed",
      "How many users are affected",
      "Which vendor supplies the hardware"
    ],
    "answer": 1,
    "why": "Traceability links deployments back to specific changes; without it, teams cannot quickly determine what changed during a production incident."
  },
  {
    "id": 73,
    "domain": "Quiz 1729079",
    "title": "Question 073",
    "type": "single",
    "prompt": "The largest single cost in maintenance work is typically:",
    "choices": [
      "Writing the new code",
      "Running the test suite",
      "Program comprehension",
      "Deploying the change"
    ],
    "answer": 2,
    "why": "Program comprehension—reading and understanding existing code and dependencies—typically accounts for the largest share of maintenance cost."
  },
  {
    "id": 74,
    "domain": "Quiz 1729079",
    "title": "Question 074",
    "type": "single",
    "prompt": "Deferring preventive maintenance is cheaper in year one and thereafter:",
    "choices": [
      "Remains cheaper indefinitely",
      "Becomes progressively more expensive",
      "Has no measurable effect",
      "Reduces adaptive maintenance"
    ],
    "answer": 1,
    "why": "Deferring preventive maintenance saves effort initially but compounds technical debt, making subsequent maintenance progressively more expensive."
  },
  {
    "id": 75,
    "domain": "Quiz 1729079",
    "title": "Question 075",
    "type": "single",
    "prompt": "Documentation \"sufficient for a second team to consume without reading the source\" must cover:",
    "choices": [
      "The internal algorithms",
      "The interface, field semantics, error behaviour, and configuration",
      "The commit history",
      "The build server configuration"
    ],
    "answer": 1,
    "why": "Consumer-ready documentation must specify the interface, field semantics, error behaviour, and configuration without requiring consumers to read source code."
  },
  {
    "id": 76,
    "domain": "Quiz 1729079",
    "title": "Question 076",
    "type": "single",
    "prompt": "In product line engineering, variation points are:",
    "choices": [
      "Defects that vary between releases",
      "Explicit places where products in the family differ",
      "Points at which the process changes",
      "Boundaries between teams"
    ],
    "answer": 1,
    "why": "Variation points are explicit, planned places in a product line architecture where individual products in the family are allowed to differ."
  },
  {
    "id": 77,
    "domain": "Quiz 1729079",
    "title": "Question 077",
    "type": "single",
    "prompt": "Preventive maintenance is distinctive because it is the only category that:",
    "choices": [
      "Requires no testing",
      "Reduces the future cost of the other three",
      "Can be deferred indefinitely without consequence",
      "Is performed by the original developers"
    ],
    "answer": 1,
    "why": "Preventive maintenance is unique because investing in it reduces the future cost and risk of corrective, adaptive, and perfective maintenance."
  },
  {
    "id": 78,
    "domain": "Quiz 1729079",
    "title": "Question 078",
    "type": "multi",
    "prompt": "Which are elements of software product line engineering?",
    "chooseCount": 4,
    "choices": [
      "A common core platform shared across the family",
      "Explicit variation points",
      "Configuration rather than modification to produce variants",
      "A separation between domain and application engineering",
      "A single customer per product"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Software product line engineering combines a shared core platform, explicit variation points, configuration-driven variant creation, and separate domain/application engineering."
  },
  {
    "id": 79,
    "domain": "Quiz 1729079",
    "title": "Question 079",
    "type": "single",
    "prompt": "The risk of folding maintenance into the ordinary agile backlog is:",
    "choices": [
      "Corrective work is released too quickly",
      "Preventive work competes with features and loses",
      "Technical debt becomes invisible",
      "Impact analysis becomes impossible"
    ],
    "answer": 1,
    "why": "In an ordinary feature backlog, preventive maintenance lacks immediate user visibility and repeatedly loses priority to new feature requests."
  },
  {
    "id": 80,
    "domain": "Quiz 1729079",
    "title": "Question 080",
    "type": "single",
    "prompt": "A reusable component needs, beyond working code:",
    "choices": [
      "The original developer's notes",
      "A published interface separated from implementation, a versioning stance, and consumer-ready documentation",
      "Source access for every consumer",
      "A dedicated server"
    ],
    "answer": 1,
    "why": "To be genuinely reusable, a component needs a published interface separate from implementation, explicit versioning, and documentation usable without reading source code."
  },
  {
    "id": 81,
    "domain": "Quiz 1729210",
    "title": "Question 081",
    "type": "single",
    "prompt": "Which is a genuine cost of a micro-service decomposition?",
    "choices": [
      "Loss of independent deployability",
      "Loss of the ability to scale",
      "Operational complexity, distributed data consistency, and network chattiness",
      "Inability to use HTTP"
    ],
    "answer": 2,
    "why": "Decomposing into micro-services introduces operational complexity, distributed data consistency challenges, and network chattiness across service calls."
  },
  {
    "id": 82,
    "domain": "Quiz 1729210",
    "title": "Question 082",
    "type": "single",
    "prompt": "Which criterion most favours micro-services over an ESB?",
    "choices": [
      "A need for centralised policy enforcement",
      "A small team with limited operations capability",
      "Heavy reliance on legacy protocol bridging",
      "A need for services to be deployed and scaled independently"
    ],
    "answer": 3,
    "why": "Micro-services are most favoured when individual services must be deployed and scaled independently."
  },
  {
    "id": 83,
    "domain": "Quiz 1729210",
    "title": "Question 083",
    "type": "single",
    "prompt": "Which criterion most favours an ESB over micro-services?",
    "choices": [
      "A need to avoid any single point of failure",
      "A need for central governance and legacy protocol adaptation",
      "A need for technology freedom per service",
      "A need for independent deployment per service"
    ],
    "answer": 1,
    "why": "An Enterprise Service Bus (ESB) is favoured when central governance, policy enforcement, and legacy protocol adaptation are priorities."
  },
  {
    "id": 84,
    "domain": "Quiz 1729210",
    "title": "Question 084",
    "type": "single",
    "prompt": "Which integration approach provides the strongest formal contract by default?",
    "choices": [
      "Web services defined by WSDL",
      "Message queues",
      "REST without schema discipline",
      "Shared database access"
    ],
    "answer": 0,
    "why": "WSDL provides a strict, machine-readable XML schema and operation contract by default, unlike un-schema'd REST or raw queues."
  },
  {
    "id": 85,
    "domain": "Quiz 1729210",
    "title": "Question 085",
    "type": "single",
    "prompt": "Which is a REST design constraint?",
    "choices": [
      "Clients must know the server's internal structure",
      "Responses must never be cached",
      "Sessions must be held on the server between calls",
      "Statelessness: every request carries what is needed to process it"
    ],
    "answer": 3,
    "why": "Statelessness is a core REST constraint: each request must contain all information needed to process it without relying on server-side session state."
  },
  {
    "id": 86,
    "domain": "Quiz 1729210",
    "title": "Question 086",
    "type": "single",
    "prompt": "The REST \"uniform interface\" constraint means that:",
    "choices": [
      "Only GET may be used",
      "Resources are identified by URI and standard verbs carry standard meanings",
      "All services must look identical to users",
      "All responses must have the same schema"
    ],
    "answer": 1,
    "why": "REST's uniform interface constraint uses URIs to identify resources and standard HTTP verbs (GET, POST, PUT, DELETE) with well-defined semantics."
  },
  {
    "id": 87,
    "domain": "Quiz 1729210",
    "title": "Question 087",
    "type": "single",
    "prompt": "A best practice for web service composition is to design the contract:",
    "choices": [
      "First, then generate or implement from it",
      "After the implementation, by documenting what was built",
      "Only when a second consumer appears",
      "At deployment time"
    ],
    "answer": 0,
    "why": "Designing the service contract first establishes clear expectations for both providers and consumers before implementation locks in assumptions."
  },
  {
    "id": 88,
    "domain": "Quiz 1729210",
    "title": "Question 088",
    "type": "single",
    "prompt": "A team treats integration as \"the bit after the coding\". The consequence is that:",
    "choices": [
      "Testing is simplified",
      "Contracts become unnecessary",
      "They have already lost the ability to influence the decisions that constrain it",
      "Integration becomes cheaper"
    ],
    "answer": 2,
    "why": "Treating integration as an afterthought means architectural decisions have already been made, leaving teams unable to prevent costly boundary mismatches."
  },
  {
    "id": 89,
    "domain": "Quiz 1729210",
    "title": "Question 089",
    "type": "single",
    "prompt": "An anti-corruption layer is used to:",
    "choices": [
      "Translate between the legacy model and your own so their model does not leak into your design",
      "Compress batch files",
      "Encrypt data at rest",
      "Authenticate external users"
    ],
    "answer": 0,
    "why": "An anti-corruption layer translates between a legacy or external model and your internal domain model so external quirks do not leak into your design."
  },
  {
    "id": 90,
    "domain": "Quiz 1729210",
    "title": "Question 090",
    "type": "single",
    "prompt": "Which pitfall does an anti-corruption layer specifically guard against?",
    "choices": [
      "Ignoring failure paths",
      "Coupling to another system's internal model",
      "Neglecting versioning",
      "Point-to-point sprawl"
    ],
    "answer": 1,
    "why": "An anti-corruption layer specifically prevents your internal design from becoming tightly coupled to another system's data model."
  },
  {
    "id": 91,
    "domain": "Quiz 1729210",
    "title": "Question 091",
    "type": "single",
    "prompt": "Eight systems connected point to point require approximately how many connections?",
    "choices": [
      "8",
      "28",
      "16",
      "64"
    ],
    "answer": 1,
    "why": "Point-to-point integration between n=8 systems requires n(n-1)/2 = 8×7/2 = 28 pairwise connections."
  },
  {
    "id": 92,
    "domain": "Quiz 1729210",
    "title": "Question 092",
    "type": "single",
    "prompt": "Mediating the same eight systems through a hub requires approximately:",
    "choices": [
      "56 connections",
      "64 connections",
      "8 connections",
      "28 connections"
    ],
    "answer": 2,
    "why": "Hub-mediated integration connects each of the 8 systems to the central hub, requiring only 8 connections."
  },
  {
    "id": 93,
    "domain": "Quiz 1729748",
    "title": "Question 093",
    "type": "single",
    "prompt": "Point-to-point integration grows as n(n-1)/2 while mediated integration grows linearly.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Direct point-to-point connections grow quadratically as n(n-1)/2, whereas hub-mediated connections grow linearly with n."
  },
  {
    "id": 94,
    "domain": "Quiz 1729210",
    "title": "Question 094",
    "type": "single",
    "prompt": "In the integration life cycle, decisions taken during architecture principally constrain:",
    "choices": [
      "The recruitment plan",
      "The marketing schedule",
      "The licensing model",
      "What construction can then do"
    ],
    "answer": 3,
    "why": "Architectural decisions establish the structural boundaries, protocols, and constraints within which construction must operate."
  },
  {
    "id": 95,
    "domain": "Quiz 1729210",
    "title": "Question 095",
    "type": "single",
    "prompt": "An Enterprise Service Bus centralises:",
    "choices": [
      "User authentication only",
      "Routing, transformation, protocol bridging, and policy",
      "Database storage",
      "Application business logic"
    ],
    "answer": 1,
    "why": "An Enterprise Service Bus centralises message routing, data transformation, protocol bridging, and cross-cutting policies."
  },
  {
    "id": 96,
    "domain": "Quiz 1729210",
    "title": "Question 096",
    "type": "single",
    "prompt": "The ESB is simultaneously a governance benefit and:",
    "choices": [
      "A substitute for contracts",
      "A single point of failure and an organizational bottleneck",
      "A security guarantee",
      "A performance optimisation"
    ],
    "answer": 1,
    "why": "While an ESB centralises governance, it also creates a single point of failure and an organisational bottleneck if all changes must pass through it."
  },
  {
    "id": 97,
    "domain": "Quiz 1729210",
    "title": "Question 097",
    "type": "single",
    "prompt": "In classic web service architecture, WSDL provides:",
    "choices": [
      "The encryption layer",
      "The service registry",
      "A machine-readable interface definition forming a strong formal contract",
      "The transport protocol"
    ],
    "answer": 2,
    "why": "WSDL provides a formal, machine-readable XML interface definition that specifies operations, message formats, and bindings."
  },
  {
    "id": 98,
    "domain": "Quiz 1729210",
    "title": "Question 098",
    "type": "single",
    "prompt": "Why is UDDI less prominent in current practice?",
    "choices": [
      "Central public discovery proved less useful than expected; internal catalogues largely replaced it",
      "It is incompatible with HTTP",
      "It requires proprietary licensing",
      "It was withdrawn from the standard"
    ],
    "answer": 0,
    "why": "Public UDDI registries saw little adoption in practice; organisations instead rely on internal service catalogues and API portals."
  },
  {
    "id": 99,
    "domain": "Quiz 1729210",
    "title": "Question 099",
    "type": "single",
    "prompt": "Systems integration management frames integration as:",
    "choices": [
      "A procurement activity",
      "A concern that runs through the entire life cycle",
      "A phase performed after coding is complete",
      "A responsibility of the operations team alone"
    ],
    "answer": 1,
    "why": "Systems integration management treats integration as a continuous concern spanning requirements, architecture, construction, testing, and operations."
  },
  {
    "id": 100,
    "domain": "Quiz 1729210",
    "title": "Question 100",
    "type": "single",
    "prompt": "Micro-service architecture is characterised by:",
    "choices": [
      "Services sharing one central database",
      "Synchronous communication only",
      "A single deployable artifact",
      "Small, independently deployable services, each owning its own data"
    ],
    "answer": 3,
    "why": "Micro-service architecture structures an application as small, independently deployable services that each own and encapsulate their own data."
  },
  {
    "id": 101,
    "domain": "Quiz 1729210",
    "title": "Question 101",
    "type": "single",
    "prompt": "REST offers weaker formal contracts than WSDL unless you:",
    "choices": [
      "Use XML instead of JSON",
      "Add more HTTP verbs",
      "Impose schema discipline deliberately, for example with OpenAPI or JSON Schema",
      "Increase the timeout values"
    ],
    "answer": 2,
    "why": "REST relies on HTTP conventions rather than a built-in schema language, so strong contracts require tools like OpenAPI or JSON Schema."
  },
  {
    "id": 102,
    "domain": "Quiz 1729210",
    "title": "Question 102",
    "type": "multi",
    "prompt": "Which of the following are common integration pitfalls?",
    "chooseCount": 4,
    "choices": [
      "Neglecting versioning until a breaking release",
      "Coupling to another system's internal model",
      "Publishing an interface definition before implementation",
      "Designing and testing only the happy path",
      "Assuming two systems share the same data semantics"
    ],
    "answer": [
      0,
      1,
      3,
      4
    ],
    "why": "Neglecting versioning, coupling to another system's model, happy-path-only testing, and assuming shared semantics are classic integration pitfalls (unlike contract-first design, which is a best practice)."
  },
  {
    "id": 103,
    "domain": "Quiz 1729210",
    "title": "Question 103",
    "type": "single",
    "prompt": "SOAP is best described as:",
    "choices": [
      "A service registry",
      "An XML-based messaging protocol, independent of transport",
      "An interface definition language",
      "A REST design constraint"
    ],
    "answer": 1,
    "why": "SOAP is an XML-based messaging protocol with a standard envelope structure that can operate over multiple transports such as HTTP or JMS."
  },
  {
    "id": 104,
    "domain": "Quiz 1729210",
    "title": "Question 104",
    "type": "single",
    "prompt": "Why should versioning begin from day one?",
    "choices": [
      "It reduces payload size",
      "It improves performance",
      "It is required by HTTP",
      "A contract with no version is a contract you cannot change safely"
    ],
    "answer": 3,
    "why": "Versioning from day one ensures you have a mechanism to evolve an interface without breaking existing consumers."
  },
  {
    "id": 105,
    "domain": "Quiz 1729210",
    "title": "Question 105",
    "type": "single",
    "prompt": "Micro-services eliminate the need to reason about data consistency.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Micro-services distribute data across service boundaries, making data consistency harder and requiring eventual consistency or sagas."
  },
  {
    "id": 106,
    "domain": "Quiz 1729210",
    "title": "Question 106",
    "type": "single",
    "prompt": "Service-Oriented Architecture organises capability into:",
    "choices": [
      "Client-side scripts only",
      "Coarse-grained reusable services, often mediated by a bus",
      "Many small independently deployable services owning their own data",
      "A single monolithic executable"
    ],
    "answer": 1,
    "why": "Service-Oriented Architecture (SOA) organises capabilities into coarse-grained, reusable services often connected via an integration bus."
  },
  {
    "id": 107,
    "domain": "Quiz 1729210",
    "title": "Question 107",
    "type": "single",
    "prompt": "What does UDDI provide in a classic web service architecture?",
    "choices": [
      "The interface definition language",
      "The message envelope format",
      "A registry where services are published and discovered",
      "The security token service"
    ],
    "answer": 2,
    "why": "UDDI (Universal Description, Discovery, and Integration) acts as a registry where web services are published and discovered."
  },
  {
    "id": 108,
    "domain": "Quiz 1729210",
    "title": "Question 108",
    "type": "single",
    "prompt": "Returning a stack trace across an integration boundary is poor practice because it:",
    "choices": [
      "Prevents caching",
      "Violates the REST specification",
      "Leaks internal detail and gives the consumer nothing structured to handle",
      "Increases response size only"
    ],
    "answer": 2,
    "why": "Exposing stack traces across a boundary leaks internal implementation details and provides no structured error contract for consumers to handle programmatically."
  },
  {
    "id": 109,
    "domain": "Quiz 1729227",
    "title": "Question 109",
    "type": "single",
    "prompt": "A standalone architecture asks what structure is best for the system. An integrated architecture asks:",
    "choices": [
      "Which vendor offers the lowest price",
      "What structure is best given what the system must talk to",
      "Which language the team prefers",
      "How many developers are available"
    ],
    "answer": 1,
    "why": "An integrated architecture must optimise structure around external dependencies, contracts, and communication boundaries rather than internal concerns alone."
  },
  {
    "id": 110,
    "domain": "Quiz 1729227",
    "title": "Question 110",
    "type": "single",
    "prompt": "Which diagram most directly exposes timeout, retry, and idempotency requirements?",
    "choices": [
      "Class diagram",
      "Context diagram",
      "Sequence diagram",
      "Deployment diagram"
    ],
    "answer": 2,
    "why": "Sequence diagrams trace message exchanges over time, making latency, timeouts, retries, and idempotency requirements immediately visible."
  },
  {
    "id": 111,
    "domain": "Quiz 1729227",
    "title": "Question 111",
    "type": "single",
    "prompt": "An asynchronous boundary is appropriate when:",
    "choices": [
      "The caller needs an immediate answer",
      "The two systems share a database",
      "The work is slow, bulk, or the partner is unreliable",
      "Debugging simplicity is the priority"
    ],
    "answer": 2,
    "why": "Asynchronous boundaries decouple caller and receiver when operations are slow, batch-oriented, or depend on unreliable partners."
  },
  {
    "id": 112,
    "domain": "Quiz 1729227",
    "title": "Question 112",
    "type": "single",
    "prompt": "What does an asynchronous design require that a synchronous one does not?",
    "choices": [
      "A larger database",
      "Correlation of replies, ordering, and duplicate handling",
      "A faster network",
      "Fewer integration tests"
    ],
    "answer": 1,
    "why": "Asynchronous messaging requires mechanisms to correlate replies to requests, handle out-of-order delivery, and deduplicate retried messages."
  },
  {
    "id": 113,
    "domain": "Quiz 1729227",
    "title": "Question 113",
    "type": "single",
    "prompt": "A compensating action is required because:",
    "choices": [
      "Networks are slow",
      "A distributed process that fails partway cannot be rolled back atomically",
      "Logs must be written",
      "Partners charge per transaction"
    ],
    "answer": 1,
    "why": "Because distributed operations lack atomic cross-system rollback, a compensating action is needed to semantically undo earlier steps when a later step fails."
  },
  {
    "id": 114,
    "domain": "Quiz 1729227",
    "title": "Question 114",
    "type": "single",
    "prompt": "Which is the most consequential defect to leave in an integration model?",
    "choices": [
      "A missing failure path on a revenue-carrying exchange",
      "An unnumbered use case",
      "An inconsistent font in the diagram",
      "A misaligned actor symbol"
    ],
    "answer": 0,
    "why": "Omitting failure handling on a revenue-carrying exchange risks lost transactions, double charges, or silent data corruption in production."
  },
  {
    "id": 115,
    "domain": "Quiz 1729227",
    "title": "Question 115",
    "type": "single",
    "prompt": "Which constraint on an integrated architecture is typically NOT negotiable?",
    "choices": [
      "Your internal naming conventions",
      "The partner's authentication scheme and availability window",
      "Your own module decomposition",
      "Your choice of test framework"
    ],
    "answer": 1,
    "why": "An external partner's authentication mechanism and availability windows are external constraints you must accommodate rather than negotiate away."
  },
  {
    "id": 116,
    "domain": "Quiz 1729227",
    "title": "Question 116",
    "type": "single",
    "prompt": "Placing an availability expectation on an external system is only meaningful if:",
    "choices": [
      "It exceeds your own availability target",
      "It is expressed as a percentage",
      "It is documented in your own wiki",
      "It has been agreed with the party that owns that system"
    ],
    "answer": 3,
    "why": "Availability expectations on an external dependency are only enforceable if formally agreed with the party that owns and operates that system."
  },
  {
    "id": 117,
    "domain": "Quiz 1729227",
    "title": "Question 117",
    "type": "single",
    "prompt": "Under the course AI-use matrix, for the Technical 1 ideation exercise the AI may:",
    "choices": [
      "Generate the first draft, which you must then critique and correct",
      "Write the final defence of each correction",
      "Produce the submitted diagram without review",
      "Assign the likelihood of each integration risk"
    ],
    "answer": 0,
    "why": "Under the course AI-use matrix, AI may generate an initial draft for ideation, which the engineer must then critically evaluate and correct."
  },
  {
    "id": 118,
    "domain": "Quiz 1729227",
    "title": "Question 118",
    "type": "single",
    "prompt": "A generated diagram is best regarded as:",
    "choices": [
      "Evidence of design competence",
      "A finished deliverable",
      "A hypothesis to be tested against the requirements",
      "A substitute for the integration point register"
    ],
    "answer": 2,
    "why": "An AI-generated or initial diagram is a design hypothesis that must be validated against requirements, constraints, and failure modes."
  },
  {
    "id": 119,
    "domain": "Quiz 1729676",
    "title": "Question 119",
    "type": "single",
    "prompt": "A distributed process that fails halfway can be rolled back atomically like a database transaction.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Distributed processes spanning independent systems cannot use atomic database rollback; they require compensating actions."
  },
  {
    "id": 120,
    "domain": "Quiz 1729227",
    "title": "Question 120",
    "type": "single",
    "prompt": "Sequence diagrams are useful for exposing retry and idempotency requirements.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Mapping message flows in sequence diagrams highlights where calls can time out, be retried, and require idempotent handling."
  },
  {
    "id": 121,
    "domain": "Quiz 1729227",
    "title": "Question 121",
    "type": "single",
    "prompt": "In a standalone system there is one trust boundary. In an integrated system there is:",
    "choices": [
      "Exactly two",
      "None, since partners are trusted by contract",
      "One per integration point, each authenticated separately",
      "One shared boundary managed centrally"
    ],
    "answer": 2,
    "why": "Each integration point crosses an external boundary, introducing a separate trust boundary that requires its own authentication and validation."
  },
  {
    "id": 122,
    "domain": "Quiz 1729227",
    "title": "Question 122",
    "type": "single",
    "prompt": "Two systems are each internally correct but together produce a wrong result. The most likely cause is:",
    "choices": [
      "An operating system incompatibility",
      "An incompletely specified contract between them",
      "A defect in one system's code",
      "A hardware fault"
    ],
    "answer": 1,
    "why": "When two individually correct systems fail together, the root cause is typically an underspecified or mismatched interface contract between them."
  },
  {
    "id": 123,
    "domain": "Quiz 1729227",
    "title": "Question 123",
    "type": "single",
    "prompt": "Which diagram best shows compensating actions when one participant fails mid-process?",
    "choices": [
      "Class diagram",
      "State machine for a single object",
      "Activity diagram",
      "Use case diagram"
    ],
    "answer": 2,
    "why": "Activity diagrams model control flow, parallel branches, and exception/compensation paths across participants in a process."
  },
  {
    "id": 124,
    "domain": "Quiz 1729227",
    "title": "Question 124",
    "type": "single",
    "prompt": "Which architecture decision would differ most between a standalone and an integrated version of the same system?",
    "choices": [
      "The indentation style",
      "The version control branching model",
      "The choice of unit test framework",
      "The transaction boundary and its failure semantics"
    ],
    "answer": 3,
    "why": "Moving from a standalone system to an integrated one fundamentally changes transaction boundaries and failure semantics from atomic local transactions to distributed compensation."
  },
  {
    "id": 125,
    "domain": "Quiz 1729227",
    "title": "Question 125",
    "type": "single",
    "prompt": "In a standalone system a transaction boundary is one database transaction. Across an integration it usually requires:",
    "choices": [
      "A larger connection pool",
      "Compensation, because a distributed transaction cannot simply be rolled back",
      "A longer database timeout",
      "Nothing different"
    ],
    "answer": 1,
    "why": "Across distributed integration boundaries, a single database transaction is impossible, requiring compensating actions to handle partial failures."
  },
  {
    "id": 126,
    "domain": "Quiz 1729227",
    "title": "Question 126",
    "type": "single",
    "prompt": "Which is NOT one of the seven elements of a complete integration point specification?",
    "choices": [
      "Versioning strategy",
      "Retry policy and idempotency",
      "Data format and field semantics",
      "The vendor's commercial pricing model"
    ],
    "answer": 3,
    "why": "A complete integration point specification covers technical contract details (format, semantics, retries, versioning), not the vendor's commercial pricing."
  },
  {
    "id": 127,
    "domain": "Quiz 1729227",
    "title": "Question 127",
    "type": "single",
    "prompt": "An integration point register records interface, format, synchronicity, error handling, and:",
    "choices": [
      "The estimated lines of code",
      "The test coverage percentage",
      "The developer's name and contact details",
      "The availability expectation placed on the external system"
    ],
    "answer": 3,
    "why": "An integration point register tracks interface details, synchronicity, error handling, and the availability expectation placed on the external system."
  },
  {
    "id": 128,
    "domain": "Quiz 1729748",
    "title": "Question 128",
    "type": "single",
    "prompt": "Specifying the data type of a field is sufficient; semantics can be inferred.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Data types alone do not capture units, timezones, nullability, or business meaning; explicit field semantics must be documented."
  },
  {
    "id": 129,
    "domain": "Quiz 1729465",
    "title": "Question 129",
    "type": "single",
    "prompt": "A setting rather than a defect exposes data across a boundary. This is:",
    "choices": [
      "A coding defect",
      "Cloud misconfiguration",
      "A versioning failure",
      "A capacity problem"
    ],
    "answer": 1,
    "why": "Exposing data due to an improper access setting rather than a code bug is a cloud misconfiguration."
  },
  {
    "id": 130,
    "domain": "Quiz 1729465",
    "title": "Question 130",
    "type": "single",
    "prompt": "A risk breakdown structure is valuable because it:",
    "choices": [
      "Reduces the number of risks",
      "Makes identification systematic rather than dependent on recall",
      "Removes the need for scoring",
      "Assigns owners automatically"
    ],
    "answer": 1,
    "why": "A risk breakdown structure organises risk categories systematically so teams do not overlook entire classes of risk."
  },
  {
    "id": 131,
    "domain": "Quiz 1729465",
    "title": "Question 131",
    "type": "single",
    "prompt": "Which is a category in a risk breakdown structure for an integration project?",
    "choices": [
      "Indentation style",
      "External dependency",
      "Compiler version",
      "Meeting cadence"
    ],
    "answer": 1,
    "why": "External dependency is a core category in an integration risk breakdown structure because third-party availability and changes are outside your control."
  },
  {
    "id": 132,
    "domain": "Quiz 1729465",
    "title": "Question 132",
    "type": "single",
    "prompt": "Moving the consequence to another party by contract or insurance is:",
    "choices": [
      "Avoid",
      "Transfer",
      "Mitigate",
      "Accept"
    ],
    "answer": 1,
    "why": "Transferring a risk shifts its financial or operational impact to another party through contracts, SLAs, or insurance."
  },
  {
    "id": 133,
    "domain": "Quiz 1729465",
    "title": "Question 133",
    "type": "single",
    "prompt": "Reducing the likelihood or impact without removing the risk is:",
    "choices": [
      "Avoid",
      "Transfer",
      "Mitigate",
      "Accept"
    ],
    "answer": 2,
    "why": "Mitigation takes proactive steps to reduce either the likelihood of a risk occurring or its impact if it does."
  },
  {
    "id": 134,
    "domain": "Quiz 1729465",
    "title": "Question 134",
    "type": "single",
    "prompt": "Acceptance is legitimate when it is:",
    "choices": [
      "Chosen because nobody had time to plan",
      "Documented, with a contingency prepared",
      "Applied to all high-priority risks",
      "Recorded verbally"
    ],
    "answer": 1,
    "why": "Risk acceptance is only legitimate when it is a deliberate, documented decision paired with a prepared contingency plan."
  },
  {
    "id": 135,
    "domain": "Quiz 1729465",
    "title": "Question 135",
    "type": "single",
    "prompt": "In an RMMM plan, each mitigation action must carry:",
    "choices": [
      "A cost estimate only",
      "An owner and a date",
      "A reference to a standard",
      "A sponsor's signature"
    ],
    "answer": 1,
    "why": "Every mitigation action in an RMMM plan needs a named owner and a target date so accountability and progress can be tracked."
  },
  {
    "id": 136,
    "domain": "Quiz 1729465",
    "title": "Question 136",
    "type": "single",
    "prompt": "Rollback is harder in an integrated environment because:",
    "choices": [
      "Networks are slower during rollback",
      "Data written under the new version may not be readable by the old one",
      "Partners must approve every rollback",
      "Rollback cannot be automated"
    ],
    "answer": 1,
    "why": "Rolling back code is complicated in integrated systems because new data schemas or messages written by the new version may be unreadable by the old version."
  },
  {
    "id": 137,
    "domain": "Quiz 1729465",
    "title": "Question 137",
    "type": "single",
    "prompt": "Which is NOT part of a complete release package?",
    "choices": [
      "Configuration for each target environment",
      "Database migration scripts and their reverse",
      "The team's retrospective notes",
      "A dependency manifest"
    ],
    "answer": 2,
    "why": "A release package includes deployable artifacts, environment configs, forward/reverse migrations, and dependency manifests—not internal retrospective notes."
  },
  {
    "id": 138,
    "domain": "Quiz 1729465",
    "title": "Question 138",
    "type": "single",
    "prompt": "Release notes for an integrated system must state:",
    "choices": [
      "The number of commits",
      "Every contract change and its impact on consumers",
      "The reviewers' names",
      "Test execution time"
    ],
    "answer": 1,
    "why": "Integration release notes must clearly document every interface contract change and its impact so consumers can adapt safely."
  },
  {
    "id": 139,
    "domain": "Quiz 1729465",
    "title": "Question 139",
    "type": "single",
    "prompt": "When CONTRACTING an interface, the correct deployment order is:",
    "choices": [
      "Provider first, then consumer",
      "Consumer first, then provider",
      "Both simultaneously",
      "Provider only"
    ],
    "answer": 1,
    "why": "When contracting (removing an old field or endpoint), consumers must be updated and deployed first so no active callers remain when the provider removes it."
  },
  {
    "id": 140,
    "domain": "Quiz 1729465",
    "title": "Question 140",
    "type": "single",
    "prompt": "Getting the deployment order wrong results in:",
    "choices": [
      "A slower deployment",
      "Callers stranded on an interface that no longer exists",
      "A failed build",
      "A licensing violation"
    ],
    "answer": 1,
    "why": "Deploying in the wrong order leaves callers invoking removed operations or expecting fields that the other side does not yet support."
  },
  {
    "id": 141,
    "domain": "Quiz 1729465",
    "title": "Question 141",
    "type": "single",
    "prompt": "Rolling deployment is characterised by:",
    "choices": [
      "Instant rollback by switching traffic",
      "Replacing instances gradually, with two versions live at once",
      "Replacing everything simultaneously",
      "Deploying only to internal users"
    ],
    "answer": 1,
    "why": "Rolling deployments replace instances gradually, meaning both the old and new versions run concurrently and must remain compatible."
  },
  {
    "id": 142,
    "domain": "Quiz 1729465",
    "title": "Question 142",
    "type": "single",
    "prompt": "A risk affecting schedule and resources is classified as:",
    "choices": [
      "Project risk",
      "Product risk",
      "Business risk",
      "Technical debt"
    ],
    "answer": 0,
    "why": "Project risks threaten the project's schedule, budget, or resources rather than the technical quality of the product itself."
  },
  {
    "id": 143,
    "domain": "Quiz 1729465",
    "title": "Question 143",
    "type": "single",
    "prompt": "Blue-green deployment principally trades:",
    "choices": [
      "Blast radius for detection speed",
      "Doubled infrastructure cost for instant rollback",
      "Deployment speed for test coverage",
      "Availability for consistency"
    ],
    "answer": 1,
    "why": "Blue-green deployment runs two full production environments to enable instant traffic switchover and rollback at the cost of doubled infrastructure."
  },
  {
    "id": 144,
    "domain": "Quiz 1729465",
    "title": "Question 144",
    "type": "single",
    "prompt": "DevOps and continuous delivery reduce change failure rate because:",
    "choices": [
      "Teams work longer hours",
      "Releases become smaller, so each is cheaper to reverse and less likely to fail",
      "Testing is replaced by monitoring",
      "Frequency is itself the cause"
    ],
    "answer": 1,
    "why": "Continuous delivery encourages smaller, incremental releases that carry less change risk and are much easier to diagnose and reverse."
  },
  {
    "id": 145,
    "domain": "Quiz 1729465",
    "title": "Question 145",
    "type": "single",
    "prompt": "The prerequisite for safe continuous delivery is:",
    "choices": [
      "A large operations team",
      "An automated test suite the team actually trusts",
      "A monthly release cadence",
      "Manual approval at each stage"
    ],
    "answer": 1,
    "why": "Safe continuous delivery depends on a comprehensive, reliable automated test suite that catches regressions before release."
  },
  {
    "id": 146,
    "domain": "Quiz 1729465",
    "title": "Question 146",
    "type": "single",
    "prompt": "Without a trusted test suite, faster delivery produces:",
    "choices": [
      "Higher quality automatically",
      "Faster defects",
      "No measurable change",
      "Longer lead times"
    ],
    "answer": 1,
    "why": "Releasing faster without reliable automated tests simply pushes defects into production more rapidly."
  },
  {
    "id": 147,
    "domain": "Quiz 1729465",
    "title": "Question 147",
    "type": "single",
    "prompt": "Which is a PRODUCT quality metric?",
    "choices": [
      "Deployment frequency",
      "Lead time",
      "Defect density",
      "Mean time to recovery of the pipeline"
    ],
    "answer": 2,
    "why": "Defect density measures the quality of the software product itself, whereas deployment frequency, lead time, and pipeline MTTR measure the delivery process."
  },
  {
    "id": 148,
    "domain": "Quiz 1729465",
    "title": "Question 148",
    "type": "single",
    "prompt": "A rollback procedure written but never rehearsed is:",
    "choices": [
      "Adequate if detailed",
      "Untrustworthy, since its first execution will be during an incident",
      "A standards violation",
      "Equivalent to a rehearsed one"
    ],
    "answer": 1,
    "why": "An untested rollback procedure is unreliable because any flaws in it will only be discovered during a high-pressure production incident."
  },
  {
    "id": 149,
    "domain": "Quiz 1729465",
    "title": "Question 149",
    "type": "single",
    "prompt": "Reporting a metric honestly requires its value, its target, and:",
    "choices": [
      "Who measured it",
      "How it was measured",
      "The industry benchmark",
      "The next measurement date"
    ],
    "answer": 1,
    "why": "Honest metric reporting requires the measured value, the target, and the measurement method so stakeholders understand what the number actually represents."
  },
  {
    "id": 150,
    "domain": "Quiz 1729465",
    "title": "Question 150",
    "type": "single",
    "prompt": "Which metric is easiest to game and therefore weakest as evidence?",
    "choices": [
      "Mean time to recovery",
      "Change failure rate",
      "Test coverage without assertion quality",
      "Defect escape rate"
    ],
    "answer": 2,
    "why": "Raw test coverage percentage is easy to game (e.g., executing code without meaningful assertions) and therefore weak evidence on its own."
  },
  {
    "id": 151,
    "domain": "Quiz 1729465",
    "title": "Question 151",
    "type": "single",
    "prompt": "Acceptance is never a legitimate risk response.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Risk acceptance is a legitimate strategy when documented with a contingency plan and applied to risks whose mitigation cost outweighs the impact."
  },
  {
    "id": 152,
    "domain": "Quiz 1729465",
    "title": "Question 152",
    "type": "single",
    "prompt": "Deployment order across an integration is irrelevant if both sides are individually tested.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Even if both sides pass unit tests, deploying them out of order across a contract change can break live traffic."
  },
  {
    "id": 153,
    "domain": "Quiz 1729465",
    "title": "Question 153",
    "type": "single",
    "prompt": "Monitoring and alerting should be in place before traffic reaches a new release.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Observability and alerting must be active before routing user traffic to a new release so regressions are detected immediately."
  },
  {
    "id": 154,
    "domain": "Quiz 1729465",
    "title": "Question 154",
    "type": "single",
    "prompt": "Process quality and product quality are measured by different metrics.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Process metrics (like lead time and deployment frequency) measure how software is delivered, while product metrics (like defect density) measure the software itself."
  },
  {
    "id": 155,
    "domain": "Quiz 1729465",
    "title": "Question 155",
    "type": "single",
    "prompt": "A rollback plan is sufficient once it has been written down.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: A rollback plan is only trustworthy once it has been rehearsed and verified to work under realistic conditions."
  },
  {
    "id": 156,
    "domain": "Quiz 1729465",
    "title": "Question 156",
    "type": "multi",
    "prompt": "Which are stages of the risk management process?",
    "chooseCount": 5,
    "choices": [
      "Identification",
      "Assessment",
      "Prioritization",
      "Response planning",
      "Monitoring",
      "Procurement"
    ],
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "The standard risk management lifecycle consists of identification, assessment, prioritization, response planning, and ongoing monitoring."
  },
  {
    "id": 157,
    "domain": "Quiz 1729465",
    "title": "Question 157",
    "type": "multi",
    "prompt": "Which risks are distinctive to integration projects?",
    "chooseCount": 4,
    "choices": [
      "External system availability outside your control",
      "Interface contracts changing without notice",
      "Data semantics differing from the documentation",
      "Third-party SLAs not matching your own commitments",
      "A developer preferring a different IDE"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Integration projects uniquely face risks from external uptime, unannounced contract changes, semantic drift, and mismatched third-party SLAs."
  },
  {
    "id": 158,
    "domain": "Quiz 1729465",
    "title": "Question 158",
    "type": "multi",
    "prompt": "Which are categories in a risk breakdown structure?",
    "chooseCount": 4,
    "choices": [
      "Technical",
      "Integration",
      "External dependency",
      "Security",
      "Alphabetical"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Technical, integration, external dependency, and security are standard categories in a risk breakdown structure."
  },
  {
    "id": 159,
    "domain": "Quiz 1729465",
    "title": "Question 159",
    "type": "single",
    "prompt": "The only engineer who understands a legacy interface resigns. This event is:",
    "choices": [
      "Project risk only",
      "Project, product, and potentially business risk simultaneously",
      "Product risk only",
      "An incident rather than a risk"
    ],
    "answer": 1,
    "why": "The resignation of a key engineer threatens the schedule (project risk), maintainability (product risk), and continuity (business risk) simultaneously."
  },
  {
    "id": 160,
    "domain": "Quiz 1729465",
    "title": "Question 160",
    "type": "multi",
    "prompt": "Which are the four risk response strategies?",
    "chooseCount": 4,
    "choices": [
      "Avoid",
      "Transfer",
      "Mitigate",
      "Accept",
      "Escalate"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "The four standard risk response strategies are avoid, transfer, mitigate, and accept."
  },
  {
    "id": 161,
    "domain": "Quiz 1729465",
    "title": "Question 161",
    "type": "multi",
    "prompt": "Which belong in an RMMM entry for a high-priority risk?",
    "chooseCount": 4,
    "choices": [
      "The response strategy chosen",
      "Mitigation actions with owner and date",
      "The monitoring indicator and its trigger threshold",
      "The contingency plan if the risk materialises",
      "The vendor's marketing literature"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "An RMMM entry records the chosen response strategy, dated mitigation actions with owners, monitoring indicators/triggers, and a contingency plan."
  },
  {
    "id": 162,
    "domain": "Quiz 1729465",
    "title": "Question 162",
    "type": "multi",
    "prompt": "What must a release package contain?",
    "chooseCount": 5,
    "choices": [
      "Built artifacts, versioned",
      "Configuration for each target environment",
      "Database migration scripts and their reverse",
      "A dependency manifest",
      "Deployment and rollback instructions",
      "The team's timesheets"
    ],
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "A complete release package contains versioned artifacts, environment configurations, forward/reverse DB migrations, a dependency manifest, and deployment/rollback instructions."
  },
  {
    "id": 163,
    "domain": "Quiz 1729465",
    "title": "Question 163",
    "type": "multi",
    "prompt": "Which are recognised deployment strategies?",
    "chooseCount": 4,
    "choices": [
      "Big bang",
      "Rolling",
      "Blue-green",
      "Canary",
      "Waterfall"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Big bang, rolling, blue-green, and canary are recognised software deployment strategies."
  },
  {
    "id": 164,
    "domain": "Quiz 1729465",
    "title": "Question 164",
    "type": "multi",
    "prompt": "Which are true of blue-green deployment?",
    "chooseCount": 3,
    "choices": [
      "It maintains two full environments",
      "Rollback is effectively instant",
      "Infrastructure cost is roughly doubled",
      "It exposes only a small share of traffic to the new version"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Blue-green deployment maintains two full environments (roughly doubling infrastructure cost) to allow near-instant rollback via traffic switching."
  },
  {
    "id": 165,
    "domain": "Quiz 1729465",
    "title": "Question 165",
    "type": "multi",
    "prompt": "Which are product quality metrics?",
    "chooseCount": 4,
    "choices": [
      "Defect density",
      "Cyclomatic complexity",
      "Coupling",
      "Test coverage",
      "Deployment frequency"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Defect density, cyclomatic complexity, coupling, and test coverage measure properties of the product itself (deployment frequency is a process metric)."
  },
  {
    "id": 166,
    "domain": "Quiz 1729465",
    "title": "Question 166",
    "type": "multi",
    "prompt": "Which are process quality metrics?",
    "chooseCount": 3,
    "choices": [
      "Lead time",
      "Deployment frequency",
      "Change failure rate",
      "Cyclomatic complexity"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Lead time, deployment frequency, and change failure rate are process quality metrics (DORA metrics), whereas cyclomatic complexity is a product metric."
  },
  {
    "id": 167,
    "domain": "Quiz 1729465",
    "title": "Question 167",
    "type": "multi",
    "prompt": "Which are true about using metrics honestly?",
    "chooseCount": 3,
    "choices": [
      "Report the value, the target, and the measurement method",
      "Prefer metrics tied to a user-visible outcome",
      "Beware metrics that are easy to game",
      "A metric is worth collecting simply because it can be automated"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Honest metric use pairs values with targets and measurement methods, ties metrics to user outcomes, and guards against gaming."
  },
  {
    "id": 168,
    "domain": "Quiz 1729465",
    "title": "Question 168",
    "type": "single",
    "prompt": "\"The data means something different from what the documentation says\" is which integration risk?",
    "choices": [
      "Contract change",
      "Semantic drift",
      "SLA mismatch",
      "Cloud misconfiguration"
    ],
    "answer": 1,
    "why": "Semantic drift occurs when the actual meaning or interpretation of data diverges from what the interface documentation specifies."
  },
  {
    "id": 169,
    "domain": "Quiz 1729465",
    "title": "Question 169",
    "type": "single",
    "prompt": "The five stages of the risk management process are identification, assessment, prioritization, response, and:",
    "choices": [
      "Escalation",
      "Monitoring",
      "Documentation",
      "Closure by the sponsor"
    ],
    "answer": 1,
    "why": "The five-stage risk management process concludes with monitoring—tracking indicators and triggers over time."
  },
  {
    "id": 170,
    "domain": "Quiz 1729465",
    "title": "Question 170",
    "type": "single",
    "prompt": "A fix requiring a decision from a team with different priorities is:",
    "choices": [
      "A technical risk",
      "An organisational dependency risk",
      "A schedule estimate risk",
      "A product risk only"
    ],
    "answer": 1,
    "why": "Needing a decision or fix from another team with competing priorities is an organisational dependency risk."
  },
  {
    "id": 171,
    "domain": "Quiz 1729465",
    "title": "Question 171",
    "type": "single",
    "prompt": "Likelihood and impact should be assigned on:",
    "choices": [
      "An informal sense of concern",
      "A defined scale, justified by project-specific evidence",
      "The industry category average",
      "The sponsor's preference"
    ],
    "answer": 1,
    "why": "Risk likelihood and impact scores should use a defined scale backed by project-specific evidence rather than guesswork."
  },
  {
    "id": 172,
    "domain": "Quiz 1729465",
    "title": "Question 172",
    "type": "single",
    "prompt": "Priority in a risk register is typically computed as:",
    "choices": [
      "Impact minus likelihood",
      "Likelihood multiplied by impact",
      "The number of affected components",
      "The cost of mitigation"
    ],
    "answer": 1,
    "why": "Risk priority (exposure) is standardly calculated by multiplying likelihood by impact."
  },
  {
    "id": 173,
    "domain": "Quiz 1729465",
    "title": "Question 173",
    "type": "single",
    "prompt": "A trigger threshold must be:",
    "choices": [
      "Reviewed only after the risk materialises",
      "Observable and measurable before the event",
      "Set by the customer",
      "Expressed as a currency amount"
    ],
    "answer": 1,
    "why": "A trigger threshold must be observable and measurable before the risk materialises so the team has time to execute the contingency plan."
  },
  {
    "id": 174,
    "domain": "Quiz 1729465",
    "title": "Question 174",
    "type": "single",
    "prompt": "Removing the risk source entirely is which strategy?",
    "choices": [
      "Avoid",
      "Transfer",
      "Mitigate",
      "Accept"
    ],
    "answer": 0,
    "why": "Risk avoidance eliminates the risk entirely by changing scope, architecture, or approach to remove the risk source."
  },
  {
    "id": 175,
    "domain": "Quiz 1729465",
    "title": "Question 175",
    "type": "single",
    "prompt": "Acceptance becomes a failure when it:",
    "choices": [
      "Applies to a low-impact risk",
      "Happens by default rather than by decision",
      "Is documented in the register",
      "Includes a contingency plan"
    ],
    "answer": 1,
    "why": "Acceptance fails when it happens passively by default or neglect rather than through a deliberate, documented decision."
  },
  {
    "id": 176,
    "domain": "Quiz 1729465",
    "title": "Question 176",
    "type": "single",
    "prompt": "\"We will monitor this closely\" fails as an indicator because it is:",
    "choices": [
      "Too pessimistic",
      "Not observable or measurable",
      "Not categorised",
      "Not approved"
    ],
    "answer": 1,
    "why": "Stating 'we will monitor closely' is not an observable, measurable indicator or threshold that can trigger concrete action."
  },
  {
    "id": 177,
    "domain": "Quiz 1729465",
    "title": "Question 177",
    "type": "single",
    "prompt": "Under the AI-use matrix, an AI tool may suggest risk categories but may not:",
    "choices": [
      "Be used at any stage",
      "Assign the likelihood, impact, or priority for your actual project",
      "Be disclosed in the submission",
      "Produce generic mitigation strategies"
    ],
    "answer": 1,
    "why": "Under the AI-use matrix, AI may suggest generic risk categories, but the team must assess and justify likelihood, impact, and priority using project-specific evidence."
  },
  {
    "id": 178,
    "domain": "Quiz 1729465",
    "title": "Question 178",
    "type": "single",
    "prompt": "Release and deployment management covers everything between:",
    "choices": [
      "Requirements and design",
      "\"The code is written\" and \"the users are served\"",
      "Contract signature and kickoff",
      "Testing and retirement"
    ],
    "answer": 1,
    "why": "Release and deployment management bridges the gap between completed code and reliably serving live users."
  },
  {
    "id": 179,
    "domain": "Quiz 1729465",
    "title": "Question 179",
    "type": "single",
    "prompt": "Which risk is distinctive to deploying in an integrated environment?",
    "choices": [
      "The build may fail",
      "Deploying one side of an integration can break the other",
      "The test suite may be slow",
      "Documentation may be incomplete"
    ],
    "answer": 1,
    "why": "In integrated environments, deploying one side of an interface can break the other side if contract compatibility is not preserved."
  },
  {
    "id": 180,
    "domain": "Quiz 1729465",
    "title": "Question 180",
    "type": "single",
    "prompt": "A risk register written once and never revisited is:",
    "choices": [
      "A completed control",
      "A document rather than a process",
      "An acceptable minimum standard",
      "Evidence of low project risk"
    ],
    "answer": 1,
    "why": "A static risk register that is never updated or monitored is merely a document, not an active risk management process."
  },
  {
    "id": 181,
    "domain": "Quiz 1729465",
    "title": "Question 181",
    "type": "single",
    "prompt": "Deployment instructions must be included so that:",
    "choices": [
      "Auditors are satisfied",
      "The deployment is reproducible without tribal knowledge",
      "Working hours are documented",
      "The schedule is justified"
    ],
    "answer": 1,
    "why": "Explicit deployment instructions ensure releases are repeatable and do not depend on undocumented tribal knowledge."
  },
  {
    "id": 182,
    "domain": "Quiz 1729465",
    "title": "Question 182",
    "type": "single",
    "prompt": "When EXPANDING an interface, the correct deployment order is:",
    "choices": [
      "Provider first, then consumer",
      "Consumer first, then provider",
      "Both simultaneously",
      "Order is irrelevant"
    ],
    "answer": 0,
    "why": "When expanding an interface, the provider must deploy the new capability first so consumers can safely begin calling it afterward."
  },
  {
    "id": 183,
    "domain": "Quiz 1729465",
    "title": "Question 183",
    "type": "single",
    "prompt": "Big bang deployment is characterised by:",
    "choices": [
      "Replacing everything at once, affecting every user if the release is bad",
      "Routing a small share of traffic to the new version",
      "Maintaining two full environments",
      "Replacing instances gradually"
    ],
    "answer": 0,
    "why": "Big bang deployment replaces the entire system at once, exposing all users to failure if the release is defective."
  },
  {
    "id": 184,
    "domain": "Quiz 1729465",
    "title": "Question 184",
    "type": "single",
    "prompt": "Canary deployment principally offers:",
    "choices": [
      "The smallest blast radius, given metrics good enough to judge",
      "The lowest infrastructure cost",
      "Instant rollback with no extra capacity",
      "Elimination of verification"
    ],
    "answer": 0,
    "why": "Canary deployment routes a small fraction of traffic to the new version first, minimising blast radius while real metrics validate health."
  },
  {
    "id": 185,
    "domain": "Quiz 1729465",
    "title": "Question 185",
    "type": "single",
    "prompt": "Which strategy requires two versions to be compatible simultaneously?",
    "choices": [
      "Big bang",
      "Rolling",
      "Blue-green with instant switch",
      "None of them"
    ],
    "answer": 1,
    "why": "Rolling deployment replaces instances incrementally, requiring the old and new versions to coexist and remain compatible."
  },
  {
    "id": 186,
    "domain": "Quiz 1729465",
    "title": "Question 186",
    "type": "single",
    "prompt": "A pre-release quality checklist converts metrics from:",
    "choices": [
      "Qualitative judgements into numbers",
      "Things measured afterwards into gates passed beforehand",
      "Product measures into process measures",
      "Team concerns into customer concerns"
    ],
    "answer": 1,
    "why": "A pre-release checklist turns quality metrics into mandatory go/no-go gates verified before a release reaches users."
  },
  {
    "id": 187,
    "domain": "Quiz 1729465",
    "title": "Question 187",
    "type": "single",
    "prompt": "A risk affecting the quality or performance of the software is:",
    "choices": [
      "Project risk",
      "Product risk",
      "Business risk",
      "Schedule risk"
    ],
    "answer": 1,
    "why": "Product risks directly threaten the quality, reliability, or performance of the delivered software."
  },
  {
    "id": 188,
    "domain": "Quiz 1729465",
    "title": "Question 188",
    "type": "single",
    "prompt": "Which item belongs on a pre-release checklist for an integrated system?",
    "choices": [
      "Story points completed",
      "Contract tests passing on both sides of every integration point",
      "Sprint velocity",
      "Number of code reviews"
    ],
    "answer": 1,
    "why": "Passing contract tests on both sides of every integration point directly verifies integration readiness before release."
  },
  {
    "id": 189,
    "domain": "Quiz 1729465",
    "title": "Question 189",
    "type": "single",
    "prompt": "An AI tool may assign likelihood and impact values for your project under the course AI-use matrix.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Under the course AI-use matrix, teams must assign and justify risk scores themselves using project-specific evidence."
  },
  {
    "id": 190,
    "domain": "Quiz 1729465",
    "title": "Question 190",
    "type": "single",
    "prompt": "Deployment frequency itself causes lower change failure rates.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Frequency alone does not improve quality; lower failure rates come from the smaller batch sizes and automated testing that enable frequent delivery."
  },
  {
    "id": 191,
    "domain": "Quiz 1729465",
    "title": "Question 191",
    "type": "multi",
    "prompt": "Which are stages of the release and deployment life cycle?",
    "chooseCount": 5,
    "choices": [
      "Plan the release scope and window",
      "Build and package a versioned release unit",
      "Deploy in a sequence that protects consumers",
      "Verify with real health checks",
      "Close the release or roll it back cleanly",
      "Archive the requirements specification"
    ],
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "The release lifecycle spans planning scope/windows, building versioned packages, sequencing deployment, verifying health, and closing or rolling back."
  },
  {
    "id": 192,
    "domain": "Quiz 1729465",
    "title": "Question 192",
    "type": "multi",
    "prompt": "Which items belong on a pre-release quality checklist for an integrated system?",
    "chooseCount": 5,
    "choices": [
      "Contract tests passing on both sides of every integration point",
      "Failure paths tested: timeout, error, malformed, duplicate",
      "Performance verified at expected load with the degradation point known",
      "Rollback procedure rehearsed, not merely written",
      "Monitoring and alerting in place before traffic arrives",
      "All story points closed for the sprint"
    ],
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "A pre-release integration checklist verifies contract tests, failure-path tests, load performance, rehearsed rollbacks, and active monitoring."
  },
  {
    "id": 193,
    "domain": "Quiz 1729465",
    "title": "Question 193",
    "type": "single",
    "prompt": "Which scoring justification is credible?",
    "choices": [
      "\"Integration risks are usually medium\"",
      "\"This partner missed two of the last three release dates\"",
      "\"The team feels uneasy about it\"",
      "\"Similar projects often have this problem\""
    ],
    "answer": 1,
    "why": "Citing specific historical evidence ('missed two of the last three release dates') is far more credible than vague feelings or generic averages."
  },
  {
    "id": 194,
    "domain": "Quiz 1729465",
    "title": "Question 194",
    "type": "single",
    "prompt": "Which stage is most often omitted in practice?",
    "choices": [
      "Identification",
      "Assessment",
      "Response",
      "Monitoring"
    ],
    "answer": 3,
    "why": "Monitoring is the most frequently omitted stage in practice, leaving risk registers stale after initial planning."
  },
  {
    "id": 195,
    "domain": "Quiz 1729465",
    "title": "Question 195",
    "type": "single",
    "prompt": "A monitoring indicator must be something that:",
    "choices": [
      "Confirms the risk occurred",
      "Signals the risk is materialising, before it does",
      "Measures mitigation cost",
      "Records who identified the risk"
    ],
    "answer": 1,
    "why": "An effective monitoring indicator provides an early warning signal that a risk is starting to materialise before full impact hits."
  },
  {
    "id": 196,
    "domain": "Quiz 1729465",
    "title": "Question 196",
    "type": "single",
    "prompt": "Which metric is preferable because it ties to a user-visible outcome?",
    "choices": [
      "Lines of code written",
      "Number of test cases",
      "Change failure rate",
      "Number of commits"
    ],
    "answer": 2,
    "why": "Change failure rate directly reflects how often releases cause user-visible incidents or rollbacks, unlike vanity counts like lines of code."
  },
  {
    "id": 197,
    "domain": "Quiz 1729465",
    "title": "Question 197",
    "type": "single",
    "prompt": "A metric that changes no decision is best described as:",
    "choices": [
      "A leading indicator",
      "Overhead",
      "A lagging indicator",
      "A quality gate"
    ],
    "answer": 1,
    "why": "Collecting a metric that never informs or changes any engineering decision is pure measurement overhead."
  },
  {
    "id": 198,
    "domain": "Quiz 1729465",
    "title": "Question 198",
    "type": "single",
    "prompt": "A single event can belong to more than one risk category.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: A single event (such as a key engineer leaving) can simultaneously create project, product, and business risks."
  },
  {
    "id": 199,
    "domain": "Quiz 1729465",
    "title": "Question 199",
    "type": "single",
    "prompt": "Which risk is distinctive to integration rather than software projects generally?",
    "choices": [
      "An estimate proves optimistic",
      "A dependency's uptime is outside your control",
      "A developer leaves the team",
      "The budget is reduced"
    ],
    "answer": 1,
    "why": "Relying on an external dependency whose uptime is outside your control is a risk distinctive to integrated systems."
  },
  {
    "id": 200,
    "domain": "Quiz 1729465",
    "title": "Question 200",
    "type": "single",
    "prompt": "Which is a PROCESS quality metric?",
    "choices": [
      "Defect density",
      "Cyclomatic complexity",
      "Change failure rate",
      "Coupling between modules"
    ],
    "answer": 2,
    "why": "Change failure rate measures the reliability of the release process, whereas defect density, complexity, and coupling measure the product."
  },
  {
    "id": 201,
    "domain": "Quiz 1729465",
    "title": "Question 201",
    "type": "single",
    "prompt": "Testing a database migration \"forward and backward\" means verifying:",
    "choices": [
      "That it runs on two database engines",
      "That it can be applied and also reversed",
      "That it is idempotent",
      "That it completes within a time limit"
    ],
    "answer": 1,
    "why": "Testing a migration forward and backward verifies both that the schema change applies cleanly and that it can be safely reversed."
  },
  {
    "id": 202,
    "domain": "Quiz 1729465",
    "title": "Question 202",
    "type": "multi",
    "prompt": "Which are categories of risk?",
    "chooseCount": 3,
    "choices": [
      "Project risk",
      "Product risk",
      "Business risk",
      "Compiler risk"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Software risks are commonly classified into project (schedule/resources), product (quality/performance), and business (market/strategic) risks."
  },
  {
    "id": 203,
    "domain": "Quiz 1729465",
    "title": "Question 203",
    "type": "multi",
    "prompt": "Which are true of continuous delivery's effect on quality?",
    "chooseCount": 3,
    "choices": [
      "Smaller releases fail less often and are cheaper to reverse",
      "The benefit comes from the automation required, not the cadence itself",
      "An untrusted test suite makes faster delivery deliver defects faster",
      "Frequency alone guarantees a lower change failure rate"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Continuous delivery reduces failure rates through smaller, easily reversible releases and strong test automation—not by release speed alone."
  },
  {
    "id": 204,
    "domain": "Quiz 1729465",
    "title": "Question 204",
    "type": "single",
    "prompt": "Your partner commits to 99% availability but you promised users 99.9%. This is:",
    "choices": [
      "Semantic drift",
      "Contract change",
      "SLA mismatch",
      "Organisational dependency"
    ],
    "answer": 2,
    "why": "Promising 99.9% availability while depending on a partner offering only 99% is an SLA mismatch."
  },
  {
    "id": 205,
    "domain": "Quiz 1729465",
    "title": "Question 205",
    "type": "single",
    "prompt": "A deployment plan with no rollback path is:",
    "choices": [
      "Acceptable for small releases",
      "A one-way door the team has chosen not to notice",
      "Standard under continuous delivery",
      "A requirement of blue-green deployment"
    ],
    "answer": 1,
    "why": "Deploying without a tested rollback path creates an irreversible one-way door in production."
  },
  {
    "id": 206,
    "domain": "Quiz 1729465",
    "title": "Question 206",
    "type": "single",
    "prompt": "A provider is acquired and deprecates the service you depend on. This is principally:",
    "choices": [
      "Project risk only",
      "Product risk only",
      "Business risk, though it carries project and product consequences",
      "Not a risk, being outside your control"
    ],
    "answer": 2,
    "why": "A vendor acquisition and service deprecation is primarily a business risk, though it cascades into project schedule and product architecture."
  },
  {
    "id": 207,
    "domain": "Quiz 1729465",
    "title": "Question 207",
    "type": "single",
    "prompt": "A team with excellent process metrics but frequent user-reported defects shows that:",
    "choices": [
      "The process metrics must be wrong",
      "Good process quality does not guarantee good product quality",
      "Product metrics are unnecessary",
      "The users are mistaken"
    ],
    "answer": 1,
    "why": "High delivery speed and process metrics do not guarantee product quality if user-facing defects still escape to production."
  },
  {
    "id": 208,
    "domain": "Quiz 1729465",
    "title": "Question 208",
    "type": "single",
    "prompt": "Monitoring is the stage of risk management most often omitted.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Teams often identify and assess risks upfront but fail to monitor indicators and triggers over the life of the project."
  },
  {
    "id": 209,
    "domain": "Quiz 1729511",
    "title": "Question 209",
    "type": "single",
    "prompt": "Before we study it, what do you expect an \"interface contract\" is?",
    "choices": [
      "A legal agreement signed by both organisations",
      "A written statement of what consumers may rely on and what the provider guarantees",
      "A shared understanding between the two development teams",
      "The source code of the provider"
    ],
    "answer": 1,
    "why": "An interface contract is an explicit specification of what consumers can rely on and what the provider guarantees to deliver and uphold."
  },
  {
    "id": 210,
    "domain": "Quiz 1729511",
    "title": "Question 210",
    "type": "single",
    "prompt": "Once other systems are using your interface, what do you expect a change to it should be treated as?",
    "choices": [
      "A routine internal refactoring",
      "A breaking change until you have proved otherwise",
      "A documentation update",
      "Something that needs no notice if the version number changes"
    ],
    "answer": 1,
    "why": "Once consumers depend on a published interface, any change must be treated as potentially breaking until proven backward-compatible."
  },
  {
    "id": 211,
    "domain": "Quiz 1729511",
    "title": "Question 211",
    "type": "single",
    "prompt": "You need to rename a field in your published interface. What order do you expect the steps should follow?",
    "choices": [
      "Rename it and tell consumers afterwards",
      "Add the new name alongside the old, let consumers move, then remove the old one",
      "Remove the old name, then add the new one",
      "Change both in a single release with advance notice"
    ],
    "answer": 1,
    "why": "The expand-then-contract pattern adds the new field alongside the old, gives consumers time to migrate, and removes the old field only after traffic ceases."
  },
  {
    "id": 212,
    "domain": "Quiz 1729511",
    "title": "Question 212",
    "type": "single",
    "prompt": "Before we study it, what do you expect a \"unit test\" tells you about an integration?",
    "choices": [
      "That the two systems work together correctly",
      "Only that your own piece is internally correct",
      "That the network is reliable",
      "That the contract is honoured"
    ],
    "answer": 1,
    "why": "Unit tests verify that your own component behaves correctly in isolation, not that it integrates properly with external systems."
  },
  {
    "id": 213,
    "domain": "Quiz 1729511",
    "title": "Question 213",
    "type": "single",
    "prompt": "What do you expect a test with both systems actually running would catch that a contract test would not?",
    "choices": [
      "Violations of the published contract",
      "Problems nobody thought to write into the contract",
      "Syntax errors in the provider",
      "Formatting issues in the logs"
    ],
    "answer": 1,
    "why": "Running both systems together uncovers emergent integration issues and unstated assumptions that were never captured in the contract."
  },
  {
    "id": 214,
    "domain": "Quiz 1729511",
    "title": "Question 214",
    "type": "single",
    "prompt": "In an integration team, what do you expect \"done\" should mean for a piece of work?",
    "choices": [
      "The code is committed and compiles",
      "It works with the other side, evidenced by tests against the interface",
      "The developer has finished writing it",
      "It has passed code review"
    ],
    "answer": 1,
    "why": "In an integration project, work is only 'done' when verified against the shared interface with the other side."
  },
  {
    "id": 215,
    "domain": "Quiz 1729511",
    "title": "Question 215",
    "type": "single",
    "prompt": "Before we study it, what do you expect happens when two teams build both sides separately and integrate at the end?",
    "choices": [
      "It is efficient, since each team works undisturbed",
      "The problems all surface at once, late, when they are most expensive",
      "It works well if both followed the specification",
      "It is the standard recommended approach"
    ],
    "answer": 1,
    "why": "Deferring integration until the end causes contract mismatches and assumptions to surface simultaneously when they are most expensive to fix."
  },
  {
    "id": 216,
    "domain": "Quiz 1729511",
    "title": "Question 216",
    "type": "single",
    "prompt": "Before we study it, what do you expect \"service-oriented architecture\" means?",
    "choices": [
      "Software offered as a paid subscription",
      "Building systems from reusable capabilities called through published interfaces",
      "A style of user interface design",
      "Hosting software on someone else's servers"
    ],
    "answer": 1,
    "why": "Service-oriented architecture structures systems around reusable capabilities accessed through well-defined, published service interfaces."
  },
  {
    "id": 217,
    "domain": "Quiz 1729511",
    "title": "Question 217",
    "type": "single",
    "prompt": "A team splits one system into fifteen independently deployed services. What do you expect they gain and lose?",
    "choices": [
      "Gain simplicity everywhere; lose nothing",
      "Gain independent deployment and scaling; lose operational simplicity and easy debugging",
      "Gain speed; lose security",
      "Gain nothing measurable"
    ],
    "answer": 1,
    "why": "Splitting into many independent services enables independent deployment and scaling, at the cost of higher operational complexity and harder debugging."
  },
  {
    "id": 218,
    "domain": "Quiz 1729511",
    "title": "Question 218",
    "type": "single",
    "prompt": "Before we study it, what do you expect \"REST\" primarily describes?",
    "choices": [
      "A specific software product",
      "A set of design constraints for how systems talk over the web",
      "A programming language for services",
      "A database access method"
    ],
    "answer": 1,
    "why": "REST is an architectural style defined by a set of design constraints (statelessness, uniform interface, cacheability) for distributed hypermedia systems."
  },
  {
    "id": 219,
    "domain": "Quiz 1729511",
    "title": "Question 219",
    "type": "single",
    "prompt": "You cannot change a legacy system's data model, but you do not want it shaping your new design. What do you expect the approach should be?",
    "choices": [
      "Adopt their model throughout your system for consistency",
      "Put a translating layer between them so their model stops at the boundary",
      "Rewrite the legacy system first",
      "Avoid integrating with it at all"
    ],
    "answer": 1,
    "why": "An anti-corruption translating layer isolates your new system's domain model from an unchangeable legacy system's data structures."
  },
  {
    "id": 220,
    "domain": "Quiz 1729511",
    "title": "Question 220",
    "type": "single",
    "prompt": "You expect that adding and removing an interface field in the same release is safe if consumers are notified.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Removing an old field in the same release it is replaced gives consumers no migration window and breaks existing callers."
  },
  {
    "id": 221,
    "domain": "Quiz 1729511",
    "title": "Question 221",
    "type": "single",
    "prompt": "You expect that micro-services are simply a more modern and therefore better choice than a central bus.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Micro-services and central buses involve architectural trade-offs; neither is universally better regardless of context."
  },
  {
    "id": 222,
    "domain": "Quiz 1729511",
    "title": "Question 222",
    "type": "single",
    "prompt": "What do you expect the difference is between a field being absent, empty, and zero?",
    "choices": [
      "They are interchangeable in practice",
      "Three distinct states that must each be specified, or the two sides will disagree",
      "Only a concern in strongly typed languages",
      "A database implementation detail"
    ],
    "answer": 1,
    "why": "Absent, empty, and zero represent distinct semantic states (e.g., unknown vs. blank vs. numeric 0) that must be explicitly defined in contracts."
  },
  {
    "id": 223,
    "domain": "Quiz 1729511",
    "title": "Question 223",
    "type": "single",
    "prompt": "Your system sends a timestamp without stating its timezone. What do you expect happens?",
    "choices": [
      "The partner will infer it correctly from context",
      "The partner may interpret it in their own default, producing wrong results silently",
      "The transfer will be rejected",
      "Nothing, since timestamps are universal"
    ],
    "answer": 1,
    "why": "Omitting a timezone forces the receiver to apply its own default assumption, leading to silent timestamp corruption."
  },
  {
    "id": 224,
    "domain": "Quiz 1729511",
    "title": "Question 224",
    "type": "single",
    "prompt": "Before we study it, what do you expect \"idempotent\" means for an operation?",
    "choices": [
      "It always returns the same value",
      "Doing it twice has the same effect as doing it once",
      "It cannot fail",
      "It runs in constant time"
    ],
    "answer": 1,
    "why": "An idempotent operation produces the same system state whether it is executed once or multiple times, making retries safe."
  },
  {
    "id": 225,
    "domain": "Quiz 1729511",
    "title": "Question 225",
    "type": "single",
    "prompt": "Data arrives from a partner organisation. What do you expect you should do with it?",
    "choices": [
      "Trust it, since they are contractually bound to send valid data",
      "Validate it before use, regardless of the contract",
      "Store it unchecked and validate later if problems appear",
      "Accept it only if it is XML"
    ],
    "answer": 1,
    "why": "External partner data crosses a trust boundary and must always be validated on arrival, regardless of contractual guarantees."
  },
  {
    "id": 226,
    "domain": "Quiz 1729511",
    "title": "Question 226",
    "type": "single",
    "prompt": "Before we study it, what do you expect changes about coding standards when your code sits at a boundary with another organisation?",
    "choices": [
      "Nothing; standards are internal team preferences",
      "They become the mechanism by which two independently built systems stay compatible",
      "They matter less, since the partner cannot see your code",
      "They are replaced by the partner's standards"
    ],
    "answer": 1,
    "why": "At an organisational boundary, coding and schema standards become the shared discipline that keeps independently built systems compatible."
  },
  {
    "id": 227,
    "domain": "Quiz 1729511",
    "title": "Question 227",
    "type": "single",
    "prompt": "What do you expect a test could verify without the partner system being available at all?",
    "choices": [
      "Nothing meaningful",
      "That your side behaves exactly as the written contract says it will",
      "Only performance under load",
      "Only the user interface"
    ],
    "answer": 1,
    "why": "Contract tests verify that your implementation conforms to the written interface specification without needing the live partner system."
  },
  {
    "id": 228,
    "domain": "Quiz 1729511",
    "title": "Question 228",
    "type": "single",
    "prompt": "Why do you expect such a test would be valuable?",
    "choices": [
      "It executes more code paths than other tests",
      "It runs fast and often, so drift from the contract is caught immediately",
      "It removes the need for other tests",
      "It requires no maintenance"
    ],
    "answer": 1,
    "why": "Contract tests run fast and frequently in CI, catching interface drift immediately without waiting for slow end-to-end environments."
  },
  {
    "id": 229,
    "domain": "Quiz 1729511",
    "title": "Question 229",
    "type": "single",
    "prompt": "Which situation do you expect an integration test suite must cover, beyond the successful exchange?",
    "choices": [
      "Only authentication failures",
      "Timeout, error responses, malformed data, unavailability, and duplicate delivery",
      "Only performance under peak load",
      "Only cases the partner requests"
    ],
    "answer": 1,
    "why": "Integration test suites must exercise failure modes—timeouts, error codes, malformed payloads, downtime, and duplicate messages—not just happy paths."
  },
  {
    "id": 230,
    "domain": "Quiz 1729511",
    "title": "Question 230",
    "type": "single",
    "prompt": "Before we study it, what do you expect makes one interface definition a \"stronger contract\" than another?",
    "choices": [
      "The length of its documentation",
      "How precisely and machine-checkably it states what may be sent and returned",
      "Whether it uses XML rather than JSON",
      "Whether it was written by a senior engineer"
    ],
    "answer": 1,
    "why": "A contract is stronger when it is precise and machine-checkable (e.g., strict schemas), leaving no room for ambiguous interpretation."
  },
  {
    "id": 231,
    "domain": "Quiz 1729511",
    "title": "Question 231",
    "type": "single",
    "prompt": "Your system returns error code 500 for both \"invalid input\" and \"database unavailable\". What do you expect the consumer can do?",
    "choices": [
      "Handle both correctly, since the code is the same",
      "Nothing sensible, because they cannot tell whether retrying would help",
      "Look up the difference in your logs",
      "Assume it is always their fault"
    ],
    "answer": 1,
    "why": "Returning a generic 500 for both client input errors and transient outages prevents consumers from knowing whether retrying will succeed."
  },
  {
    "id": 232,
    "domain": "Quiz 1729511",
    "title": "Question 232",
    "type": "single",
    "prompt": "Before we study it, what do you expect makes integrating an old, unchangeable system difficult?",
    "choices": [
      "Old code is always badly written",
      "It may only offer batch access, undocumented behaviour, and fixed availability windows",
      "It cannot connect to a network",
      "It is written in a language nobody knows"
    ],
    "answer": 1,
    "why": "Legacy systems often restrict integration to batch files, undocumented quirks, and rigid maintenance windows."
  },
  {
    "id": 233,
    "domain": "Quiz 1729511",
    "title": "Question 233",
    "type": "single",
    "prompt": "You expect that data from a partner organisation can be trusted because a contract exists.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Contracts do not prevent bugs or malformed payloads from partners; incoming data across trust boundaries must always be validated."
  },
  {
    "id": 234,
    "domain": "Quiz 1729511",
    "title": "Question 234",
    "type": "single",
    "prompt": "Beyond the operation names and parameters, what do you expect a useful contract must state?",
    "choices": [
      "The provider's team structure",
      "The meaning of each field, every error that can be returned, and how the contract may change",
      "The physical server locations",
      "The provider's test coverage"
    ],
    "answer": 1,
    "why": "A useful contract goes beyond signatures to specify field semantics, all possible error responses, and versioning/evolution rules."
  },
  {
    "id": 235,
    "domain": "Quiz 1729511",
    "title": "Question 235",
    "type": "single",
    "prompt": "You expect that a contract test can be run without the partner system being available.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: Contract tests validate your side against a formal specification or mock, so they run without the partner system online."
  },
  {
    "id": 236,
    "domain": "Quiz 1729511",
    "title": "Question 236",
    "type": "single",
    "prompt": "You expect that integrating both sides at the end of a project is more efficient than integrating continuously.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Continuous integration catches boundary mismatches early and cheaply, whereas big-bang end-of-project integration is far riskier."
  },
  {
    "id": 237,
    "domain": "Quiz 1729511",
    "title": "Question 237",
    "type": "single",
    "prompt": "A network glitch causes your payment request to be delivered twice. What do you expect the consequence could be?",
    "choices": [
      "None; duplicates are discarded automatically",
      "The customer is charged twice, unless the operation was designed to prevent it",
      "The system will crash",
      "The second request will always be rejected"
    ],
    "answer": 1,
    "why": "Without idempotency keys or deduplication, a retried payment request can charge the customer twice."
  },
  {
    "id": 238,
    "domain": "Quiz 1729511",
    "title": "Question 238",
    "type": "single",
    "prompt": "Why do you expect adding and removing must not happen in one release?",
    "choices": [
      "It complicates the release notes",
      "Consumers get no window in which to migrate, so they break",
      "It doubles the deployment time",
      "It violates versioning conventions"
    ],
    "answer": 1,
    "why": "Adding and removing in a single release leaves consumers with no overlap window to migrate, causing immediate breakage."
  },
  {
    "id": 239,
    "domain": "Quiz 1729511",
    "title": "Question 239",
    "type": "multi",
    "prompt": "Which of these have you personally done before this course? Select all that apply.",
    "chooseCount": 5,
    "choices": [
      "Written code that calls a service you did not write",
      "Written a test that checks your code against a documented interface",
      "Deliberately tested what happens when a dependency fails",
      "Changed an interface other code depended on",
      "Worked with a system you were not permitted to modify"
    ],
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "This pre-course self-reflection item records prior personal experience across all five common integration and boundary scenarios."
  },
  {
    "id": 240,
    "domain": "Quiz 1729519",
    "title": "Question 240",
    "type": "single",
    "prompt": "What technical property do you expect makes a system most expensive to maintain?",
    "choices": [
      "A large number of files",
      "High coupling, so one change ripples into many places",
      "Use of an older programming language",
      "A large number of tests"
    ],
    "answer": 1,
    "why": "High coupling causes a single change to ripple across many modules, driving up the cost and risk of maintenance."
  },
  {
    "id": 241,
    "domain": "Quiz 1729519",
    "title": "Question 241",
    "type": "single",
    "prompt": "If maintenance work is put into the same backlog as new features, what do you expect happens?",
    "choices": [
      "It gets balanced fairly against features",
      "Preventive work loses to visible new features",
      "Maintenance is completed first",
      "Nothing changes"
    ],
    "answer": 1,
    "why": "When placed in the same backlog, invisible preventive maintenance routinely loses priority to visible new customer features."
  },
  {
    "id": 242,
    "domain": "Quiz 1729519",
    "title": "Question 242",
    "type": "single",
    "prompt": "For a system running for ten years, what share of the total cost do you expect maintenance takes?",
    "choices": [
      "A small fraction, once the build is complete",
      "The majority, often several times the original build cost",
      "Exactly half",
      "It cannot be estimated"
    ],
    "answer": 1,
    "why": "For long-lived systems, ongoing maintenance and evolution typically cost several times the original build cost."
  },
  {
    "id": 243,
    "domain": "Quiz 1729519",
    "title": "Question 243",
    "type": "single",
    "prompt": "Do you expect building something reusable costs the same as building it for one use?",
    "choices": [
      "Yes, if designed well from the start",
      "No, it costs noticeably more to generalise, document, version, and support",
      "No, it costs less, since the design is simpler",
      "It depends only on the language"
    ],
    "answer": 1,
    "why": "Building for reuse costs noticeably more upfront due to generalisation, consumer documentation, versioning, and support commitments."
  },
  {
    "id": 244,
    "domain": "Quiz 1729519",
    "title": "Question 244",
    "type": "single",
    "prompt": "If instead it is a running service every team calls, what do you expect?",
    "choices": [
      "Only consumers who upgrade are affected",
      "Every consumer is affected at once",
      "No consumer is affected",
      "Consumers can choose an older version"
    ],
    "answer": 1,
    "why": "When multiple teams call a single live running service, any change or regression affects every consumer immediately."
  },
  {
    "id": 245,
    "domain": "Quiz 1729519",
    "title": "Question 245",
    "type": "single",
    "prompt": "Before we study it, what do you expect a \"software product line\" means?",
    "choices": [
      "A company's full catalogue of unrelated products",
      "A family of related products built from a shared core with planned points of variation",
      "A sequence of releases of one product",
      "A production process for physical goods"
    ],
    "answer": 1,
    "why": "A software product line is a family of related products built from a shared core platform with planned variation points."
  },
  {
    "id": 246,
    "domain": "Quiz 1729519",
    "title": "Question 246",
    "type": "single",
    "prompt": "Which of these do you expect consumes the LARGEST share of maintenance effort?",
    "choices": [
      "Fixing defects",
      "Adapting to changed environments",
      "Adding and improving capability",
      "Restructuring to prevent future problems"
    ],
    "answer": 2,
    "why": "Perfective maintenance—adding and improving capabilities—typically consumes the largest share of maintenance effort."
  },
  {
    "id": 247,
    "domain": "Quiz 1729519",
    "title": "Question 247",
    "type": "single",
    "prompt": "You expect that restructuring code without adding features is wasted project time.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Preventive restructuring reduces technical debt and lowers the future cost of all other maintenance work."
  },
  {
    "id": 248,
    "domain": "Quiz 1729519",
    "title": "Question 248",
    "type": "multi",
    "prompt": "Which of these do you already believe? Select all that match your current view.",
    "chooseCount": 3,
    "choices": [
      "Most of a system's life is spent being changed, not being built",
      "Sharing a component creates a dependency in both directions",
      "A component that works is automatically reusable",
      "Code is harder to understand than it is to write"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "why": "True engineering principles recognise that systems spend most of their life in maintenance, shared components create bidirectional coupling, and code is harder to read than write (whereas working code is NOT automatically reusable)."
  },
  {
    "id": 249,
    "domain": "Quiz 1729519",
    "title": "Question 249",
    "type": "single",
    "prompt": "Which do you expect is most often skipped when a schedule tightens?",
    "choices": [
      "Fixing defects",
      "Adapting to environment changes",
      "Adding requested capability",
      "Restructuring to prevent future problems"
    ],
    "answer": 3,
    "why": "Preventive restructuring is most often skipped under schedule pressure because it produces no immediate visible feature."
  },
  {
    "id": 250,
    "domain": "Quiz 1729519",
    "title": "Question 250",
    "type": "single",
    "prompt": "A partner deprecates an encryption protocol and you must move to a newer one. What kind of work do you expect this is?",
    "choices": [
      "Fixing a defect in your system",
      "Adapting to a change in your environment",
      "Adding new capability for users",
      "Preventive restructuring"
    ],
    "answer": 1,
    "why": "Migrating protocols because a partner deprecated an older one is adaptive maintenance, responding to an external environment change."
  },
  {
    "id": 251,
    "domain": "Quiz 1729519",
    "title": "Question 251",
    "type": "single",
    "prompt": "In an integrated system, how far do you expect that question extends?",
    "choices": [
      "To your own modules only",
      "To systems in other organisations that use your published interface",
      "To the hardware vendor",
      "To the original requirements author"
    ],
    "answer": 1,
    "why": "In an integrated system, impact analysis must extend to external systems in other organisations that consume your published interface."
  },
  {
    "id": 252,
    "domain": "Quiz 1729519",
    "title": "Question 252",
    "type": "single",
    "prompt": "Before we study it, what do you expect \"software maintenance\" mostly involves?",
    "choices": [
      "Fixing defects reported by users",
      "Keeping the servers running",
      "Fixing defects, adapting to change, adding capability, and restructuring to keep future work affordable",
      "Replacing the system when it becomes outdated"
    ],
    "answer": 2,
    "why": "Software maintenance spans fixing defects, adapting to environmental changes, adding capabilities, and preventive restructuring."
  },
  {
    "id": 253,
    "domain": "Quiz 1729519",
    "title": "Question 253",
    "type": "single",
    "prompt": "Your team changes a published interface. What do you expect this actually changes?",
    "choices": [
      "Only your own documentation",
      "Every system that consumes it, whether or not they know yet",
      "Only the deployment scripts",
      "Nothing, if the version number stays the same"
    ],
    "answer": 1,
    "why": "Changing a published interface affects every system that consumes it, regardless of whether those teams have been notified."
  },
  {
    "id": 254,
    "domain": "Quiz 1729519",
    "title": "Question 254",
    "type": "single",
    "prompt": "During an incident, what do you expect is the single most useful question?",
    "choices": [
      "Who is on call",
      "What changed recently",
      "How many users are affected",
      "Which vendor supplies the hardware"
    ],
    "answer": 1,
    "why": "Asking 'what changed recently' is the fastest way to narrow down the root cause of a sudden production incident."
  },
  {
    "id": 255,
    "domain": "Quiz 1729519",
    "title": "Question 255",
    "type": "single",
    "prompt": "Under cloud hosting, the provider patches the platform. What do you expect remains your responsibility?",
    "choices": [
      "Nothing technical",
      "How you configure and use their services, and the consequences of getting it wrong",
      "Physical hardware replacement",
      "Data centre power"
    ],
    "answer": 1,
    "why": "Under the shared responsibility model, cloud customers remain responsible for how they configure and use the provider's services."
  },
  {
    "id": 256,
    "domain": "Quiz 1729519",
    "title": "Question 256",
    "type": "single",
    "prompt": "Roughly when do you expect that extra cost starts to pay back?",
    "choices": [
      "Immediately, on first use",
      "From around the second or third consumer",
      "Only after ten or more consumers",
      "Never; reuse is always a net cost"
    ],
    "answer": 1,
    "why": "The extra upfront cost of building a reusable component typically begins to pay back around the second or third consumer."
  },
  {
    "id": 257,
    "domain": "Quiz 1729519",
    "title": "Question 257",
    "type": "single",
    "prompt": "\"Documentation good enough for another team to use it without reading the source\" means covering what?",
    "choices": [
      "The internal algorithms",
      "How to call it, what the values mean, what errors it returns, and how to configure it",
      "The commit history",
      "The build server settings"
    ],
    "answer": 1,
    "why": "Consumer-ready documentation must explain how to invoke the component, field meanings, error responses, and configuration without reading source code."
  },
  {
    "id": 258,
    "domain": "Quiz 1729519",
    "title": "Question 258",
    "type": "single",
    "prompt": "What do you expect makes that approach worth its up-front investment?",
    "choices": [
      "Any organisation with more than one product",
      "A genuine family of similar products to spread the cost across",
      "A large development team",
      "Use of agile methods"
    ],
    "answer": 1,
    "why": "The upfront investment in a product line platform is only justified when a genuine family of similar products exists to amortise the cost."
  },
  {
    "id": 259,
    "domain": "Quiz 1729519",
    "title": "Question 259",
    "type": "single",
    "prompt": "You publish a reusable component and later need to change its interface. What do you expect you need?",
    "choices": [
      "Nothing; consumers will adapt",
      "A record of who depends on it and a way for them to migrate",
      "A faster release process",
      "Permission from your manager"
    ],
    "answer": 1,
    "why": "Changing a reusable component's interface safely requires knowing who depends on it and providing a migration path."
  },
  {
    "id": 260,
    "domain": "Quiz 1729565",
    "title": "Question 260",
    "type": "single",
    "prompt": "Integrated change control means that no change reaches production without:",
    "choices": [
      "A full system rewrite",
      "A twelve-month notice period",
      "Approval from the customer's finance team",
      "Passing every gate: request, impact analysis, approval, implementation, release"
    ],
    "answer": 3,
    "why": "Integrated change control requires every production change to pass through request, impact analysis, approval, implementation, and release gates."
  },
  {
    "id": 261,
    "domain": "Quiz 1729565",
    "title": "Question 261",
    "type": "single",
    "prompt": "Refactoring is defined as improving internal structure while:",
    "choices": [
      "Reducing test coverage",
      "Adding new features",
      "Preserving external behaviour",
      "Changing the published interface"
    ],
    "answer": 2,
    "why": "Refactoring improves internal code structure while strictly preserving observable external behaviour."
  },
  {
    "id": 262,
    "domain": "Quiz 1729565",
    "title": "Question 262",
    "type": "single",
    "prompt": "Which organizational factor most increases maintenance cost?",
    "choices": [
      "A funded maintenance budget",
      "A named owner for each component",
      "Loss of the original developers with no knowledge transfer",
      "A regular review cadence"
    ],
    "answer": 2,
    "why": "Losing original developers without knowledge transfer leaves maintainers without critical context, sharply increasing maintenance cost."
  },
  {
    "id": 263,
    "domain": "Quiz 1729565",
    "title": "Question 263",
    "type": "single",
    "prompt": "Under cloud deployment, infrastructure patching shifts to the provider but which responsibility remains yours?",
    "choices": [
      "Configuration of the services you consume",
      "Data centre power management",
      "Physical server replacement",
      "Hypervisor upgrades"
    ],
    "answer": 0,
    "why": "Even when cloud providers patch infrastructure, configuring consumed services correctly remains the customer's responsibility."
  },
  {
    "id": 264,
    "domain": "Quiz 1729565",
    "title": "Question 264",
    "type": "single",
    "prompt": "What is the risk of folding maintenance into the ordinary agile backlog?",
    "choices": [
      "Impact analysis becomes impossible",
      "Preventive work competes with features and loses",
      "Technical debt becomes invisible",
      "Corrective work is released too quickly"
    ],
    "answer": 1,
    "why": "Folding maintenance into an ordinary agile feature backlog causes preventive work to lose priority against visible new features."
  },
  {
    "id": 265,
    "domain": "Quiz 1729565",
    "title": "Question 265",
    "type": "single",
    "prompt": "A defect corrupts timestamps arriving from a partner feed and is fixed. This is:",
    "choices": [
      "Perfective maintenance",
      "Preventive maintenance",
      "Adaptive maintenance",
      "Corrective maintenance"
    ],
    "answer": 3,
    "why": "Fixing a bug that corrupts incoming timestamps is corrective maintenance because it repairs a fault."
  },
  {
    "id": 266,
    "domain": "Quiz 1729565",
    "title": "Question 266",
    "type": "multi",
    "prompt": "Which of the following are stages of the generic maintenance process?",
    "chooseCount": 4,
    "choices": [
      "The change request is raised and recorded",
      "Impact analysis establishes what must change and what it risks",
      "A change control board accepts, defers, or rejects",
      "The change is implemented, tested, and documented",
      "The original requirements are discarded"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "The generic maintenance process includes raising a change request, impact analysis, change control board review, and implementation/testing/documentation."
  },
  {
    "id": 267,
    "domain": "Quiz 1729565",
    "title": "Question 267",
    "type": "single",
    "prompt": "Users request a bulk export feature on an existing integration. This is:",
    "choices": [
      "Preventive maintenance",
      "Perfective maintenance",
      "Adaptive maintenance",
      "Corrective maintenance"
    ],
    "answer": 1,
    "why": "Adding a new bulk export feature requested by users is perfective maintenance."
  },
  {
    "id": 268,
    "domain": "Quiz 1729565",
    "title": "Question 268",
    "type": "single",
    "prompt": "Which maintenance type is most commonly underfunded?",
    "choices": [
      "Adaptive",
      "Preventive",
      "Corrective",
      "Perfective"
    ],
    "answer": 1,
    "why": "Preventive maintenance is most commonly underfunded because its benefits are long-term rather than immediately visible."
  },
  {
    "id": 269,
    "domain": "Quiz 1729565",
    "title": "Question 269",
    "type": "single",
    "prompt": "Regression testing exists to confirm that:",
    "choices": [
      "Performance targets are met",
      "The documentation is current",
      "Fixing one thing did not break another",
      "The new feature works as specified"
    ],
    "answer": 2,
    "why": "Regression testing confirms that new changes or bug fixes have not broken existing functionality."
  },
  {
    "id": 270,
    "domain": "Quiz 1729565",
    "title": "Question 270",
    "type": "single",
    "prompt": "Which is typically the LARGEST single cost in maintenance work?",
    "choices": [
      "Deploying the change",
      "Running the test suite",
      "Program comprehension — understanding the existing system",
      "Writing the new code"
    ],
    "answer": 2,
    "why": "Program comprehension—understanding existing code and its interactions—is typically the single largest cost in maintenance."
  },
  {
    "id": 271,
    "domain": "Quiz 1729565",
    "title": "Question 271",
    "type": "single",
    "prompt": "Why does cloud deployment make adaptive maintenance continuous?",
    "choices": [
      "Provider services deprecate on the provider's schedule, not yours",
      "Cloud systems have no dependencies",
      "Providers never change their services",
      "Adaptive maintenance is automated by the provider"
    ],
    "answer": 0,
    "why": "Cloud providers deprecate and evolve services on their own schedules, requiring continuous adaptive maintenance from consumers."
  },
  {
    "id": 272,
    "domain": "Quiz 1729565",
    "title": "Question 272",
    "type": "single",
    "prompt": "Refactoring changes external behaviour in order to improve internal structure.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Refactoring improves internal structure while preserving external behaviour."
  },
  {
    "id": 273,
    "domain": "Quiz 1729639",
    "title": "Question 273",
    "type": "single",
    "prompt": "Which justification for a risk score do you expect is strongest?",
    "choices": [
      "\"Integration risks are usually medium\"",
      "\"This partner has missed two of their last three release dates\"",
      "\"The team is uneasy about this one\"",
      "\"Similar projects often hit this problem\""
    ],
    "answer": 1,
    "why": "Specific, project-based historical evidence (such as a partner missing two of three release dates) provides a credible basis for risk scoring."
  },
  {
    "id": 274,
    "domain": "Quiz 1729639",
    "title": "Question 274",
    "type": "single",
    "prompt": "Accepting a risk is a legitimate choice when it is:",
    "choices": [
      "Chosen because nobody had time to plan",
      "A deliberate decision, documented, with a fallback prepared",
      "Applied to every high-priority risk",
      "Agreed verbally in a meeting"
    ],
    "answer": 1,
    "why": "Risk acceptance is legitimate only when it is a deliberate, documented decision with a prepared fallback."
  },
  {
    "id": 275,
    "domain": "Quiz 1729639",
    "title": "Question 275",
    "type": "single",
    "prompt": "You deploy your side of an integration before the partner deploys theirs. What do you expect could happen?",
    "choices": [
      "Nothing; systems wait for each other",
      "Callers may be left using something that no longer exists, or calling something not yet there",
      "The deployment tool will prevent it",
      "The partner adapts automatically"
    ],
    "answer": 1,
    "why": "Deploying one side out of order leaves callers invoking removed interfaces or calling operations that do not yet exist."
  },
  {
    "id": 276,
    "domain": "Quiz 1729639",
    "title": "Question 276",
    "type": "single",
    "prompt": "A team has excellent delivery statistics but users report frequent defects. What do you expect this shows?",
    "choices": [
      "The statistics must be wrong",
      "A good process does not guarantee a good product",
      "The users are mistaken",
      "Product measures are unnecessary"
    ],
    "answer": 1,
    "why": "Strong delivery process metrics do not guarantee product quality if user-facing defects still reach production."
  },
  {
    "id": 277,
    "domain": "Quiz 1729639",
    "title": "Question 277",
    "type": "single",
    "prompt": "Before we study it, what do you expect a pre-release checklist is for?",
    "choices": [
      "Satisfying an audit requirement",
      "Turning things you would otherwise measure afterwards into conditions you pass beforehand",
      "Recording who approved the release",
      "Listing the features included"
    ],
    "answer": 1,
    "why": "A pre-release checklist turns quality metrics into explicit gates that must be passed before releasing to users."
  },
  {
    "id": 278,
    "domain": "Quiz 1729639",
    "title": "Question 278",
    "type": "single",
    "prompt": "A team reports \"our test coverage is 92%\". What do you expect this does not tell you?",
    "choices": [
      "How much of the code the tests execute",
      "Whether the tests actually check that results are correct",
      "Whether the tests run automatically",
      "How long the tests take"
    ],
    "answer": 1,
    "why": "Code coverage measures which lines executed, not whether the test assertions actually verify correct behaviour."
  },
  {
    "id": 279,
    "domain": "Quiz 1729639",
    "title": "Question 279",
    "type": "single",
    "prompt": "Which measure do you expect is easiest to make look good without improving anything?",
    "choices": [
      "Time to recover from an incident",
      "Proportion of releases that fail",
      "Test coverage percentage",
      "Defects reported by users"
    ],
    "answer": 2,
    "why": "Test coverage percentage is easily gamed by running code without meaningful assertions, making it weak evidence alone."
  },
  {
    "id": 280,
    "domain": "Quiz 1729639",
    "title": "Question 280",
    "type": "single",
    "prompt": "Your partner commits to 99% availability. You have promised your users 99.9%. What do you expect?",
    "choices": [
      "Your figure is achievable, since you control your own system",
      "You cannot meet your promise while depending on theirs",
      "They will raise their commitment on request",
      "The two figures are unrelated"
    ],
    "answer": 1,
    "why": "Your system's availability cannot exceed the availability of a critical external dependency you rely on synchronously."
  },
  {
    "id": 281,
    "domain": "Quiz 1729639",
    "title": "Question 281",
    "type": "single",
    "prompt": "A cloud setting, rather than a code defect, exposes data across a boundary. What do you expect this shows?",
    "choices": [
      "Cloud platforms are inherently insecure",
      "Configuration is as capable of causing harm as code, and needs the same care",
      "The provider is responsible for the exposure",
      "The risk is unavoidable"
    ],
    "answer": 1,
    "why": "A cloud misconfiguration exposing data shows that configuration is just as critical as code and requires the same rigour."
  },
  {
    "id": 282,
    "domain": "Quiz 1729639",
    "title": "Question 282",
    "type": "single",
    "prompt": "Before we study it, what do you expect \"risk management\" on a software project involves?",
    "choices": [
      "Buying insurance against project failure",
      "Identifying what could go wrong, judging how likely and serious it is, and deciding what to do",
      "Testing the system thoroughly",
      "Assigning blame when something goes wrong"
    ],
    "answer": 1,
    "why": "Risk management involves identifying potential failures, assessing their likelihood and impact, and planning responses."
  },
  {
    "id": 283,
    "domain": "Quiz 1729639",
    "title": "Question 283",
    "type": "single",
    "prompt": "Before we study it, how do you expect the likelihood of a risk should be judged?",
    "choices": [
      "By how worried the team feels",
      "By evidence from this specific project and these specific partners",
      "By what usually happens on projects of this type",
      "By the project sponsor's opinion"
    ],
    "answer": 1,
    "why": "Risk likelihood should be judged using concrete evidence from the specific project and partners involved."
  },
  {
    "id": 284,
    "domain": "Quiz 1729639",
    "title": "Question 284",
    "type": "single",
    "prompt": "Before we study it, what do you expect happens between \"the code is finished\" and \"users are using it\"?",
    "choices": [
      "Very little; the code is copied to a server",
      "Planning, packaging, sequencing, verifying, and preparing a way back",
      "Only testing",
      "Only approval from management"
    ],
    "answer": 1,
    "why": "Between finishing code and serving users lies release planning, packaging, deployment sequencing, verification, and rollback preparation."
  },
  {
    "id": 285,
    "domain": "Quiz 1729639",
    "title": "Question 285",
    "type": "single",
    "prompt": "Before we study it, which do you expect is safer: one large release every quarter, or small releases every week?",
    "choices": [
      "The quarterly release, since it is tested more thoroughly",
      "The weekly releases, since each contains less and is easier to reverse",
      "They carry the same risk",
      "It depends only on team size"
    ],
    "answer": 1,
    "why": "Frequent small releases are safer because each release carries less change and is far easier to diagnose and reverse."
  },
  {
    "id": 286,
    "domain": "Quiz 1729639",
    "title": "Question 286",
    "type": "single",
    "prompt": "If a team releases frequently without a test suite they trust, what do you expect?",
    "choices": [
      "Quality improves through practice",
      "They deliver defects faster",
      "Nothing changes measurably",
      "Releases become slower"
    ],
    "answer": 1,
    "why": "Releasing frequently without a trusted test suite simply delivers defects to production faster."
  },
  {
    "id": 287,
    "domain": "Quiz 1729639",
    "title": "Question 287",
    "type": "single",
    "prompt": "Before we study it, what do you expect the difference is between \"how we build software\" and \"the software we built\"?",
    "choices": [
      "There is no meaningful difference",
      "One describes the process and the other the product, and they are measured differently",
      "One is technical and the other managerial",
      "One matters to developers, the other to users"
    ],
    "answer": 1,
    "why": "How software is built is the process, while the software itself is the product; each requires distinct metrics."
  },
  {
    "id": 288,
    "domain": "Quiz 1729639",
    "title": "Question 288",
    "type": "single",
    "prompt": "Which item do you expect belongs on a release checklist for an integrated system?",
    "choices": [
      "The number of story points completed",
      "Evidence that both sides of every interface still agree",
      "The team's velocity for the sprint",
      "The number of code reviews held"
    ],
    "answer": 1,
    "why": "An integration release checklist must verify evidence that both sides of every interface still agree (e.g., passing contract tests)."
  },
  {
    "id": 289,
    "domain": "Quiz 1729639",
    "title": "Question 289",
    "type": "single",
    "prompt": "You expect that a risk which has not yet happened does not need a plan.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Effective risk management plans for high-priority risks before they materialise."
  },
  {
    "id": 290,
    "domain": "Quiz 1729639",
    "title": "Question 290",
    "type": "single",
    "prompt": "You expect that releasing more frequently is inherently riskier than releasing rarely.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: Frequent small releases reduce blast radius and make rollbacks easier compared to large infrequent releases."
  },
  {
    "id": 291,
    "domain": "Quiz 1729639",
    "title": "Question 291",
    "type": "single",
    "prompt": "You expect that a rollback plan is sufficient once it has been written down.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: A written rollback plan is untrustworthy until it has been rehearsed and verified."
  },
  {
    "id": 292,
    "domain": "Quiz 1729668",
    "title": "Question 292",
    "type": "single",
    "prompt": "Construction for integration differs from construction for a standalone module because:",
    "choices": [
      "Different languages must be used",
      "The interface is a contract with a party you do not control",
      "Testing becomes optional",
      "Coding standards no longer apply"
    ],
    "answer": 1,
    "why": "Construction for integration differs because the interface is a contract shared with an external party you do not control."
  },
  {
    "id": 293,
    "domain": "Quiz 1729668",
    "title": "Question 293",
    "type": "single",
    "prompt": "Once published and consumed, a change to a contract should be treated as:",
    "choices": [
      "A routine internal refactoring",
      "A breaking change until proved otherwise",
      "A documentation-only update",
      "A change requiring no notice"
    ],
    "answer": 1,
    "why": "Once published and consumed, any change to a contract must be treated as breaking until proven backward-compatible."
  },
  {
    "id": 294,
    "domain": "Quiz 1729668",
    "title": "Question 294",
    "type": "single",
    "prompt": "In the expand-then-contract sequence, the first step is to:",
    "choices": [
      "Add the new field or operation alongside the old one",
      "Remove the old field immediately",
      "Notify consumers after removing the old field",
      "Replace both in a single breaking release"
    ],
    "answer": 0,
    "why": "The expand-then-contract pattern begins by adding the new field or operation alongside the old one so existing consumers do not break."
  },
  {
    "id": 295,
    "domain": "Quiz 1729668",
    "title": "Question 295",
    "type": "single",
    "prompt": "The old field may be removed only after:",
    "choices": [
      "A fixed thirty-day period regardless of usage",
      "Verifying that no traffic remains on the old form",
      "The partner requests it",
      "The next major release"
    ],
    "answer": 1,
    "why": "The old field can only be safely removed after monitoring confirms no consumer traffic still uses it."
  },
  {
    "id": 296,
    "domain": "Quiz 1729668",
    "title": "Question 296",
    "type": "single",
    "prompt": "A unit test verifies:",
    "choices": [
      "That a component is internally correct in isolation",
      "That two systems work together end to end",
      "That one side honours the published contract",
      "That the network is reliable"
    ],
    "answer": 0,
    "why": "A unit test verifies that a single component works correctly in isolation from external dependencies."
  },
  {
    "id": 297,
    "domain": "Quiz 1729668",
    "title": "Question 297",
    "type": "single",
    "prompt": "Which test can run without the partner system available?",
    "choices": [
      "End-to-end live integration test",
      "Contract test",
      "Production canary test",
      "Manual partner acceptance test"
    ],
    "answer": 1,
    "why": "A contract test validates your side against the published interface specification without needing the live partner system online."
  },
  {
    "id": 298,
    "domain": "Quiz 1729668",
    "title": "Question 298",
    "type": "single",
    "prompt": "Which failure cases must an integration suite cover?",
    "choices": [
      "Only the successful exchange",
      "Timeout, error response, malformed data, unavailability, and duplicate delivery",
      "Only authentication failures",
      "Only performance under load"
    ],
    "answer": 1,
    "why": "An integration test suite must cover failure modes—timeouts, error responses, malformed data, unavailability, and duplicate delivery—beyond the happy path."
  },
  {
    "id": 299,
    "domain": "Quiz 1729668",
    "title": "Question 299",
    "type": "single",
    "prompt": "Storing malformed partner data unchecked produces:",
    "choices": [
      "Slower response times only",
      "Corrupted state that may persist long after the incident",
      "A licensing violation",
      "A failed unit test"
    ],
    "answer": 1,
    "why": "Without boundary validation, malformed partner payloads can be persisted and silently corrupt downstream state long after the original call completes."
  },
  {
    "id": 300,
    "domain": "Quiz 1729668",
    "title": "Question 300",
    "type": "single",
    "prompt": "In an integration team, the definition of done should include:",
    "choices": [
      "Code committed to the main branch",
      "Interface tests passing, so \"done\" cannot mean \"works on my side\"",
      "A completed timesheet",
      "Finance approval"
    ],
    "answer": 1,
    "why": "In integration work, code is not truly done until interface tests verify that both sides interoperate as specified rather than only working in isolation."
  },
  {
    "id": 301,
    "domain": "Quiz 1729668",
    "title": "Question 301",
    "type": "single",
    "prompt": "Short iterations that integrate continuously reduce risk because:",
    "choices": [
      "They reduce the total amount of work",
      "They keep each integration surprise small rather than deferring one large one",
      "They remove the need for contract tests",
      "They eliminate partner dependencies"
    ],
    "answer": 1,
    "why": "Continuous integration across short iterations surfaces contract and behaviour mismatches early while changes are small, avoiding a costly late-stage integration crisis."
  },
  {
    "id": 302,
    "domain": "Quiz 1729668",
    "title": "Question 302",
    "type": "single",
    "prompt": "UDDI provides:",
    "choices": [
      "The message envelope format",
      "The interface definition language",
      "A registry where services are published and discovered",
      "A security token service"
    ],
    "answer": 2,
    "why": "In classic web service architecture, UDDI (Universal Description, Discovery, and Integration) acts as the registry where services are published and discovered."
  },
  {
    "id": 303,
    "domain": "Quiz 1729668",
    "title": "Question 303",
    "type": "single",
    "prompt": "SOAP is:",
    "choices": [
      "An interface definition language",
      "A service registry",
      "An XML-based messaging protocol, independent of transport",
      "A REST design constraint"
    ],
    "answer": 2,
    "why": "SOAP defines an XML envelope and messaging rules that can travel over HTTP, SMTP, or other transports, unlike WSDL (interface definition) or UDDI (discovery)."
  },
  {
    "id": 304,
    "domain": "Quiz 1729668",
    "title": "Question 304",
    "type": "single",
    "prompt": "Which approach provides the strongest formal contract by default?",
    "choices": [
      "REST without schema discipline",
      "Web services defined by WSDL",
      "Message queues",
      "Shared database access"
    ],
    "answer": 1,
    "why": "WSDL provides a machine-readable XML schema and operation contract by default, whereas REST only achieves a comparable formal contract when paired with OpenAPI or JSON Schema."
  },
  {
    "id": 305,
    "domain": "Quiz 1729668",
    "title": "Question 305",
    "type": "single",
    "prompt": "The REST uniform interface constraint means:",
    "choices": [
      "All services look identical to users",
      "Resources are identified by URI and standard verbs carry standard meanings",
      "All responses share one schema",
      "Only GET may be used"
    ],
    "answer": 1,
    "why": "REST's uniform interface constraint standardises resource identification via URIs and manipulation via standard HTTP methods (GET, POST, PUT, DELETE) with well-defined semantics."
  },
  {
    "id": 306,
    "domain": "Quiz 1729668",
    "title": "Question 306",
    "type": "single",
    "prompt": "Versioning should begin from day one because:",
    "choices": [
      "It improves performance",
      "A contract with no version is one you cannot change safely",
      "HTTP requires it",
      "It reduces payload size"
    ],
    "answer": 1,
    "why": "Once consumers depend on an unversioned contract, any change risks breaking them; versioning from day one provides a safe mechanism to evolve the interface."
  },
  {
    "id": 307,
    "domain": "Quiz 1729668",
    "title": "Question 307",
    "type": "single",
    "prompt": "\"Absent\", \"empty\", and \"zero\" must be treated as:",
    "choices": [
      "Equivalent for simplicity",
      "Three distinct states, each explicitly specified",
      "Errors in every case",
      "Interchangeable in JSON"
    ],
    "answer": 1,
    "why": "Omitting a field, sending an empty string/array, and sending zero have different domain meanings and must be explicitly distinguished in the contract to avoid semantic bugs."
  },
  {
    "id": 308,
    "domain": "Quiz 1729668",
    "title": "Question 308",
    "type": "single",
    "prompt": "A legacy system offering only nightly batch access when you need near-real-time data is:",
    "choices": [
      "A defect in the legacy system",
      "An integration constraint that must be designed around",
      "A licensing issue",
      "A performance tuning problem"
    ],
    "answer": 1,
    "why": "Legacy batch schedules are fixed external constraints that cannot simply be rewritten, so the new architecture must accommodate them via caching, staging, or asynchronous patterns."
  },
  {
    "id": 309,
    "domain": "Quiz 1729668",
    "title": "Question 309",
    "type": "single",
    "prompt": "Mediating eight systems through a hub requires approximately:",
    "choices": [
      "8 connections",
      "16 connections",
      "28 connections",
      "64 connections"
    ],
    "answer": 0,
    "why": "Mediated (hub-and-spoke) integration connects each of the n systems once to the central hub, requiring n = 8 connections rather than n(n-1)/2 = 28 point-to-point links."
  },
  {
    "id": 310,
    "domain": "Quiz 1729668",
    "title": "Question 310",
    "type": "single",
    "prompt": "A contract test can be executed without the partner system running.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "Contract tests verify that one party honours the published contract in isolation using mocks or contract stubs, so the partner system does not need to be running."
  },
  {
    "id": 311,
    "domain": "Quiz 1729668",
    "title": "Question 311",
    "type": "single",
    "prompt": "An anti-corruption layer prevents a partner's internal model from leaking into your design.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "An anti-corruption layer translates between an external or legacy model and your own domain model at the boundary, preventing foreign concepts from leaking into your codebase."
  },
  {
    "id": 312,
    "domain": "Quiz 1729668",
    "title": "Question 312",
    "type": "single",
    "prompt": "WSDL provides a stronger machine-checkable contract than unconstrained REST.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "WSDL enforces a formal, machine-checkable XML schema and operation contract out of the box, whereas unconstrained REST relies on conventions unless paired with OpenAPI or JSON Schema."
  },
  {
    "id": 313,
    "domain": "Quiz 1729668",
    "title": "Question 313",
    "type": "multi",
    "prompt": "Which failure paths must an integration test suite cover?",
    "chooseCount": 2,
    "choices": [
      "Timeouts and partner unavailability",
      "Malformed data, error responses, and duplicate deliveries",
      "Only the successful exchange",
      "The partner's internal unit tests"
    ],
    "answer": [
      0,
      1
    ],
    "why": "Integration suites must test realistic boundary failures—including timeouts, unavailability, error codes, malformed payloads, and duplicate messages—rather than only the happy path."
  },
  {
    "id": 314,
    "domain": "Quiz 1729668",
    "title": "Question 314",
    "type": "single",
    "prompt": "An operation is idempotent when:",
    "choices": [
      "It cannot fail",
      "Repeating it does not produce a second side effect",
      "It always returns the same value",
      "It runs in constant time"
    ],
    "answer": 1,
    "why": "Idempotency guarantees that executing the same operation multiple times (such as during retries) leaves the system in the same state as executing it once."
  },
  {
    "id": 315,
    "domain": "Quiz 1729668",
    "title": "Question 315",
    "type": "multi",
    "prompt": "Which are characteristics of classic web service architecture?",
    "chooseCount": 2,
    "choices": [
      "SOAP for XML-based messaging",
      "WSDL for formal interface contracts and UDDI for service discovery",
      "Shared database tables across services",
      "Unconstrained JSON without schemas"
    ],
    "answer": [
      0,
      1
    ],
    "why": "Classic web service architecture is built on the WS-* stack, combining SOAP messaging, machine-readable WSDL contracts, and UDDI registries."
  },
  {
    "id": 316,
    "domain": "Quiz 1729668",
    "title": "Question 316",
    "type": "multi",
    "prompt": "Which are REST design constraints?",
    "chooseCount": 2,
    "choices": [
      "Statelessness (each request carries all needed context)",
      "Uniform interface (URI-identified resources and standard HTTP verbs)",
      "Server-side session state across calls",
      "Direct shared database access"
    ],
    "answer": [
      0,
      1
    ],
    "why": "Roy Fielding's REST architectural style is defined by constraints including statelessness, a uniform interface, client-server separation, cacheability, and a layered system."
  },
  {
    "id": 317,
    "domain": "Quiz 1729668",
    "title": "Question 317",
    "type": "multi",
    "prompt": "Which are best practices for web service composition?",
    "chooseCount": 2,
    "choices": [
      "Design the interface contract first before implementation",
      "Version interfaces from day one and define explicit error semantics",
      "Document the contract only after deployment",
      "Return raw stack traces for debugging"
    ],
    "answer": [
      0,
      1
    ],
    "why": "Effective web service composition relies on contract-first design, early versioning, and consistent error handling so consumers can evolve safely."
  },
  {
    "id": 318,
    "domain": "Quiz 1729668",
    "title": "Question 318",
    "type": "multi",
    "prompt": "Which constraints does a legacy system typically impose?",
    "chooseCount": 4,
    "choices": [
      "It cannot be modified",
      "It may offer batch-only interfaces",
      "Its data semantics may be undocumented",
      "Its availability windows may not match the new system",
      "It always uses modern authentication"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Legacy systems are typically unmodifiable, may only support batch interfaces, often lack documented data semantics, and impose fixed availability windows—though they rarely use modern authentication."
  },
  {
    "id": 319,
    "domain": "Quiz 1729668",
    "title": "Question 319",
    "type": "multi",
    "prompt": "Which are common integration pitfalls?",
    "chooseCount": 4,
    "choices": [
      "Assuming shared data semantics",
      "Designing and testing only the happy path",
      "Coupling to another system's internal model",
      "Neglecting versioning",
      "Publishing an interface definition before implementation"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "Assuming shared semantics, happy-path-only testing, model coupling, and neglecting versioning are classic integration pitfalls, whereas publishing an interface contract first is a best practice."
  },
  {
    "id": 320,
    "domain": "Quiz 1729668",
    "title": "Question 320",
    "type": "multi",
    "prompt": "Which are true of the ESB trade-off?",
    "chooseCount": 2,
    "choices": [
      "Provides central governance, routing, and legacy protocol adaptation",
      "Introduces a single point of failure and an organizational bottleneck",
      "Eliminates the need for interface contracts",
      "Guarantees independent deployment per service"
    ],
    "answer": [
      0,
      1
    ],
    "why": "An ESB centralises cross-cutting integration concerns and governance, at the cost of concentrating operational risk and change coordination in one shared bus."
  },
  {
    "id": 321,
    "domain": "Quiz 1729668",
    "title": "Question 321",
    "type": "multi",
    "prompt": "Which are true of Agile Scrum applied to integration teams?",
    "chooseCount": 2,
    "choices": [
      "Definition of Done must require interface tests passing",
      "Sprint dependencies on external partners cannot be scheduled unilaterally",
      "Teams can safely integrate only at the end of the project",
      "External partner schedules are controlled by the Scrum Master"
    ],
    "answer": [
      0,
      1
    ],
    "why": "In integration teams, Scrum works only when 'done' includes verified interface integration and teams account for external release schedules they do not control."
  },
  {
    "id": 322,
    "domain": "Quiz 1729668",
    "title": "Question 322",
    "type": "single",
    "prompt": "A correlation ID in structured logging allows you to:",
    "choices": [
      "Encrypt sensitive fields in transit",
      "Trace a single request across every participating system",
      "Compress log files automatically",
      "Replace authentication tokens"
    ],
    "answer": 1,
    "why": "A correlation ID propagates across service boundaries in logs so engineers can trace a single end-to-end request across all participating systems."
  },
  {
    "id": 323,
    "domain": "Quiz 1729668",
    "title": "Question 323",
    "type": "single",
    "prompt": "A partner responds slowly and your retries stack up. The result is:",
    "choices": [
      "An authentication failure",
      "A data corruption defect",
      "Load amplification against an already struggling partner",
      "A versioning conflict"
    ],
    "answer": 2,
    "why": "Retrying slow requests multiplies concurrent traffic to the partner, worsening its overload and potentially triggering a cascading failure."
  },
  {
    "id": 324,
    "domain": "Quiz 1729668",
    "title": "Question 324",
    "type": "single",
    "prompt": "A circuit breaker is used to:",
    "choices": [
      "Encrypt traffic",
      "Stop calling a failing dependency so the failure does not cascade",
      "Guarantee message ordering",
      "Compress large payloads"
    ],
    "answer": 1,
    "why": "A circuit breaker detects repeated failures and trips open to stop calling the failing dependency immediately, preventing resource exhaustion and cascading outages."
  },
  {
    "id": 325,
    "domain": "Quiz 1729668",
    "title": "Question 325",
    "type": "single",
    "prompt": "Why do consistent error semantics matter at a boundary?",
    "choices": [
      "They eliminate the need for retries",
      "Consumers need consistent error codes and shapes to decide how to handle or retry failures",
      "They make log files smaller",
      "They are required by the HTTP specification"
    ],
    "answer": 1,
    "why": "When identical failure conditions always return predictable error codes and structures, consumers can distinguish transient errors (retryable) from permanent ones (non-retryable)."
  },
  {
    "id": 326,
    "domain": "Quiz 1729668",
    "title": "Question 326",
    "type": "single",
    "prompt": "A team treating integration as \"the bit after coding\" has:",
    "choices": [
      "Made interface contracts unnecessary",
      "Already lost the ability to influence the architectural decisions that constrain it",
      "Simplified integration testing",
      "Reduced overall integration cost"
    ],
    "answer": 1,
    "why": "Deferring integration until after coding locks in data models, transaction boundaries, and assumptions that make late integration expensive and brittle."
  },
  {
    "id": 327,
    "domain": "Quiz 1729668",
    "title": "Question 327",
    "type": "single",
    "prompt": "Expand and contract may safely occur in the same release if consumers are notified.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "Contracting (removing the old field) in the same release as expanding leaves consumers with no migration window, breaking callers even if they were notified."
  },
  {
    "id": 328,
    "domain": "Quiz 1729668",
    "title": "Question 328",
    "type": "single",
    "prompt": "Integrating both sides at the end of a project is more efficient than integrating continuously.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "Deferring integration to the end accumulates hidden mismatches and leads to an expensive, high-risk 'big bang' integration failure rather than smaller, cheaper continuous fixes."
  },
  {
    "id": 329,
    "domain": "Quiz 1729668",
    "title": "Question 329",
    "type": "single",
    "prompt": "An ESB removes the single-point-of-failure concern by centralising traffic.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "Centralising all traffic through an ESB actually creates a single point of failure rather than removing it, requiring high-availability clustering to mitigate."
  },
  {
    "id": 330,
    "domain": "Quiz 1729668",
    "title": "Question 330",
    "type": "multi",
    "prompt": "Which belong in a useful interface contract?",
    "chooseCount": 2,
    "choices": [
      "Field semantics and data formats",
      "Complete error set and versioning/change rules",
      "The provider's internal class hierarchy",
      "The developer's staffing plan"
    ],
    "answer": [
      0,
      1
    ],
    "why": "A useful interface contract goes beyond signatures to specify what every field means, all possible error responses, and how breaking changes are managed."
  },
  {
    "id": 331,
    "domain": "Quiz 1729668",
    "title": "Question 331",
    "type": "multi",
    "prompt": "Which are consequences of point-to-point integration at scale?",
    "chooseCount": 2,
    "choices": [
      "Quadratic growth in connections as n(n-1)/2",
      "High coordination cost and brittle pairwise coupling",
      "Linear connection growth as n",
      "Automatic central governance"
    ],
    "answer": [
      0,
      1
    ],
    "why": "At scale, point-to-point links multiply quadratically, making schema changes, testing, and deployment coordination increasingly unmanageable."
  },
  {
    "id": 332,
    "domain": "Quiz 1729668",
    "title": "Question 332",
    "type": "single",
    "prompt": "A contract test verifies:",
    "choices": [
      "That the user interface renders correctly",
      "That one side honours the published contract, independently of the other party",
      "The internal logic of a private method",
      "That the whole system meets its performance target"
    ],
    "answer": 1,
    "why": "Contract tests validate that a provider or consumer adheres to the agreed interface specification without requiring the live partner system."
  },
  {
    "id": 333,
    "domain": "Quiz 1729668",
    "title": "Question 333",
    "type": "single",
    "prompt": "What does an integration test catch that a contract test does not?",
    "choices": [
      "An unformatted log message",
      "A syntax error in the provider",
      "Problems the contract did not anticipate, arising when both sides actually run together",
      "A violation of the published contract"
    ],
    "answer": 2,
    "why": "Integration tests exercise the real end-to-end interaction between systems, catching timing, environment, and unstated semantic issues that contract tests miss."
  },
  {
    "id": 334,
    "domain": "Quiz 1729668",
    "title": "Question 334",
    "type": "single",
    "prompt": "Returning a stack trace across a boundary is poor practice because it:",
    "choices": [
      "It leaks internal implementation details and gives the consumer nothing structured to handle",
      "It prevents caching",
      "It increases response size only",
      "It violates the REST specification"
    ],
    "answer": 0,
    "why": "Exposing raw stack traces reveals internal architecture/security details and forces consumers to parse unstructured text instead of handling documented error codes."
  },
  {
    "id": 335,
    "domain": "Quiz 1729668",
    "title": "Question 335",
    "type": "single",
    "prompt": "Eight systems connected point to point require approximately:",
    "choices": [
      "8 connections",
      "16 connections",
      "28 connections",
      "64 connections"
    ],
    "answer": 2,
    "why": "Point-to-point integration between n = 8 systems requires n(n-1)/2 = 8 * 7 / 2 = 28 bidirectional connections."
  },
  {
    "id": 336,
    "domain": "Quiz 1729668",
    "title": "Question 336",
    "type": "single",
    "prompt": "Data from a partner organisation can be trusted because a contract exists.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "Even when a contract exists, bugs, version drift, or malicious inputs can occur, so partner data must always be validated defensively at the boundary."
  },
  {
    "id": 337,
    "domain": "Quiz 1729668",
    "title": "Question 337",
    "type": "single",
    "prompt": "Idempotency makes it safe to retry an operation after an uncertain outcome.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "Because an idempotent operation produces the same effect whether executed once or multiple times, callers can safely retry after timeouts or uncertain network outcomes."
  },
  {
    "id": 338,
    "domain": "Quiz 1729668",
    "title": "Question 338",
    "type": "multi",
    "prompt": "Which are true about validating data at an organisational boundary?",
    "chooseCount": 3,
    "choices": [
      "It should occur regardless of any contract in place",
      "Malformed data admitted unchecked can corrupt persistent state",
      "It is a security control as well as a correctness control",
      "It is unnecessary when both sides use the same schema library"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Boundary validation is both a correctness and security control that must run regardless of contracts or shared schema libraries to prevent corrupted persistent state."
  },
  {
    "id": 339,
    "domain": "Quiz 1729668",
    "title": "Question 339",
    "type": "single",
    "prompt": "A service returns the same error code for \"invalid input\" and \"database unavailable\". The consumer cannot:",
    "choices": [
      "Log the failure",
      "Decide whether retrying would help",
      "Display a message to the user",
      "Record the timestamp"
    ],
    "answer": 1,
    "why": "Conflating a client error (invalid input, non-retryable) with a transient server failure (database unavailable, retryable) prevents the consumer from deciding whether to retry."
  },
  {
    "id": 340,
    "domain": "Quiz 1729668",
    "title": "Question 340",
    "type": "single",
    "prompt": "Timezone and encoding must be specified explicitly because:",
    "choices": [
      "They are required for authentication",
      "The partner may not share your platform defaults",
      "They affect database size",
      "They determine the retry interval"
    ],
    "answer": 1,
    "why": "Different systems often default to different timezones (e.g., local vs. UTC) and character encodings (e.g., UTF-8 vs. Latin-1), causing silent data corruption if left implicit."
  },
  {
    "id": 341,
    "domain": "Quiz 1729668",
    "title": "Question 341",
    "type": "single",
    "prompt": "Why does idempotency matter across an integration?",
    "choices": [
      "It removes the need for authentication",
      "It guarantees ordering",
      "Retries and duplicate deliveries must not create duplicate records or charges",
      "It reduces payload size"
    ],
    "answer": 2,
    "why": "Distributed networks can deliver messages more than once and callers retry after timeouts, so idempotency prevents duplicate side effects across the boundary."
  },
  {
    "id": 342,
    "domain": "Quiz 1729668",
    "title": "Question 342",
    "type": "single",
    "prompt": "Inside your own module a sloppy convention costs readability. At a boundary it costs:",
    "choices": [
      "A production incident",
      "Documentation effort only",
      "Nothing measurable",
      "Compilation time"
    ],
    "answer": 0,
    "why": "Ambiguous or sloppy conventions across an integration boundary cause misunderstandings between independent teams and systems, leading directly to production failures."
  },
  {
    "id": 343,
    "domain": "Quiz 1729668",
    "title": "Question 343",
    "type": "single",
    "prompt": "Building both sides separately and integrating late is:",
    "choices": [
      "The recommended approach for large teams",
      "The classic and expensive failure pattern",
      "Efficient, since teams work undisturbed",
      "Required by fixed-price contracts"
    ],
    "answer": 1,
    "why": "Developing both sides in isolation and integrating only at the end is a classic anti-pattern that defers all interface mismatches until they are maximally expensive to fix."
  },
  {
    "id": 344,
    "domain": "Quiz 1729668",
    "title": "Question 344",
    "type": "multi",
    "prompt": "Which are true of contract tests compared with integration tests?",
    "chooseCount": 2,
    "choices": [
      "Contract tests are fast, deterministic, and run without the partner available",
      "Integration tests catch unanticipated runtime issues when both live systems interact",
      "Contract tests require both live systems to be running together",
      "Integration tests replace the need for unit tests"
    ],
    "answer": [
      0,
      1
    ],
    "why": "Contract tests provide fast, isolated feedback on schema/contract drift, while integration tests verify real end-to-end behaviour that contracts may not capture."
  },
  {
    "id": 345,
    "domain": "Quiz 1729668",
    "title": "Question 345",
    "type": "single",
    "prompt": "A layered system constraint in REST means:",
    "choices": [
      "The application must have three tiers",
      "A client cannot tell whether it is talking to the origin server or a proxy",
      "Every request passes through every layer",
      "Layers must be physically separate machines"
    ],
    "answer": 1,
    "why": "REST's layered system constraint allows intermediaries like proxies, gateways, or caches to sit between client and origin server transparently without the client knowing."
  },
  {
    "id": 346,
    "domain": "Quiz 1729676",
    "title": "Question 346",
    "type": "single",
    "prompt": "Which is claimed to matter more than individual expertise in integration teams?",
    "choices": [
      "Years of experience",
      "Shared understanding across the participants",
      "Certification held",
      "Preferred development environment"
    ],
    "answer": 1,
    "why": "Integration failures stem from misaligned assumptions across boundaries, making shared understanding among participants more critical than individual technical expertise."
  },
  {
    "id": 347,
    "domain": "Quiz 1729676",
    "title": "Question 347",
    "type": "single",
    "prompt": "McCall's quality model groups factors under which three perspectives?",
    "choices": [
      "Design, build, deploy",
      "Product operation, product revision, product transition",
      "Cost, schedule, scope",
      "Functional, non-functional, domain"
    ],
    "answer": 1,
    "why": "McCall's quality model organises software quality factors into three perspectives: product operation (using it), product revision (changing it), and product transition (adapting it)."
  },
  {
    "id": 348,
    "domain": "Quiz 1729676",
    "title": "Question 348",
    "type": "single",
    "prompt": "Which factors belong to McCall's product revision group?",
    "choices": [
      "Correctness, reliability, efficiency",
      "Maintainability, flexibility, testability",
      "Portability, reusability, interoperability",
      "Usability and integrity"
    ],
    "answer": 1,
    "why": "McCall's product revision perspective covers factors related to modifying and verifying the software: maintainability, flexibility, and testability."
  },
  {
    "id": 349,
    "domain": "Quiz 1729676",
    "title": "Question 349",
    "type": "single",
    "prompt": "Eight services are chained at 99% each. End-to-end availability is approximately:",
    "choices": [
      "99%",
      "96%",
      "92%",
      "88%"
    ],
    "answer": 2,
    "why": "For 8 independent services in series at 99% availability each, end-to-end availability is 0.99^8 ≈ 0.9227, or approximately 92%."
  },
  {
    "id": 350,
    "domain": "Quiz 1729676",
    "title": "Question 350",
    "type": "single",
    "prompt": "Nobody documented what happens when a partner call times out. This is:",
    "choices": [
      "Semantic drift",
      "Unspecified failure behaviour",
      "Availability mismatch",
      "Organisational distance"
    ],
    "answer": 1,
    "why": "Leaving timeout behaviour undocumented is unspecified failure behaviour, which leads to unpredictable retries, hanging threads, or silent data loss."
  },
  {
    "id": 351,
    "domain": "Quiz 1729676",
    "title": "Question 351",
    "type": "single",
    "prompt": "In a standalone system you choose the data model. In an integrated system you:",
    "choices": [
      "Have no data model",
      "Must map to and from models designed by others",
      "Always adopt the partner's model wholesale",
      "Store data only in memory"
    ],
    "answer": 1,
    "why": "Integrated systems must exchange data with external systems whose schemas you do not control, requiring explicit mapping to and from your internal model."
  },
  {
    "id": 352,
    "domain": "Quiz 1729676",
    "title": "Question 352",
    "type": "single",
    "prompt": "Deployment in an integrated environment must be sequenced so that:",
    "choices": [
      "Deployments occur only at night",
      "No consumer is left calling an interface that no longer exists",
      "The partner deploys first in every case",
      "All partners upgrade simultaneously"
    ],
    "answer": 1,
    "why": "Sequencing deployments (e.g., expand before contract) ensures providers never remove an interface while consumers are still calling it."
  },
  {
    "id": 353,
    "domain": "Quiz 1729676",
    "title": "Question 353",
    "type": "single",
    "prompt": "\"The system sends customer data to the partner\" is inadequate as a specification because it omits:",
    "choices": [
      "The name of the partner",
      "Format, semantics, synchronicity, error handling, retry, and versioning",
      "The responsible developer",
      "The deployment date"
    ],
    "answer": 1,
    "why": "A high-level statement like 'sends customer data' omits the technical contract details—format, field semantics, synchronicity, errors, retries, and versioning—needed to build it."
  },
  {
    "id": 354,
    "domain": "Quiz 1729676",
    "title": "Question 354",
    "type": "single",
    "prompt": "Why must data semantics be specified, not just data types?",
    "choices": [
      "Types are unreliable across languages",
      "Two systems can agree a field is a string and still disagree on what it means",
      "Semantics determine the encryption algorithm",
      "Types are optional in JSON"
    ],
    "answer": 1,
    "why": "Two systems can agree on a primitive type (e.g., string or integer) while interpreting its meaning, units, or allowed values differently."
  },
  {
    "id": 355,
    "domain": "Quiz 1729676",
    "title": "Question 355",
    "type": "single",
    "prompt": "Modelling a system as a human actor is problematic because it hides:",
    "choices": [
      "The diagram's layout",
      "That a machine is calling, with machine retry and volume behaviour",
      "The class attributes",
      "The deployment topology"
    ],
    "answer": 1,
    "why": "Depicting an automated external system as a human actor obscures machine-speed call volumes, automated retry storms, and non-interactive error handling."
  },
  {
    "id": 356,
    "domain": "Quiz 1729676",
    "title": "Question 356",
    "type": "single",
    "prompt": "A synchronous call is appropriate when:",
    "choices": [
      "The answer is required immediately and the operation is fast",
      "The operation takes several minutes",
      "The partner is frequently unavailable",
      "The volume is high and bursty"
    ],
    "answer": 0,
    "why": "Synchronous calls fit fast operations where the caller cannot proceed without an immediate response."
  },
  {
    "id": 357,
    "domain": "Quiz 1729676",
    "title": "Question 357",
    "type": "single",
    "prompt": "Asynchronous design requires which capabilities that synchronous design does not?",
    "choices": [
      "A faster network",
      "Correlation of replies, ordering, and duplicate handling",
      "A larger database",
      "Fewer integration tests"
    ],
    "answer": 1,
    "why": "Asynchronous integration decouples request and response, requiring correlation IDs to match replies, plus explicit handling for out-of-order and duplicate messages."
  },
  {
    "id": 358,
    "domain": "Quiz 1729676",
    "title": "Question 358",
    "type": "single",
    "prompt": "Which best describes the relationship between IT0023 principles and IT0129?",
    "choices": [
      "They are replaced by integration-specific principles",
      "They still hold; what changes is that you no longer own both sides of every interface",
      "They apply only to the standalone parts of a system",
      "They are relevant only in the foundation review modules"
    ],
    "answer": 1,
    "why": "Core software engineering principles from IT0023 still apply in IT0129, but integration adds the constraint that you no longer control both sides of every interface."
  },
  {
    "id": 359,
    "domain": "Quiz 1729676",
    "title": "Question 359",
    "type": "single",
    "prompt": "In an integrated system, each integration point is a separate trust boundary.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: every integration point crosses an organisational or system boundary and therefore represents a separate trust boundary requiring its own authentication and validation."
  },
  {
    "id": 360,
    "domain": "Quiz 1729676",
    "title": "Question 360",
    "type": "single",
    "prompt": "The methods layer under integration expands to include:",
    "choices": [
      "Variable naming conventions only",
      "Contract design and interface versioning",
      "Sorting algorithms",
      "Compiler optimisation settings"
    ],
    "answer": 1,
    "why": "In an integration context, software engineering methods must expand beyond internal design to cover formal contract design and interface versioning."
  },
  {
    "id": 361,
    "domain": "Quiz 1729676",
    "title": "Question 361",
    "type": "single",
    "prompt": "An availability figure written in your own design document constitutes an agreement with the partner.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: an availability target in your own documentation is meaningless unless the partner who owns the external system has agreed to it."
  },
  {
    "id": 362,
    "domain": "Quiz 1729676",
    "title": "Question 362",
    "type": "single",
    "prompt": "Waterfall can still work in an integration setting when:",
    "choices": [
      "Interfaces are fixed by contract before work begins",
      "The partner changes their API frequently",
      "No specification exists",
      "The team is co-located"
    ],
    "answer": 0,
    "why": "Waterfall relies on stable upfront specifications, so it can succeed in integration only when external interfaces are firmly fixed by contract before development starts."
  },
  {
    "id": 363,
    "domain": "Quiz 1729676",
    "title": "Question 363",
    "type": "single",
    "prompt": "Incremental development breaks down in an integration setting when:",
    "choices": [
      "Increments are small",
      "The partner system is only available at the very end",
      "Each increment can be tested end to end",
      "The customer is available weekly"
    ],
    "answer": 1,
    "why": "Incremental delivery depends on testing working slices early; if the partner system is unavailable until the end, integration risk is deferred rather than retired."
  },
  {
    "id": 364,
    "domain": "Quiz 1729676",
    "title": "Question 364",
    "type": "single",
    "prompt": "Which McCall perspective contains interoperability?",
    "choices": [
      "Product operation",
      "Product revision",
      "Product transition",
      "Interoperability is not a McCall factor"
    ],
    "answer": 2,
    "why": "In McCall's quality model, interoperability sits under product transition alongside portability and reusability."
  },
  {
    "id": 365,
    "domain": "Quiz 1729676",
    "title": "Question 365",
    "type": "single",
    "prompt": "Which factors belong to McCall's product transition group?",
    "choices": [
      "Correctness, reliability, efficiency",
      "Maintainability, flexibility, testability",
      "Portability, reusability, interoperability",
      "Integrity, usability, correctness"
    ],
    "answer": 2,
    "why": "McCall's product transition perspective groups factors governing adaptation to new environments and systems: portability, reusability, and interoperability."
  },
  {
    "id": 366,
    "domain": "Quiz 1729676",
    "title": "Question 366",
    "type": "single",
    "prompt": "In an integrated system, your effective quality attributes are:",
    "choices": [
      "The average of your components",
      "Bounded by the weakest of your dependencies",
      "The best of your components",
      "Independent of your dependencies"
    ],
    "answer": 1,
    "why": "An integrated system's overall reliability, availability, and performance cannot exceed the limits imposed by its weakest external dependency."
  },
  {
    "id": 367,
    "domain": "Quiz 1729676",
    "title": "Question 367",
    "type": "single",
    "prompt": "Two systems use a field named \"status\" with different meanings. This is:",
    "choices": [
      "A performance defect",
      "Assumed data semantics",
      "A licensing problem",
      "A merge conflict"
    ],
    "answer": 1,
    "why": "Assuming two systems share the same meaning for a identically named field like 'status' without verifying it is the classic pitfall of assumed data semantics."
  },
  {
    "id": 368,
    "domain": "Quiz 1729676",
    "title": "Question 368",
    "type": "single",
    "prompt": "A standalone architecture asks what structure is best. An integrated architecture asks:",
    "choices": [
      "Which language the team prefers",
      "What structure is best given what the system must talk to",
      "How many developers are available",
      "Which vendor is cheapest"
    ],
    "answer": 1,
    "why": "Integrated architecture cannot be designed in isolation; its structure is constrained by the protocols, availability, and models of the external systems it must talk to."
  },
  {
    "id": 369,
    "domain": "Quiz 1729676",
    "title": "Question 369",
    "type": "single",
    "prompt": "An external system appearing in a use case diagram should be modelled as:",
    "choices": [
      "A subsystem inside the boundary",
      "An actor outside the boundary",
      "A data store",
      "A use case"
    ],
    "answer": 1,
    "why": "In a use case diagram, an external system interacts with your system from outside the system boundary and is therefore modelled as an external actor."
  },
  {
    "id": 370,
    "domain": "Quiz 1729676",
    "title": "Question 370",
    "type": "single",
    "prompt": "Which error do AI-generated integration models make most reliably?",
    "choices": [
      "Incorrect diagram file formats",
      "Omitting failure paths and modelling systems as human actors",
      "Misspelling class names",
      "Using the wrong UML version"
    ],
    "answer": 1,
    "why": "AI-generated diagrams typically show only the happy path, omitting failure/timeout handling and mistakenly modelling external systems as human actors."
  },
  {
    "id": 371,
    "domain": "Quiz 1729676",
    "title": "Question 371",
    "type": "single",
    "prompt": "Which architecture decision differs most between standalone and integrated versions of a system?",
    "choices": [
      "The unit test framework",
      "The transaction boundary and its failure semantics",
      "The indentation style",
      "The branching model"
    ],
    "answer": 1,
    "why": "While standalone systems can rely on a single local ACID transaction, integrated systems must redesign transaction boundaries around distributed failure semantics and compensation."
  },
  {
    "id": 372,
    "domain": "Quiz 1729748",
    "title": "Question 372",
    "type": "single",
    "prompt": "Most integration failures are caused by compiler and language defects.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: most integration failures arise from mismatched semantics, unmanaged dependencies, and unspecified failure behaviour rather than compiler or language defects."
  },
  {
    "id": 373,
    "domain": "Quiz 1729676",
    "title": "Question 373",
    "type": "single",
    "prompt": "Integration projects most often fail on:",
    "choices": [
      "Coding velocity",
      "Dependency on things the team does not control",
      "Choice of programming language",
      "Number of developers assigned"
    ],
    "answer": 1,
    "why": "Integration projects most frequently fail because of external dependencies—partner schedules, uptime, and interface changes—that the team cannot control."
  },
  {
    "id": 374,
    "domain": "Quiz 1729676",
    "title": "Question 374",
    "type": "single",
    "prompt": "Why does psychological safety matter particularly in integration work?",
    "choices": [
      "It removes the need for testing",
      "It determines whether problems surface before an interface is published and consumed",
      "It replaces contractual agreements",
      "It shortens the critical path"
    ],
    "answer": 1,
    "why": "Psychological safety encourages team members to raise interface ambiguities and risks early before contracts are published and consumed, when fixes are still cheap."
  },
  {
    "id": 375,
    "domain": "Quiz 1729676",
    "title": "Question 375",
    "type": "single",
    "prompt": "Which factors belong to McCall's product operation group?",
    "choices": [
      "Maintainability, flexibility, testability",
      "Correctness, reliability, efficiency, integrity, usability",
      "Portability, reusability, interoperability",
      "Cost, schedule, risk"
    ],
    "answer": 1,
    "why": "McCall's product operation group covers factors experienced during execution: correctness, reliability, efficiency, integrity, and usability."
  },
  {
    "id": 376,
    "domain": "Quiz 1729676",
    "title": "Question 376",
    "type": "single",
    "prompt": "Under integration, the tools layer typically expands to include:",
    "choices": [
      "Text editors and debuggers only",
      "Middleware, message brokers, API gateways, and CI/CD pipelines",
      "Requirements templates",
      "Project accounting systems"
    ],
    "answer": 1,
    "why": "Integrated systems require additional infrastructure tooling—such as middleware, message brokers, API gateways, and automated CI/CD pipelines—beyond local editors and debuggers."
  },
  {
    "id": 377,
    "domain": "Quiz 1729676",
    "title": "Question 377",
    "type": "single",
    "prompt": "An [AI-INTEGRATED] submission must include:",
    "choices": [
      "Only the corrected diagrams",
      "The original AI artifact, a marked error list, the corrected version, and a written defence",
      "A statement that AI was not used",
      "A screenshot of the prompt"
    ],
    "answer": 1,
    "why": "The [AI-INTEGRATED] submission requires full traceability of critique and correction: the original AI artifact, a marked error list, the corrected version, and a written defence."
  },
  {
    "id": 378,
    "domain": "Quiz 1729676",
    "title": "Question 378",
    "type": "single",
    "prompt": "Every principle from IT0023 continues to apply in an integration context.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: fundamental software engineering principles from IT0023 remain valid in integration; they are extended rather than replaced."
  },
  {
    "id": 379,
    "domain": "Quiz 1729676",
    "title": "Question 379",
    "type": "single",
    "prompt": "Interoperability belongs to McCall's product transition group.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: McCall's product transition group consists of portability, reusability, and interoperability."
  },
  {
    "id": 380,
    "domain": "Quiz 1729676",
    "title": "Question 380",
    "type": "single",
    "prompt": "Specifying a field's data type is sufficient; its semantics can be inferred.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: sharing a data type (such as string or integer) does not guarantee shared meaning, units, or formatting; semantics must be specified explicitly."
  },
  {
    "id": 381,
    "domain": "Quiz 1729676",
    "title": "Question 381",
    "type": "single",
    "prompt": "Sequence diagrams help expose retry and idempotency requirements.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: tracing message flows over time in a sequence diagram makes timeout boundaries, retry loops, and idempotency needs immediately visible."
  },
  {
    "id": 382,
    "domain": "Quiz 1729676",
    "title": "Question 382",
    "type": "single",
    "prompt": "Which process model risk is highest when a sprint depends on a partner release?",
    "choices": [
      "Waterfall, because it produces documentation",
      "Agile, because you cannot schedule work you do not control",
      "Reuse-oriented, because components already exist",
      "Incremental, because increments are small"
    ],
    "answer": 1,
    "why": "Agile sprints assume the team controls its own backlog and schedule, which breaks down when a sprint's completion depends on an external partner's release date."
  },
  {
    "id": 383,
    "domain": "Quiz 1729676",
    "title": "Question 383",
    "type": "multi",
    "prompt": "Which statements about teamwork in integration projects are supported?",
    "chooseCount": 2,
    "choices": [
      "Shared understanding matters more than individual expertise",
      "Coordination cost rises sharply with the number of parties",
      "Problems raised late are far more expensive than problems raised early",
      "Larger teams reduce integration risk proportionally"
    ],
    "answer": [
      1,
      2
    ],
    "why": "Research and practice show that coordination cost grows sharply with more parties and that surfacing integration problems early is far cheaper than fixing them after release."
  },
  {
    "id": 384,
    "domain": "Quiz 1729676",
    "title": "Question 384",
    "type": "single",
    "prompt": "An availability expectation on an external system is meaningful only if:",
    "choices": [
      "It is recorded in your own documentation",
      "It has been agreed with the party that owns that system",
      "It exceeds your own target",
      "It is expressed as a percentage"
    ],
    "answer": 1,
    "why": "An availability expectation is only actionable if the party owning the external system has agreed to honour it."
  },
  {
    "id": 385,
    "domain": "Quiz 1729676",
    "title": "Question 385",
    "type": "multi",
    "prompt": "Which are true of the process view versus the logical view when diagnosing an integration problem?",
    "chooseCount": 3,
    "choices": [
      "The process view shows what runs concurrently",
      "The logical view shows the key abstractions",
      "The logical view is the right place to diagnose a timeout cascade",
      "Neither alone is sufficient to describe the architecture"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "why": "The logical view captures key abstractions while the process view captures concurrency and runtime flows (making the process view, not the logical view, the place to diagnose timeout cascades), and both are needed together."
  },
  {
    "id": 386,
    "domain": "Quiz 1729676",
    "title": "Question 386",
    "type": "single",
    "prompt": "Four services are chained, each at 99% availability. End-to-end availability is approximately:",
    "choices": [
      "99%",
      "99.9%",
      "96%",
      "99.99%"
    ],
    "answer": 2,
    "why": "For 4 independent services in series at 99% availability each, end-to-end availability is 0.99^4 ≈ 0.9606, or approximately 96%."
  },
  {
    "id": 387,
    "domain": "Quiz 1729676",
    "title": "Question 387",
    "type": "single",
    "prompt": "Coordination cost rises faster than the number of participating organisations.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: communication and coordination paths grow combinatorially (n(n-1)/2) as more organisations are involved, outpacing the linear growth in organisation count."
  },
  {
    "id": 388,
    "domain": "Quiz 1729676",
    "title": "Question 388",
    "type": "multi",
    "prompt": "Which are integration-era challenges rather than general software problems?",
    "chooseCount": 3,
    "choices": [
      "Assumed data semantics between two systems",
      "Availability mismatch with a partner",
      "Organisational distance delaying a fix",
      "Poor variable naming within a module"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "why": "Assumed data semantics, availability mismatches, and organisational distance are distinctive integration challenges, whereas poor variable naming is a general single-module coding issue."
  },
  {
    "id": 389,
    "domain": "Quiz 1729676",
    "title": "Question 389",
    "type": "single",
    "prompt": "Two systems are each internally correct yet together produce a wrong result. The most likely cause is:",
    "choices": [
      "A defect in one system's code",
      "An incompletely specified contract between them",
      "A hardware fault",
      "An operating system incompatibility"
    ],
    "answer": 1,
    "why": "When each system passes its own internal tests yet fails when combined, the root cause is almost always an incomplete or ambiguous interface contract between them."
  },
  {
    "id": 390,
    "domain": "Quiz 1729710",
    "title": "Question 390",
    "type": "single",
    "prompt": "A setting rather than a defect exposes data across an integration boundary. This is:",
    "choices": [
      "A versioning failure",
      "A coding defect",
      "A capacity problem",
      "Cloud misconfiguration"
    ],
    "answer": 3,
    "why": "Exposing data across a boundary due to a misconfigured permission, bucket, or gateway setting rather than a code bug is cloud misconfiguration."
  },
  {
    "id": 391,
    "domain": "Quiz 1729710",
    "title": "Question 391",
    "type": "single",
    "prompt": "A fix requires a decision from a team with different priorities. This is:",
    "choices": [
      "An organizational dependency risk",
      "A product risk only",
      "A schedule estimate risk",
      "A technical risk"
    ],
    "answer": 0,
    "why": "When resolving an issue depends on another team or partner whose priorities differ from yours, it is an organisational dependency risk."
  },
  {
    "id": 392,
    "domain": "Quiz 1729710",
    "title": "Question 392",
    "type": "single",
    "prompt": "Removing the risk source entirely, for example by changing the dependency, is which strategy?",
    "choices": [
      "Mitigate",
      "Accept",
      "Transfer",
      "Avoid"
    ],
    "answer": 3,
    "why": "Risk avoidance eliminates the risk source altogether, such as removing or replacing a risky external dependency."
  },
  {
    "id": 393,
    "domain": "Quiz 1729710",
    "title": "Question 393",
    "type": "single",
    "prompt": "Under the course AI-use matrix, an AI tool may suggest candidate risk categories but may not:",
    "choices": [
      "Be disclosed in the submission",
      "Produce generic mitigation strategies",
      "Assign the likelihood, impact, or priority for your actual project",
      "Be used at any stage of the plan"
    ],
    "answer": 2,
    "why": "Under the course AI-use matrix, AI may suggest candidate categories, but likelihood, impact, and priority must be justified by the team using project-specific evidence."
  },
  {
    "id": 394,
    "domain": "Quiz 1729710",
    "title": "Question 394",
    "type": "multi",
    "prompt": "Which of the following belong in an RMMM entry for a high-priority risk?",
    "chooseCount": 4,
    "choices": [
      "The vendor's marketing literature",
      "The contingency plan if the risk materialises anyway",
      "Specific mitigation actions with owner and date",
      "The monitoring indicator and its trigger threshold",
      "The response strategy chosen"
    ],
    "answer": [
      1,
      2,
      3,
      4
    ],
    "why": "A complete RMMM entry for a high-priority risk includes the response strategy, owned/dated mitigation actions, monitoring indicator with trigger threshold, and a contingency plan—not marketing material."
  },
  {
    "id": 395,
    "domain": "Quiz 1729710",
    "title": "Question 395",
    "type": "single",
    "prompt": "Your partner commits to 99% availability but you have promised your users 99.9%. This is:",
    "choices": [
      "Semantic drift",
      "Organizational dependency",
      "Contract change",
      "SLA mismatch"
    ],
    "answer": 3,
    "why": "Promising users 99.9% availability when an upstream dependency only commits to 99% creates an SLA mismatch that cannot be met without redundancy or renegotiation."
  },
  {
    "id": 396,
    "domain": "Quiz 1729710",
    "title": "Question 396",
    "type": "single",
    "prompt": "A risk register written once and never revisited is best described as:",
    "choices": [
      "An acceptable minimum standard",
      "Evidence of low project risk",
      "A document rather than a process",
      "A completed control"
    ],
    "answer": 2,
    "why": "A static risk register that is never updated or monitored is merely a one-off document rather than an active risk management process."
  },
  {
    "id": 397,
    "domain": "Quiz 1729710",
    "title": "Question 397",
    "type": "single",
    "prompt": "A risk that affects schedule and resources is classified as:",
    "choices": [
      "Technical debt",
      "Product risk",
      "Business risk",
      "Project risk"
    ],
    "answer": 3,
    "why": "Risks that threaten project schedule, budget, or staffing resources are classified as project risks."
  },
  {
    "id": 398,
    "domain": "Quiz 1729710",
    "title": "Question 398",
    "type": "single",
    "prompt": "A risk that affects the quality or performance of the delivered software is:",
    "choices": [
      "Project risk",
      "Business risk",
      "Schedule risk",
      "Product risk"
    ],
    "answer": 3,
    "why": "Risks that threaten the quality, reliability, or performance of the delivered software are classified as product risks."
  },
  {
    "id": 399,
    "domain": "Quiz 1729710",
    "title": "Question 399",
    "type": "single",
    "prompt": "Acceptance is a legitimate strategy when it is:",
    "choices": [
      "Chosen because no one had time to plan",
      "Recorded only verbally",
      "Documented, with a contingency prepared",
      "Applied to all high-priority risks"
    ],
    "answer": 2,
    "why": "Risk acceptance is legitimate when it is an explicit, documented decision accompanied by a contingency plan in case the risk occurs."
  },
  {
    "id": 400,
    "domain": "Quiz 1729710",
    "title": "Question 400",
    "type": "single",
    "prompt": "\"We will monitor this closely\" fails as a monitoring indicator because it is:",
    "choices": [
      "Not approved by the board",
      "Too pessimistic",
      "Not assigned to a category",
      "Not observable or measurable"
    ],
    "answer": 3,
    "why": "'Monitor closely' is vague and lacks an observable, measurable metric or threshold that tells the team when to act."
  },
  {
    "id": 401,
    "domain": "Quiz 1729748",
    "title": "Question 401",
    "type": "single",
    "prompt": "IT0129 differs from IT0023 principally because you must now engineer a system that:",
    "choices": [
      "Runs only on cloud infrastructure",
      "Uses a different programming paradigm",
      "Has no requirements specification",
      "Must work correctly together with systems you did not build and cannot change"
    ],
    "answer": 3,
    "why": "The core shift in integration engineering (IT0129) is building a system that must interoperate reliably with external systems you neither built nor control."
  },
  {
    "id": 402,
    "domain": "Quiz 1729748",
    "title": "Question 402",
    "type": "single",
    "prompt": "Why is McCall's product transition group the most relevant to this course?",
    "choices": [
      "Because it is the easiest to measure",
      "Because portability, reusability, and interoperability decide whether integration succeeds",
      "Because it is the largest group",
      "Because the other groups apply only to hardware"
    ],
    "answer": 1,
    "why": "Product transition—comprising portability, reusability, and interoperability—directly determines whether a system can integrate and adapt across boundaries."
  },
  {
    "id": 403,
    "domain": "Quiz 1729748",
    "title": "Question 403",
    "type": "single",
    "prompt": "Which statement is true of an integrated system but not a standalone one?",
    "choices": [
      "It benefits from a documented process",
      "It requires a quality focus",
      "It needs testing before release",
      "Its availability window is constrained by parties outside your control"
    ],
    "answer": 3,
    "why": "Unlike standalone systems, integrated systems have their effective availability constrained by external partners' uptime and maintenance windows."
  },
  {
    "id": 404,
    "domain": "Quiz 1729748",
    "title": "Question 404",
    "type": "single",
    "prompt": "A partner's maintenance window falls during your peak hour. This is:",
    "choices": [
      "A defect in their software",
      "A scalability failure",
      "An availability mismatch, an integration constraint rather than a coding problem",
      "A security incident"
    ],
    "answer": 2,
    "why": "A partner scheduling maintenance during your peak hours is an availability mismatch—an external integration constraint you must design around rather than a code bug."
  },
  {
    "id": 405,
    "domain": "Quiz 1729748",
    "title": "Question 405",
    "type": "single",
    "prompt": "Which observation best characterises the common integration challenges?",
    "choices": [
      "Most are semantic and organizational rather than technical",
      "Most are defects in compiler output",
      "Most are resolved by adding developers",
      "Most are caused by insufficient hardware"
    ],
    "answer": 0,
    "why": "Most integration failures stem from semantic misunderstandings and organisational coordination gaps rather than pure technical coding defects."
  },
  {
    "id": 406,
    "domain": "Quiz 1729748",
    "title": "Question 406",
    "type": "single",
    "prompt": "Why does modelling a system as a human actor cause problems?",
    "choices": [
      "It prevents code generation",
      "It makes the diagram harder to read",
      "It violates the UML specification",
      "It hides that a machine is calling, with machine retry and volume behaviour"
    ],
    "answer": 3,
    "why": "Modelling an external system as a human actor hides machine-level traffic patterns, automated retry storms, and non-interactive failure modes."
  },
  {
    "id": 407,
    "domain": "Quiz 1729748",
    "title": "Question 407",
    "type": "multi",
    "prompt": "Which of the following belong in a complete integration point specification?",
    "chooseCount": 5,
    "choices": [
      "Versioning strategy",
      "The partner's internal class hierarchy",
      "Synchronicity, error handling, and retry policy",
      "Data format and the semantics of each field",
      "Authentication and authorization",
      "Interface operations, inputs, and outputs"
    ],
    "answer": [
      0,
      2,
      3,
      4,
      5
    ],
    "why": "A complete integration point specification covers operations/I/O, data format and semantics, synchronicity/errors/retries, auth, and versioning—never the partner's internal class hierarchy."
  },
  {
    "id": 408,
    "domain": "Quiz 1729748",
    "title": "Question 408",
    "type": "single",
    "prompt": "Once a contract is published and consumed, every change to it should be treated as:",
    "choices": [
      "A routine internal refactoring",
      "A breaking change until proved otherwise",
      "A change requiring no notice",
      "A documentation-only update"
    ],
    "answer": 1,
    "why": "Once consumers rely on a published contract, any modification must be treated as potentially breaking until backward compatibility is verified."
  },
  {
    "id": 409,
    "domain": "Quiz 1729748",
    "title": "Question 409",
    "type": "single",
    "prompt": "Which test can run without the other party being available?",
    "choices": [
      "A system test",
      "An integration test",
      "A contract test",
      "An acceptance test"
    ],
    "answer": 2,
    "why": "Contract tests run against the agreed specification or stub without requiring the other party's live environment to be available."
  },
  {
    "id": 410,
    "domain": "Quiz 1729748",
    "title": "Question 410",
    "type": "single",
    "prompt": "Inside your own module a sloppy convention costs readability. Across an integration boundary it costs:",
    "choices": [
      "A production incident",
      "Documentation effort only",
      "Nothing measurable",
      "Compilation time"
    ],
    "answer": 0,
    "why": "Ambiguous or sloppy conventions at an integration boundary cause mismatched expectations between independent systems, leading to production incidents."
  },
  {
    "id": 411,
    "domain": "Quiz 1729748",
    "title": "Question 411",
    "type": "single",
    "prompt": "Data arriving from a partner organization should be validated before use.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: partner data crosses a trust boundary and may be malformed or drifted, so it must always be validated defensively before use."
  },
  {
    "id": 412,
    "domain": "Quiz 1729748",
    "title": "Question 412",
    "type": "single",
    "prompt": "\"Absent\", \"empty\", and \"zero\" should be treated as:",
    "choices": [
      "Interchangeable in JSON payloads",
      "Equivalent values for simplicity",
      "Three distinct states that must be explicitly specified",
      "Errors in all cases"
    ],
    "answer": 2,
    "why": "Absent (omitted/null), empty, and zero represent three distinct domain states and must be explicitly distinguished in the interface contract."
  },
  {
    "id": 413,
    "domain": "Quiz 1729748",
    "title": "Question 413",
    "type": "single",
    "prompt": "Why must timezone and encoding be specified explicitly at a boundary?",
    "choices": [
      "They are required for authentication",
      "The partner may not share your platform defaults",
      "They affect database size",
      "They determine the retry interval"
    ],
    "answer": 1,
    "why": "Partners may run on different platform defaults for timezones and character encodings, so both must be explicitly specified to prevent silent data corruption."
  },
  {
    "id": 414,
    "domain": "Quiz 1729748",
    "title": "Question 414",
    "type": "single",
    "prompt": "Why does idempotency matter for integration?",
    "choices": [
      "It removes the need for authentication",
      "It guarantees ordering",
      "Retries and duplicate deliveries must not create duplicate records or charges",
      "It reduces payload size"
    ],
    "answer": 2,
    "why": "Network retries and at-least-once delivery can send the same request multiple times; idempotency ensures duplicates do not create duplicate records or charges."
  },
  {
    "id": 415,
    "domain": "Quiz 1729748",
    "title": "Question 415",
    "type": "single",
    "prompt": "What is the purpose of a correlation ID in structured logging?",
    "choices": [
      "To encrypt sensitive fields",
      "To trace a single request across every participating system",
      "To compress the log file",
      "To identify the developer who wrote the code"
    ],
    "answer": 1,
    "why": "A correlation ID is passed across every service call and logged at each hop so engineers can trace a single request across distributed systems."
  },
  {
    "id": 416,
    "domain": "Quiz 1729748",
    "title": "Question 416",
    "type": "single",
    "prompt": "What does the availability chaining calculation demonstrate?",
    "choices": [
      "That availability improves with more services",
      "That redundancy is unnecessary",
      "That availability is unrelated to the number of dependencies",
      "That end-to-end availability is the product of dependencies, so it falls as the chain lengthens"
    ],
    "answer": 3,
    "why": "Availability chaining multiplies the individual availabilities of serial dependencies, showing that end-to-end availability drops as more dependencies are chained."
  },
  {
    "id": 417,
    "domain": "Quiz 1729748",
    "title": "Question 417",
    "type": "multi",
    "prompt": "Which of the following change when a system must integrate rather than stand alone?",
    "chooseCount": 2,
    "choices": [
      "You must handle the partner's error behaviour",
      "The need for a quality focus disappears",
      "Their availability window constrains yours",
      "A published interface becomes a commitment",
      "You inherit a data model you did not design"
    ],
    "answer": [
      0,
      2
    ],
    "why": "Integrating across boundaries means you must handle partner error behaviour and your availability is constrained by theirs (as well as inheriting external data models and committing to published interfaces)."
  },
  {
    "id": 418,
    "domain": "Quiz 1729748",
    "title": "Question 418",
    "type": "single",
    "prompt": "Which software engineering layer is most affected by adding organizational boundaries?",
    "choices": [
      "Process, which must now coordinate across parties",
      "Methods, which no longer apply",
      "Tools, which become unnecessary",
      "Quality focus, which is abandoned"
    ],
    "answer": 0,
    "why": "Adding organisational boundaries most directly impacts the process layer, which must coordinate schedules, contracts, and releases across independent parties."
  },
  {
    "id": 419,
    "domain": "Quiz 1729748",
    "title": "Question 419",
    "type": "single",
    "prompt": "The waterfall model can still work in an integration setting when:",
    "choices": [
      "Interfaces are fixed by contract before work begins",
      "The partner changes the API frequently",
      "The team is co-located",
      "No specification exists"
    ],
    "answer": 0,
    "why": "Waterfall can still succeed in integration when external interfaces are firmly fixed by contract upfront before implementation begins."
  },
  {
    "id": 420,
    "domain": "Quiz 1729748",
    "title": "Question 420",
    "type": "single",
    "prompt": "Current research on agile team dynamics suggests that coordination cost:",
    "choices": [
      "Rises sharply with the number of parties involved",
      "Depends only on tooling",
      "Falls as more parties are added",
      "Is unaffected by team size"
    ],
    "answer": 0,
    "why": "Coordination overhead scales nonlinearly with the number of participating parties, making multi-team integration significantly harder to align."
  },
  {
    "id": 421,
    "domain": "Quiz 1729748",
    "title": "Question 421",
    "type": "single",
    "prompt": "What must accompany a corrected AI-generated model in the [AI-INTEGRATED] submission?",
    "choices": [
      "The original AI artifact, a marked error list, the corrected version, and a written defence",
      "A screenshot of the prompt only",
      "Only the corrected diagrams",
      "A signed statement that AI was not used"
    ],
    "answer": 0,
    "why": "An [AI-INTEGRATED] submission requires the original AI output, a marked error list, the corrected model, and a written defence explaining the fixes."
  },
  {
    "id": 422,
    "domain": "Quiz 1729748",
    "title": "Question 422",
    "type": "single",
    "prompt": "Why must data SEMANTICS be specified and not just data types?",
    "choices": [
      "Because types are optional in JSON",
      "Because types are unreliable across languages",
      "Because semantics determine the encryption algorithm",
      "Because two systems can agree the type is a string and still disagree on what it means"
    ],
    "answer": 3,
    "why": "Two systems can agree a field is a string or integer while disagreeing on its business meaning, units, or valid states unless semantics are specified."
  },
  {
    "id": 423,
    "domain": "Quiz 1729748",
    "title": "Question 423",
    "type": "single",
    "prompt": "Which does a useful interface contract specify beyond operation signatures?",
    "choices": [
      "The provider's staffing plan",
      "The provider's test coverage percentage",
      "The meaning of every field, the complete error set, and the rules for changing the contract",
      "The physical server locations"
    ],
    "answer": 2,
    "why": "Beyond operation signatures, a useful contract defines the meaning of every field, the complete error set, and the rules for evolving the contract safely."
  },
  {
    "id": 424,
    "domain": "Quiz 1729748",
    "title": "Question 424",
    "type": "single",
    "prompt": "In expand-then-contract, when may the old field be removed?",
    "choices": [
      "Only after verifying that no traffic remains on the old form",
      "In the same release as the new one",
      "After a fixed thirty days regardless of usage",
      "Only if the partner requests it"
    ],
    "answer": 0,
    "why": "In expand-then-contract, the old field may only be removed after monitoring confirms no consumers are still sending or reading traffic on the old form."
  },
  {
    "id": 425,
    "domain": "Quiz 1729748",
    "title": "Question 425",
    "type": "single",
    "prompt": "Which does an integration test catch that a contract test does not?",
    "choices": [
      "An unformatted log message",
      "A syntax error in the provider",
      "Problems the contract did not anticipate, arising when both sides actually run together",
      "A violation of the published contract"
    ],
    "answer": 2,
    "why": "Integration tests run both sides together and catch runtime, environment, and unstated semantic issues that isolated contract tests did not anticipate."
  },
  {
    "id": 426,
    "domain": "Quiz 1729748",
    "title": "Question 426",
    "type": "single",
    "prompt": "A legacy system offers only a nightly batch interface but the new system needs near-real-time data. This is:",
    "choices": [
      "A defect in the legacy system",
      "A licensing issue",
      "An integration constraint that must be designed around",
      "A performance tuning problem"
    ],
    "answer": 2,
    "why": "A legacy nightly batch interface is an external integration constraint that the new system must design around (e.g., via local caching or asynchronous sync)."
  },
  {
    "id": 427,
    "domain": "Quiz 1729748",
    "title": "Question 427",
    "type": "single",
    "prompt": "McCall's quality model groups quality factors under three perspectives. Which are they?",
    "choices": [
      "Functional, non-functional, domain",
      "Design, build, deploy",
      "Product operation, product revision, product transition",
      "Cost, schedule, scope"
    ],
    "answer": 2,
    "why": "McCall's quality model groups software quality factors under three perspectives: product operation, product revision, and product transition."
  },
  {
    "id": 428,
    "domain": "Quiz 1729748",
    "title": "Question 428",
    "type": "single",
    "prompt": "In an integrated system, your effective quality attributes are best described as:",
    "choices": [
      "Independent of your dependencies",
      "The best of your components",
      "The average of your components",
      "Bounded by the weakest of your dependencies"
    ],
    "answer": 3,
    "why": "In an integrated system, end-to-end quality attributes such as availability and latency are bounded by the weakest dependency in the chain."
  },
  {
    "id": 429,
    "domain": "Quiz 1729748",
    "title": "Question 429",
    "type": "single",
    "prompt": "Nobody documented what should happen when a partner call times out. This is an example of:",
    "choices": [
      "Semantic drift",
      "Availability mismatch",
      "Unspecified failure behaviour",
      "Organizational distance"
    ],
    "answer": 2,
    "why": "Failing to document what happens on a partner timeout is unspecified failure behaviour, which leads to inconsistent retries or hung callers."
  },
  {
    "id": 430,
    "domain": "Quiz 1729748",
    "title": "Question 430",
    "type": "single",
    "prompt": "Chaining more dependencies at fixed availability improves end-to-end availability.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: end-to-end availability is the product of serial dependencies' availabilities, so chaining more dependencies lowers overall availability."
  },
  {
    "id": 431,
    "domain": "Quiz 1729748",
    "title": "Question 431",
    "type": "single",
    "prompt": "An integration project depends on a partner whose release dates are outside your control. Which process model risk is highest?",
    "choices": [
      "Incremental, because increments are small",
      "Agile, because a sprint may depend on a release you cannot schedule",
      "Reuse-oriented, because components exist",
      "Waterfall, because documentation is produced"
    ],
    "answer": 1,
    "why": "Agile sprints face the highest risk when sprint completion depends on an external partner's release date that your team cannot schedule or control."
  },
  {
    "id": 432,
    "domain": "Quiz 1729748",
    "title": "Question 432",
    "type": "single",
    "prompt": "A use case diagram for an integration scenario should model an external system as:",
    "choices": [
      "A subsystem inside the boundary",
      "A data store",
      "A use case in its own right",
      "An actor outside the boundary"
    ],
    "answer": 3,
    "why": "In a use case diagram, an external system lies outside your system's boundary and is represented as an actor interacting with the system."
  },
  {
    "id": 433,
    "domain": "Quiz 1729748",
    "title": "Question 433",
    "type": "single",
    "prompt": "An AI-generated sequence diagram shows only the successful exchange. The missing element is:",
    "choices": [
      "The class attributes",
      "The deployment nodes",
      "The actor names",
      "The failure and timeout paths"
    ],
    "answer": 3,
    "why": "Happy-path-only AI sequence diagrams omit failure and timeout paths, which are essential for designing retries, circuit breakers, and fallbacks."
  },
  {
    "id": 434,
    "domain": "Quiz 1729748",
    "title": "Question 434",
    "type": "single",
    "prompt": "Which failure case must an integration suite cover?",
    "choices": [
      "Timeout, error response, malformed data, unavailability, and duplicate delivery",
      "Only performance under load",
      "Only the successful exchange",
      "Only authentication failures"
    ],
    "answer": 0,
    "why": "A thorough integration suite must exercise all realistic boundary failures: timeouts, error responses, malformed payloads, unavailability, and duplicate deliveries."
  },
  {
    "id": 435,
    "domain": "Quiz 1729748",
    "title": "Question 435",
    "type": "single",
    "prompt": "A partner responds slowly but successfully, and your retries stack up. The resulting problem is:",
    "choices": [
      "An authentication failure",
      "A data corruption defect",
      "Load amplification against an already struggling partner",
      "A versioning conflict"
    ],
    "answer": 2,
    "why": "Retrying slow responses piles additional requests onto an already overloaded partner, causing load amplification and potentially a cascading outage."
  },
  {
    "id": 436,
    "domain": "Quiz 1729748",
    "title": "Question 436",
    "type": "single",
    "prompt": "If a partner returns malformed data and your system stores it unchecked, the consequence is:",
    "choices": [
      "A licensing violation",
      "A failed unit test",
      "Corrupted state that may persist long after the incident",
      "A slower response time only"
    ],
    "answer": 2,
    "why": "Persisting unchecked malformed data from a partner corrupts your system's state, leaving bad data in storage long after the incident ends."
  },
  {
    "id": 437,
    "domain": "Quiz 1729748",
    "title": "Question 437",
    "type": "single",
    "prompt": "Why do short iterations that integrate continuously reduce risk?",
    "choices": [
      "They reduce the total amount of work",
      "They eliminate partner dependencies",
      "They keep each integration surprise small rather than deferring one large one",
      "They remove the need for contract tests"
    ],
    "answer": 2,
    "why": "Integrating continuously in short iterations keeps each interface mismatch small and easy to fix instead of deferring a large, risky integration surprise."
  },
  {
    "id": 438,
    "domain": "Quiz 1729748",
    "title": "Question 438",
    "type": "single",
    "prompt": "Data crossing an organizational boundary should be:",
    "choices": [
      "Stored unmodified for audit only",
      "Accepted only if it is XML",
      "Trusted, since the partner is contractually bound",
      "Validated defensively before use"
    ],
    "answer": 3,
    "why": "Data crossing an organisational trust boundary must always be validated defensively before use, regardless of contractual agreements."
  },
  {
    "id": 439,
    "domain": "Quiz 1729748",
    "title": "Question 439",
    "type": "single",
    "prompt": "A partner changes their interface and consumers discover it in production. This is:",
    "choices": [
      "A licensing violation",
      "A capacity planning failure",
      "Versioning neglect",
      "A testing failure only"
    ],
    "answer": 2,
    "why": "Discovering a partner's interface change in production indicates versioning neglect—failing to version contracts and coordinate changes before breaking callers."
  },
  {
    "id": 440,
    "domain": "Quiz 1729748",
    "title": "Question 440",
    "type": "single",
    "prompt": "An interface contract is best described as:",
    "choices": [
      "A legal document signed by both organizations",
      "A written artifact stating what consumers may rely on and what the provider guarantees",
      "The source code of the provider",
      "A shared understanding between the two teams"
    ],
    "answer": 1,
    "why": "An interface contract is an explicit written specification defining what consumers may rely on and what the provider guarantees."
  },
  {
    "id": 441,
    "domain": "Quiz 1729748",
    "title": "Question 441",
    "type": "single",
    "prompt": "Why must expand and contract never occur in one release?",
    "choices": [
      "It complicates the changelog",
      "It violates semantic versioning",
      "Consumers have no window in which to migrate, so they break",
      "It doubles the deployment time"
    ],
    "answer": 2,
    "why": "Performing expand and contract in the same release removes the old interface before consumers have a window to migrate, breaking existing callers."
  },
  {
    "id": 442,
    "domain": "Quiz 1729748",
    "title": "Question 442",
    "type": "multi",
    "prompt": "Which of the following are failure paths an integration test suite must cover?",
    "chooseCount": 4,
    "choices": [
      "The partner times out",
      "The partner returns malformed data",
      "The partner returns an error response",
      "A duplicate message arrives",
      "The partner's source code fails to compile"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "An integration suite must cover timeouts, malformed data, error responses, and duplicate messages—not whether the partner's internal source compiles."
  },
  {
    "id": 443,
    "domain": "Quiz 1729748",
    "title": "Question 443",
    "type": "single",
    "prompt": "In a standalone system, interoperability is optional. In an integrated system it is:",
    "choices": [
      "A concern only for embedded systems",
      "Handled entirely by the network layer",
      "Still optional",
      "The point of the exercise"
    ],
    "answer": 3,
    "why": "In an integrated system, interoperability is not optional; enabling systems to work together reliably is the central goal of the architecture."
  },
  {
    "id": 444,
    "domain": "Quiz 1729748",
    "title": "Question 444",
    "type": "single",
    "prompt": "Two systems use a field named \"status\" to mean different things. This is an example of:",
    "choices": [
      "A performance defect",
      "A licensing problem",
      "A version control conflict",
      "Assumed data semantics"
    ],
    "answer": 3,
    "why": "Assuming two systems interpret a shared field name like 'status' the same way without explicit definition is assumed data semantics."
  },
  {
    "id": 445,
    "domain": "Quiz 1729748",
    "title": "Question 445",
    "type": "single",
    "prompt": "Every principle from IT0023 still applies in IT0129.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 0,
    "why": "True: core software engineering principles from IT0023 remain valid in IT0129, extended to handle interfaces across organisational boundaries."
  },
  {
    "id": 446,
    "domain": "Quiz 1729748",
    "title": "Question 446",
    "type": "single",
    "prompt": "Specifying \"the system sends customer data to the partner\" is inadequate because it omits:",
    "choices": [
      "The name of the partner",
      "Format, semantics, synchronicity, error handling, retry, and versioning",
      "The developer responsible",
      "The deployment date"
    ],
    "answer": 1,
    "why": "Saying only that data is sent omits the essential technical contract: format, field semantics, synchronicity, error handling, retry policy, and versioning."
  },
  {
    "id": 447,
    "domain": "Quiz 1729748",
    "title": "Question 447",
    "type": "single",
    "prompt": "Why is a contract test cheaper insurance than an integration test alone?",
    "choices": [
      "It replaces the need for unit tests",
      "It is fast and deterministic, and catches drift the moment it is introduced",
      "It executes more code paths",
      "It requires no assertions"
    ],
    "answer": 1,
    "why": "Contract tests are fast, deterministic, and isolated, catching interface drift immediately at build time rather than waiting for slower end-to-end integration runs."
  },
  {
    "id": 448,
    "domain": "Quiz 1729748",
    "title": "Question 448",
    "type": "single",
    "prompt": "In a standalone system, deployment happens when the build is ready. In an integrated system, deployment must be:",
    "choices": [
      "Performed only at night",
      "Performed by the partner",
      "Delayed until all partners upgrade simultaneously",
      "Sequenced so no consumer is left calling an interface that no longer exists"
    ],
    "answer": 3,
    "why": "Integrated deployments must be sequenced (e.g., expand before contract) so no consumer is ever left calling a removed or incompatible interface."
  },
  {
    "id": 449,
    "domain": "Quiz 1729759",
    "title": "Question 449",
    "type": "single",
    "prompt": "Expand and contract may safely be performed in the same release if consumers are notified.",
    "choices": [
      "True",
      "False"
    ],
    "answer": 1,
    "why": "False: even with advance notice, removing the old contract in the same release gives consumers zero migration window in production."
  },
  {
    "id": 450,
    "domain": "Quiz 1729748",
    "title": "Question 450",
    "type": "single",
    "prompt": "Four services are chained, each with 99% availability. The approximate end-to-end availability is:",
    "choices": [
      "99%",
      "99.9%",
      "About 99.99%",
      "About 96%"
    ],
    "answer": 3,
    "why": "Four serial services at 99% availability each yield 0.99^4 ≈ 0.9606, or approximately 96% end-to-end availability."
  },
  {
    "id": 451,
    "domain": "Quiz 1729816",
    "title": "Question 451",
    "type": "single",
    "prompt": "Which deployment strategy requires two versions to be compatible simultaneously?",
    "choices": [
      "Blue-green with instant switch",
      "None of them",
      "Big bang",
      "Rolling"
    ],
    "answer": 3,
    "why": "Rolling deployment replaces instances gradually so old and new versions run side by side serving traffic simultaneously, requiring both versions to be compatible."
  },
  {
    "id": 452,
    "domain": "Quiz 1729816",
    "title": "Question 452",
    "type": "single",
    "prompt": "DevOps and continuous delivery reduce change failure rate principally because:",
    "choices": [
      "Testing is skipped in favour of monitoring",
      "Releases become smaller, so each is cheaper to reverse and less likely to fail",
      "Deployment frequency is itself the cause",
      "Teams work longer hours"
    ],
    "answer": 1,
    "why": "DevOps and continuous delivery shrink release sizes, which lowers the probability of failure per change and makes each release easier to reverse."
  },
  {
    "id": 453,
    "domain": "Quiz 1729816",
    "title": "Question 453",
    "type": "single",
    "prompt": "A rollback procedure that is written but never rehearsed is:",
    "choices": [
      "A violation of the release standard",
      "Untrustworthy, since its first execution will be during an incident",
      "Equivalent to a rehearsed one",
      "Adequate, provided it is detailed"
    ],
    "answer": 1,
    "why": "An unrehearsed rollback procedure cannot be trusted because its first real test will happen under pressure during a live incident."
  },
  {
    "id": 454,
    "domain": "Quiz 1729816",
    "title": "Question 454",
    "type": "single",
    "prompt": "Reporting a metric honestly requires stating its value, its target, and:",
    "choices": [
      "The name of the person who measured it",
      "The date of the next measurement",
      "How it was measured",
      "The industry benchmark"
    ],
    "answer": 2,
    "why": "Honest metric reporting requires the observed value, the target, and how it was measured so stakeholders can interpret the number accurately."
  },
  {
    "id": 455,
    "domain": "Quiz 1729816",
    "title": "Question 455",
    "type": "single",
    "prompt": "Rollback is harder in an integrated environment principally because:",
    "choices": [
      "Partners must approve every rollback",
      "Data written under the new version may not be readable by the old one",
      "Rollback scripts cannot be automated",
      "Networks are slower during rollback"
    ],
    "answer": 1,
    "why": "Rolling back code is harder in integrated environments because data persisted or emitted under the new version may be unreadable by the old version."
  },
  {
    "id": 456,
    "domain": "Quiz 1729816",
    "title": "Question 456",
    "type": "multi",
    "prompt": "Which of the following are stages of the release and deployment life cycle?",
    "chooseCount": 4,
    "choices": [
      "Verify with real health checks",
      "Archive the requirements specification",
      "Plan the release scope and window",
      "Deploy in a sequence that protects consumers",
      "Build and package a versioned release unit"
    ],
    "answer": [
      0,
      2,
      3,
      4
    ],
    "why": "The release and deployment lifecycle covers planning scope/window, building/packaging a versioned unit, deploying in consumer-safe sequence, and verifying with health checks."
  },
  {
    "id": 457,
    "domain": "Quiz 1729816",
    "title": "Question 457",
    "type": "single",
    "prompt": "A deployment plan with no rollback path is best described as:",
    "choices": [
      "An acceptable simplification for small releases",
      "A one-way door the team has chosen not to notice",
      "A requirement of blue-green deployment",
      "Standard practice under continuous delivery"
    ],
    "answer": 1,
    "why": "Shipping a release without a rollback path creates an irreversible 'one-way door' that leaves the team stranded if production fails."
  },
  {
    "id": 458,
    "domain": "Quiz 1729816",
    "title": "Question 458",
    "type": "single",
    "prompt": "Why must the release package include deployment instructions?",
    "choices": [
      "To justify the release schedule",
      "To document the developers' working hours",
      "To satisfy audit requirements only",
      "So the deployment is reproducible without tribal knowledge"
    ],
    "answer": 3,
    "why": "Including deployment instructions in the release package ensures deployments are repeatable and do not depend on undocumented tribal knowledge."
  },
  {
    "id": 459,
    "domain": "Quiz 1729816",
    "title": "Question 459",
    "type": "single",
    "prompt": "A team has excellent process metrics but users report frequent defects. This shows that:",
    "choices": [
      "Good process quality does not guarantee good product quality",
      "The users are mistaken",
      "Product metrics are unnecessary",
      "The process metrics must be wrong"
    ],
    "answer": 0,
    "why": "High deployment frequency or fast lead times (process metrics) do not guarantee low user-facing defects (product quality) if verification is weak."
  },
  {
    "id": 460,
    "domain": "Quiz 1729824",
    "title": "Question 460",
    "type": "single",
    "prompt": "\"Documentation sufficient for a second team to consume it without reading the source\" means the documentation must cover:",
    "choices": [
      "The internal algorithms",
      "The interface, its semantics, error behaviour, and how to configure it",
      "The commit history",
      "The build server configuration"
    ],
    "answer": 1,
    "why": "Consumer-ready documentation must explain the interface, its field semantics, error behaviour, and configuration so another team can integrate without reading source code."
  },
  {
    "id": 461,
    "domain": "Quiz 1729824",
    "title": "Question 461",
    "type": "single",
    "prompt": "Domain engineering and application engineering differ in that domain engineering:",
    "choices": [
      "Builds the reusable core, while application engineering builds a product from it",
      "Builds a single product, while application engineering builds the core",
      "Applies only to embedded systems",
      "Is performed by the customer"
    ],
    "answer": 0,
    "why": "Domain engineering creates the reusable core assets for the product family, while application engineering configures and builds individual products from that core."
  },
  {
    "id": 462,
    "domain": "Quiz 1729824",
    "title": "Question 462",
    "type": "single",
    "prompt": "Which pattern wraps an existing component that has the wrong interface?",
    "choices": [
      "Adapter",
      "Strategy",
      "Template Method",
      "Composite"
    ],
    "answer": 0,
    "why": "The Adapter pattern wraps an existing component to convert its incompatible interface into the interface a client expects."
  },
  {
    "id": 463,
    "domain": "Quiz 1729824",
    "title": "Question 463",
    "type": "multi",
    "prompt": "Which of the following should a reuse trade-off record contain?",
    "chooseCount": 4,
    "choices": [
      "What was generalised and what was deliberately left specific",
      "The coupling created between consumers",
      "The effort the generalisation cost",
      "The future change that would force an interface break",
      "The salary of the developer who built it"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "why": "A reuse trade-off record documents what was generalised vs. kept specific, consumer coupling, generalisation effort, and breaking-change triggers—not developer salaries."
  },
  {
    "id": 464,
    "domain": "Quiz 1729824",
    "title": "Question 464",
    "type": "single",
    "prompt": "Which is a genuine benefit of software reuse?",
    "choices": [
      "It removes the need for testing",
      "Increased dependability, since the code has been exercised in production",
      "It eliminates all maintenance cost",
      "It guarantees better performance"
    ],
    "answer": 1,
    "why": "Reusing production-proven components increases dependability because the code has already been exercised and debugged in real workloads."
  },
  {
    "id": 465,
    "domain": "Quiz 1729824",
    "title": "Question 465",
    "type": "single",
    "prompt": "Which is a genuine problem of software reuse?",
    "choices": [
      "Reduced development time",
      "Increased maintenance cost when the component cannot be changed",
      "Standards compliance built in",
      "Reduced process risk"
    ],
    "answer": 1,
    "why": "Reusing a third-party or unmodifiable component can raise maintenance costs when bugs or changing requirements cannot be fixed directly in the component."
  },
  {
    "id": 466,
    "domain": "Quiz 1729824",
    "title": "Question 466",
    "type": "single",
    "prompt": "Roughly when does building for reuse begin to pay back?",
    "choices": [
      "Immediately, on first use",
      "From about the second or third consumer",
      "Only after ten consumers",
      "Never; reuse is always a net cost"
    ],
    "answer": 1,
    "why": "The upfront cost of generalising, documenting, and versioning a reusable component typically begins paying back around the second or third consumer."
  },
  {
    "id": 467,
    "domain": "Quiz 1729824",
    "title": "Question 467",
    "type": "single",
    "prompt": "A reusable component needs more than working code. Which is required?",
    "choices": [
      "A copy of the original developer's notes",
      "A published interface separated from implementation, a versioning stance, and consumer-ready documentation",
      "Access to the source for every consumer",
      "A dedicated server"
    ],
    "answer": 1,
    "why": "True reusability requires a published interface decoupled from implementation, an explicit versioning stance, and consumer-ready documentation."
  },
  {
    "id": 468,
    "domain": "Quiz 1729824",
    "title": "Question 468",
    "type": "single",
    "prompt": "Adapting a generic commercial product to a specific organizational context is:",
    "choices": [
      "System reuse",
      "Application reuse",
      "Component reuse",
      "Function reuse"
    ],
    "answer": 1,
    "why": "Application reuse adapts an entire generic commercial or off-the-shelf application to fit a specific organisation's context."
  },
  {
    "id": 469,
    "domain": "Quiz 1729824",
    "title": "Question 469",
    "type": "single",
    "prompt": "Which is the trade-off between library reuse and service reuse?",
    "choices": [
      "Library reuse is always cheaper",
      "Library reuse gives consumers control of version; service reuse gives the provider control",
      "Service reuse removes all coupling",
      "Library reuse eliminates version drift"
    ],
    "answer": 1,
    "why": "With library reuse, each consumer controls when to upgrade versions; with service reuse, the provider controls the deployed version for all consumers."
  },
  {
    "id": 470,
    "domain": "Quiz 1729824",
    "title": "Question 470",
    "type": "single",
    "prompt": "Reusing an architectural style as knowledge rather than as code is reuse at which level?",
    "choices": [
      "Abstraction level",
      "Object level",
      "Component level",
      "System level"
    ],
    "answer": 0,
    "why": "Reusing an architectural style, design pattern, or concept rather than concrete code is reuse at the abstraction level."
  },
  {
    "id": 471,
    "domain": "Quiz 1729824",
    "title": "Question 471",
    "type": "single",
    "prompt": "Building a reusable component rather than a single-use one typically costs:",
    "choices": [
      "The same",
      "Substantially more, because of generalisation, documentation, and versioning",
      "Less, because the design is simpler",
      "Nothing extra if the language supports interfaces"
    ],
    "answer": 1,
    "why": "Building for reuse costs substantially more than single-use code because it requires generalisation, consumer documentation, and ongoing versioning."
  },
  {
    "id": 472,
    "domain": "Quiz 1729824",
    "title": "Question 472",
    "type": "single",
    "prompt": "AI-generated code is a poor finished reusable component principally because it is:",
    "choices": [
      "Written in the wrong language",
      "Written for the immediate call site, with implicit coupling and no versioning stance",
      "Always syntactically invalid",
      "Impossible to test"
    ],
    "answer": 1,
    "why": "AI-generated code is typically tailored to the immediate prompt/call site with implicit coupling and no versioning or boundary documentation, making it a poor finished reusable component."
  }
];
