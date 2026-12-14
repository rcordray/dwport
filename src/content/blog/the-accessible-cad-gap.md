---
title: "The Accessible CAD Gap"
subtitle: "What It Is, and How I'm Handling It for Now"
description: "The usual answer for accessible CAD files is to export the plan to a PDF that shuts out people using assistive technology. Here's how I'm handling that gap for now."
pubDate: 'Dec 13 2026'
---

I went looking for the answer to a question I figured someone had already solved: how do you make engineering CAD files accessible to people who use assistive technology?

As far as I can tell, nobody has a complete answer yet. CAD is about as visual and hands-on as information gets. The files, and the drawings exported from them, assume someone who can see the whole sheet at once and work it with a mouse. But engineers use [assistive technology](https://www.w3.org/WAI/intro/people-use-web/Overview) too: screen readers, screen magnifiers, speech recognition, eye tracking, switches, alternative keyboards and mice, and text-to-speech. Anyone who doesn't fit that picture runs into some version of the same wall.

So this is where I've landed, what I'm still unsure about, and what I think needs to change. My thinking has already shifted since I started writing this, and I expect it to keep shifting.

## Why this is coming up now

Public agencies are under real pressure to make their digital content accessible. In 2024, the Department of Justice finalized a rule under Title II of the ADA that requires state and local governments to meet WCAG 2.1 Level AA for their web content and mobile apps.

In April 2026, [DOJ pushed the compliance dates back a year](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web). Governments serving 50,000 or more people now have until April 26, 2027, and smaller governments and special districts have until April 26, 2028. The [National Federation of the Blind publicly opposed the delay](https://nfb.org/node/16506), and DOJ also said agencies still have their existing Title II obligations in the meantime. So there's more time, but the duty to provide access is here today.

Most of the accessibility work I see is PDFs, alt text, forms, and web pages, and that work matters. But there's a category of public document that rarely comes up in these conversations: engineering CAD files.

## What makes CAD different

When an agency builds a bridge or widens a highway, the core record of that design is often a CAD model built in something like Bentley OpenBridge, MicroStation, Civil 3D, or Revit. These files hold geometry, spatial relationships, and design decisions. They don't fit into a tagged PDF or a web page.

When I ask how CAD files get handled for accessibility, the answer is that the plan gets exported to PDF. That's it. That's the whole accessibility strategy. The problem is that a PDF of a technical drawing is just as inaccessible as the drawing itself, so the export moves the same problem into a different file.

Every kind of assistive technology user runs into that problem differently. For a screen reader user, the PDF holds no real information about the project, because the figures and the information in them are completely inaccessible. A screen magnifier user sees one small piece of a big sheet at a time and has to hold the rest in their head. Someone using speech recognition or eye tracking has to pan and zoom across a huge drawing with their voice or their eyes instead of a mouse. A switch user steps through that same sheet one move at a time. And someone who listens with text-to-speech, or who has a reading disability, gets callouts and abbreviations scattered across the sheet in no useful reading order.

WCAG was written for web content: text, images, forms, navigation. The W3C does publish guidance called [WCAG2ICT](https://www.w3.org/TR/wcag2ict) on applying WCAG to non-web documents and software, and the latest version came out in December 2025. It says most success criteria apply to non-web documents with little or no change, but it also notes that non-web documents and software can need things beyond what WCAG covers.

There's a fair counterargument here. WCAG 1.1.1 says non-text content needs a text alternative that serves the equivalent purpose, and someone could argue that a detailed enough description does that for a CAD model. For a photo or a chart, I'd agree. For a 3D model of a bridge, I don't think a description can carry the same information. A description is someone else's reading of the model, filtered through what they thought was important. How the pieces fit together, where things sit in space, how the whole structure reads: most of that gets lost.

That matters because the people using assistive technology who need these files aren't only casual readers. They're engineers, planners, students, researchers, and people commenting on a project in their own neighborhood. Their right to review a public design shouldn't stop where the visuals start.

## What research says is possible

The research community has been working on this for years, and the results are more encouraging than current practice would suggest.

[shapeCAD](https://shape.stanford.edu/research/shapeCAD), from Stanford's Shape Lab in 2019, paired OpenSCAD with a 2.5D tactile pin display. OpenSCAD is a 3D modeling tool where you build models by writing code instead of dragging shapes around with a mouse, and the pin display lets you feel the model. In an evaluation with five blind and visually impaired programmers, novices were able to design a range of new objects in a short time.

[A11yShape](https://arxiv.org/abs/2508.03852v2), presented at ASSETS 2025 by a multi-university team, pairs OpenSCAD with GPT-4o to describe models in text. It keeps the code, a component list, the AI description, and the 3D view in sync. In a multi-session study, four blind and low-vision programmers built 12 models on their own, including a helicopter and a circuit board, and gave the system a usability score of 80.6 out of 100. A separate group of 15 sighted reviewers rated the AI descriptions between 4.11 and 4.52 out of 5 on things like accuracy and avoiding made-up details.

Edis Adilovic, who runs [Accessible3D](https://hackaday.com/2025/01/10/life-without-limits-a-blind-makers-take-on-3d-printing), is a fully blind 3D designer in Denmark. He designs in OpenSCAD with a screen reader and prints his own models. His work shows that the skills and the community already exist.

A 2021 study at [The Open University](https://oro.open.ac.uk/70289) tested a haptic tool that let blind and sight-impaired design students work through a CAD prototype assembly task alongside a group of sighted students. The authors reported little statistical difference in completion time between the groups.

Work with other assistive technology is growing too. Researchers at [Birmingham City University](https://www.open-access.bcu.ac.uk/15315/1/Farkhandah%20Aziz%20Komal%20PhD%20Thesis%20published_Final%20version_Submitted%20Sept%202022_Final%20Award%20Dec%202023.pdf) have spent several years testing voice control for visual design work with people who have physical impairments. In one of their studies, 25 participants with physical impairments resized objects on a design canvas by voice, and an approach that snaps to guides came out ahead on efficiency, accuracy, and usability. The same group built [Sakura](https://www.bcu.ac.uk/research/human-computer-interaction/projects/digital-prototyping-via-eye-gaze-interaction), a prototype for digital design using eye gaze and a mechanical switch. And researchers at the [Indian Institute of Science](https://eprints.iisc.ac.in/82655) have proposed a framework for gaze-based 3D modeling in virtual reality, aimed at users with motor disabilities who can't easily work standard input devices.

These are small studies and prototypes, and none of them gives an agency a tool it can roll out tomorrow. But they make one thing clear: people using assistive technology can work with geometry and visual design when the format and the tools allow it. What's missing is the format and the tools.

Most of what I found focuses on screen reader users and people with physical impairments. I haven't found much on magnification, text-to-speech, or cognitive access with CAD, and I'd like to see that change.

## The constraint I can't work around: the signed file

Any conversation about changing CAD files eventually runs into the licensed Professional Engineer who signs and seals the work.

A PE's seal says the work was prepared under their responsible charge. The NCEES Model Law, as [NSPE summarizes it](https://www.nspe.org/sites/default/files/resources/pdfs/GR/NSPE_COPA_Stamp_Doc.pdf), defines responsible charge as direct control and personal supervision of engineering work. State rules on changing sealed documents vary. In [New York](https://www.op.nysed.gov/professions/engineering/professional-practice/professional-seals-and-signatures), an engineer who alters a sealed document has to add their own seal with an "altered by" note and a description of the change. [North Dakota](https://ndlegis.gov/api/acdata/pdf/28-02.1-08.pdf) requires anyone changing final sealed documents to take responsible charge and reseal them. Seals and signatures can be electronic, too.

So asking an engineer to convert their sealed file into another format means asking them to take responsibility for something new. Saying no to that is reasonable. That's licensure doing its job of protecting the public.

Depending on the agency and the state, the seal might live on the PDF plan set, the native CAD file, or both. I'm still confirming exactly where it sits in my own work, and I'd encourage anyone dealing with this to check instead of assuming.

Either way, my rule is simple: the original files don't get touched. Anything I add sits next to them.

## Where I've landed

The approach I'm working with has four parts.

The first is a written undue burden determination. When full conformance isn't achievable, the law has a process for that, and the process has steps. Someone with the authority to make the call puts in writing why the files can't be made fully conformant and what the agency is providing instead. When the answer is "we export it to PDF," this is the step that usually gets skipped. Nobody writes down why the files can't be made accessible, or what else people can get.

The second is a plain-language companion document. Think of it as a README for the file. It can be a text-only PDF or an HTML page, as long as the document itself is accessible and works with screen readers, magnifiers, text-to-speech, and speech recognition. A good one covers:

- what the file is and what project it belongs to
- what the design does, its main parts, and how they relate to each other
- a plain-text guide to what's in the file
- a clear statement that it doesn't replace the file or carry everything in it
- how to ask for more help, and who to contact

I'm careful not to call this an "accessible version." Under the Title II rule, a [conforming alternate version](https://doit.illinois.gov/initiatives/accessibility/iitaa/iitaa-updates/conforming-alternate-versions.html) is only allowed when direct accessibility isn't possible because of technical or legal limits, and it has to carry the same information and functionality as the original. A plain-language summary of a bridge model isn't going to meet that bar, and I'm not going to pretend it does. It's an alternative means of access that goes with the written determination.

The third is an on-request path, because the companion document won't be enough for everyone. When someone needs more, they ask, and someone works with them on what they need. That might be a conversation with a person who knows the design, a detailed description of one area, a high-contrast or large-print version of one sheet, or a tactile graphic or 3D print of a component. The point is to start from what the person is trying to do and the tools they use to do it.

The fourth is scoping by file type. One question that can stall this work is "what counts as a technical drawing?" Classifying drawings one at a time invites a lot of debate, so my proposal is to scope by file names and types instead. It's easier to explain, easier to apply, and easier to check.

## The pushback I actually get

When I push for this, the pushback comes from two places: lawyers and engineers. They ask different questions, and both questions are fair.

### Lawyers ask: is the cost worth the risk?

That's exactly the question a lawyer should ask. Their job is to weigh what something costs against the risk of not doing it.

What I've found is that the undue burden process is that weighing, already written into the law. The Title II rule expects that some content can't be made fully conformant and says what to do when that happens. The head of the agency or their designee makes the call after looking at all available resources, the reasons go in writing, and people still get access another way.

The risky option is doing nothing. Posting inaccessible files with no determination, no alternative, and no contact leaves an agency with nothing to point to if someone files a complaint. Jumping through the undue burden hoops gives you a documented decision you can defend, and the cost is mostly time: a written determination, a companion document, and a named contact.

It doesn't make the risk zero. Under the rule, it's on the agency to show the burden is real, and someone can still challenge the decision. What it does is turn an open-ended risk into a decision made on purpose, in writing, with reasons behind it. That's a lot easier for a lawyer to stand behind.

### Engineers ask: who asks for this?

Engineers usually want to know who is actually asking for this information. One engineer told me that accessibility shouldn't extend to people who don't have the skills to read a drawing. In their view, technical drawings are meant for a professional audience, and that shouldn't change.

As an accessibility professional, that was hard to hear. That view is the disconnect that people who have disabilities deal with. It's the attitude that keeps information behind the curtain. And it's why accessibility professionals exist.

Here's where I think it goes wrong.

First, that professional audience includes people who use assistive technology. Think about an engineer who's blind and uses a screen reader. An engineer with low vision who reads with a magnifier. An engineer with a repetitive strain injury who now works by voice, or one who came back to work after a stroke and uses an alternative mouse. An engineer with dyslexia who listens to documents with text-to-speech. An engineer whose eyesight changed in their fifties. They all have the technical skills that statement cares about, and any of them can have the same training as a coworker and still get shut out by a drawing that only works one way. What they need is a way into the information that works with the tools they use. And that's the thing: professionals and people with disabilities overlap, and anyone can join that overlap partway through a career.

Second, plain language is already part of accessibility. WCAG has a Level AAA success criterion for reading level, 3.1.5, and the [W3C's guidance on it](https://www.w3.org/WAI/WCAG21/Understanding/reading-level) points out that people with reading disabilities can include highly educated users with specialized knowledge of the subject. The same guidance accepts that complex text can be right for most of its intended audience. It just asks for something easier to read alongside it.

Third, nobody is asking engineers to change their drawings. The originals stay exactly as they are, and the companion document sits next to them. That's the same idea as the W3C guidance: keep the complex content, and add something more people can use.

Last, the people who need to understand a public project aren't only professionals. Public infrastructure affects everyone. Residents near a project, people commenting on a design, elected officials, students, reporters, contractors, and new staff all have reasons to understand what's being built. A plain-language companion document helps every one of them, whether they can see the drawing or not.

The point is, everybody benefits from clear information. Holding it back because you believe only professionals should have it is gatekeeping, and public agencies shouldn't be gatekeeping public information.

As for who's asking, low demand can mean people stopped asking for something they've never been able to get. And the Title II rule sets a standard for content an agency makes available, whether or not anyone has complained.

Once people agree the work matters, there's usually one more question: what counts as a technical drawing? Scoping by file names and types, like I described above, is my answer to that one.

## How the rules fit together

I'm not a lawyer, and none of this is legal advice. Bring your legal counsel in early. This is my reading of how the pieces fit.

Start with ADA Title II. Under the [web rule](https://www.ecfr.gov/current/title-28/chapter-I/part-35/subpart-H/section-35.204), if an agency concludes that meeting the standard would fundamentally alter a service or cause undue financial and administrative burdens, the head of the agency or their designee has to make that call after looking at all available resources. The decision needs a written statement of the reasons, and the agency still has to take other steps so people with disabilities get the benefits of the service to the maximum extent possible. That's where the companion document and the on-request path come in.

Section 508 has its own [undue burden exception, E202.6](https://section508.gov/buy/determine-ict-exceptions), but it's for federal agencies. It requires documentation explaining why, and to what extent, conformance would be an undue burden, plus an alternative means of access. If you work for a state or local agency, Section 508 may still reach you through your state's accessibility standard, since some state standards pull it in by reference.

Then there are your state and agency standards, which is usually where your actual exception process lives, so check them. In the agency standards I've looked at, CAD doesn't come up at all. The file types listed are things like PDF, Word, Excel, and PowerPoint, and that silence is part of the gap.

Engineering licensure rules, as far as I understand them, stay out of it as long as the sealed files are untouched and anything new is clearly labeled as a public information document that carries no engineering certification.

## What the field needs next

What I'm doing is the best answer I have right now. A permanent answer needs work from a lot of other people.

Standards bodies like the U.S. Access Board and the W3C should take on spatial and geometric content directly. A clear target for accessible spatial information would give agencies, engineers, and software makers something to build toward.

CAD software vendors like Bentley, Autodesk, and Dassault Systèmes could make clean, well-labeled exports easy. If the components in a model had clear names and machine-readable metadata, tools like A11yShape could describe them a lot more easily. One idea I've looked at is releasing an unmodified export, like IFC, alongside the sealed set, with steps for converting it into formats that tools like OpenSCAD can use. I'm not doing that right now. Exports are derived files, and they raise real questions about what the public is looking at and who stands behind it. Better vendor tools could change that.

Disability advocates can push for real access to the information in public designs, beyond document stand-ins. The research is there, and so are the community's skills.

And public agencies can stop treating a PDF export as the accessibility answer and start writing the gap down. A written determination, a companion document, and a named contact aren't a huge investment, and they move access forward while better tools catch up.

## A practical starting point

If you're responsible for this where you work, here's the minimum I'd suggest:

1. Leave the original files alone.
2. Scope by file type instead of classifying drawings one at a time.
3. Put your undue burden determination in writing, through whatever process your agency and state require.
4. Write a plain-language companion document for each project.
5. Set up an on-request path with a named contact, and say so in the companion document.
6. Set a date to revisit it as tools and standards change.

## Where this leaves me

That's where I am right now. I don't think it's the final answer, and I expect parts of it to change. If you're dealing with CAD files where you work and you've found something better, or you think I've got something wrong, let me know. I'd really like to hear it.

Thanks for reading, and thanks to the researchers and makers whose work shows what's possible.

## Sources

- [DOJ interim final rule extending the Title II web compliance dates (Federal Register, April 20, 2026)](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)
- [National Federation of the Blind statement on the delay](https://nfb.org/node/16506)
- [28 CFR 35.204, Duties (eCFR)](https://www.ecfr.gov/current/title-28/chapter-I/part-35/subpart-H/section-35.204)
- [28 CFR Part 35, Subpart H, Web and Mobile Accessibility (Cornell LII)](https://www.law.cornell.edu/cfr/text/28/part-35/subpart-H)
- [Conforming alternate versions under the DOJ rule (Illinois DoIT)](https://doit.illinois.gov/initiatives/accessibility/iitaa/iitaa-updates/conforming-alternate-versions.html)
- [How People with Disabilities Use the Web (W3C)](https://www.w3.org/WAI/intro/people-use-web/Overview)
- [Physical abilities and the assistive technology people use (W3C)](https://www.w3.org/WAI/people-use-web/abilities-barriers/physical)
- [WCAG2ICT, W3C Group Note](https://www.w3.org/TR/wcag2ict)
- [Understanding Success Criterion 3.1.5: Reading Level (W3C)](https://www.w3.org/WAI/WCAG21/Understanding/reading-level)
- [Section 508 exceptions, including E202.6 (Section508.gov)](https://section508.gov/buy/determine-ict-exceptions)
- [shapeCAD (Stanford Shape Lab)](https://shape.stanford.edu/research/shapeCAD)
- [A11yShape: AI-Assisted 3-D Modeling for Blind and Low-Vision Programmers (arXiv)](https://arxiv.org/abs/2508.03852v2)
- [Life Without Limits: A Blind Maker's Take On 3D Printing (Hackaday)](https://hackaday.com/2025/01/10/life-without-limits-a-blind-makers-take-on-3d-printing)
- [Creative haptics study, Bowers and Hayle, 2021 (Open University)](https://oro.open.ac.uk/70289)
- [Voice-controlled design for people with physical impairments, PhD thesis (Birmingham City University)](https://www.open-access.bcu.ac.uk/15315/1/Farkhandah%20Aziz%20Komal%20PhD%20Thesis%20published_Final%20version_Submitted%20Sept%202022_Final%20Award%20Dec%202023.pdf)
- [Digital prototyping via eye gaze interaction (Birmingham City University)](https://www.bcu.ac.uk/research/human-computer-interaction/projects/digital-prototyping-via-eye-gaze-interaction)
- [Gaze-based 3D modeling in VR for users with motor disabilities (Indian Institute of Science)](https://eprints.iisc.ac.in/82655)
- [NSPE on the PE sign and stamp process](https://www.nspe.org/sites/default/files/resources/pdfs/GR/NSPE_COPA_Stamp_Doc.pdf)
- [New York rules on professional seals and signatures](https://www.op.nysed.gov/professions/engineering/professional-practice/professional-seals-and-signatures)
- [North Dakota rules on sealed engineering documents](https://ndlegis.gov/api/acdata/pdf/28-02.1-08.pdf)
