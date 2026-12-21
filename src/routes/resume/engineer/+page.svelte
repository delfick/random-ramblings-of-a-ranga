<script>
  import { onMount } from 'svelte'
  import { dedent } from 'ts-dedent'

  import SubResumeSection from '#resume/sub_resume_section.svelte'
  import ResumeSections from '#resume/resume_sections.svelte'
  import ResumeSection from '#resume/resume_section.svelte'
  import SummaryPoints from '#resume/summary_points.svelte'
  import SummaryPoint from '#resume/summary_point.svelte'
  import HomeLink from '#resume/home_link.svelte'
  import Contact from '#resume/contact.svelte'
  import Resume from '#resume/resume.svelte'
  import Blurb from '#resume/blurb.svelte'
  import Title from '#resume/title.svelte'

  onMount(() => {
    document.body.className = 'light'
  })
</script>

<HomeLink />

<Resume>
  <HomeLink inline />

  <Title hide_overflow>Staff Software Engineering Shepherd</Title>

  <Blurb
    source={dedent`
    I'm a software engineer with over 16 years of industry experience (as of 2027)
    who specialises in systemic software management from a developer experience perspective.
    I am focused on the non-obvious social and cultural aspects of software development in a
    corporate environment that enable a sustainable approach to building software.

    I have built a career where I enable others to make quality products. I have done this
    as a developer building frameworks, as a sysadmin/cloud-engineer/SRE supporting the
    operational needs of the product, as a senior engineer improving team processes,
    and as a staff engineer pushing the technical culture of 100s of developers across
    multiple timezones in a global software company.

    I have developed a focus on how I work to ensure what I build
    matches the constraints of the problems they aim to help with; and also
    don't lead to a maintenance burden over time. I have reached a level of
    seniority where I enjoy and seek out opportunities to pass on these
    techniques and attitudes to others to increase the quality of the software
    we are all working on.

    I'm interested in finding a work environment that encourages pragmatism
    when it comes to how we work, what we work on, and how technical debt is
    bought, managed, and paid back.
            `}
  />
  <ResumeSections>
    <SummaryPoints>
      <SummaryPoint>Over 21 years experience with Python as of 2027</SummaryPoint>
      <SummaryPoint>Over 16 years industry experience as of 2027</SummaryPoint>
      <SummaryPoint>Over 8 years focus on server/cloud operations</SummaryPoint>
      <SummaryPoint>Extremely comfortable with Git and scripting</SummaryPoint>
      <SummaryPoint>Well defined software philosophy and approach</SummaryPoint>
      <SummaryPoint>
        I am explicitly against the use of generative AI for both technical and non
        technical parts of software development
      </SummaryPoint>
      <SummaryPoint>
        History and interest in building tools/processes that become invaluable to my
        colleagues
      </SummaryPoint>
      <SummaryPoint>Approachable, available, honest and helpful</SummaryPoint>
      <SummaryPoint>
        Highly pragmatic and understands when compromises need to be made
      </SummaryPoint>
      <SummaryPoint>
        Ready, willing and able to call out concerns early so we can prevent future
        problems
      </SummaryPoint>
    </SummaryPoints>
    <ResumeSection
      title="Desired work"
      print_breakable
      title_color="#b019ae"
      source={dedent`
    I want my job to be about enabling people. I am a productivity multiplier
    with experience in both the social and technical aspects of requirements refinement,
    software construction, and software deployment.

    I have lots of experience and motivation in taking code and making it age better
    **so that it becomes possible to expand a codebase's feature set without
    buying unmanageable technical debt**. Most of my experience is within small
    teams that have a wide range of responsibilities and I have seen the cost
    of different approaches to leadership and prioritisation.

    I really enjoy and have passion for doing what I can to make it easier to
    do the social and technical parts of our job so that my colleagues can focus on the
    business problem itself.
    `}
    />
    <ResumeSection
      title="Approach"
      title_color="#b019ae"
      source={dedent`
    I make a conscious effort to be available, approachable and honest.
    **Creating a good experience is not limited to creating magic code
    and throwing it over the fence!** Effectively helping users involves
    being able to offer guidance through debugging strange behaviour with
    the product and knowing who in the business is appropriate to ask when
    more insight is required.

    I believe that agile rituals are useful tools that should be adjusted to better
    suit the team rather than the team changed to better suit the rituals.
    **Context of a situation will always be the most important factor in deciding
    how a team should operate**, and a foundation of openness, honesty and good faith
    combined with a desire to reflect and improve will always lead to a productive
    and happy team.

    I also advocate for approaches to describing and deploying software changes
    that let us ship quality code faster and with confidence.
    `}
    />
    <ResumeSection title="Notable examples" title_color="#228c8c" print_breakable>
      <SubResumeSection
        title="Cultural leadership from a technical perspective"
        source={dedent`
        Since late 2025 within my role as a Staff Engineer, I have transitioned my style towards focusing on
        institutional software management over directly building tooling. 

        I bring to the table a public, visible and consistent voice of reason pushing for ways of thinking that
        focus on human collaboration, avoiding measurements that set people up to fail, work now that prevents headaches later,
        and approaches that would reduce burnout amongst the engineers building the product.

        I take care in creating boundaries for push back and reducing the fear of speaking up. I push for
        software practises that understand the visible feature set is not the whole story, and I push for
        initiatives that are hard to sell before the problem they would prevent becomes too difficult to fix.
        `}
      />
      <SubResumeSection
        title="Paying back technical debt"
        source={dedent`
        Within my role inside the internal developer experience team at Kraken
        I successfully led the effort to get a codebase containing millions
        of lines of python onto the latest version of mypy and then remove all missing
        type annotations.

        This required co-ordinating and delivering a constant stream of refactoring over
        2.5 years. This involved work to upgrade Django, creating a mypy plugin
        to solve a problem that was causing many 100s of errors and making decisions
        around which parts of the transformation required more attention than other parts.

        This transformation was delivered on schedule and without causing any breaking changes
        along the way.
        `}
      />
      <SubResumeSection
        notoppadding
        title="Deployment Tooling"
        source={dedent`
        The first 12 years of my career was defined by delivering tooling that many
        people relied on so they could focus on building the product.

        During my time at Octopus/Kraken I have been responsible for building
        many useful testing utilities and self-contained frameworks that make the
        default path for developers the correct path.

        A large part of my time at realcommercial.com.au was spent embedded as the
        **single person for deployment support for around 20 engineers** across
        Melbourne and Xi'an where I made deployment of our apps consistent across all
        our products with a simple and straight forward system for configuration.

        When I worked at Papercut I developed a system that would stand
        up the development setup for technical and non technical people who added
        to our systems. This system meant we could make changes to how the
        development system was setup and after running \`./update.sh\` users
        of the system would be able to run their local setup with those changes.

        The most impressive developer tooling I've created was created during my time
        at LIFX where I created a collection of functionality using Python for working
        with the product (Smart Light bulbs) that ended up being used within the factory,
        the cloud and within developer workflows. It became the de-facto second implementation
        of the firmware and became invaluable to the mobile application team for debugging
        integration issues between the mobile apps and the real firmware.
        
        I find a lot of energy and motivation in these efforts to make it easier
        for my colleagues (and myself!) to do our jobs.
        `}
      />
    </ResumeSection>
    <Contact
      source={dedent`
    You can find out more about me on my linkedIn profile at
    https://www.linkedin.com/in/delfick and I welcome a discussion over email
    at [opportunities@delfick.com](mailto:opportunities@delfick.com).
    `}
    />
  </ResumeSections>
</Resume>
