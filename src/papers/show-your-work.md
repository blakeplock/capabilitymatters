<!-- Canonical LENS community paper used by the HTML reading page and PDF build. -->

# Capability Matters

## Learning Engineering in the context of Next-Generation Systems

**William Gray-Roncal and James Diamond**

**Working paper for community discussion.** Revised December 11, 2026.

## Abstract

A learner can recognize an urgent signal while the person authorized to respond never receives it. What can a successful test of recognition tell us about the work getting done? Learning Engineering for Next-Generation Systems (LENS) defines capability as the capacity of a person, team, or human-system arrangement to accomplish valued work under stated conditions, with usable opportunities to act. We propose a short record linking a claim to observations of the learner, the surrounding system, and their work together. The record separates output quality, capability, learning, and intervention impact. It also asks who benefits, who bears the burden, and who can challenge a decision. A workshop simulation illustrates how the same evidence can justify a limited test while leaving wider use unresolved. We propose testing whether the record helps evaluators make fewer consequential errors at an acceptable cost.

## 1. LENS begins with capability

A learner can know what to do and still be unable to do it. Consider a team asked to reduce missed alerts. A course might help staff recognize a dangerous exception. But if a message reaches the outgoing shift after authority has passed to the incoming shift, even perfect recognition may leave the alert unattended. Which problem would the course solve?

In next-generation systems, the division of work can change with a software update. When a tool begins making a judgment its user once made, the same finished product can conceal a change in what that person can do. An assessment that made sense last month may now credit a person for a decision the tool made, or overlook the new skill of recognizing when to intervene.

LENS begins with the valued work. Who should be able to accomplish it, with what support, and under which conditions? The intended end is human flourishing. We ask whose opportunities expand, who can exercise judgment, and who bears the cost when the arrangement fails. Those questions shape the evidence we collect and the decisions we make with it.

## 2. Defining capability and its evidence

We use **capability in context** to mean the capacity of a person, team, or human-system arrangement to accomplish valued work under stated conditions, with usable opportunities to act. Name the subject of the claim. A finding about a team may depend on expertise that only one member supplies. A technical component test contributes evidence about system performance.

**Learner performance** concerns what a person demonstrates when interpreting information, making a judgment, acting, explaining a choice, or recovering from an error. **System performance** concerns whether tools, information, staffing, access, authority, and coordination support that work. **Coupling** is the relationship between the two. Can the person use the information and turn a decision into an authorized action in time?

Assessment research asks us to justify the inference from an observation to its proposed use. Evidence-centered design connects claims, observations, and the tasks that could elicit them. [1, 2] The same observation can support one claim and leave another unresolved.

| Claim | Evidence needed | What one artifact leaves open |
| --- | --- | --- |
| Output quality | The product meets stated requirements in the tested conditions. | Who supplied the expertise or whether performance will repeat. |
| Capability in context | A person, team, or human-system arrangement can perform representative work with specified support and constraints. | Performance with materially different tools, tasks, or conditions. |
| Learning | A relatively durable change attributable to experience, examined through later performance and appropriate comparisons. | Retention, transfer, or improvement from a single final submission. |
| Intervention impact | The intervention contributed to a valued outcome relative to a credible alternative. | Causation from an observed success or a before-and-after difference alone. |

### A decision in miniature

In the Learning Engineering Flower study, four practice tools passed all 72 mechanical checks in a browser test. In one scenario the supplied plan allocated six kits when only three were available. Neither tool tested on that scenario pointed out the shortage. The study observed no human learners. [3]

**What follows?** We can report that the tested controls operated. We would authorize a supervised trial to learn whether novices can find and repair the error. We would withhold a recommendation for uncoached use. One entry in the record explains why. The test procedure supplied the answers. Section 10 shows the complete record.

## 3. Coupling learner performance with system performance

Carayon and colleagues’ Systems Engineering Initiative for Patient Safety (SEIPS) model relates work-system components, processes, and outcomes. [4] We draw on that work and evidence-centered design to ask what another evaluator would need to see before recommending a change. Our proposed record connects an assessment claim to the working conditions that let someone act, then to a decision someone must own.

### When both tests pass

Suppose the alert service delivers every signal within its specified interval. In a separate exercise every recipient correctly interprets a sample alert. During a shift change, the outgoing recipient can still acknowledge the message after responsibility has moved to the incoming team. Each assumes the other will respond. A delivery report and a recognition score can both look excellent.

