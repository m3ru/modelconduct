# Google & Google DeepMind

## Frontier Safety Framework

Date: 2024-05

Google DeepMind's [Frontier Safety Framework](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf) has some risk assessment and associated safety plans for when models hit “Critical Capability Levels” (CCLs) in domains including Cybersecurity, Biosecurity, Autonomy, and Machine Learning R&D.

### Specific Commitments / Statements

- **[****[FSF v1.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/introducing-the-frontier-safety-framework/fsf-technical-report.pdf)****]** *The capabilities of frontier models are tested periodically to check whether they are approaching a CCL. To do so, we will define a set of evaluations called “early warning evaluations,” with a specific “pass” condition that flags when a CCL may be reached before the evaluations are run again. We are aiming to evaluate our models every 6x in effective compute and for every 3 months of fine-tuning progress.*
  - **[****[FSF v2.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/updating-the-frontier-safety-framework/Frontier%20Safety%20Framework%202.0.pdf)****]** Dropped the 6x in effective compute and 3 months of fine-tuning progress indicators, and don’t specify beyond *We intend to evaluate our most powerful frontier models regularly* and *We also intend to evaluate any of these models that could indicate an exceptional increase in capabilities over previous models*.
  - **[****[FSF v3.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3.pdf)****]** *For each risk domain, we conduct aspects of our risk assessment at various moments throughout the model development process, both before and after deployment. We conduct a risk assessment for the first external deployment of a new frontier AI model. For subsequent versions of the model, we conduct a further risk assessment if the model has meaningful new capabilities or a material increase in performance, until the model is retired or we deploy a more capable model.*
  - **[****[FSF v3.1](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf)****]** *We conduct a critical capability assessment prior to the first external deployment of a new frontier AI model. For external deployment of subsequent versions of the model, we determine whether a substantial modification has been made and whether a further critical capability assessment is required if (1) the model has meaningful new capabilities or material increases in performance; and (2) we believe such material capability increase could materially undermine the justification for why the risks stemming from the model are acceptable.*

    *To understand if a subsequent version of the model has meaningful new capabilities or material increases in performance relative to the last checkpoint subject to a critical capability assessment, we conduct material capability change assessments on various checkpoints upon the completion of a post-training run. These assessments draw on model characteristics, such as its provenance, size, modality, and performance on general capability benchmarks.*
- **[****[FSF v1.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/introducing-the-frontier-safety-framework/fsf-technical-report.pdf)****]** *When a model reaches evaluation thresholds (i.e. passes a set of early warning evaluations), we will formulate a response plan based on the analysis of the CCL and evaluation results.*
- **[****[FSF v1.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/introducing-the-frontier-safety-framework/fsf-technical-report.pdf)****]** *A model may reach evaluation thresholds before mitigations at appropriate levels are ready. If this happens, we would put on hold further deployment or development, or implement additional protocols (such as the implementation of more precise early warning evaluations for a given CCL)*
  - **[****[FSF v3.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3.pdf)****]** *external deployments and high-risk internal deployments of a model take place only after the appropriate governance function determines the residual risk to be acceptable (including a safety case where a CCL has been reached).* Language around putting deployment or development on hold is no longer included, apart from the listed paragraph.
- **[****[FSF v2.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/updating-the-frontier-safety-framework/Frontier%20Safety%20Framework%202.0.pdf)****]** *These mitigations should be understood as recommendations for the industry collectively: our adoption of them would only result in effective risk mitigation for society if all relevant organizations provide similar levels of protection, and our adoption of the protocols described in this Framework may depend on whether such organizations across the field adopt similar protocols.*
  - **[****[FSF v3.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3.pdf)****]** *…whether another (non-Google) publicly deployed model is at the same CCL, and has mitigations that are less effective at preventing misuse than that of the model being assessed, in which case the deployment of this model is less likely to materially increase risk.*
