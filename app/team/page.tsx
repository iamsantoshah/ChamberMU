import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, GraduationCap } from 'lucide-react';
import ExpandableBio from '@/components/team/ExpandableBio';

function BioLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-[#A88B58]/70 underline-offset-2 text-neutral-900 hover:text-[#94753D] hover:decoration-[#94753D] transition-colors"
    >
      {children}
    </a>
  );
}

export const metadata: Metadata = {
  title: 'People & Chambers Directory | Chamber.MU Advocates',
  description:
    'Directory of partners, associates, legal researchers, and interns at Chamber.MU, practicing before the Supreme Court of India, High Courts, and international forums.',
};

const PARTNERS = [
  {
    id: 'mayurapriyan',
    name: 'Mayurapriyan Thangavel',
    role: 'Partner, Advocate',
    image: '/images/team/mayurapriyan-thangavel.jpg',
    education: 'B.A. LL.B., Symbiosis International University (2017)',
    expertise: 'Feminist Constitutional Law, Refugee Defense, Statelessness, CAA Litigation',
    bio: [
      <>
        T. Mayurapriyan is an{' '}
        <BioLink href="https://article-14.com/author/ujjaini-chatterji-t-mayura-priyan-653b282375118">
          advocate
        </BioLink>
        ,{' '}
        <BioLink href="https://theleaflet.in/author/t-mayura-priyan">
          columnist
        </BioLink>
        ,{' '}
        <BioLink href="https://www.instagram.com/raavnann/reels/">
          artist and actor
        </BioLink>
        . As an advocate Mayur represents women and children from disenfranchised and deprived communities, particularly the Rohingya refugee community. He writes on Indian history and the Constitution of India. His artwork, through paintings, revolve around the philosophy of democracy, constitutional law, feminism and science. His paintings have been exhibited across embassies and different galleries. As an actor, he performs in various theatre productions and short films in English and Tamil language. Most of his theatre and films revolve around raw human emotions and human values. Mayur particularly uses his lawyering and his art to pursue debates and shape conversations on equality, feminist constitutionalism and democracy. He is the co-founder of the Lingering Shadows Initiative which works at a gross root level to not only pursue feminist strategic litigation but also to amplify the stories of women and children in these intersectional spaces through art, theatre and film production.
      </>,
    ],
    highlights: [
      'Supreme Court CAA Constitutional Challenge',
      'UN Commission on the Status of Women 2025 Delegate',
      'Co-Founder, Chamber.MU',
      'Practicing before Supreme Court of India & High Courts',
    ],
  },
  {
    id: 'ujjaini',
    name: 'Ujjaini Chatterji',
    role: 'Partner, Advocate',
    image: '/images/team/ujjaini-chatterji.jpg',
    education: 'LL.M. in Human Rights Law, University of Nottingham (UK)',
    expertise: 'Constitutional Litigation, Refugee Rights, Statelessness, Strategic Feminist Lawyering, SGBV',
    bio: [
      'Ujjaini Chatterji graduated with an LLM in Human Rights Law from the University of Nottingham with the Developing Solutions Masters Scholarship, 2017 and the GREAT The University of Nottingham Scholarships India 2017. During her Masters, Ujjaini was also awarded by the Postgraduate Fund for Law Courses in Memory of Beverly Roberts, School of Law, University of Nottingham, 2018, to attend a summer school program at Venice School of Human Rights, European Inter-University Centre for Human Rights and Democratization. As an international lawyer, Ujjaini worked on issues of business and human rights law in Syria with the Syrian Legal Development Program (London) in 2018. In 2019, Ujjaini went to Bangladesh where she worked on the issues of Constitutional law, Labour law, Rohingya refugee rights, Right to Information and public interest litigation at Bangladesh Legal Aid and Services Trust and Research Initiatives Bangladesh.',
      <>
        Ujjaini returned to India in 2019 and has hence engaged in extensive feminist strategic litigation with a client centric approach and overall work in human rights law. In 2019, Ujjaini secured the release of over 200 peaceful protesters against deforestation in Mumbai from police stations through advocacy. During the Covid-19 pandemic, Ujjaini was involved in{' '}
        <BioLink href="https://indiankanoon.org/doc/182576095/">
          humanitarian protection work and litigation for the displaced communities
        </BioLink>{' '}
        in Delhi, particularly the migrant workers and Rohingya refugees living in Delhi NCR, which directly impacted over 500 migrant workers and refugees across New Delhi.
      </>,
      <>
        In 2021, Ujjaini assisted Ms Indira Jaising, Sr Advocate, in the{' '}
        <BioLink href="https://indiankanoon.org/doc/95912324/">
          case of political prisoner and poet Dr Varavara Rao
        </BioLink>
        , which set a precedent on the right to health and personal liberty.
      </>,
      <>
        In 2022, Ujjaini, along with Mr Mayurapriyan Thangavel, Advocate,{' '}
        <BioLink href="https://www.probonoconference.org/2022-pg-a2jx-the-lingering-shadow-initiative-parchaayi-project-a-ground-report-on-the-situation-of-migrant-workers-and-the-rohingya-refugees-in-delhi-ncr/">
          founded the Lingering Shadows Initiative
        </BioLink>{' '}
        through which her Team of Advocates and paralegals regularly visit the communities of migrant workers and refugees, record their stories and narrative for publication in various mediums. The team of advocates also provides extensive legal consultations, representations and trainings, to the workers, women and refugees living in Delhi NCR, Assam and Tamil Nadu, which impacts 1500 families across India
      </>,
      <>
        Ujjaini{' '}
        <BioLink href="https://www.theleaflet.in/author/ujjaini-chatterji/">
          writes extensively
        </BioLink>{' '}
        and litigates on issues of{' '}
        <BioLink href="https://theleaflet.in/the-unnecessary-shadow-notes-from-the-ground/">
          migrant workers
        </BioLink>
        ,{' '}
        <BioLink href="https://theleaflet.in/tag/vizag-gas-leak/">
          business and human rights
        </BioLink>
        ,{' '}
        <BioLink href="https://theleaflet.in/right-to-wage-during-lockdown-due-to-covid-19/">
          fair wages
        </BioLink>
        ,{' '}
        <BioLink href="https://theleaflet.in/sc-order-to-evict-illegal-houses-will-render-over-a-lakh-homeless-in-haryana/">
          housing rights
        </BioLink>
        ,{' '}
        <BioLink href="https://theleaflet.in/international-law-world-affairs/a-rohingya-education-for-the-race-to-the-bottom-in-indian-politics">
          statelessness
        </BioLink>
        ,{' '}
        <BioLink href="https://theleaflet.in/rohingyas-genocide-in-the-backyard/">
          Rohingya refugee crisis
        </BioLink>
        , forced migration,{' '}
        <BioLink href="https://frontline.thehindu.com/columns/india-rohingya-deportation/article70376124.ece">
          international law and international criminal law
        </BioLink>
        . Ujjaini has particularly done extensive ground reports on{' '}
        <BioLink href="https://theleaflet.in/loss-beyond-repair-how-the-victims-cope-with-the-aftermath-of-the-illegal-anti-encroachment-drive/">
          unlawful demolition of workers’ houses
        </BioLink>{' '}
        and{' '}
        <BioLink href="https://article-14.stck.me/post/46467/Field-Notes-Rohingyas-Made-To-Believe-They-Are-Sub-Human">
          Rohingya refugees in India
        </BioLink>
        . As an independent advocate practising in the Courts across India, she{' '}
        <BioLink href="https://www.thequint.com/news/law/women-live-in-and-domestic-violence-legal-experts-question-tennis-star-leander-paes-plea">
          represents women and children
        </BioLink>{' '}
        from migrant and the{' '}
        <BioLink href="https://theprint.in/india/delhi-hc-directs-joint-inspection-of-rohingya-detention-centre-over-alleged-lack-of-facilities/1366548/?amp">
          Rohingya refugee community
        </BioLink>{' '}
        on issues of sexual and gender based violence,{' '}
        <BioLink href="https://www.siasat.com/delhi-inspection-of-rohingya-detention-centre-ordered-over-lack-of-facilities-2524265/amp/">
          unlawful detention
        </BioLink>
        ,{' '}
        <BioLink href="https://article-14.com/post/inside-the-legal-battle-to-ensure-health-freedom-of-a-rohingya-woman-in-illegal-detention--653b27dfd0f07">
          right to health
        </BioLink>{' '}
        and other human rights law issues.
      </>,
      <>
        In October 2022, Ujjaini did an{' '}
        <BioLink href="https://article-14.com/post/rohingya-refugees-recall-desperate-conditions-with-no-legal-recourse-in-delhi-detention-centre-6345c105f3851">
          elaborate fact-finding and published a ground report
        </BioLink>{' '}
        on the situation of Rohingya refugees being detained in Delhi. Following the publication of this report, in February 2023,{' '}
        <BioLink href="https://drive.google.com/file/d/1VBODhdHlnun-M7ZvWik7g_eAnonijChd/view?usp=sharing">
          Ujjaini argued a case in the High Court of Delhi
        </BioLink>{' '}
        on the{' '}
        <BioLink href="https://www.siasat.com/delhi-inspection-of-rohingya-detention-centre-ordered-over-lack-of-facilities-2524265/">
          pathetic situation and the illegal indefinite detention of Rohingyas in Delhi
        </BioLink>
        . The matter also reached the Supreme Court of India{' '}
        <BioLink href="https://www.verdictum.in/court-updates/supreme-court/rohingya-refugee-centre-raises-doubts-over-biological-mother-1490979">
          where she argued and received favourable orders
        </BioLink>{' '}
        which impacted over 40,000 Rohingyas living in India, setting precedents on their right to health and human dignity. Ujjaini is{' '}
        <BioLink href="https://clpr.org.in/litigation/p-sandosh-kumar-ors-v-union-of-india/">
          presently arguing a challenge to the Citizens Amendment Act, 2019
        </BioLink>{' '}
        and its rules before the Supreme Court. She is also arguing a public interest litigation which pertains to the{' '}
        <BioLink href="https://www.business-standard.com/india-news/sc-seeks-centre-s-response-on-plea-over-detention-of-rohingya-refugees-124081600886_1.html">
          custodial deaths of Rohingya refugees in India and their indefinite detention
        </BioLink>
        , before the Supreme Court of India. Further,{' '}
        <BioLink href="https://article-14.com/post/5-rohingya-refugees-disappear-from-police-custody-the-supreme-court-asks-if-they-deserve-protection-at-all-6948bac59d075">
          Ujjaini is also arguing a habeas corpus case
        </BioLink>{' '}
        challenging the custodial disappearance of 5 Rohingyas, including one minor girl, from New Delhi. In 2025, Ujjaini’s litigations and interventions impacted over 30 families in Assam, contributing to the rights of 1.9 million stateless persons living there.
      </>,
      <>
        In 2024, Ujjaini was awarded the{' '}
        <BioLink href="https://clpr.org.in/blog/meet-our-new-constitution-defender-fellows/">
          Constitution Defenders Fellowship by the Centre for Law and Policy Research
        </BioLink>{' '}
        through which she pursued over 10 cases concerning the rights of stateless persons, asylum seekers, bonded labourers, migrant workers and several other disenfranchised persons living across India. Ujjaini also represents clients from the working classes in issues of employment laws before various courts across India, the Supreme Court of India and also she represents clients in alternate dispute resolution mechanisms including arbitrations and mediations. Ujjaini has particularly represented clients in arbitrations involving issues of contract that also involve a prism of human rights law, particularly the right against discrimination and right to health. Many of her clients include expatriates living and working in India whom she represents before various fora and also before various country embassies in New Delhi. In 2026,{' '}
        <BioLink href="https://www.nottingham.ac.uk/alumni/community/your-nottingham-alumni-awards.aspx">
          Ujjaini was awarded the “Your Nottingham Alumni Award”
        </BioLink>{' '}
        for her contribution as an advocate and international human rights lawyer supporting displaced and refugee communities.
      </>,
      <>
        Ujjaini is presently serving as a Board member of the{' '}
        <BioLink href="https://www.daji.org.in/">
          Development and Justice Initiative (DAJI)
        </BioLink>
        . She is also presently serving as the Director of Governance and Compliance and the Acting Chairperson in the Board of Governors of{' '}
        <BioLink href="https://www.idealist.org/en/community/b977f862049c4f738dc3de56166439d4-rohingya-youth-union-ryu-coxs-bazar">
          Rohingya Youth Union (Bangladesh)
        </BioLink>
        . Ujjaini is also a member of the{' '}
        <BioLink href="https://sdcc-ap.org/">
          Statelessness and Dignified Citizenship Coalition – Asia Pacific (SDCC-AP)
        </BioLink>{' '}
        and the{' '}
        <BioLink href="https://www.right2nationality.in/index.php/who-we-are/">
          Right to Nationality and Citizenship Network (RNCN)
        </BioLink>
        .
      </>,
      <>
        Ujjaini is regularly quoted across Indian and international publications including{' '}
        <BioLink href="https://www.theguardian.com/global-development/2024/nov/26/education-rohingya-refugee-children-india-schools">
          the Guardian
        </BioLink>
        ,{' '}
        <BioLink href="https://www.telegraph.co.uk/authors/s/sa-se/sarah-aziz/">
          The Telegraph (UK)
        </BioLink>
        ,{' '}
        <BioLink href="https://www.voanews.com/a/rohingya-detainees-protest-abominable-conditions-in-indian-camp/7784341.html">
          Voice of America
        </BioLink>
        ,{' '}
        <BioLink href="https://www.thedailystar.net/explainer-0/news/will-india-hand-over-hasina-4156871">
          Daily Star
        </BioLink>
        ,{' '}
        <BioLink href="https://scroll.in/article/1089947/assams-nowhere-people-given-24-hours-to-leave-india-tossed-back-and-forth-across-bangladesh-order">
          scroll
        </BioLink>
        ,{' '}
        <BioLink href="https://pulitzercenter.org/stories/false-promises-lost-lives-rohingya-womens-journeys-refugees">
          Outlook
        </BioLink>
        ,{' '}
        <BioLink href="https://article-14.com/post/despite-supreme-court-orders-constitutional-guarantees-rohingya-refugee-children-in-jammu-denied-education--68dca35e2704a">
          Article 14
        </BioLink>{' '}
        etc.
      </>,
    ],
    highlights: [
      'Your Nottingham Alumni Award Recipient (2026)',
      'Constitution Defenders Fellow, CLPR (2024–2026)',
      'Counsel in Sabera Khatoon v. Union of India (Supreme Court)',
      'Two-Time Delegate, UN Commission on the Status of Women',
    ],
  },
];