For that same alert, examine when authority changed hands, who received the information, and whether the person with current authority accepted responsibility before the deadline. Record the routing version and the time of any subsequent action. If the incoming team accepted responsibility in time and had the means to act, the proposed transfer failure loses force. We would examine the next decision and what impeded it.

We call this **gap attribution**. The team constructs competing explanations and seeks observations that could rule them out. Recognition errors in representative practice may justify instruction. A stale duty roster points to a different intervention. Both can occur together. Interviews and work samples can help interpret a log, especially when staff coordinate outside the software.

An empty action log could mean there was no eligible occasion, the person was blocked, or declining to act was appropriate. For each eligible occasion, record who had the information, time, and authority to respond, and whether action, escalation, or restraint was warranted. When opportunity is unknown, leave the judgment about the person open.

### From a message to care

Rwanda’s RapidSMS program illustrates why the chain matters. Community health workers could send referrals by phone. A family still needed a facility able to respond and a way to reach it. Using routine records from 461 health centers, Ruton and colleagues found gains on selected service-use measures in districts receiving additional support, including training, supervision, and equipment. [5] Hategeka and colleagues found no significant level or trend changes on the measures they examined in national survey data. Several already had high coverage. [6]

The analyses used different indicators, data sources, and comparisons. Neither isolates training or establishes a mortality benefit. Drawing on the casebook, we would follow a referral from receipt through follow-up and ask families where access broke down. [7] That is a proposed inquiry, separate from the reported results.

### Two interacting cycles

Learner development and system evolution proceed together. People interpret, practice, receive feedback and revise their understanding. Teams also design, implement, investigate and revise the tools and conditions surrounding that learning. Neither cycle finishes before the other begins. A prototype can expose a learning need. A learner’s question can expose a missing system requirement.

Joint practice gives the two cycles a point of contact. In a rehearsal of the shift change, the incoming colleague summarizes the next action. The outgoing colleague corrects a misunderstanding while there is still time to act. The receiver tries again. Repeated confusion over who holds authority may expose an ambiguous screen, a missing convention in the handoff, or a need for more practice.

Our learning hypothesis is that explaining the decision, receiving a correction, and trying again will help the receiver notice an ambiguous transfer on a later shift. On an unfamiliar case after a delay, can the receiver identify the ambiguity and seek confirmation before anyone prompts them? To evaluate the interface change, check separately whether it displays the current assignment accurately across the shift boundary.

Learning and immediate performance can diverge. Soderstrom and Bjork review why smooth practice can be a poor guide to durability. [8] The timing of the later task and the kind of variation it introduces should follow the work people will actually face. If the intended role always includes a duty roster, keep it available. Test a stale roster separately when recovery is part of the role.

## 4. Tasks connect competencies to performance

Knowledge, Skills, Abilities, and Tasks (KSAT) is one vocabulary for distinguishing enabling capacities from the work itself. The 2020 revision of the National Institute of Standards and Technology (NIST) Workforce Framework for Cybersecurity, developed through the National Initiative for Cybersecurity Education (NICE), uses Task, Knowledge, and Skill statements. [9] Whatever vocabulary a team uses, connect a competency claim to observable work, its conditions, and a standard.

A task analysis should identify the work to be accomplished, its important variations, acceptable performance, and the resources ordinarily available. It can then identify the knowledge and skills likely to support that work. This gives curriculum and assessment a common reference. It does not justify the inference that completing a task proves possession of every hypothesized enabler.

There are many paths to the same output. A checklist can substitute for recall. A colleague can catch a mistake. Artificial intelligence (AI) can write code that its user could not write independently. The resulting work may be useful while leaving the individual contribution uncertain.

Record what the person did, what collaborators or tools supplied, what the person checked, and what still depends on external help. A short probe can resolve a consequential uncertainty. Ask the receiver to show where the assignment changed and what they would do if the named colleague were unavailable. The answer may reveal sound judgment about when to seek help, itself an important part of the work.

## 5. Human flourishing sets the purpose

Human flourishing provides a reason to develop capability and a basis for questioning which capability deserves priority. We use it here as a normative commitment to agency, well-being, meaningful participation, and the opportunity to pursue valued purposes. These dimensions require interpretation with the people affected. They cannot be inferred from a productivity score or collapsed into one universal index.

The United Nations Development Programme (UNDP) distinguishes developing capacities from having opportunities to use them. [10] The OECD’s *Education for Human Flourishing* places agency, meaning, and security at the center of education’s purpose in an AI-shaped world. [11] Its Learning Compass gives learners an active role in shaping their future and orients education toward individual and collective well-being. [12] These frameworks help us choose what to value. Whether a particular intervention advances those values is an empirical question.