- **[****[FSF v2.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/updating-the-frontier-safety-framework/Frontier%20Safety%20Framework%202.0.pdf)****]** *For Google models, when alert thresholds are reached, the response plan will be reviewed and approved by appropriate corporate governance bodies such as the Google DeepMind AGI Safety Council, Google DeepMind Responsibility and Safety Council, and/or Google Trust & Compliance Council. The Google DeepMind AGI Safety Council will periodically review the implementation of the Framework.*
  - *If we assess that a model has reached a CCL that poses an unmitigated and material risk to overall public safety, we aim to share information with appropriate government authorities where it will facilitate the development of safe AI. Where appropriate, and subject to adequate confidentiality and security measures and considerations around proprietary and sensitive information, this information may include:*
    - *Model information: characteristics of the AI model relevant to the risk it may pose with its critical capabilities.*
    - *Evaluation results: such as details about the evaluation design, the results, and any robustness tests.*
    - *Mitigation plans: descriptions of our mitigation plans and how they are expected to reduce the risk.*
  - **[****[FSF v3.1](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf)****]** *We have in place a well-established and comprehensive internal governance structure designed to ensure the robust implementation of the processes outlined in this Frontier Safety Framework. Responsibilities for assessing and mitigating risks are clearly defined and allocated across all levels of the organization. This includes legal, compliance, and safety reviews with escalation procedures to ensure appropriate oversight.* Other details on the governance structure (e.g. AGI Safety Council, GDM Responsibility and Safety Council) are no longer specified.
- **[****[FSF v2.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/updating-the-frontier-safety-framework/Frontier%20Safety%20Framework%202.0.pdf)****]** Introduced a Deceptive Alignment CCL.
  - **[****[FSF v3.0](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3.pdf)****]** Labeled misalignment risk as *exploratory and intended for illustration only*.
  - **[****[FSF v3.1](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf)****]** *Incorporated the previous exploratory Misalignment risk domain into a combined ML R&D and Misalignment risk domain*

## AI Principles on Harm and Weapons

Date: 2018-06