const ASSOCIATES = [
  {
    name: 'Mahvish Fatima',
    role: 'Associate, Advocate',
    image: '/images/team/mahvish-fatima-upright.jpg',
    education: 'B.A. LL.B. (Hons.), Faculty of Law, Aligarh Muslim University (2025)',
    bar: 'Bar Council of Delhi',
    bio: [
      <>
        <BioLink href="https://www.linkedin.com/in/mahvish-fatima-b7a138321/">
          Mahvish Fatima
        </BioLink>
        , an Advocate registered with the Bar Council of Delhi, is a 2025 B.A.LL.B. (Hons.) graduate from the Faculty of Law, Aligarh Muslim University. As a proud alumnus of the esteemed university she co-founded a legal, academic blog ‘
        <BioLink href="https://virtuositylegal.com">Virtuosity Legal</BioLink>
        ’ run independently by students of AMU. During her time at the Aligarh Muslim University, Mahvish served as the Joint Editor for the Editorial Board of the Law Society (2022-2023) spearheading the{' '}
        <BioLink href="https://api.amu.ac.in/storage//file/8011/file_management/1750669382.pdf">
          AMU Law Review 2023
        </BioLink>
        ; and then as the Secretary, Intellectual Property and Innovation Society in 2023-2024.
      </>,
      <>
        Mahvish currently works as a panel lawyer with the Lingering Shadows Initiative where she works alongside Ujjaini Chatterji and T Mayurapriyan, Advocates, practicing across courts in India, including the Supreme Court of India, with a focus on statelessness, refugees, asylum, citizenship, and the broader human rights law. The prominent cases represented include Rita Manchanda v. Union of India (2025)—{' '}
        <BioLink href="https://article-14.com/post/5-rohingya-refugees-disappear-from-police-custody-the-supreme-court-asks-if-they-deserve-protection-at-all-6948bac59d075">
          a habeas corpus petition challenging the disappearance of five Rohingya refugees
        </BioLink>
        , including one minor girl, from New Delhi; and the batch Writ Petitions challenging the Citizenship (Amendment) Act, 2019. Additionally, she has made representations viz criminal trials, bail issues, commercial arbitration, constitutional issues surrounding citizenship rights, and immigration appeals. She was shortlisted as a participant, representing the Muslim Youth and the Aligarh Muslim University at the International Conclave on Youth from Communities Discriminated on Work and Descent (CDWD), 2026.
      </>,
      <>
        She enjoys classic and contemporary English Literature. It is this interest that sowed the seed of Virtuosity Legal, where{' '}
        <BioLink href="https://virtuositylegal.com/author/mahvish-fatima/">
          she occasionally writes about law, literature and the intersection of both
        </BioLink>
        . Her other academic endeavors focus on social justice (
        <BioLink href="https://maktoobmedia.com/public/post?id=95342&slug=in-celebrated-bulldozer-judgment-ideas-from-ivory-tower-overlooked-ruins-thereunder">
          Maktoob
        </BioLink>
        ), ethical, fair, and consumer centric use and regulation of technology particularly Artificial Intelligence (
        <BioLink href="https://virtuositylegal.com/fair-use-watch/">
          Fair Use Watch
        </BioLink>
        ,{' '}
        <BioLink href="https://virtuositylegal.com/the-case-that-wasnt/">
          The Case That Wasn’t
        </BioLink>
        ,{' '}
        <BioLink href="https://www.amazon.in/Voices-Law-Indo-Pacific-Legal-Summit-ebook/dp/B0FXLBNNDG">
          Vol-1, Voices of Law in Indo-Pacific (2025, available on Amazon)
        </BioLink>
        ).
      </>,
    ],
  },
  {
    name: 'Izeen Fatima',
    role: 'Associate, Advocate',
    image: '/images/team/izeen-fatima-portrait.jpg',
    education: 'B.A. (Hons.) Psychology (Jamia Millia Islamia), LL.B. (Campus Law Centre, University of Delhi), Adv. PG Diploma in IHL (NALSAR)',
    bar: 'Practicing Advocate, New Delhi',
    bio: [
      <>
        Izeen Fatima is an advocate by profession, a feminist by conviction, a researcher by curiosity, and a changemaker with the kind of stubbornness that refuses to accept{' '}
        <em>“that’s just how things are.”</em> She moves between courtrooms, classrooms, community spaces, research papers, and conversations about the future of girls’ rights, often asking the same question in different ways:{' '}
        <em>
          what is the point of knowing your rights if the world makes it impossible to exercise them? And who would change this reality for girls like her,{' '}
          <strong className="font-medium text-neutral-900">if not for “her”?</strong>
        </em>
      </>,
      <>
        A published author, a POCSO TTT-trained expert, UNESCO Changemaker ’23, UNAI Millennium Fellow ’24, YLAC Policy in Action Fellow 2025 and a national-level shooter, she brings an unusual mix of legal rigour, social consciousness, scientific curiosity, and competitive spirit to her work. Her interests may look like several different lives on paper; to her, they are all different ways of challenging the same thing: the barriers that decide who gets to be heard, who gets to belong, and who gets to thrive. Every day she wakes up with the same conviction of making this world an ‘easier’ place for everyone so that even when a little girl looks at her, she could say{' '}
        <em>
          <strong className="font-medium text-neutral-900">
            “If she could do it, I could do it too.”
          </strong>
        </em>
      </>,
      'A law graduate from the Faculty of Law, University of Delhi, where she studied at Campus Law Centre, Izeen also holds a Bachelor’s degree in Psychology (Honours) from Jamia Millia Islamia and an Advanced Postgraduate Diploma in International Humanitarian Law from NALSAR University of Law, Hyderabad. Her interdisciplinary background informs her approach to advocacy, enabling her to engage with injustice not only through legal frameworks, but also through an understanding of human behaviour, social structures, and the lived realities of marginalised communities.',
      'Izeen is a practising advocate based in New Delhi, an associate at Chamber MU and Panel Advocate with the Lingering Shadows Initiative (LSI), Izeen engages with human rights and socio-legal issues, including citizenship, statelessness, refugee rights, detention justice, and access to legal remedies. Her wider legal practice also encompasses commercial and civil matters. She is particularly interested in making legal knowledge accessible and ensuring that the law serves as a meaningful instrument of dignity, accountability, and social change.',
      <>
        Her commitment to gender justice takes shape through{' '}
        <strong className="font-medium text-neutral-900">
          <BioLink href="https://www.instagram.com/ibtida.plc/">
            Pink Legal Club Ibtida
          </BioLink>
        </strong>
        , which she founded in December 2023 to break barriers and build bridges for women and girls. Through community-led interventions, legal awareness, and policy advocacy, the initiative addresses menstrual health and hygiene, child protection, cyber safety, and gender rights, reaching thousands of women across India and facilitating access to menstrual hygiene products. Her work also engages with the structural barriers that shape women’s lives and livelihoods. As a{' '}
        <strong className="font-medium text-neutral-900">
          YLAC Policy in Action Fellow 2025
        </strong>
        , she contributed to the policy research brief{' '}
        <em>“Women and Informal Labour Participation in Maharashtra”</em>, examining how gender, access to social protection, and gaps in policy implementation shape women’s participation in the informal economy. The team’s work was shared with{' '}
        <strong className="font-medium text-neutral-900">Praniti Shinde</strong>, then a Member of the Maharashtra Legislative Assembly. Alongside this, her work with{' '}
        <strong className="font-medium text-neutral-900">Project Shrimati</strong> through Enactus JMI advances sustainable menstrual health through reusable sanitary products, connecting menstrual dignity with environmental responsibility. Project Shrimati won the{' '}
        <em>Race to Climate Action</em> at the Enactus World Cup 2022, while Pink Legal Club Ibtida received the{' '}
        <em>Most Innovative Project</em> award in the student category at the National CSR Summit 2024, organised by the UN Global Compact Network India. Across these initiatives, Izeen bridges grassroots advocacy, research, and policy to advance women’s rights and translate evidence into meaningful change.
      </>,
      <>
        For Izeen, the relationship between rights and well-being is inseparable. Her academic training in psychology informs her interest in adolescent development, emotional resilience, menstrual health, and inclusive education. Her research on Indian Muslim adolescents,{' '}
        <em>
          <BioLink href="https://drive.google.com/file/d/1V5IhV-drgwqXAPZ0uJx-SayNj3ZiKaMr/view?usp=sharing">
            Thriving Beyond Prejudice: Indian Muslim Adolescents
          </BioLink>
        </em>
        , presented at a Karolinska Institutet and UNICEF conference in Stockholm, examined the relationship between religious discrimination and psychological thriving. Her research also explores the intersection of mental health, menstrual health, and women&apos;s empowerment.{' '}
        <BioLink href="https://doi.org/10.21275/MR26428031751">
          In{' '}
          <em>
            Exploring the Interplay of Stress, Pain Efficacy and Socio-Economic Status in Menstruating Women
          </em>
        </BioLink>
        , she investigates how perceived stress, confidence in managing pain, and socioeconomic circumstances relate to menstrual experiences. Her work on women&apos;s economic and psychological empowerment includes{' '}
        <em>
          “Skill-Based Learning: The Catalyst for Women’s Well-being, Self-Esteem and Entrepreneurial Potential”
        </em>
        , which received the Best Research Paper Award at the International Conference of Viksit Bharat 2025. Her work in applied psychology also includes an impact study conducted in collaboration with India Vision Foundation,{' '}
        <em>
          <BioLink href="https://indiavisionfoundation.s3.us-east-2.amazonaws.com/share/Executive_Summary_Impact%20Study.pdf">
            The Effects of Dance Movement Therapy on the Overall Wellbeing and Self-Esteem of Male Prison Inmates
          </BioLink>
        </em>
        , exploring the role of creative therapeutic interventions in correctional rehabilitation. Across these diverse areas of research, Izeen seeks to understand how social environments shape psychological well-being and how evidence-based interventions can foster dignity, resilience, and greater opportunities for individuals and communities.
      </>,
      <>
        Alongside her legal and research work, Izeen is a published author of the book{' '}
        <BioLink href="https://www.amazon.in/Snowflakes-Sunshine-Izeen-Fatima/dp/9357415971">
          “<em>Snowflakes in Sunshine</em>”
        </BioLink>{' '}
        and an active voice in public discourse on social justice. She uses digital platforms, particularly{' '}
        <BioLink href="https://www.linkedin.com/in/izeen-fatima/">LinkedIn</BioLink> and{' '}
        <BioLink href="https://www.instagram.com/izeen_fatima/">Instagram</BioLink>, to communicate ideas, amplify underrepresented perspectives, and connect advocacy with wider audiences. Her work on LinkedIn has earned her recognition as a Top Voice for Social Work. She also served as Vice President of the{' '}
        <BioLink href="https://www.linkedin.com/company/wicci-delhi-legal-rights-consortium-dlrc/">
          WICCI Delhi Legal Rights Consortium
        </BioLink>{' '}
        and currently serves as the Programs and Communications Associate at{' '}
        <BioLink href="https://www.constructherlegalnetwork.com/">
          ConstructHER Global Legal Network
        </BioLink>
        , contributing to initiatives that bring together legal professionals, gender equity, and collaborative leadership. Her experience as a co-organiser of TEDxJMI further reflects her interest in creating platforms for ideas, dialogue, and community engagement.
      </>,
      <>
        Her commitment to social change has received recognition across several institutions and platforms. She was named a{' '}
        <strong className="font-medium text-neutral-900">UNESCO Changemaker in 2023</strong>, became a{' '}
        <strong className="font-medium text-neutral-900">UNAI Millennium Fellow in 2024</strong>, and received the{' '}
        <strong className="font-medium text-neutral-900">Vedana Award in 2023</strong> in the green menstruation category, and the{' '}
        <strong className="font-medium text-neutral-900">Gender Rights Champion Award</strong> at the Her Haq Summit 2024. These recognitions reflect the breadth of her engagement with youth leadership, gender justice, sustainability, and community-centred advocacy.
      </>,
      'Beyond her professional life, Izeen is a sportsperson. A basketball player and national-level air pistol shooter, she understands discipline, precision, resilience, and the quiet determination required to improve through repeated effort. Sport remains an important part of how she approaches challenges: with patience, focus, and a willingness to begin again.',
      'As an Indian Muslim woman, Izeen navigates professional, academic, and public spaces with an awareness of how identity, representation, and access shape opportunity. This perspective informs her commitment to ensuring that girls from minority and underserved backgrounds are not merely included in conversations about their futures, but are equipped to lead them. Her work is not limited to speaking on behalf of communities; it is about creating spaces in which people can understand their rights, exercise their agency, and shape the decisions that affect their lives.',
      'Across her work in law, psychology, education, menstrual health, climate action, research, sport, and youth leadership, Izeen continues to bring together disciplines that are too often treated separately. Her larger ambition is to build bridges between legal rights and lived realities, between knowledge and access, and between individual opportunity and collective progress. For her, meaningful change begins when dignity is no longer an abstract ideal, but a reality people can experience in their everyday lives.',
    ],
  },
  {
    name: 'Tanzeel Islam Khan',
    role: 'Associate, Advocate',
    image: '/images/team/tanzeel-islam-khan.jpg',
    education: 'B.A. LL.B. (Hons.), Faculty of Law, Aligarh Muslim University (2026)',
    bar: 'Bar Council of Delhi',
    bio: [
      <>
        <BioLink href="https://www.linkedin.com/in/tanzeelik/">Tanzeel Islam Khan</BioLink> is an Advocate registered with the Bar Council of Delhi and a graduate from the Faculty of Law, Aligarh Muslim University (2026). He is also the Co-Founder of{' '}
        <BioLink href="https://virtuositylegal.com">Virtuosity Legal</BioLink>, a peer-reviewed legal academic blog. Tanzeel has written for{' '}
        <BioLink href="https://www.livelaw.in/articles/davids-slingshot-universities-india-learn-harvard-trump-row-294042">
          LiveLaw
        </BioLink>
        ,{' '}
        <BioLink href="https://maktoobmedia.com/public/post?id=95342&slug=in-celebrated-bulldozer-judgment-ideas-from-ivory-tower-overlooked-ruins-thereunder">
          Maktoob
        </BioLink>{' '}
        and publishes regular content as a desk writer for Virtuosity Legal. He has also worked as a Content Writer for{' '}
        <BioLink href="https://www.writinglaw.com/author/tanzeel/">WritingLaw</BioLink>. His writing is often an attempt to place the affairs of the present in conversation with the literature of the past (see{' '}
        <BioLink href="https://virtuositylegal.com/recognition-of-palestine-uk-australia-canada-and-lady-macbeths-atonement/">
          here
        </BioLink>
        ). His interest spans across Constitutional Law, Technology and Law and Political Thought.
      </>,
      <>
        He has also co-authored multiple research-papers revolving around technology and law. His most recent contribution is a chapter titled ‘Users First: A Consumer Rights Approach to AI Regulation’ (Vol-1, Voices of Law in Indo-Pacific, 2025, available on{' '}
        <BioLink href="https://www.amazon.in/Voices-Law-Indo-Pacific-Legal-Summit-ebook/dp/B0FXLBNNDG">
          Amazon
        </BioLink>
        ). One of his research papers is under publication with Thomson Reuters.
      </>,
      'He is, in all other respects, a rather ordinary sort of lawyer: one who is content to read, occasionally take to the cricket field, and spend an inordinate amount of time in the company of Urdu literature.',
    ],
  },
  {
    name: 'Ms. Bisman Kaur',
    role: 'Legal Intern',
    image: '/images/team/bisman-kaur.jpg',
    education: 'Fourth-year B.A. LL.B. (Hons.), Rajiv Gandhi National University of Law (RGNUL), Punjab',
    bar: 'Specialising in International Law',
    bio: [
      'Bisman Kaur is a fourth-year B.A. LL.B. (Hons.) student at Rajiv Gandhi National University of Law, Punjab, specialising in International Law. Her academic interests lie particularly in Refugee and Migration Law, International Humanitarian Law, International Criminal Law, Law of the Sea, and Transitional Justice. Her interest in this area is also informed by a personal connection to questions of displacement and migration, which has shaped the way she approaches the legal and human dimensions of these issues.',
      'Bisman has been associated with the Lingering Shadows Initiative working with Adv. Ujjaini Chatterji since October 2025. Her work with the Initiative has centred on issues of refugee protection, statelessness, immigration detention, citizenship, and the rights of migrant and refugee communities. She has been involved in legal research and drafting for Special Leave Petitions, Writ Petitions, legal notices and constitutional law submissions, and has undertaken comparative research on refugee protection and statelessness across domestic and international legal frameworks. She has also assisted with matters involving international arbitration and other areas of public and constitutional law.',
      'Her experience with the Initiative has strengthened her interest in the intersection of international law, human rights, and contemporary legal challenges, while giving her a deeper understanding of how legal research and litigation can engage with issues affecting individuals and communities. She hopes to build on this experience through further research and postgraduate study, while continuing to explore the broader questions at the intersection of international law and human rights.',
      'Alongside her work with the Initiative, Bisman has gained experience with the Office of the Hon’ble Chief Justice of India and Trilegal’s Competition and Antitrust team, as well as through judicial, litigation and research internships before the High Courts and district courts. She is currently a Teaching Assistant for Public International Law at RGNUL and is working as a Legal and Research Intern with the Asian-African Legal Consultative Organization. At RGNUL, she is also involved as the Team Head with the Legal Aid Clinic and the Centre for Environmental Legal Studies. These experiences have allowed her to explore different areas of law while continuing to build towards her long-term interest in international law and research.',
    ],
  },
];