LENS brings **human flourishing, learning sciences, and systems engineering** together. In the handoff example, the first asks whose interests the change serves. The second informs the design of practice, correction, and later probes. The third connects authority, routing, and staffing to requirements the team can check. A failure in any one of these can change the decision.

### When a faster response costs someone else time

Imagine that the new routing rule shortens average acknowledgment time by sending every unresolved item to staff who have just finished a shift. The result might look favorable until the team learns that the same few people keep doing unpaid follow-up work and that families still cannot reach anyone authorized to correct an error.

Before a trial, ask receiving staff and people affected by the service to specify an unacceptable burden. Suppose they agree that routine response must be possible within paid hours and that every shift needs an accessible route to correction. Check after-hours work by shift and invite people to try the correction route. Give the service lead authority to pause expansion if either condition fails. Resume only after redesign and a repeat check with those affected.

### Choosing what counts

Completion, satisfaction, speed, and a polished product can each be useful observations. They may also be poor substitutes for the capability of interest. A diagnostic explanation can help locate a learning need, while sustained performance and patient benefit depend on additional factors. Trace the proposed relationship and state which links have actually been examined.

Fairness belongs in criterion selection, task design, access, and interpretation. Ask whether the task requires irrelevant language fluency, expensive equipment, prior coaching, or behavior associated with a narrow cultural expectation. Provide accommodations that preserve the intended construct. Examine differences in access, errors, and burden with attention to small samples and missing observations. Give people a practical way to challenge the interpretation.

## 6. What counts as enough evidence?

**Decision-grade evidence** is evidence sufficient for a specified decision, given its consequences, uncertainty, reversibility, and available alternatives. A low-stakes prototype can proceed on limited evidence if the next step is bounded and informative. A consequential deployment requires a stronger account of reliability, failure, and recovery.

A randomized study of the wrong outcome may contribute little to the decision at hand. A carefully documented failure can be enough to stop a release even when it cannot estimate the average effect of the intervention. Record study design, relevance, independence, limitations, and uncertainty alongside provenance.

### What did the model miss?

Wong and colleagues evaluated the Epic Sepsis Model retrospectively at Michigan Medicine. Across 38,455 hospitalizations, the hospitalization-level area under the receiver operating characteristic curve was 0.63. At a score threshold of 6 or higher, the model missed 1,709 of 2,552 sepsis cases (67%). Of those missed cases, 1,030 (60%) still received timely antibiotics. [13]

A missed detection and a missed treatment are different events. The investigators reconstructed hypothetical alerts. These data cannot tell us how clinicians would have responded to a live alert or whether a particular handoff failed. A team deciding how to route an alert needs evidence about that step in its own setting.

### What improved in the second year?

In a school-randomized evaluation of Cognitive Tutor Algebra I, first-year posttest scores did not differ significantly between groups. In the second implementation year, high schools using the package scored about 0.2 standard deviations higher than controls, a statistically significant difference. The middle-school estimate was similar in size but did not reach statistical significance. [14]

Different significance results alone do not establish that the effects differed between the two school groups. The school’s second year of implementation also tells us little about an individual learner’s retention over two years. The trial evaluated curriculum, software, and implementation as a package. It leaves open which component or change in practice accounts for the result.

### How broad is the decision?

For individual decisions, programmatic assessment offers a precedent for combining observations across occasions. [15] We propose sampling meaningful variation across tasks, occasions, and support conditions as the claim broadens or the consequences increase.

For a shift team, one observed transfer might justify trying a different prompt at the next rehearsal. Authorizing an entire service to rely on that prompt would require evidence across shifts, including absences, conflicting assignments, and recovery. A single unresolved critical failure could be reason enough to pause.

## 7. AI changes what we must observe

AI can help generate an idea, implement a design, tutor a learner, or provisionally evaluate a response. In each role it changes the relationship between the visible artifact and the human contribution. Three conditions are worth distinguishing.

**Supported performance.** What can a person accomplish with the tools ordinarily available? A learner who directs and verifies a tool-assisted design may be doing exactly the work the role requires.

**Independent performance.** What can the person do without specified assistance? Use this condition when the role requires it. Removing ordinary supports can introduce an irrelevant obstacle.

