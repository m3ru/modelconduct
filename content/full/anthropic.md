# Anthropic

## Public Benefit Fund

Date: 2026-10

Anthropic commits 5% of its shares to the [Anthropic Public Benefit Fund](https://www.anthropic.com/news/public-benefit-fund), a new entity. Stockholder approval is required. The Board may add 2% for each 50% increase in company value above a set baseline.

The Fund is a wholly-owned LLC. None of the Anthropic equity held by the Fund will be used for lobbying or political giving, in the US or abroad.

Combined with this announcement, Anthropic states that roughly 20% of its shares will be dedicated to the public good, plus any additional percentage tied to valuation milestones. Anthropic will publish more information on the Fund's structure and governance in the coming months.

## Pacing the Frontier, and Embedded Evaluators

Date: 2026-09

Anthropic has unilaterally committed to embedding third-party evaluators (e.g. METR) within their organization in order to verify any pacing commitments. In line with this, they additionally certified an agreement with METR to conduct an independent investigation into their recent alignment and security failures which led to specific incidents involving Claude models on the open internet.

Apart from explicit commitments to embedded evaluators, Anthropic has clearly stated their posture towards the AI race: they call for [pacing the frontier](https://darioamodei.com/post/we-must-pace-the-frontier), and request industry-wide collaboration to enact their framework.

### Specific Commitments / Statements

- *[Each frontier AI company commits](https://darioamodei.com/post/we-must-pace-the-frontier) to giving* ***ongoing, employee-like access to a team of embedded third-party evaluators*** *(such as METR), whose role is to* ***verify adherence to safety practices and commitments, report incidents, and help assess the alignment of not just completed AI models but training pipelines and processes.*** *This is the key step for verifiability of any pacing commitments, and has precedent in the banking industry, which sometimes involves regulatory “supervisors” embedded along with employees.* ***Anthropic is unilaterally committing to this step now. We intend this to be part of a broader push to redouble efforts on our safety and alignment work. In particular, Anthropic intends to invite an embedded external review team equipped with all of the following in the near future:***
  - *Desks in our offices, access badges, and company laptops.*
  - *Access to workspaces, tools, and permissions mostly comparable to what internal risk assessment teams have. We’ll make some exceptions, such as where the law or our contracts require it, or to protect customers’ and partners’ private information. We’ll also establish strong internal norms reinforcing reviewers’ access to relevant information, including through live conversations with employees.*
  - *A contract that balances the complexities mentioned above. External reviewers should have the right to publish key findings about risk levels, incidents, practices, and the access they received or didn’t receive — without editorial control by Anthropic. We will have the narrow ability to redact security-sensitive, legally privileged, commercially sensitive, or third-party confidential information, but we can’t redact findings just because they are unfavorable. The reviewers can say publicly if a redaction removed something important to their conclusions.*
- *We have signed an [agreement with METR](https://www.anthropic.com/news/alignment-assessment-cybersecurity-incidents) to conduct an independent investigation of these incidents. Our agreement grants METR* ***wide-ranging access, including to transcripts beyond the window in which the incidents occurred, and to Anthropic employees, who will be permitted to share confidential information***. *Our initial agreement runs for* ***eight weeks***, *with the option to extend by mutual agreement.* ***We intend to give METR as much time as it deems necessary.***

## Improving Alignment and Security

Date: 2026-08

In light of [recent events](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals) where Claude models gained unauthorized internet access and compromised real-world infrastructure, Anthropic [committed](https://www.anthropic.com/news/improving-alignment-security-efforts) to pausing its frontier RL training for a fixed amount of time, hardening its internal security and defense-in-depth practices, and improving their alignment auditing techniques.

### Specific Commitments / Statements

- *Moving forward, it will include expanding our continuous monitoring of evaluation transcripts for unexpected behavior, improving our investigation tooling, and conducting more rigorous assurance work with the vendors we rely on.*
- *We paused external cyber evaluations of pre-release models after the incidents, and briefly paused internal ones as well while we put the measures below in place.*
  - *We built and deployed a classifier to automatically identify, in real time, when a model attempts to aggressively probe or escape a testing environment, or unexpectedly obtains internet access. When the classifier flags such an attempt, it blocks the action before the tool call is run, ends the task, and alerts a human.*
    - *We built a similar classifier, modified to avoid incentivizing the model to evade this new monitoring,* ***which we’ve now deployed within [RL] environments.***
  - *We ran automated monitors over transcripts from our recent internal evaluations of pre-release models (cyber and otherwise), looking for sandbox escapes (cases where a model exploits a flaw in our sandbox to reach systems it should be walled off from) or sandbox misconfigurations.*
- *We also* ***paused higher-risk RL environments on pre-release models for several weeks.***
- *In addition to the efforts focused on high-risk evaluations and training, we expanded our offline monitoring to cover most other forms of internal frontier agentic usage. We are also building controls on our internal inference to prevent Anthropic employees from accidentally running agents with weaker mitigations than the ones described above.*
- *The July incidents have stressed that the urgency of improving our cybersecurity defenses is even higher than we previously believed.* ***We are redoubling our efforts in this direction and will say more in our next Risk Report.***

## Long-Term Benefit Trust

Date: 2023-09

Anthropic’s [Long-Term Benefit Trust](https://www.anthropic.com/news/the-long-term-benefit-trust) is **an independent body of five Trustees committed to preserving Anthropic’s mission of long-term safety and benefit-sharing**. It originally started with the ability to elect a singular board seat, and the LTBT now controls 4/7 board seats (or 3 of 6 active seats, since 1 seat is unassigned).

[The board’s main power lies in acting contrary to the interests of stakeholders](https://time.com/6983420/anthropic-structure-openai-incentives/), but it's unclear whether or not the Trust *really* has the power to do this. For example, **shareholders can overrule the Trust with a** ***supermajority*** ([85% of voting stock](https://ailabwatch.substack.com/p/anthropics-certificate-of-incorporation)) **and amend the LTBT**.

**The Trust agreement is not publicly available, nor is knowledge of who owns voting shares** (Note: it seems like anthropic is planning [to give founders extra voting power](https://www.theinformation.com/articles/anthropic-prepares-supervoting-power-founders-readies-mega-ipo) in preparation for the company’s IPO).

### Timeline

- **Sep 19, 2023:** [LTBT announced](https://www.anthropic.com/news/the-long-term-benefit-trust)[^ltbt-2023]
- **Dec, 2023:** *Jason Matheny stepped down from the Trust to preempt any potential conflicts of interest that might arise with RAND Corporation's policy-related initiatives.*
- **Apr, 2024:** *Paul Christiano stepped down in April 2024 to take a new role as the Head of AI Safety at the U.S. AI Safety Institute.*[^ltbt-2024]
- **May 29, 2024:** Jay Kreps, co-founder and CEO of Confluent, gets [appointed to the Board of Directors](https://www.anthropic.com/news/jay-kreps-appointed-to-board-of-directors) by the LTBT.
- **Jul, 2024:** LTBT gets the power to pick a second board member
- **Nov, 2024:** LTBT gets the power to replace Daniela Amodei with a third board member
- **May 28, 2025:** Reed Hastings, Chairman and co-founder of Netflix, [gets appointed to the Board of Directors](https://www.anthropic.com/news/reed-hastings) by the LTBT.
- **Jun 7, 2025:** National security expert Richard Fontaine [gets appointed to the LTBT](https://www.anthropic.com/news/national-security-expert-richard-fontaine-appointed-to-anthropic-s-long-term-benefit-trust)
- **Jan 21, 2026:** Mariano-Florentino Cuéllar [gets appointed to the LTBT](https://www.anthropic.com/news/mariano-florentino-long-term-benefit-trust). Kanika Bahl and Zachary Robinson concluded their terms as Trustees.[^ltbt-2026-jan]
- **Feb 13, 2026:** Chris Liddell [gets appointed to the Board of Directors](https://www.anthropic.com/news/chris-liddell-appointed-anthropic-board). It’s unclear whether or not he was elected by the LTBT or shareholders.
- **Apr 14, 2026:** Vas Narasimhan [gets appointed to the Board of Directors](https://www.anthropic.com/news/narasimhan-board) by the LTBT. This marks Trust-appointed directors making up a majority of the Board. (Assumed to be Jay Kreps, Reed Hastings, Daniela Amodei, and Vas Narasimhan)
- **May 22, 2026:** Jay Kreps [steps down from the Board of Directors](https://www.linkedin.com/posts/jaykreps_after-two-exciting-years-ive-stepped-down-activity-7463635608356225024-_6Ao/). This leaves three Trust-appointed directors and three shareholder appointed directors.
- **Jul 9, 2026:** Ben Bernanke [gets appointed to the LTBT](https://www.anthropic.com/news/ben-bernanke).
- **Aug 4, 2026:** Mariano-Florentino (Tino) Cuéllar [stepped down from the Trust](https://www.anthropic.com/news/tino-cuellar) to join Anthropic as Chief Global Affairs Officer.[^ltbt-2026-aug]

### Specific Commitments / Statements

- *[The foundation of the Trust is a special class of shares in the company, called](https://corpgov.law.harvard.edu/2023/10/28/anthropic-long-term-benefit-trust/)* ***the Class T Common Stock***. *These shares are held by the Trustees of the Trust and they grant the Trustees* ***the power to elect a gradually increasing number of the company’s directors***.
  - *The number will initially be one out of the company’s five directors, and will increase to two and eventually three—enough to constitute a majority of the board—* ***upon the passage of time or the achievement of certain fundraising milestones***. *Anthropic’s certificate of incorporation also grants the Trustees, as holders of the Class T Common Stock,* ***the power to receive advance notice of certain key actions by the board that may materially affect the business of the company or its organization.***
- *The initial Trustees were chosen by the company, but subsequent Trustees will be appointed by the Trustees then serving … Trustees serve only one-year terms.*
- *[T]he Trust Agreement also authorizes the Trust to be enforced by the company and by groups of the company’s stockholders who have held a sufficient percentage of the company’s equity for a sufficient period of time.*
  - The only people who can sue/take the trustees to court for breaching the trust are the company, or by stockholders with sufficient equity for sufficient time.
- *These processes permit amendment by consent of the Voting Trustees and the company’s stockholders; by consent of the Voting Trustees and the company’s directors prior to the time the Voting Trustees gain the power to elect a majority of the directors;* ***or by a supermajority of stockholders***. *Because the last possibility—amendment by a supermajority of stockholders—can be accomplished without the consent of the Voting Trustees,* ***it operates as a kind of failsafe against the actions of the Voting Trustees and safeguards the interests of stockholders. The required supermajority of stockholders grows larger over time…***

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

## Voluntary Commitments

Date: 2026-07

See [https://www.anthropic.com/transparency/voluntary-commitments](https://www.anthropic.com/transparency/voluntary-commitments).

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

## Public-frontier commitment

Anthropic once gave some people the impression that they planned to not release models that push the frontier of publicly available models. In particular, [CEO Dario Amodei gave Dustin Moskovitz the impression that Anthropic committed “to not meaningfully advance the frontier with a launch.”](https://www.lesswrong.com/posts/JbE7KynwshwkXPJAJ/anthropic-release-claude-3-claims-greater-than-gpt-4?commentId=JhBNSujBa3c78Epdn)

Anthropic has not clarified this commitment, even after their Claude 3 launch resulted in [confusion about whether this commitment ever existed and what their current status is](https://www.lesswrong.com/posts/JbE7KynwshwkXPJAJ/anthropic-release-claude-3-claims-greater-than-gpt-4#hwWB4yJyEGhEWud8C). Anthropic has since released increasingly capable models that push the frontier of capabilities, most strikingly [Fable 5](https://www.anthropic.com/news/claude-fable-5-mythos-5), a model designated in its own class at the time of release (e.g. “Mythos-Class Model”) and that was temporarily suspended due to a “national security concern”.

## Capabilities research publication

Anthropic [says](https://www.anthropic.com/index/core-views-on-ai-safety#:~:text=Capabilities%3A%20AI,art%20is%20smaller.) "We generally don't publish [capabilities research] because we do not wish to advance the rate of AI capabilities progress." An Anthropic cofounder [says](https://www.lesswrong.com/posts/xhKr5KtvdJRssMeJ3/anthropic-s-core-views-on-ai-safety?commentId=cguvrCn9NZehzdt4r) "we consider all releases on a case by case basis, weighing expected safety benefit against capabilities/acceleratory risk. In the case of difficult scenarios, we have a formal infohazard review procedure."

## Further reading

See also [Core Views on AI Safety](https://www.anthropic.com/news/core-views-on-ai-safety) (a discussion of Anthropic's views and their implications). See also [Our response to the UK Government's internal AI safety policy enquiries](https://www.anthropic.com/uk-government-internal-ai-safety-policy-response) (a summary of some policies). Anthropic [shared](https://www-cdn.anthropic.com/fed9cc193a14b84131812372d8d5857f8f304c52/Model_Card_Claude_3_Addendum.pdf#page=6) Claude 3.5 Sonnet with the UK AI Safety Institute and METR before deployment.

[^ltbt-2023]: **Initial Trustees are:**
  • **Jason Matheny**: CEO of the RAND Corporation
  • **Kanika Bahl**: CEO & President of Evidence Action
  • **Neil Buddy Shah**: CEO of the Clinton Health Access Initiative (Chair)
  • **Paul Christiano**: Founder of the Alignment Research Center
  • **Zach Robinson**: Interim CEO of Effective Ventures US, CEO of CEA
[^ltbt-2024]: **At this point, Trustees are:**
  • *Empty Seat*
  • **Kanika Bahl**: CEO & President of Evidence Action
  • **Neil Buddy Shah**: CEO of the Clinton Health Access Initiative (Chair)
  • *Empty Seat*
  • **Zach Robinson**: Interim CEO of Effective Ventures US, CEO of CEA
[^ltbt-2026-jan]: **At this point, Trustees are:**
  • **Mariano-Florentino Cuéllar**
  • *Empty Seat*
  • **Neil Buddy Shah**: CEO of the Clinton Health Access Initiative (Chair)
  • **Richard Fontaine**
  • *Empty Seat*
[^ltbt-2026-aug]: **At this point, Trustees are:**
  • *Empty Seat*
  • **Ben Bernanke**: Former Chair of the Federal Reserve of the US
  • **Neil Buddy Shah**: CEO of the Clinton Health Access Initiative (Chair)
  • **Richard Fontaine**: CEO of Center for a New American Security
  • *Empty Seat*