Google’s AI Principles [originally claimed](https://blog.google/technology/ai/ai-principles/) "we will not design or deploy AI" in areas including "Technologies that cause or are likely to cause overall harm. Where there is a material risk of harm, we will proceed only where we believe that the benefits substantially outweigh the risks, and will incorporate appropriate safety constraints." They also said "we will not design or deploy AI" as "Weapons," and DeepMind signed the [Lethal Autonomous Weapons Pledge](https://futureoflife.org/open-letter/lethal-autonomous-weapons-pledge/). They made similar statements in a [written letter to the UK parliament](https://committees.parliament.uk/writtenevidence/121979/pdf/) in 2023.

Google DeepMind has since removed the specific wording around autonomous weapons from their AI principles page, and has signed numerous contracts that could pose material harm, including a [contract](https://www.theinformation.com/articles/google-signs-classified-ai-deal-pentagon-amid-employee-opposition?rc=3oxcj9) to allow the Department of Defense to use Google’s AI for “any lawful government purpose” and a [similar contract with the IDF](https://theintercept.com/2025/05/12/google-nimbus-israel-military-ai-human-rights/) with low transparency.

### Specific Commitments / Statements

- In their [2018 AI Principles](https://blog.google/technology/ai/ai-principles/), Google stated: *We will not design or deploy AI in the following application areas:*
  - *Technologies that cause or are likely to cause overall harm. Where there is a material risk of harm, we will proceed only where we believe that the benefits substantially outweigh the risks, and will incorporate appropriate safety constraints.*
  - *Weapons or other technologies whose principal purpose or implementation is to cause or directly facilitate injury to people.*
  - *Technologies that gather or use information for surveillance violating internationally accepted norms.*
  - *Technologies whose purpose contravenes widely accepted principles of international law and human rights.*
- Notably, the specific commitments against building weapons and surveillance technology have [since been removed](https://www.washingtonpost.com/technology/2025/02/04/google-ai-policies-weapons-harm/) in their [new principles](https://ai.google/principles/).
- Google DeepMind signed FLI’s [Lethal Autonomous Weapons Pledge](https://futureoflife.org/open-letter/lethal-autonomous-weapons-pledge/) against building Lethal Autonomous Weapons.
- In a [written statement to the UK parliament](https://committees.parliament.uk/writtenevidence/121979/pdf/), Google DeepMind stated that they have committed not to develop weapons, or other technologies whose principal purpose or implementation is to cause or directly facilitate injury to people.
- In April 2026, [Google signed a deal with the Pentagon](https://www.theinformation.com/articles/google-signs-classified-ai-deal-pentagon-amid-employee-opposition?rc=3oxcj9) enabling the Defense Department to use its AI for classified work. The agreement lets the Pentagon use Google’s AI for “any lawful government purpose.”
  - *“The parties agree that the AI System is not intended for, and should not be used for, domestic mass surveillance or autonomous weapons (including target selection) without appropriate human oversight and control.”* However, the contract adds: *“This Agreement does not confer any right to control or veto lawful Government operational decision-making.”*
- [Project Nimbus](https://theintercept.com/2022/07/24/google-israel-artificial-intelligence-project-nimbus/), led by Google and Amazon, is a [$1.2 billion contract to provide Israel and the IDF access to Google’s frontier AI](https://theintercept.com/2025/05/12/google-nimbus-israel-military-ai-human-rights/) models and tooling.
  - *“Google Cloud Services could be used for, or linked to, the facilitation of human rights violations, including Israeli activity in the West Bank,”* resulting in *“reputation harm,”* the company warned.
  - The Project Nimbus contract is written in such a way that Google would be largely kept in the dark about what exactly its customer was up to, and should any abuses ever come to light, obstructed from doing anything about them, [according to The Intercept](https://theintercept.com/2025/05/12/google-nimbus-israel-military-ai-human-rights/).

## Safely releasing open-weight models

Date: 2024-02

DeepMind [committed to](https://opensource.googleblog.com/2024/02/building-open-models-responsibly-gemini-era.html) upholding their AI principles for releasing open-weight models, and indicated that their open-weight releases would be held up to a higher safety standard than their proprietary models. However, Gemma 4 was released under a highly permissive license without strict prohibitions against misuse, and its technical report did not provide a rigorous safety case for the model.

### Specific Commitments / Statements

- *Consistent with our AI Principles, we release models only when we have determined the benefits are significant, and the risks of misuse are low or can be mitigated. Gemma models underwent thorough evaluations, and were held to a higher bar for evaluating risk of abuse or harm than our proprietary models, given the more limited mitigations currently available for open models.*
- Gemma models originally were released with a [Prohibited Use Policy](https://ai.google.dev/gemma/prohibited_use_policy) that limited what developers could use Gemma for, with specific rules against misusing the model. However, Gemma 4 was [released under an Apache 2.0 license](https://www.theregister.com/software/2026/04/02/google-battles-chinese-open-weights-models-with-gemma-4/5223317), which enables far more permissive use of the model, without strict prohibitions.
- The [Gemma 4 Technical Report](https://arxiv.org/html/2607.02770v1) barely comments on the safety property of the model, with no rigorous safety case beyond *For all areas of safety testing, we saw major improvements in every category of content safety relative to previous Gemma models.*

## Safety veto power

The AGI safety and alignment team plays a strictly advisory role in Google DeepMind. Per [Rohin Shah on 80,000 Hours](https://80000hours.org/podcast/episodes/rohin-shah-google-deepmind-agi-safety/), *“If [the AGI safety and alignment team makes] a recommendation, and other decision makers such as Sundar disagree with it, Sundar's decision is the one that will matter.”*

## No safety veto power

Date: 2026-06

The AGI safety and alignment team plays a strictly advisory role in Google DeepMind. Per [Rohin Shah on 80000 hours](https://80000hours.org/podcast/episodes/rohin-shah-google-deepmind-agi-safety/), *If [the AGI safety and alignment team makes] a recommendation, and other decision makers such as Sundar disagree with it, Sundar's decision is the one that will matter.*

## Further reading

See also [AI Safety Summit: An update on our approach to safety and responsibility](https://deepmind.google/public-policy/ai-summit-policies/), Google's [AI Principles Progress Update 2023](https://ai.google/static/documents/ai-principles-2023-progress-update.pdf), Google's [Responsible AI Practices](https://ai.google/responsibility/responsible-ai-practices/), and DeepMind's [Responsibility & Safety](https://deepmind.google/about/responsibility-safety/).