**Recovery performance.** What happens when assistance is unavailable or misleading? Give the person a plausible error and a usable route to question, correct, or escalate it.

### An unchanged answer

In the Flower study of simulated design teams, an assessment agent objected to a status message that credited a user with self-review after an unchanged submission. A software engineering agent revised the message to report only the observable event. When the team set aside version 2 for testing, only the assessment agent had approved that version. Earlier approvals concerned a different version. [3]

A user might have reviewed the answer carefully, been unable to edit it, or simply pressed submit. The system could observe the submission. Distinguishing those explanations would require another observation. If the distinction matters, ask the learner to identify one part of the answer they checked and what evidence would have changed it.

This episode comes from four dynamic agent conversations involving two fictional cases and two team configurations, with one conversation per combination. Models also reviewed the process and results. We can trace the repair and the scope of approval. The study cannot establish a team advantage or a human learning outcome. [3]

### Who checks the scorer?

A transcript can document a source check or a rejected suggestion. It can omit important work done elsewhere. Ask for observable decisions and brief explanations, and avoid requesting private internal reasoning. A longer trace can add burden without changing the decision.

Test AI-assisted scoring against independently adjudicated examples. Have raters score common samples and explain consequential disagreements. Check that quotations support the criterion. Examine unfamiliar tasks and relevant groups, and repeat the checks after a change in model, prompt, or rubric. Multiple model ratings may share an error. A named reviewer needs the authority and time to correct a decision, and the learner needs a usable route to that reviewer.

## 8. Examples of learner-system coupling

Each of these projects involves one or both authors. We use them to identify an observation and a follow-up task that could change an evaluator’s judgment. They illustrate design choices. None provides an independent estimate of learning gains here.

### Rainbow Bug Dash and creative judgment

A child co-created a browser game with AI in which the player collects rainbows and avoids bugs. The companion *Vibe Coding* job aid describes a cycle of expressing an idea, reacting to the working result, specifying changes, and testing the revision. [16]

Specifying that a character should begin in a safe place is a design judgment. The functioning game leaves open who can implement the collision logic. To probe design judgment, offer a new starting layout and ask the child to predict what could go wrong, choose a revision, and test it. A later, unfamiliar layout could help an evaluator examine what carries over.

### MicroGPT and the choice of a measure

The MicroGPT companion adapts Andrej Karpathy’s small transformer implementation. Learners can inspect training data, change tokenization, and compare live training with stored checkpoints. Its synthetic bias example illustrates how a chosen label can come to stand in for a construct. [17]

If the label rewards looking at a screen, what has the model learned to predict? Invite learners to name a case in which attention and gaze come apart. Then supply different data and ask what would justify changing the label instead of training longer. The synthetic labels supply no empirical evidence about any culture or group.

### Calibrated Judgment and disagreement

Calibrated Judgment compares evidence in a finished essay with evidence in the accompanying AI dialogue, links criterion judgments to quotations, and routes selected decisions to an instructor. [18]

A discrepancy could reflect missing context, different task demands, or scorer error. Ask the learner to defend a consequential choice or revise a passage in light of new evidence. A difference between scores alone cannot establish deception or dependence.

### ExpertTrace and recovery

ExpertTrace uses an operational knowledge corpus to support scenario-based practice and explanation at different levels of expertise. [19] A learner may recognize a familiar cue and repeat a practiced response. Change the case so that the cue is misleading. Observe whether the learner checks the evidence, revises the diagnosis, and knows when to seek help. A successful rehearsal is a starting point for that transfer test.

## 9. The LENS process and community competencies

The team begins with a concern and defines the problem with the people affected. Seven steps keep learner and system requirements connected. The central practice, **8. Refine**, applies throughout. The questions below describe decisions that can change as evidence arrives.

| Activity | Question for the coupled arrangement |
| --- | --- |
| 1. Understand | What valued work is difficult, for whom, and what human benefit would closing the gap serve? |
| 2. Map | What must people and systems each do? Who holds authority, what standard applies, and how will we check it? |
| 3. Design | Which intervention addresses a plausible cause? What alternative did we consider, and what burdens would each impose? |
| 4. Build | Can the candidate, its supports, and its recovery paths operate together during a representative task? |
| 5. Instrument | Can we distinguish learner performance, system performance, their coupling, and the intended benefit? Can we detect missing observations? |
| 6. Experiment | What bounded test, comparison, permissions, and stopping rules fit this decision? |
| 7. Evaluate | What changed, for whom, compared with what? Which explanations remain plausible, and what should happen next? |
| 8. Refine throughout | Which earlier assumption or requirement should we revisit? What would justify continuing, changing course, or stopping? |

