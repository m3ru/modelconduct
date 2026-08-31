# Anthropic

## Voluntary Commitments

See [https://www.anthropic.com/transparency/voluntary-commitments](https://www.anthropic.com/transparency/voluntary-commitments).

## Responsible Scaling Policy

Date: 2026-02

Anthropic’s [Responsible Scaling Policy](https://www.anthropic.com/responsible-scaling-policy) (RSP) is their framework for categorizing different levels of risks and specific commitments as capabilities continue to scale. Anthropic has recently **shifted away from concrete commitments** that they will abide by, and has shifted to prioritizing *ambitious, yet achievable* goals they can track progress on.

Risk used to be categorized as **AI Safety Levels** (ASL), which map onto different levels of AI capabilities and define specific safeguards that are required before training and deployment can be resumed. Now, Anthropic focuses on **Safety Cases** and **Risk Reports** to distinguish different levels of risk.

### Specific Commitments / Statements / Changes

- **[RSP v3.0]** *Changes to the RSP will be proposed by the CEO and RSO, and approved by the Board in consultation with the LTBT. If we update the RSP, we will publicly share the updated version prior to or on its effective date and will record the differences from the prior draft in the Change Log. We will maintain the current version of the RSP on our website.*
- **[RSP v2.2]** *In any scenario where we determine that a model requires ASL-3 Required Safeguards but we are unable to implement them immediately, we will act promptly to reduce interim risk … We will not train models with comparable or greater capabilities to the one that requires the ASL-3 Security Standard. In the security context, we will delete model weights.*
  - **[RSP v3.0]** *In particular,* ***we cannot unilaterally and unconditionally commit to staying in line with the industry-wide recommendations*** *…* The mitigations described above are no longer mentioned in RSP v3: unilateral pauses, gating new training runs on safeguards being implemented, and deleting weights when capabilities are too dangerous to reliably mitigate.
- **[RSP v1.0]** Anthropic originally committed to defining the next-next level of risk [e.g. ASL-(N+1)] before starting training models that reach the capability level of the upcoming level [e.g. ASL-N]
  - **[RSP v2.1]** *We have decided not to maintain a commitment to define ASL-N+1 evaluations by the time we develop ASL-N models; such an approach would add unnecessary complexity because Capability Thresholds do not naturally come grouped in discrete levels.*
  - **[RSP v3.0]** *Earlier editions of our RSP defined “AI Safety Levels” with specific lists of required controls. We still use this concept to refer to, and distinguish between, present levels of risk mitigations … However, when defining the risk mitigations needed for future levels of AI capability, we have found that providing a specific list of controls is overly rigid, and we instead prefer to focus on what sort of argument an AI developer should make (and what sorts of actors it should address) regarding the risk level from its systems.*
- **[RSP v3.0]** *Internal transparency: We will share final, unredacted Risk Reports with Anthropic’s regular-clearance staff.*
  - **[RSP v3.4]** *We will share final, unredacted Risk Reports with a large number of Anthropic employees (at least 200). We will share minimally-redacted Risk Reports with all of Anthropic’s regular-clearance staff.* Anthropic is no longer committing to sharing the unredacted Risk Reports with regular-clearance staff.
- **[RSP v3.4]** *We will disclose the existence of each redaction made in the public version of the report and aim to give a brief justification for such redactions, though in many cases this will necessarily be very high-level.*
- **[RSP v3.0]** ***Employee agreements:*** *We will not impose contractual non-disparagement obligations on employees, candidates, or former employees in a way that could impede or discourage them from publicly raising safety concerns about Anthropic. If we offer agreements with a non-disparagement clause, that clause will not preclude raising safety concerns, nor will it preclude disclosure of the existence of that clause.*
- **[RSP v3.0]** ***Noncompliance reporting:*** *We will maintain a process for Anthropic staff to submit anonymous or identified reports regarding potential noncompliance with this policy*
  - Their [RSP Noncompliance Reporting and Anti-Retaliation Policy](https://www-cdn.anthropic.com/b7a5629e40b391b2adfb4cc8c0888ac9d6bfddf6/RSP%20Noncompliance%20Reporting%20and%20Anti-Retaliation%20Policy.pdf) describes the *mechanism for reporting potential RSP noncompliance and protects individuals who make good-faith reports from retaliation*. The policy was originally released on December 4th, 2025, and updated on March 24, 2026. The most notable change is the addition of an Integrity and Compliance Team.
- **[RSP v3.0]** Anthropic commits to publishing a Risk Report every 3-6 months. This covers all publicly deployed models at the time of its publication, and only covers internally deployed models when *[they] determine that these models could pose significant risks above and beyond posed by* ***our public models***. At the very least, this will *include any internal models that we are deploying for large-scale, fully autonomous research.*
  - **[RSP v3.1]** *[Risk Reports] will also cover internally deployed models when we determine that these models could pose significant risks above and beyond those posed by* ***models that are covered by a prior Risk Report.***
  - **[RSP v3.3]** *[Risk Reports] will also cover internally deployed models that we determine* ***(1) could pose risks related to high-stakes misalignment or automated R&D that (2) significantly exceed those posed by models covered by a prior Risk Report***
    **Off-cycle updates. Separate from our publication of Risk Reports, we will publish an analysis of an individual model’s relevant risks (e.g., how the model’s capabilities and propensities affect or change prior analyses) in the following circumstances:**
    *Within 30 days of determining that we have an internally deployed model that (1) could pose risks related to high-stakes misalignment or automated R&D that (2) significantly exceed those of all models for which we have publicly analyzed such risks (e.g., in a prior Risk Report, System Card, or other public artifact).*
  - Anthropic is no longer inclined to comment on new internal models better than their publicly available models, as long as they pose similar levels of risk to other internal models discussed in prior risk reports/other public facing documents.

## Frontier Safety Roadmap

Date: 2026-02

Anthropic’s [Frontier Safety Roadmap](https://www.anthropic.com/responsible-scaling-policy/roadmap) lists their ambitious, but achievable short-term and long-term goals for improving AI safety at Anthropic. These are not strict commitments they promise to deliver on, but rather targets they are aiming for.

### Specific Commitments / Statements

- *The unredacted version [of the Frontier Safety Roadmap] is shared with all full-time employees as well as our board and Long-Term Benefit Trust (LTBT).*
- ***"Moonshot R&D" projects.*** *Security is an ongoing and immediate priority for us, but it is also a long-term challenge where we’ll need to be creative and explore promising and incomplete ideas. This is because we may, at some point in the future, be targets of the world’s best-resourced attackers. Our moonshot R&D projects are exploring ambitious, possibly unconventional ways to achieve unprecedented levels of security.*
- ***Leveling up across the board.*** *While innovation and creativity are important to security, it’s also the case that security is fundamentally about the strength of the weakest link. That means we need to get a large number of small things right. We have a list of key security improvements that would represent a significant leveling up across many areas of security, and we will aim to achieve a strong majority of them (details below). This will be a large, wide-reaching effort to achieve major hardening of our internal systems against attempts to compromise our model weights, model training, etc.*
- ***World-class internal red-teaming.*** *Today, we continually test our safeguards against AI misuse by red-teaming them in a variety of ways, including via a bug bounty program that offers rewards to anyone who can identify jailbreak techniques of concern. In the future, we may need to prevent misuse from actors more sophisticated than what we can simulate with these methods. We believe we can develop a method for red-teaming our systems (likely involving significant automation) that outperforms the collective contributions from the hundreds of participants in our bug bounty. This could put us in position to continue leveling up over time and stay ahead of even state-sponsored threat actors with large teams devoted to bypassing our safeguards.*
- ***Fully automated attack investigations.*** *We have already seen coordinated, sophisticated efforts to misuse our systems for espionage. Stopping these efforts requires more than blocking individual AI outputs - it can involve dedicated investigation of patterns across many users and interactions. We believe we can build a system that conducts effective investigations with minimal or no human involvement, a major step forward for our ability to detect misuse at scale. Our initial efforts will focus on investigating potential cyber attacks on a subset of product surfaces.*
- ***Upholding Claude’s Constitution.*** *We recently published Claude’s Constitution, which explains the kind of entity we want Claude to be and what principles we hope its behavior will follow. We already have a number of measures in place to ensure that the way we train Claude is in line with the Constitution, but we aim to make these measures more complete and systematic: We will keep our public Constitution up to date and run a systematic oversight process over our training data to evaluate alignment with it. We will perform systematic “alignment assessments” to examine Claude’s behavioral patterns and propensities, and evaluate whether they are in line with the spirit of the Constitution. These alignment assessments will incorporate findings from our interpretability research, and will validate the effectiveness of our methods using testing exercises with intentionally misaligned models. We will publish our findings in our system cards or Risk Reports.*
- ***Moving toward an “eyes on everything” state for our internal AI development activities.*** *For many reasons - preventing theft or sabotage of our models, ensuring adherence to Claude’s Constitution, and ensuring that our model training hasn’t been manipulated by insiders or attackers (or AI models themselves) - we want our internal environment to be intensively monitored and comprehensively understood. We aim to establish comprehensive, centralized records of all our critical AI development activities, and to use AI to analyze these records for issues including concerning behavior by insiders (both human and AI) and security threats.*
- ***A roadmap for policymakers update.*** *We recently completed our “roadmap for policymakers” goal and expect to publish a new goal in the coming weeks.*

## Military Use Red Lines

Date: 2026-02

Anthropic [clearly stated](https://www.anthropic.com/news/statement-department-of-war) their stance against two critical applications of advanced AI: **mass domestic surveillance**, and **fully autonomous weaponry**. Specifically, they could not “in good conscience accede to [the Department of War’s] request” to share Claude for *any lawful use* and remove safeguards when necessary. Anthropic claims they “will not *knowingly* provide a product that puts America’s warfighters and civilians at risk.”

### Specific Commitments / Statements

- *However, in a narrow set of cases, we believe AI can undermine, rather than defend, democratic values. Some uses are also simply outside the bounds of what today’s technology can safely and reliably do. Two such use cases have never been included in our contracts with the Department of War, and we believe they should not be included now:*
  - ***Mass domestic surveillance.*** ***Fully autonomous weapons.***
  - ***We will not knowingly provide a product that puts America’s warfighters and civilians at risk.***
- *The Department of War has stated they will only contract with AI companies who accede to “any lawful use” and remove safeguards in the cases mentioned above … we cannot in good conscience accede to their request.*
- *We remain ready to continue our work to support the national security of the United States.*

## Claude’s Constitution

[*Claude’s Constitution*](https://www.anthropic.com/constitution) is Anthropic’s model specification, which defines how Claude should behave, what values it should ascribe to, and the final authority on Anthropic’s vision for Claude. Claude is directly trained on this document in order to internalize the content, though we are uncertain how robust or deeply instilled the constitution is.

*Amanda Askell is the primary author and wrote the majority of the text. Joe Carlsmith wrote significant parts of many sections and played a core role in revising the text. Chris Olah, Jared Kaplan, and Holden Karnofsky made significant contributions to its content and development.*

## Project Glasswing

Date: 2026-04

[*Project Glasswing*](https://www.anthropic.com/glasswing) is Anthropic’s initiative [launched April 7th, 2026] that provides access to Claude Mythos Preview, Anthropic’s most capable internal model at time of announcement, to roughly 50 industry partners to accelerate defensive cybersecurity at organizations that “build or maintain critical software infrastructure”. On June 2nd, 2026, Anthropic announced that they would be [extending Project Glasswing](https://www.anthropic.com/news/expanding-project-glasswing) to approximately 150 more industry partners across 15 countries. This also requires the Glasswing companies to disclose vulnerabilities and Anthropic to publish detailed reports on how security should evolve with AI progress.

### Specific Commitments / Statements

- Anthropic is committing up to $100M in usage credits for Mythos Preview across these efforts, as well as $4M in direct donations to open-source security organizations.
  - Anthropic’s commitment of $100M in model usage credits to Project Glasswing and additional participants will cover substantial usage throughout this research preview. Afterward, Claude Mythos Preview will be available to participants at $25/$125 per million input/output tokens (participants can access the model on the Claude API, Amazon Bedrock, Google Cloud’s Vertex AI, and Microsoft Foundry).
  - In addition to our commitment of model usage credits, we’ve donated $2.5M to Alpha-Omega and OpenSSF through the Linux Foundation, and $1.5M to the Apache Software Foundation
- Partners will, to the extent they’re able, share information and best practices with each other; within 90 days, Anthropic will report publicly on what we’ve learned, as well as the vulnerabilities fixed and improvements made that can be disclosed. We will also collaborate with leading security organizations to produce a set of practical recommendations for how security practices should evolve in the AI era. This will potentially include:
  - Vulnerability disclosure processes; Software update processes; Open-source and supply-chain security; Software development lifecycle and secure-by-design practices; Standards for regulated industries; Triage scaling and automation; and Patching automation.
  - Anthropic’s [**coordinated vulnerability disclosure process**](https://www.anthropic.com/coordinated-vulnerability-disclosure) details exactly the way they operationalize disclosing software vulnerabilities.
  - [D]isclosed vulnerabilities are a lagging indicator of the accelerating frontier of AI models’ cyber capabilities: we’re not yet at the point where we can fully detail our partners’ findings with Mythos Preview without putting end users at risk. Instead, we provide illustrative examples of the model’s performance, along with aggregate statistics on our progress to date. **Once patches for the vulnerabilities that Mythos Preview has discovered are widely deployed, we’ll provide much more detail about what we’ve learned.**

## Previous record: public-frontier commitment

Anthropic once gave some people the impression that they planned to not release models that push the frontier of publicly available models. In particular, [CEO Dario Amodei gave Dustin Moskovitz the impression that Anthropic committed "to not meaningfully advance the frontier with a launch."](https://www.lesswrong.com/posts/JbE7KynwshwkXPJAJ/anthropic-release-claude-3-claims-greater-than-gpt-4?commentId=JhBNSujBa3c78Epdn) Anthropic has not clarified this commitment, even after their [Claude 3](https://www.anthropic.com/news/claude-3-family) launch resulted in [confusion about whether this commitment ever existed and what their current status is](https://www.lesswrong.com/posts/JbE7KynwshwkXPJAJ/anthropic-release-claude-3-claims-greater-than-gpt-4#hwWB4yJyEGhEWud8C).

## Previous record: capabilities research publication

Anthropic [says](https://www.anthropic.com/index/core-views-on-ai-safety#:~:text=Capabilities%3A%20AI,art%20is%20smaller.) "We generally don't publish [capabilities research] because we do not wish to advance the rate of AI capabilities progress." An Anthropic cofounder [says](https://www.lesswrong.com/posts/xhKr5KtvdJRssMeJ3/anthropic-s-core-views-on-ai-safety?commentId=cguvrCn9NZehzdt4r) "we consider all releases on a case by case basis, weighing expected safety benefit against capabilities/acceleratory risk. In the case of difficult scenarios, we have a formal infohazard review procedure."

## Previous record: Long-Term Benefit Trust

Date: 2023-09

Anthropic's [Long-Term Benefit Trust](https://www.anthropic.com/news/the-long-term-benefit-trust)—an independent group with a mandate for safety and benefit-sharing—has the power to elect a majority of its board (as of Nov 2024). [But Anthropic's shareholders can abrogate the Trust and the details are unclear.](https://ailabwatch.org/blog/anthropic-trust-powerless/) More importantly, the Trust doesn't seem to be functioning well.[^note-1] (This is part of Anthropic's internal governance, not really a commitment.)

## Further reading

See also [Core Views on AI Safety](https://www.anthropic.com/news/core-views-on-ai-safety) (a discussion of Anthropic's views and their implications). See also [Our response to the UK Government's internal AI safety policy enquiries](https://www.anthropic.com/uk-government-internal-ai-safety-policy-response) (a summary of some policies). Anthropic [shared](https://www-cdn.anthropic.com/fed9cc193a14b84131812372d8d5857f8f304c52/Model_Card_Claude_3_Addendum.pdf#page=6) Claude 3.5 Sonnet with the UK AI Safety Institute and METR before deployment.

See also [Voluntary Commitments](https://www.anthropic.com/transparency/voluntary-commitments).

[^note-1]: **Long-Term Benefit Trust timeline**
  2023 Mar 31: Anthropic amends its certificate of incorporation to add the LTBT part
  2023 Sep 6: LTBT gets power to pick a board member
  2023 Sep 19: LTBT announced; expected to pick first board member in the fall
  2023 Dec: Jason Matheny leaves LTBT
  2024 Apr: Paul Christiano leaves LTBT (due to joining US AISI)
  2024 May 29: announcement that LTBT put Jay Kreps on the board
  2024 Jul: LTBT gets power to pick a second board member
  2024 Nov: LTBT gets power to replace Daniela Amodei with a third board member
  2025 May 28: announcement that LTBT put Reed Hastings on the board
  2025 Jun 6: announcement that LTBT added Richard Fontaine
  (Present: the LTBT is at 4/5 trustees and has filled 2/3 of its board seats)