const ENGLAND_RESEARCHERS = [
  { name: 'Lubana', role: 'Legal Researcher', chapter: 'England Chapter', focus: 'Comparative Human Rights Jurisprudence' },
  { name: 'Dylan', role: 'Legal Researcher', chapter: 'England Chapter', focus: 'International Humanitarian Law & Asylum' },
  { name: 'Grace', role: 'Legal Researcher', chapter: 'England Chapter', focus: 'Transnational Advocacy & Public Policy' },
];

export default function TeamPage() {
  return (
    <div className="bg-[#FEF9F3]">
      {/* Header */}
      <section className="py-20 lg:py-24 border-b border-[#E8E0D5] bg-[#FBF5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#94753D] font-semibold block mb-3">
              Chambers Directory
            </span>
            <h1 className="text-4xl sm:text-5xl font-light text-[#0B0B0C] tracking-tight font-serif mb-6 leading-tight">
              Advocates, Consultants &amp; Legal Researchers
            </h1>
            <p className="text-base sm:text-lg font-light text-neutral-700 leading-relaxed">
              A collective of feminist constitutional lawyers and scholars committed to delivering rigorous, strategic legal representation across all judicial and arbitral forums.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 border-b border-[#E8E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="border-b border-[#EDE4D8] pb-4">
            <span className="text-xs font-mono text-[#94753D] tracking-widest block mb-1">LEADERSHIP</span>
            <h2 className="text-2xl sm:text-3xl font-light font-serif text-[#0B0B0C]">The Partners</h2>
          </div>

          <div className="space-y-20">
            {PARTNERS.map((partner) => (
              <div
                key={partner.id}
                id={partner.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white border border-[#E7DFD5] p-8 sm:p-12 rounded-sm shadow-sm"
              >
                {/* Photo & Fast Facts */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="relative h-96 w-full rounded-sm overflow-hidden bg-neutral-100 shadow">
                    <Image
                      src={partner.image}
                      alt={partner.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 350px"
                      className="object-cover object-top"
                      priority
                    />
                  </div>

                  <div className="space-y-3 pt-2 text-xs text-neutral-700">
                    <div className="flex items-start gap-2">
                      <GraduationCap className="w-4 h-4 text-[#A88B58] shrink-0 mt-0.5" />
                      <span>{partner.education}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-[#A88B58] shrink-0 mt-0.5" />
                      <span>{partner.expertise}</span>
                    </div>
                  </div>
                </div>

                {/* Biography & Cases */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#94753D]">
                      {partner.role}
                    </span>
                    <h3 className="text-3xl font-light font-serif text-[#0B0B0C] mt-1">
                      {partner.name}
                    </h3>
                  </div>

                  <ExpandableBio
                    collapsedHeight={136}
                    className="space-y-4 text-sm sm:text-base font-light text-neutral-700 leading-relaxed"
                  >
                    {partner.bio.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </ExpandableBio>

                  <div className="pt-6 border-t border-[#F0E8DD]">
                    <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-neutral-900 mb-3">
                      Selected Highlights &amp; Appointments
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {partner.highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs font-light text-neutral-800 bg-[#FBF5EC] px-3 py-2 rounded border border-[#EDE4D8]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A88B58]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Associates & India Office Section */}
      <section className="py-20 bg-[#FBF5EC] border-b border-[#E8E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="border-b border-[#EDE4D8] pb-4">
            <span className="text-xs font-mono text-[#94753D] tracking-widest block mb-1">
              INDIA OFFICE
            </span>
            <h2 className="text-2xl sm:text-3xl font-light font-serif text-[#0B0B0C]">
              Associates &amp; Legal Interns
            </h2>
            <p className="text-xs sm:text-sm font-light text-neutral-600 mt-2">
              Our New Delhi team handles trial court defense, appellate drafting, research, and community-led legal interventions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {ASSOCIATES.map((assoc, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E7DFD5] rounded-sm shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Photo Banner with Profile Image */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-6 sm:p-8 border-b border-[#F0E8DD] bg-[#FAF4EB]">
                    <div className="sm:col-span-5">
                      <div className="relative aspect-[3/4] w-full rounded-sm overflow-hidden bg-neutral-200 border border-[#E2D8CA] shadow-sm">
                        <Image
                          src={assoc.image}
                          alt={assoc.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 250px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-7 flex flex-col justify-center space-y-2">
                      <span className="inline-block px-2.5 py-0.5 bg-[#0B0B0C] text-[#FEF9F3] text-[10px] uppercase tracking-widest font-medium rounded-sm self-start">
                        {assoc.role}
                      </span>
                      <h3 className="text-2xl font-light font-serif text-[#0B0B0C]">
                        {assoc.name}
                      </h3>
                      <p className="text-xs text-neutral-600 font-medium">
                        {assoc.bar}
                      </p>
                      <div className="pt-2 text-xs font-light text-neutral-500 leading-snug">
                        {assoc.education}
                      </div>
                    </div>
                  </div>

                  {/* Biography text */}
                  <div className="p-6 sm:p-8">
                    <ExpandableBio
                      collapsedHeight={116}
                      className="space-y-3 text-xs sm:text-sm font-light text-neutral-700 leading-relaxed"
                    >
                      {assoc.bio.map((para, pidx) => (
                        <p key={pidx}>{para}</p>
                      ))}
                    </ExpandableBio>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 sm:px-8 py-3.5 bg-[#FBF5EC] border-t border-[#F0E8DD] flex items-center justify-between text-[11px] text-neutral-500">
                  <span>Chamber.MU India Office</span>
                  <span className="font-mono text-[10px] tracking-wider uppercase text-[#94753D]">New Delhi Chambers</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* England Chapter Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-[#EDE4D8] pb-4">
            <span className="text-xs font-mono text-[#94753D] tracking-widest block mb-1">
              INTERNATIONAL RESEARCH
            </span>
            <h2 className="text-2xl sm:text-3xl font-light font-serif text-[#0B0B0C]">
              England Chapter — Legal Researchers
            </h2>
            <p className="text-xs sm:text-sm font-light text-neutral-600 mt-2">
              Our England Chapter conducts comparative human rights jurisprudence, international law analysis, and cross-border research supporting our Indian litigation practice.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {ENGLAND_RESEARCHERS.map((res, i) => (
              <div
                key={i}
                className="p-8 bg-white border border-[#E7DFD5] rounded-sm text-center space-y-3 shadow-sm hover:border-neutral-900 transition-colors"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#FBF5EC] border border-[#E7DFD5] flex items-center justify-center text-[#94753D] font-serif text-xl font-semibold">
                  {res.name[0]}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#0B0B0C]">{res.name}</h3>
                  <p className="text-xs uppercase tracking-wider text-[#94753D] font-medium mt-0.5">{res.role}</p>
                </div>
                <p className="text-xs font-light text-neutral-600">{res.focus}</p>
                <span className="inline-block text-[11px] px-2.5 py-1 bg-[#FBF5EC] text-neutral-700 rounded border border-[#EBE3D8]">
                  {res.chapter}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