Evaluate returns directly to Understand. Refinement can reopen any earlier decision. Planning the evidence begins when the team maps the work. At Instrument the team checks whether it can actually obtain and interpret the planned observations.

**Experiment and deployment are separate decisions.** A bounded trial has permissions, support, a comparison, and a stopping rule. Deployment puts a capability to work on the original challenge. The people responsible for adoption and support need to know what was tested, which risks remain, and when they can suspend or retire the intervention. Their experience may change how the team understands the challenge.

The Capability Pipeline presents worked cases and a fictional adventure. Its simulated outcomes express authored assumptions. The companion casebook distinguishes historical findings from proposed uses of learning engineering. [20, 7] Both invite a team to rehearse decisions, including a decision to stop.

### How the cycles fit together

The Integrated Learning Engineering Cycle developed by Lis and Gray-Roncal groups related work into six technical steps. Two responsibilities continue throughout, **Lead the Team and the Change** and **Be Responsible by Design**. [21] The following comparison shows where a team using either account could add evidence to the same record. The activities overlap.

| LENS activity | Integrated cycle | What travels with the decision |
| --- | --- | --- |
| Understand and Map | Frame the Problem and System. Define Capability and Requirements. | Name the owner, task, constraints, acceptance criteria, and planned check. |
| Design, Build, and Instrument | Architect and Choose the Solution. Connect and Instrument. | Explain the alternative, the handoff, who accepts it, and how a missing event will be detected. |
| Experiment and Evaluate | Verify and Validate. | Separate a requirement test from an observation of representative use. Decide whether to revise, stop, or widen the test. |
| Deployment and return to Understand | Operate, Measure, and Iterate. | Record who supports use, watches for harm, revisits the purpose, and can retire the intervention. |

In the alert example, verification asks whether the service routed the message according to the rule. Validation asks whether the responsible team could use it to accomplish the intended work. A routing rule can be implemented perfectly and still identify the wrong shift.

### Whose expertise changed the decision?

The five LENS competencies are **Systems Analysis**, **Iterative Development**, **Human-System Collaboration**, **Data, Measurement, and Evaluation**, and **Navigating Sociotechnical Constraints**. A learning engineer helps the team connect those contributions to the decision at hand.

The companion chapter describes eight domains of expertise, including Research. [21] The December 11 Learning Engineering Atlas groups 43 competencies in seven domains, with no separate Research domain. [22] The domains describe areas of expertise. The Atlas statements specify work a person can demonstrate. The following links are our interpretation.

For a handoff, define the target capability (LE-085), allocate decision authority (LE-002), judge readiness from verification and validation (LE-047), and provide a way to challenge a decision (LE-084). The Atlas distinguishes sourced criteria, drafts, and role notes. A team must still justify its chosen standard.

Who was available? Whose input changed the design? How did the team reconcile competing advice? A companion study distinguishes coverage, utilization, and integration through 36 designs and 108 tests generated by deterministic policies. [23] These authored scenarios illustrate the questions. A staffing list answers only the first.

## 10. A practical evidence record

We propose one record for each consequential capability claim. It should be short enough for a team to use and complete enough for someone else to challenge. A record may point to an existing test or work sample. If an observation is missing, say so and explain what decision it prevents. The record is a design proposal awaiting evaluation.

| Element | What to record |
| --- | --- |
| Claim and use | Name the person, team, or arrangement, the valued work, and the decision the evidence will inform. |
| Conditions | Specify task variations, occasions, time, tools and versions, AI, collaborators, accommodations, constraints, and opportunities to act. Set access limits and a deletion or review date. |
| Standard | State the observable criteria, their basis, who helped set them, and which failures block release. |
| Learner evidence | Identify what the person interpreted, explained, chose, did, or corrected. Attach the source and distinguish performance during practice from later transfer. |
| System evidence | Record the checks on information, reliability, delivery, accessibility, staffing, authority, and other conditions required for this task. |
| Coupling evidence | Connect the people and support on the same occasion. Who accepted the handoff? What happened when support failed? |
| Human benefit | State the intended benefit, who defined it, observed benefits and burdens, their distribution, and what remains unknown. |
| Interpretation | Explain how the observations support the claim. Identify competing explanations, missing evidence, and uncertainty. |
| Decision and review | State the next action, its scope, the responsible person, support and appeal routes, and the trigger for reassessment. |

