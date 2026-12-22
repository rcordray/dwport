---
title: "The Accessible CAD Gap"
subtitle: "What It Is, and How I'm Handling It for Now"
description: "Exporting a CAD drawing to PDF doesn't make it accessible. Here's who that shuts out, the pushback I get, and how I'm handling it for now."
pubDate: 'Dec 13 2026'
---

When I ask how engineering CAD files get handled for accessibility, the answer is that the plan gets exported to PDF. That's it. That's the whole accessibility strategy.

The problem is that a PDF of a technical drawing is just as inaccessible as the drawing itself. All the export does is move the problem into a different file.

I went looking for a better answer because I figured someone had already solved this. As far as I can tell, nobody has. So this is where I've landed, what I'm still unsure about, and the pushback I get along the way.

## Who gets shut out

CAD is about as visual and hands-on as information gets. A bridge or highway design usually lives in a model built in something like Bentley OpenBridge, MicroStation, Civil 3D, or Revit. The drawings that come out of it assume you can see the whole sheet at once and work it with a mouse.

A lot of people [don't work that way](https://www.w3.org/WAI/intro/people-use-web/Overview). A screen reader user gets no real information out of that PDF. A screen magnifier user sees one small piece of a big sheet at a time and has to hold the rest in their head. Someone using speech recognition or eye tracking has to pan and zoom across a huge drawing with their voice or their eyes. A switch user steps through it one move at a time. Someone listening with text-to-speech gets callouts and abbreviations in no useful reading order.

They're engineers, planners, students, researchers, and people who want to comment on a project in their own neighborhood. They have as much right to review a public design as anybody else.

You could argue that a good text description fixes this. WCAG 1.1.1 asks for a text alternative that serves the equivalent purpose, and for a photo or a chart, I'd agree. For a 3D model of a bridge, I don't think a description can carry the same information. It's someone else's reading of the model, filtered through what they thought was important. How the pieces fit together and where things sit in space mostly gets lost.

## Engineers ask: who asks for this?

One engineer told me that accessibility shouldn't extend to people who don't have the skills to read a drawing. In their view, technical drawings are meant for a professional audience, and that shouldn't change.

As an accessibility professional, that was hard to hear. This is the disconnect that people who have disabilities deal with. This is the attitude that keeps information behind the curtain. This is why accessibility professionals exist.

Start with that professional audience. It already includes people who use assistive technology. Think about an engineer who's blind and uses a screen reader. An engineer with a repetitive strain injury who now works by voice. One who came back to work after a stroke and uses an alternative mouse. An engineer with dyslexia who listens to documents. An engineer whose eyesight changed in their fifties and now reads with a magnifier. They all have the skills to read a drawing, and they still get shut out by one that only works one way. Anyone can end up in that group partway through a career.

Then there's everybody else. Residents near a project, elected officials, students, reporters, contractors, and new staff all have reasons to understand what's being built. The [W3C's guidance on reading level](https://www.w3.org/WAI/WCAG21/Understanding/reading-level) (that's WCAG 3.1.5, Level AAA) accepts that complex text can be right for most of its intended audience. It just asks for something easier to read alongside it.

And nobody is asking engineers to change their drawings. The originals stay exactly as they are.

The point is, everybody benefits from clear information. Holding it back because you believe only professionals should have it is gatekeeping, and public agencies shouldn't be gatekeeping public information.

As for who's asking, low demand can mean people stopped asking for something they've never been able to get. And the ADA rule (more on that next) applies whether or not anyone has complained.

## Lawyers ask: is the cost worth the risk?

That's exactly the question a lawyer should ask.

Here's the rule. In 2024, the Department of Justice said state and local governments have to meet WCAG 2.1 Level AA for their web content and mobile apps under Title II of the ADA. In April 2026, [DOJ pushed the dates back a year](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web). Governments serving 50,000 or more people have until April 26, 2027, and smaller governments and special districts have until April 26, 2028. The [National Federation of the Blind opposed the delay](https://nfb.org/node/16506), and agencies still have their existing Title II obligations in the meantime. There's more time, but the duty to provide access is here today.

The same rule expects that some content can't get there, and [it has a process for that](https://www.ecfr.gov/current/title-28/chapter-I/part-35/subpart-H/section-35.204). If meeting the standard would fundamentally alter a service or cause undue financial and administrative burdens, the head of the agency or their designee makes that call after looking at all available resources. The reasons go in writing. The agency still has to take other steps so people with disabilities get the benefits of the service to the maximum extent possible.

So the weighing that lawyers want to do is already written into the law. The risky option is doing nothing. If you post inaccessible files with no determination, no alternative, and no contact, you have nothing to point to when someone files a complaint. If you jump through the undue burden hoops, you have a documented decision you can defend, and the cost is mostly time.

It doesn't make the risk zero. It's on the agency to show the burden is real, and someone can still challenge the decision. But a decision made on purpose, in writing, with reasons behind it, is a lot easier for a lawyer to stand behind.

I'm not a lawyer, and none of this is legal advice. Bring your legal counsel in early. Check your state and agency standards too, because that's usually where the actual exception process lives. In the ones I've looked at, CAD doesn't come up at all. Section 508 has [its own undue burden exception](https://section508.gov/buy/determine-ict-exceptions). It's for federal agencies, but it may still reach you through your state's standard.

## Where I've landed

My rule is simple: the original files don't get touched. Anything I add sits next to them.

That's because a licensed Professional Engineer signs and seals that work. Asking them to convert a sealed file into another format means asking them to take responsibility for something new, and saying no to that is reasonable. State rules vary. In [New York](https://www.op.nysed.gov/professions/engineering/professional-practice/professional-seals-and-signatures), an engineer who alters a sealed document has to add their own seal and describe the change. [North Dakota](https://ndlegis.gov/api/acdata/pdf/28-02.1-08.pdf) requires anyone changing final sealed documents to take responsible charge and reseal them. The seal might live on the PDF plan set, the CAD file, or both. I'm still confirming where it sits in my own work, so check yours instead of assuming.

From there, the approach I'm working with has four parts.

First, the undue burden determination goes in writing. When the answer is "we export it to PDF," this is the step that usually gets skipped. Nobody writes down why the files can't be made accessible, or what else people can get.

Second, there's a plain-language companion document. Think of it as a README for the file. It can be a text-only PDF or an HTML page, as long as the document itself is accessible. A good one covers:

- what the file is and what project it belongs to
- what the design does, its main parts, and how they relate to each other
- a plain-text guide to what's in the file
- a clear statement that it doesn't replace the file, carry everything in it, or count as certified engineering work
- how to ask for more help, and who to contact

I'm careful not to call this an "accessible version." Under the rule, a [conforming alternate version](https://doit.illinois.gov/initiatives/accessibility/iitaa/iitaa-updates/conforming-alternate-versions.html) is only allowed when technical or legal limits rule out direct access, and it has to carry the same information and functionality as the original. A plain-language summary of a bridge model isn't going to meet that bar, and I'm not going to pretend it does.

Third, people can ask for more, because the companion document won't be enough for everyone. That might be a conversation with someone who knows the design, a detailed description of one area, a high-contrast or large-print version of one sheet, or a tactile graphic or 3D print of a component. Start from what the person is trying to do and the tools they use to do it.

Fourth, scope it by file names and types. "What counts as a technical drawing?" is a question that can stall all of this, and classifying drawings one at a time invites a lot of debate. File types are easier to explain, easier to apply, and easier to check.

Then set a date to come back and look at it again, because the tools and the standards are going to change.

## What's already possible

People using assistive technology can work with geometry and visual design when the tools allow it. They're already doing it.

A lot of that work happens in OpenSCAD, where you build 3D models by writing code instead of dragging shapes around with a mouse. In a study of [A11yShape](https://arxiv.org/abs/2508.03852v2), which adds AI descriptions to OpenSCAD, four blind and low-vision programmers built 12 models on their own, including a helicopter and a circuit board. Stanford's [shapeCAD](https://shape.stanford.edu/research/shapeCAD) lets you feel the model on a tactile pin display. Edis Adilovic, who runs [Accessible3D](https://hackaday.com/2025/01/10/life-without-limits-a-blind-makers-take-on-3d-printing), is a fully blind designer in Denmark who works with a screen reader and prints his own models.

It goes beyond screen readers, too. In a [Birmingham City University](https://www.open-access.bcu.ac.uk/15315/1/Farkhandah%20Aziz%20Komal%20PhD%20Thesis%20published_Final%20version_Submitted%20Sept%202022_Final%20Award%20Dec%202023.pdf) study, 25 people with physical impairments resized objects on a design canvas by voice. The same group built [Sakura](https://www.bcu.ac.uk/research/human-computer-interaction/projects/digital-prototyping-via-eye-gaze-interaction), a prototype for designing with eye gaze and a switch.

These are small studies and prototypes, and none of them gives an agency a tool it can roll out tomorrow. I also haven't found much on magnification, text-to-speech, or cognitive access with CAD. I'd like to see that change.

## What needs to change

What I'm doing is the best answer I have right now. A permanent one needs work from a lot of other people.

Standards bodies like the U.S. Access Board and the W3C should take on spatial and geometric content directly. That would give agencies, engineers, and software makers a clear target to build toward. CAD vendors like Bentley, Autodesk, and Dassault Systèmes could make clean, well-labeled exports easy. I've looked at releasing an unmodified export, like IFC, next to the sealed set. I'm not doing that right now, because an export is a derived file and it raises real questions about who stands behind it. Better vendor tools could change that.

Disability advocates can push for real access to the information in public designs, beyond document stand-ins like mine. And public agencies can stop treating a PDF export as the accessibility answer and start writing the gap down.

That's where I am. I don't think it's the final answer, and I expect parts of it to change. If you're dealing with CAD files where you work and you've found something better, or you think I've got something wrong, let me know. I'd really like to hear it.

Thanks for reading, and thanks to the researchers and makers whose work shows what's possible.

## Sources and more reading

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