Before testing, identify failures that block release regardless of other scores. If one occurs, pause the affected use, name the person responsible for correction, and specify what must be demonstrated before reconsideration.

Keep the record with the version it describes. When a change affects a requirement, revisit the relevant tests and approvals. Preserve a short account of why the decision changed. Where the underlying work contains personal information, a controlled reference and a retention limit may be sufficient.

### A worked record for the three available kits

Return to the workshop in Section 2. The Flower study tested four fixed versions of the tools across 12 baseline scenarios. All 72 mechanical checks passed. In the easy workshop scenario, the scripted initial response allocated six kits when only three were available. Both workshop tools offered guidance, but neither diagnosed that mismatch. [3]

The software observations below come from that study. We supply the decision question, proposed standard, and follow-up plan to illustrate how the record could be used. The study did not test these proposals.

| Element | Workshop entry |
| --- | --- |
| Claim and use | Can a novice using the tool spot a resource conflict and make a feasible plan? Decide whether to recommend uncoached practice. |
| Conditions | Easy workshop scenario, generalist version 1 and full-team version 3. The test supplied initial and revised answers. For a future trial, restrict identifiable samples to the review team and set a deletion date before enrollment. |
| Standard | Proposed criterion for the trial. The learner identifies the shortage and produces a plan that fits the available resources. A plan that still depends on six kits fails. |
| Learner evidence | None. No novice produced the scripted answers. A change between those answers cannot show learning. |
| System evidence | The tested controls worked. In this scenario neither tool explained that the plan exceeded the supply. |
| Coupling evidence | The browser record shows what the tools displayed for prescribed text. Whether a novice could use the guidance to detect and repair the mistake remains open. |
| Human benefit | We want learners to retain control and have a fair chance to recover. Ask them what effort is reasonable and whether they can challenge misleading advice. Neither outcome was measured. |
| Interpretation | General prompts might help learners check their own work or leave them stuck. The existing test cannot distinguish those possibilities. |
| Decision and review | Withhold a recommendation for uncoached use. The practice lead could authorize a supervised comparison of general guidance with a cue to check quantities. Let participants flag errors to a facilitator. Reassess after an unfamiliar case and resolve access barriers before expanding use. |

After the comparison, change the quantities and remove the specific cue for a transfer test. A learner who catches the new conflict supplies evidence missing from the browser checks. A claim about durable learning still requires evidence of change over time.

## 11. How to test the proposal

The first question is whether the record improves decisions enough to justify the work of keeping it. The following studies are proposals. Each could narrow the circumstances in which we would recommend LENS.

### Does the record prevent consequential errors?

Give independent evaluators the same artifacts and observations, presented either in ordinary notes or in the structured record. Use comparable time budgets, randomize assignment, and keep any evaluator from seeing the same case twice. Include unfamiliar cases that warrant approval as well as cases that warrant a hold. Have a separate panel judge them in advance using prespecified criteria and, where possible, later performance. Preserve disagreements and genuinely undecidable cases.

The primary error would be approving a consequential claim that the evidence cannot support. Also report unnecessary holds, unresolved decisions, time, access barriers, appeals, and disagreement. Account for repeated judgments by the same evaluator and judgments about the same case. Set acceptable tradeoffs before examining results. A procedure that lowers approvals simply by encouraging everyone to withhold judgment should fail.

### Does observing the handoff add information?

Return to the missed alert. First predict timely, appropriate action using separate measures of recognition and service delivery. Then add an earlier observation of whether the currently authorized recipient accepted responsibility by the handoff deadline. Judge the subsequent action separately, using criteria that do not include acceptance itself. Compare the two predictions on new shifts with different staffing patterns. If observing the handoff adds little, reconsider the burden of collecting it.

A different study would ask whether changing the handoff causes an improvement. Where ethical and feasible, compare usual practice, additional rehearsal, a routing change, and both changes together. Estimate the interaction explicitly. Check whether responsibility actually transferred as intended. Better prediction alone cannot establish the effect of either intervention.

### Does the benefit last, and who bears the cost?

For the workshop trial, collect baseline performance, record actual support use, and examine a new task after a delay. Keep ordinary assistance where the role calls for it. Include misleading guidance when recovery is part of the claim. Specify outcomes and analysis in advance. Report uncertainty, missing observations, and differences in participation.

Ask affected people to judge the proposed benefits and burdens. Examine agency, workload, accessibility, error patterns, and the practical cost of review and correction. Repeat the work with external assessors and new sites. If the record adds little to decisions, worsens disparities, or consumes time better spent on direct observation, simplify it or limit its use.

## 12. Community commitments and responsibilities

Showing work creates records about people. Collect the evidence needed for the stated decision, explain its use, limit access and retention, and avoid treating continuous surveillance as the price of a credible assessment. Prefer selected work samples and targeted probes when they can answer the question. The ability to collect a behavioral trace does not establish a reason to use it.

Authority matters throughout. Who may change a criterion, access a learner record, deploy a tool, or overrule an automated recommendation? Give affected people a way to find the responsible person, see the evidence used, and correct an error before it becomes a lasting judgment. Review whether those routes work for the people most likely to need them.

A short record can reveal a choice that was easy to miss. If an alert arrived in time yet nobody on duty accepted responsibility, the next useful act may be to repair the transfer of authority. If the recipient accepted it but could not recognize the exception, the team has a reason to examine practice and feedback. If all we know is that a button worked, the honest next step may be to watch someone try the task.

We offer LENS as a practical synthesis for community scrutiny. The usefulness of the record as an assessment instrument remains an open question. This paper makes no claim of a universally valid rubric, a causal estimate of learning gains, or an adopted credentialing standard. It does not represent a formal position of the Institute of Electrical and Electronics Engineers (IEEE) or its International Consortium for Innovation and Collaboration in Learning Engineering (ICICLE).

### An invitation to readers

Bring one decision you would make from a finished product. Complete the record with someone who does the work and someone affected by it. Which observation changed your decision? Which field added no value? Who should be able to contest the result?

If the decision stays the same, tell us that too. Knowing when the shorter account was enough is part of learning where this proposal belongs.

### Acknowledgment and community discussion

We acknowledge the learning-engineering community, including IEEE ICICLE and the Learning Engineering Body of Knowledge, as important settings for discussion of professional practice. This working paper invites criticism and revision. Prepared with AI assistance.

## References and companion artifacts

1. Kane, M. T. (2013). Validating the interpretations and uses of test scores. *Journal of Educational Measurement, 50*(1), 1-73. [doi:10.1111/jedm.12000](https://doi.org/10.1111/jedm.12000).

2. Mislevy, R. J., Almond, R. G., and Lukas, J. F. (2003). *A brief introduction to evidence-centered design*. ETS Research Report RR-03-16. [doi:10.1002/j.2333-8504.2003.tb01908.x](https://doi.org/10.1002/j.2333-8504.2003.tb01908.x).

3. Gray-Roncal, W., and Lis, J. (2026). [Exploring the learning engineering flower with agentic simulation](https://github.com/wrgr/capabilitymatters/blob/1d2d904d55bdcd52a5e4af6b311674fb5a37aad2/src/papers/flower-team-study.md). Working paper. See Conversation results and Observed behavior and expert reviews.

4. Carayon, P., Schoofs Hundt, A., Karsh, B.-T., Gurses, A. P., Alvarado, C. J., Smith, M., and Flatley Brennan, P. (2006). Work system design for patient safety: The SEIPS model. *Quality and Safety in Health Care, 15*(Suppl. 1), i50-i58. [doi:10.1136/qshc.2005.015842](https://doi.org/10.1136/qshc.2005.015842).

5. Ruton, H., et al. (2018). The impact of an mHealth monitoring system on health care utilization by mothers and children: An evaluation using routine health information in Rwanda. *Health Policy and Planning, 33*(8), 920–927. [doi:10.1093/heapol/czy066](https://doi.org/10.1093/heapol/czy066).

6. Hategeka, C., Ruton, H., and Law, M. R. (2019). Effect of a community health worker mHealth monitoring system on uptake of maternal and newborn health services in Rwanda. *Global Health Research and Policy, 4*, 8. [doi:10.1186/s41256-019-0098-y](https://doi.org/10.1186/s41256-019-0098-y).

7. Gray-Roncal, W., and Diamond, J. (2026). *Capability Matters: A Casebook*. [Companion draft](https://capabilitymatters.org/capability-matters-casebook-draft.pdf). [Rwanda RapidSMS case](https://capabilitymatters.org/case-studies/rwanda-rapidsms/).

8. Soderstrom, N. C., and Bjork, R. A. (2015). Learning versus performance: An integrative review. *Perspectives on Psychological Science, 10*(2), 176-199. [doi:10.1177/1745691615569000](https://doi.org/10.1177/1745691615569000).

9. Petersen, R., Santos, D., Wetzel, K., Smith, M., and Witte, G. (2020). *Workforce Framework for Cybersecurity (NICE Framework)*. NIST SP 800-181 Rev. 1. [doi:10.6028/NIST.SP.800-181r1](https://doi.org/10.6028/NIST.SP.800-181r1).

10. United Nations Development Programme. (1990). *Human Development Report 1990: Concept and Measurement of Human Development*. [Report and overview](https://hdr.undp.org/content/human-development-report-1990).

11. OECD (2025). *Education for Human Flourishing: A Conceptual Framework*. OECD Publishing. [Publication and DOI](https://www.oecd.org/en/publications/education-for-human-flourishing_73d7cb96-en.html).

12. OECD (2019, evolving framework). *The OECD Learning Compass 2030*. [Framework and concept notes](https://www.oecd.org/en/data/tools/oecd-learning-compass-2030.html).

13. Wong, A., et al. (2021). External validation of a widely implemented proprietary sepsis prediction model in hospitalized patients. *JAMA Internal Medicine, 181*(8), 1065-1070. [doi:10.1001/jamainternmed.2021.2626](https://doi.org/10.1001/jamainternmed.2021.2626). [Full text, Results and Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233/).

14. Pane, J. F., Griffin, B. A., McCaffrey, D. F., and Karam, R. (2014). Effectiveness of Cognitive Tutor Algebra I at scale. *Educational Evaluation and Policy Analysis, 36*(2), 127-144. [doi:10.3102/0162373713507480](https://doi.org/10.3102/0162373713507480). [Institute of Education Sciences study record](https://ies.ed.gov/use-work/awards/effectiveness-cognitive-tutor-algebra-one-implemented-scale).

15. Van der Vleuten, C. P. M., and Schuwirth, L. W. T. (2005). Assessing professional competence: From methods to programmes. *Medical Education, 39*(3), 309-317. [doi:10.1111/j.1365-2929.2005.02094.x](https://doi.org/10.1111/j.1365-2929.2005.02094.x).

16. *Rainbow Bug Dash*. [Browser game](https://capabilitymatters.org/rainbow-bug/) co-created by a child with AI. Diamond, J., and Gray-Roncal, W. (n.d.). *Vibe Coding: Building functional tools without writing code*. [Companion job aid](https://capabilitymatters.org/vibe-coding-job-aid.docx).

17. *MicroGPT for AI leaders*. [Teaching companion](https://capabilitymatters.org/microgpt/), adapted from [Andrej Karpathy's microgpt](https://karpathy.github.io/2026/02/12/microgpt/). Author-associated teaching prototype with synthetic examples.

18. *Calibrated Judgment*. [Project](https://calibratedjudgment.org/).

19. *ExpertTrace*. [Project](https://experttrace.org/).

20. *The Capability Pipeline*. [Interactive explorer](https://capabilitymatters.org/capability-pipeline/).

21. Lis, J., and Gray-Roncal, W. (2026). *From Parts to Purpose: A Systems Approach to Learning Engineering*. Chapter manuscript, November 13. See “The Integrated Learning Engineering Cycle.”

22. Learning Engineering Commons. (2026). [Learning Engineering Atlas](https://lecommons.org/competencies/). December 11 release, version 2026-12-11.matrix43.2. [Framework data and criteria](https://github.com/wrgr/lecommons/blob/ea98cdd900c9f75448bf3da6ee4c293f6f99a827/site/public/competencies/downloads/framework.json).

23. [Exploring Competency Mediation in Learning Engineering Through Scenario-Based Agentic Simulation](https://github.com/wrgr/capabilitymatters/blob/1d2d904d55bdcd52a5e4af6b311674fb5a37aad2/docs/lifecycle/competency-mediation-paper-v3.md). (2026). Working manuscript, version 3, November 4. See Sections 2 and 5.

### Acronym glossary

**AI** artificial intelligence. **ICICLE** International Consortium for Innovation and Collaboration in Learning Engineering. **IEEE** Institute of Electrical and Electronics Engineers. **KSAT** Knowledge, Skills, Abilities, and Tasks. **LENS** Learning Engineering for Next-Generation Systems. **NICE** National Initiative for Cybersecurity Education. **NIST** National Institute of Standards and Technology. **OECD** Organisation for Economic Co-operation and Development. **SEIPS** Systems Engineering Initiative for Patient Safety. **UNDP** United Nations Development Programme.
