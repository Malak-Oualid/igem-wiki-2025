import { useState, useRef, useEffect } from "react";

export function Members() {
  // Sample team members data - replace with your actual team data
  const teamMembers = [
    {
      name: "Lucas Elliott",
      role: "Team Lead",
      subteam: "Education | Entrepreneurship | Finance",
      major: "BEng Bioengineering, ‘27",
      bio: "Lucas likes to play waterpolo, lift weights, and mess around with cooking, and this is his second time doing iGEM! iGEM to him is an avenue for following his passion with a group of admirably dedicated people. Lucas truly appreciates everyone on the team that takes iGEM from a fun exploration of his future career to an actionable, valuable project that rewards the work and passion delivered by McGill iGEM team members.",
      igem: "iGEM Fuel: Bear Paws :)",
      image: "https://static.igem.wiki/teams/5556/team/pookie1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/lucas-silly.webp",
      linkedin: "https://www.linkedin.com/in/lucas-elliott-802ab1292/"
    },
    {
      name: "Nicholas Da Costa-Bastidas",
      role: "Team Lead",
      subteam: "Wet Lab",
      major: "BEng Bioengineering, ‘27",
      bio: "As a wise man once said, “To me, iGEM means taking inspiration and learning from the greatest bioengineer of all: Mother Nature. Observing biology from an engineering point of view really helps bring to light how amazing it is, how complex yet modular, how sensitive yet fault-tolerant, how beautiful yet functional. The more I learn, the more I fall in love with learning, and that applies not just to biology. I have broad academic interests, ranging from physics to biology to philosophy, and I hope to find ways to continue to pursue all of them in the future! Outside of my studies, I enjoy playing volleyball and reading.”",
      igem: "iGEM Fuel: A container of fruits nicely cut up into cubes by his grandmother",
      image: "https://static.igem.wiki/teams/5556/team/nicholas-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/nicholas-silly-compressed.webp",
      linkedin: "http://www.linkedin.com/in/nicholas-da-costa-bastidas-59b0042a6"
    },
    {
      name: "Chloe Wei",
      role: "Wet Lab Lead",
      subteam: "Wet Lab",
      major: "BSc Neuroscience, ‘27",
      bio: "iGEM is a catalyst for learning—both of science and of the self. In the lab, Chloe has honed her ability to navigate biological systems; in her heart, she has found that she is more capable and resilient than she had believed. Working with this passionate team has shown Chloe the importance that kindness plays in any project, big or small. Her time in iGEM has solidified her goals of pursuing work with positive impact and inspired her interest in science education. Aside from all this, Chloe enjoys reading, spending time with loved ones, and figuring things out.",
      igem: "iGEM Fuel: 1kg jar of peanut butter",
      image: "https://static.igem.wiki/teams/5556/team/chloe-headshot1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/chole-silly.webp",
      linkedin: "https://www.linkedin.com/in/chloe-wei-346634250/"
    },
    {
      name: "Annie Dang",
      role: "Dry Lab Lead",
      subteam: "Dry Lab",
      major: "BSc Computer Science and Biology, ‘27",
      bio: "On paper, iGEM is a lovely little package of the three things Annie fears most: teamwork, competitions, and molecular biology. In practice, it is a messy and gorgeous adventure of tea-fuelled work sessions, grinding through papers, and long hours spent staring at the wall. Outside of work, Annie indulges in late-night yap sessions with friends and ponders about how to live a good life. Her recent obsessions include piercings, discrete math, and Gabriel García Márquez.",
      igem: "iGEM Fuel: You ;)",
      image: "https://static.igem.wiki/teams/5556/team/annie-headshot1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/annie-silly.webp",
      linkedin: "https://www.linkedin.com/in/annie-dang-47b6a8259/"
    },
    {
      name: "Naomi Blackadar",
      role: "Human Practices Lead",
      subteam: "Wet Lab | Education | Human Practices",
      major: "BSc Neuroscience, ‘28",
      bio: "McGill iGEM has been one of the best learning opportunities of Naomi’s undergraduate education thus far. It has provided her with the opportunity to help develop a project and see it come to life in the wet lab, consider the ‘why’ behind our science through the team’s Human Practices work, and collaborate with so many driven and passionate peers! Beyond iGEM, Naomi’s hobbies include playing piano, swimming, and sailing back at her home in Nova Scotia. Transitioning out of the 2025 project, Naomi hopes to bring the skills she has learned with her to both her current role as a student, and her future role as an established member of the scientific community.",
      igem: "iGEM Fuel: Chai lattes",
      image: "https://static.igem.wiki/teams/5556/team/naomi.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/naomi-silly.webp",
      linkedin: "https://www.linkedin.com/in/naomi-blackadar-a99056337/"
    },
    {
      name: "Salena Sun",
      role: "Media Lead",
      subteam: "Wet Lab | Education | Media | Outreach",
      major: "BSc Anatomy and Cell Biology, ‘28",
      bio: `As the head of media, Salena sees the world through margins, visual identities, and endless design possibilities. Still, the most beautiful design to her is the one found in biology itself, with intricate systems working together in ways we are only beginning to understand. Moreover, iGEM has been an incredible journey of building strong bonds — with both the lab and its members — that not even TEV protease can cleave! Contributing to something meaningful while listening to Sunday by the Cranberries and running gels with your favourite people? What more could she ask for? Outside of iGEM, Salena loves making little crafts, watching movies, and baking. If you’re nice to her she’ll bake you cookies!!`,
      igem: "iGEM Fuel: Ice cream sandwiches and cottage cheese",
      image: "https://static.igem.wiki/teams/5556/team/salena-headshot1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/salena-silly.webp",
      linkedin: "https://www.linkedin.com/in/salena-sun-13520b36a/"
    },
    {
      name: "Laura Sun",
      role: "Outreach Lead",
      subteam: "Wet Lab | Education | Outreach",
      major: "BSc Neuroscience, ‘27",
      bio: "“You can’t connect the dots looking forward; you can only connect them looking backwards.“ In iGEM, every idea, every paper you read, and every experiment you do is a dot that you collect. You wander through the trails left by those before you, picking up curious fragments and storing them in your basket. Then, when the time comes to design and make something handy, those dots suddenly click into place, revealing a picture you never could have planned—a story you get to live and shape yourself. Beyond iGEM, Laura has found her sweet spot in neuroscience, where she is fascinated by the potential in immunotherapy for cancer, especially in glioblastoma. Outside of the lab, she loves cooking, baking, throwing frisbee around, and playing flute and piano :D",
      igem: "iGEM Fuel: Fuzzy peach and cucumber chips",
      image: "https://static.igem.wiki/teams/5556/team/laura-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/laura-headshot.webp",
      linkedin: "https://www.linkedin.com/in/laura-sun-a25205281/"
    },
    {
      name: "Mollee Ye",
      role: "Finance Lead",
      subteam: "Wet Lab | Finance | Human Practices",
      major: "BEng Bioengineering, ‘28",
      bio: "Mollee’s experience this past year on McGill iGEM has been one hell of a ride. On an intellectual level, iGEM has given her the tools to systemize and explore diverse, complex, and confusing fields in science. On a social level, she has met people from all across the world and close to home who have taught her so much about work, play, and facing hardships in our lives. Mollee loves learning, and iGEM has certainly thrown her into an environment of consummate learners. Outside of the lab, she enjoys origami, weightlifting, dragonboat, and playing with her cat Goose! “The one who loves must share the fate of the one he loves” -- Mikhail Bulgakov",
      igem: "iGEM Fuel: A block of unseasoned firm tofu eaten like an apple",
      image: "https://static.igem.wiki/teams/5556/team/mollee-headshot1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/mollee-silly2.webp",
      linkedin: "https://www.linkedin.com/in/mollee-ye-a82b8a260/"
    },
    {
      name: "Ruihang Shen",
      role: "Co-Finance Lead",
      subteam: "Finance",
      major: "BSc. Statistics & Computer Science, ’27",
      bio: "Ruihang is passionate about using biotechnology to create solutions. Outside the lab, she enjoys playing the piano, tennis, swimming and ballet. To her, iGEM means innovation. Being part of iGEM means growing as a student researcher and education communicator.",
      igem: "iGEM Fuel: Cheesecake",
      image: "https://static.igem.wiki/teams/5556/team/ruihang-headshot-1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/ruihang-headshot-1.webp",
      linkedin: ""
    },
    {
      name: "Johanna Turton",
      role: "Inclusivity Lead",
      subteam: "Wet Lab | Entrepreneurship | Finance | Human Practices | Inclusivity",
      major: "BEng Bioengineering, ‘27",
      bio: "To Johanna, iGEM gives a space to let curiosity blossom. Being able to think for herself from a research standpoint and learn of the real-world implications of research have been invaluable. iGEM offers a community for innovation and passion in science.",
      igem: "iGEM Fuel: 1 million redbull",
      image: "https://static.igem.wiki/teams/5556/team/jo-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/jo-silly.webp",
      linkedin: "http://www.linkedin.com/in/johanna-turton"
    },
    {
      name: "Mercy Ajibola",
      role: "Education Lead",
      subteam: "Education | Entrepreneurship",
      major: "BEng Bioengineering, ‘29",
      bio: "For Mercy, iGEM has challenged her to go beyond the bare minimum, taking risks with the hope of creating something wonderful. It's also been a space where she can bring her ideas, no matter how crazy or ridiculous, and the team is able to make magic out of it.",
      igem: "iGEM Fuel: Dried mangoes",
      image: "https://static.igem.wiki/teams/5556/team/mercy-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/mercysilly1.webp",
      linkedin: "https://www.linkedin.com/in/mercy-ajibola-05a276331/"
    },
    {
      name: "Evelyn Yu",
      role: "Entrepreneurship Lead",
      subteam: "Wet Lab | Entrepreneurship | Finance",
      major: "BSc Anatomy and Cell Biology, ‘28",
      bio: "As the entrepreneurship lead, Evelyn can't help but notice the brand of every equipment, reagent, etc. that the team uses in the lab now... Through iGEM, learning new protocols has had the downstream effect of improving Evelyn’s ability in the kitchen to follow a recipe. More seriously, iGEM has shown her that she is capable of more than she thought, and that age is never a limit for building cool things. In Evelyn’s free time, she likes to draw, read unrealistic fantasy trilogies and play badminton with her friends!",
      igem: "iGEM Fuel: Almond or pistachio croissants, matcha cookies, pecan and butter muffins, chocolate, mango bingsoo, cookies and cream croffles, nutella and strawberry crepes, coffee flavoured ice cream, any brown sugar variation of boba, also jasmine milk tea with grass jelly, chè ba màu (iykyk), tang yuan, custard buns, deep fried red bean sesame balls, molten chocolate lava cake, chocolate covered almonds, bubble waffles, chocolate chip bear paws, tim hortons hot chocolate, oreos, hershey's cookies and cream chocolate bars, apple slices-- but with nutella, egg tarts, eggos (only classic type), mango macaroons, cake pops, ice cream cake, tiramisu, binggrae power cap soda ice cream, hazelnut beaver tails, ferrero rocher, red bean mochi, kit kat ice cream bars, thai mango sticky rice",
      image: "https://static.igem.wiki/teams/5556/team/evelyn-headshot1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/evelyn-silly1.webp",
      linkedin: "https://www.linkedin.com/in/evelyn-yu-1031321b8/"
    },
    {
      name: "Lucy Wiggers",
      role: "Inclusivity Lead",
      subteam: "Wet Lab | Education | Inclusivity | Media | Human Practices",
      major: "BEng Bioengineering, ‘28",
      bio: "When people ask Lucy what iGEM is, she always responds: “We're shoving DNA into bacteria to get them to do cool things.“ That’s synthetic biology in a nutshell, and also what she loves so much about it— the only limit is creativity. Throughout Lucy’s time with iGEM, she has been able to apply creativity not only in the lab, but in everything she does, from media to DEI work to educational initiatives. Beyond iGEM, Lucy is passionate about digital art, singing and piano, watching Studio Ghibli movies, and making lattes with her espresso machine, Sabrina (cuz she’s got that me espresso).",
      igem: "iGEM Fuel: A home-made oat latte",
      image: "https://static.igem.wiki/teams/5556/team/lucy-headshot1.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/lucy-silly.webp",
      linkedin: "https://www.linkedin.com/in/lucy-wiggers-990243249/"
    },
    {
      name: "Camille Heaney",
      role: "Inclusivity Lead",
      subteam: "Wet Lab | Education | Inclusivity | Media",
      major: "BEng Bioengineering, ‘28",
      bio: "To Camille, iGEM feels like a family built on a shared passion for synthetic biology. Through it, she has met and formed lasting friendships with some of the most inspiring people. She is deeply passionate about STEM and about advocating for greater inclusivity within it. Beyond synthetic biology, Camille enjoys learning the anatomy of insects, especially spiders and centipedes. Outside of science, you’ll often find her cooking for friends, skiing, playing video games, or spending time with her cat, appropriately named Artificial Intelligence (AI for short).",
      igem: "iGEM Fuel: Eggo Waffles with Nutella",
      image: "https://static.igem.wiki/teams/5556/team/camille-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/camille-silly1.webp",
      linkedin: "https://www.linkedin.com/in/camille-heaney-7a64b72b7/"
    },
    {
      name: "Malak Oualid",
      role: "Web Developer",
      subteam: "",
      major: "BEng Software Engineering, ‘27",
      bio: "Malak is this year’s wiki developer, and she loves exploring the intersections software has with other domains, especially finding creative ways to bring ideas to life. iGEM has been an amazing space to do that with such a talented team, while also pushing herself to grow as a front-end developer. Beyond coding, she enjoys sharing perspectives through her lens, whether it’s building websites, taking photos, or capturing moments at concerts.",
      igem: "iGEM Fuel: Maynard fuzzy peach and a banger 2000's pop playlist",
      image: "https://static.igem.wiki/teams/5556/team/malak-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/malak-silly2.webp",
      linkedin: "https://www.linkedin.com/in/malakoualid/"
    },
    {
      name: "Adrian Yehia",
      role: "Team Member",
      subteam: "Wet Lab | Human Practices | Inclusivity | Entrepreneurship",
      major: "BEng Bioengineering, ‘29",
      bio: "Competing in iGEM has been a dream for Adrian since high school, when he joined his high school’s team for a similar synthetic biology competition. He is also a member of McGill’s Model UN team, which lead him to champion the McGill Bioethics Debate and aid various other human practices initiatives with Naomi. Outside of school, Adrian likes to take photos, bake for friends, and explore Montreal’s amazing metro system. His goal is to visit each and every station and take a photo of something cool at each one :) ",
      igem: "iGEM Fuel: X-tra Cheddar Goldfish",
      image: "https://static.igem.wiki/teams/5556/team/adrian-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/adrian-headshot.webp",
      linkedin: "https://www.linkedin.com/in/adrian-yehia-953114316/"
    },
    {
      name: "Rhianna Jiang",
      role: "Team Member",
      subteam: "Wet Lab | Education | Media | Outreach",
      major: "BSc Computer Science and Biology, ‘28",
      bio: "To Rhianna, iGEM is fiery! It's a heated environment that requires perseverance and effort, where passion for science is fused with creativity, collaboration and innovation. iGEM has forged so many opportunities for undergrads like herself—especially as a chance to see independent research and class-taught concepts come to life. More than that, like an inviting hearth, iGEM has been warm and welcoming, full of inspiring individuals who make up a team that has sparked great joy and growth. Speaking of sparks, when Rhianna's not lighting a Bunsen burner (sub-3 tries hopefully), she enjoys drawing, crocheting, long walks and playing video games with her friends.",
      igem: "iGEM Fuel: NYT crosswords, shawarma, napping",
      image: "https://static.igem.wiki/teams/5556/team/rhianna-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/rhianna-silly.webp",
      linkedin: "https://www.linkedin.com/in/rhianna-jiang-609686302/"
    },
    {
      name: "Jeremy Lachance",
      role: "Team Member",
      subteam: "Wet Lab | Education | Entrepreneurship",
      major: "BEng Bioengineering, ‘28",
      bio: "For Jeremy, iGEM represents a rare chance to unite science, design, and entrepreneurship within a collaborative community. It has allowed him to explore how engineering biology can be both technically rigorous and socially impactful. What excites him most is the collaborative breadth of iGEM, where he has contributed to entrepreneurship, project design, and wet lab research, always working at the intersections where teamwork makes ambitious ideas possible. Beyond iGEM, Jeremy loves playing music, learning languages and walking in nature.",
      igem: "iGEM Fuel: Ramen, or likely coffee (essential)",
      image: "https://static.igem.wiki/teams/5556/team/jeremy-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/je-re-my-silly.webp",
      linkedin: "https://www.linkedin.com/in/jeremy-lachance-4061b7314/"
    },
    {
      name: "Victoria Ma",
      role: "Team Member",
      subteam: "Wet Lab | Entrepreneurship | Finance | Outreach",
      major: "BSc Neuroscience, ‘28",
      bio: "As this journey ends, Victoria reminisces– trembling at the Nanodrop, laughter that felt like the world had stopped, and every spark of guidance from our GLORIOUS LEADERS. She has been nurtured, cared for, and taught with patience and generosity. For that, she is endlessly grateful. Victoria’s experience on iGEM taught her to live fully, chase passion, and follow the threads of curiosity. It showed her how to face failure with calm and push past fear. She aims to continue learning what she loves, and loving what she learns. In her spare time, she loves hiking. Nature follows its own rules, yet grand, humbling, and alive.",
      igem: "iGEM Fuel: Tomato soup-based rice noodle, Sorbet, more to come...",
      image: "https://static.igem.wiki/teams/5556/team/victoria-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/victoria-silly1.webp",
      linkedin: "http://www.linkedin.com/in/victoria-ma-a387a2350"
    },
    {
      name: "Kai Lian",
      role: "Team Member",
      subteam: "Wet Lab | Entrepreneurship",
      major: "BSc. Microbiology and Immunology, ‘28",
      bio: "To Kai, iGEM is a chance to see how biology isn’t just about textbooks, but a toolkit to change the world, even on ideas we haven’t dreamed up yet. iGEM feels like a creative playground, where ideas can grow into real change in all aspect, not just in lab. Outside the lab, you’ll probably find him on a snowboard, playing basketball, playing & enjoying music, or simply sleeping and daydreaming.",
      igem: "iGEM Fuel: Diet Coke",
      image: "https://static.igem.wiki/teams/5556/team/kev-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/kev-headshot.webp",
      linkedin: ""
    },
    {
      name: "Alexandra Mclean",
      role: "Team Member",
      subteam: "Dry Lab | Finance",
      major: "BSc Computer Science and Biology, ‘27",
      bio: "iGEM is an amalgamation of everything Alexandra loves about research in biology: the creativity of ideation, the excitement of exploring new computational tools, and the challenge of testing our project's real-world impact. That being said, she does need breaks from staring at her computer screen trying to fix broken code - her hobbies include knitting, reading, and baking (she is a grandma at heart).",
      igem: "iGEM Fuel: Sugar, sugar, and more sugar",
      image: "https://static.igem.wiki/teams/5556/team/alexandra-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/alexandra-silly.webp",
      linkedin: "http://www.linkedin.com/in/alexandra-mclean-226aa92b7"
    },
    {
      name: "Dante Garcia",
      role: "Team Member",
      subteam: "Dry Lab | Education",
      major: "BEng Bioengineering, ‘28",
      bio: "Working as a dry lab member in McGill iGEM isn’t just about developing computational tools or creating machine learning models. It’s about coming up with outlandish, fantastic ideas, and figuring out how to materialize alongside daring colleagues emboldened by the prospect of creating something unreal. For a science fiction fan like Dante, it felt like magic to be able to build something that you might find in a techno-thriller along with friends. That being said, he can confidently say that he is proud of what the team has made.",
      igem: "iGEM Fuel: Custard apple",
      image: "https://static.igem.wiki/teams/5556/team/dante-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/dante-silly.webp",
      linkedin: "https://www.linkedin.com/in/dante-garcia-3246362b5/"
    },
    {
      name: "Elizabeth Kourbatski",
      role: "Team Member",
      subteam: "Dry Lab | Media",
      major: "BSc Computer Science and Biology, ‘26",
      bio: "Besides coding for the iGEM dry lab project, Elizabeth likes to play soccer and cross cross-country ski. She feels happy to have implemented her ideas and help her team code the molecular dynamics simulation pipeline.",
      igem: "iGEM Fuel: Miss Vicky's sea salt and vinegar chips",
      image: "https://static.igem.wiki/teams/5556/team/elizabeth-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/elizabeth-headshot.webp",
      linkedin: "https://www.linkedin.com/in/elizabeth-kourbatski-6aa24b29b/"
    },
    {
      name: "Kevin Liu",
      role: "Team Member",
      subteam: "Dry Lab | Web Developer",
      major: "BSc Computer Science, ‘26",
      bio: "Being introduced to iGEM from the perspective of someone who dropped biology in the 10th grade has been a refreshing reminder of what Kevin missed out on. It’s so interesting to him that biology can mix and interact with computer science like this, and it almost made him regret dropping biology all those years back. iGEM has also done a wonderful job of showing Kevin what it’s like to work in a team environment, where it’s never one person doesn’t sleep, but rather no one sleeps.",
      igem: "iGEM Fuel: Beer",
      image: "https://static.igem.wiki/teams/5556/team/kevin-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/kev-mini.webp",
      linkedin: "https://www.linkedin.com/in/kevin-liu-l9/"
    },
    {
      name: "Rayane Bennani",
      role: "Team Member",
      subteam: "Dry Lab",
      major: "BEng Bioengineering, ‘27",
      bio: "Rayane joined the project a bit later in the year, but he is really excited to learn and add his stone to the edifice of what he finds to be an amazing team effort. To Rayane, iGEM is about curiosity, teamwork, and building something meaningful together. Beyond research, he is passionate about biotechnology, problem-solving, and also enjoys outdoor activities, travel, and creative writing.",
      igem: "iGEM Fuel: A good'ol refreshing orange",
      image: "https://static.igem.wiki/teams/5556/team/rayane-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/rayane-silly.webp",
      linkedin: "http://www.linkedin.com/in/rayane-bennani-53695829b"
    },
    {
      name: "Sophia Chen",
      role: "Team Member",
      subteam: "Inclusivity",
      major: "BEng Bioengineering, ‘27",
      bio: "Sophia’s academic interests include synthetic biology and healthcare research. iGEM allows her to explore new methods and ways to approach engineering problems using synthetic biology that she previously could not have imagined. Sophia’s passions include all things computing and issues surrounding equitable healthcare, and her hobbies include cooking and biking.",
      igem: "iGEM Fuel: Exactly half a pack of shin black ramen",
      image: "https://static.igem.wiki/teams/5556/team/sophia-headshot.webp",
      hoverImage: "https://static.igem.wiki/teams/5556/team/sophia-headshot.webp",
      linkedin: "https://www.linkedin.com/in/sophia-chen-bio/"
    },
  ];

  const [currentMemberIndex, setCurrentMemberIndex] = useState(0);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const selected = scrollRef.current.querySelector(
        `.member-thumb.selected`
      ) as HTMLElement | null;
      if (selected) {
        selected.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }
  }, [currentMemberIndex]);

  return (
    <>
      {/* Hide scrollbar CSS */}
      <style>{`
        #team-scroll-container::-webkit-scrollbar {
          display: none;
        }
        .member-card {
          scrollbar-width: thin;
          scrollbar-color: #1B5A9D #f1f1f1;
        }
        .member-card::-webkit-scrollbar {
          width: 10px;
        }
        .member-card::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 8px;
        }
        .member-card::-webkit-scrollbar-thumb {
          background: #1B5A9D;
          border-radius: 8px;
          border: 2px solid #f1f1f1;
        }
        .member-card::-webkit-scrollbar-thumb:hover {
          background: #F29807;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @media (max-width: 1100px) {
          .member-card {
            width: 95vw !important;
            min-width: 0 !important;
            height: auto !important;
            padding: 1.5rem 0;
          }
          .member-flex {
            flex-direction: column !important;
            gap: 2rem !important;
            align-items: center !important;
          }
          .member-img {
            width: 220px !important;
            height: 220px !important;
          }
        }
        @media (max-width: 600px) {
          .member-card {
            width: 100vw !important;
            min-width: 0 !important;
            border-radius: 2rem !important;
            padding: 1rem 0;
          }
          .member-img {
            width: 120px !important;
            height: 120px !important;
          }
          .member-name {
            font-size: 1.3rem !important;
          }
        }
      `}</style>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Team Members Navigation */}

        <h2
          style={{
            color: "#F29807",
            fontFamily: "Onest",
            fontSize: "4.6875rem",
            fontStyle: "normal",
            fontWeight: 800,
            lineHeight: "normal",
            marginTop: "3rem",
            marginBottom: "2rem",
          }}
        >
          Team Members
        </h2>

        <img
          src="https://static.igem.wiki/teams/5556/team/split-orange.webp"
          alt="decorative"
          style={{ width: "150px", opacity: 0.7, marginBottom: "4rem" }}
        />

        {/* Team Member Card */}
        {teamMembers.length > 0 && (
          <div
            className="member-card hide-scrollbar"
            style={{
              borderRadius: "5rem",
              border: "4px solid #1B5A9D",
              height: "40rem",
              width: "60rem",
              minWidth: 0,
              overflowY: "auto",
              boxSizing: "border-box",
              background: "#FCFCF7",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              paddingTop: "2.5rem",
              paddingBottom: "2.5rem",
            }}
          >
            <div
              className="member-flex"
              style={{
                display: "flex",
                gap: "5rem",
                alignItems: "center",
                minHeight: 0,
                flexWrap: "wrap",
                width: "100%",
                boxSizing: "border-box",
                flex: 1,
              }}
            >
              {/* Left Side - Centered Member Profile */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: "2.5rem",
                  flexBasis: "280px",
                  width: "280px",
                  minWidth: "280px",
                  maxWidth: "280px",
                  marginTop: "3rem",
                  marginLeft: "1.5rem",
                  boxSizing: "border-box",
                  paddingLeft: "1rem",
                  paddingBottom: "2rem",
                }}
              >
                {/* Member Image - Circular with Flip Animation */}
                <div
                  className="member-img"
                  style={{
                    width: "280px",
                    height: "280px",
                    perspective: "1000px",
                    minWidth: 0,
                  }}
                  onMouseEnter={() => setIsImageHovered(true)}
                  onMouseLeave={() => setIsImageHovered(false)}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      transformStyle: "preserve-3d",
                      transition: "transform 0.6s",
                      transform: isImageHovered
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                      cursor: "pointer",
                    }}
                  >
                    {/* Front Image */}
                    <div
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",

                        backgroundImage: `url(${teamMembers[currentMemberIndex].image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "#f0f0f0",
                        backfaceVisibility: "hidden",
                      }}
                    />

                    {/* Back Image */}
                    <div
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",

                        backgroundImage: `url(${teamMembers[currentMemberIndex].hoverImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundColor: "#f0f0f0",
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    textAlign: "left",
                    gap: "0.6rem",
                    flexShrink: 0,
                    marginTop: "0rem",
                    width: "100%",
                    minWidth: 0,
                    maxWidth: "100%",
                    boxSizing: "border-box",
                  }}
                >
                  {/* Name and LinkedIn */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <h3
                      className="member-name"
                      style={{
                        fontSize: "2.5rem",
                        fontWeight: "bold",
                        color: "#374D82",
                        margin: 0,
                        fontFamily: "Onest, sans-serif",
                        wordBreak: "break-word",
                        overflowWrap: "anywhere",
                        minWidth: 0,
                        maxWidth: "100%",
                        whiteSpace: "normal",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {teamMembers[currentMemberIndex].name}
                    </h3>
                    {teamMembers[currentMemberIndex].linkedin && teamMembers[currentMemberIndex].linkedin.trim() !== "" && (
                      <a
                        href={teamMembers[currentMemberIndex].linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "none" }}
                      >
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill="#374D82"
                          style={{
                            cursor: "pointer",
                            transition: "fill 0.3s ease",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.fill = "#F29807")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.fill = "#374D82")
                          }
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                    )}
                  </div>

                  {/* Role */}
                  <div
                    style={{
                      color: "#F29807",
                      fontFamily: "Onest",
                      fontSize: "1.3rem",
                      fontStyle: "normal",
                      fontWeight: 700,
                      lineHeight: "136.8%",
                    }}
                  >
                    {teamMembers[currentMemberIndex].role}
                  </div>

                  {/* Subteam */}
                  <div
                    style={{
                      color: "#374D82",
                      fontFamily: "Onest",
                      fontSize: "1rem",
                      fontStyle: "normal",
                      fontWeight: 700,
                      lineHeight: "normal",
                      wordBreak: "break-word",
                      overflowWrap: "anywhere",
                      minWidth: 0,
                      maxWidth: "100%",
                      whiteSpace: "normal",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      marginBottom: "2rem",
                    }}
                  >
                    {teamMembers[currentMemberIndex].subteam}
                  </div>
                </div>
              </div>

              {/* Right Side - Bio and Text Content */}
              <div
                style={{
                  flex: 1,
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  marginRight: "2rem",
                }}
              >
                {/* Major and Year */}
                <div
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.75rem",
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "152.8%" /* 2.101rem */,
                  }}
                >
                  {teamMembers[currentMemberIndex].major}
                </div>

                {/* Bio */}
               <div
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.25rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "136.8%",
                  }}
                >
                  {teamMembers[currentMemberIndex].bio}
                </div>

                {/* iGEM Fuel */}
                <div>
                  <span
                    style={{
                      color: "#31373F",
                      fontFamily: "Onest",
                      fontSize: "1.5rem",
                      fontStyle: "normal",
                      fontWeight: 600,
                      lineHeight: "136.8%",
                    }}
                  >
                    iGEM Fuel:
                  </span>
                  <span
                    style={{
                 
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.25rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "136.8%",
                
                    }}
                  >
                    {" " + teamMembers[currentMemberIndex].igem.split(": ")[1]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Horizontal Scrolling Team Navigation */}
        <div
          style={{
            marginTop: "3rem",
            maxWidth: "800px",
            margin: "3rem auto 0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            {/* Left Arrow */}
            <button
              onClick={() =>
                setCurrentMemberIndex((prev) =>
                  prev > 0 ? prev - 1 : teamMembers.length - 1
                )
              }
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <img
                src="https://static.igem.wiki/teams/5556/team/polygon-1.webp"
                alt="Previous"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            </button>

            {/* Scrollable Container */}
            <div
              id="team-scroll-container"
              ref={scrollRef}
              style={
                {
                  display: "flex",
                  gap: "1.5rem",
                  overflowX: "auto",
                  scrollBehavior: "smooth",
                  paddingBottom: "1rem",
                  paddingTop: "1rem",
                  paddingLeft: "1rem",
                  paddingRight: "1rem",
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "flex-start", // Ensure consistent left alignment
                  // Hide scrollbar
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                } as React.CSSProperties
              }
            >
              {teamMembers.map((member, index) => (
                <button
                  key={index}
                  className={`member-thumb${index === currentMemberIndex ? " selected" : ""}`}
                  onClick={() => setCurrentMemberIndex(index)}
                  style={{
                    width: "150px",
                    height: "150px",
                    borderRadius: "11.1875rem",
                    background: `url(${member.image}) lightgray 50% / cover no-repeat`,
                    border: "none",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "all 0.3s ease",
                    opacity: index === currentMemberIndex ? 1 : 0.6,
                    transform:
                      index === currentMemberIndex ? "scale(1.1)" : "scale(1)",
                    transformOrigin: "center center", // Ensure scaling happens from center
                    position: "relative", // Ensure consistent positioning
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                />
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={() =>
                setCurrentMemberIndex((prev) =>
                  prev < teamMembers.length - 1 ? prev + 1 : 0
                )
              }
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "opacity 0.3s ease",
              }}
            >
              <img
                src="https://static.igem.wiki/teams/5556/team/polygon-1.webp"
                alt="Next"
                style={{
                  width: "100%",
                  height: "100%",
                  transform: "scaleX(-1)",
                }}
              />
            </button>
          </div>
        </div>

        {/* Principal Investigators and Advisors Section */}
        <div style={{ marginTop: "8rem", marginBottom: "4rem" }}>
          <h2
            style={{
              color: "#374D82",
              fontFamily: "Onest",
              fontSize: "3.5rem",
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "normal",
              textAlign: "center",
              marginBottom: "0.5rem",
            }}
          >
            Principal Investigators
          </h2>
          <h2
            style={{
              color: "#374D82",
              fontFamily: "Onest",
              fontSize: "3.5rem",
              fontStyle: "normal",
              fontWeight: 700,
              lineHeight: "normal",
              textAlign: "center",
              marginBottom: "2rem",
            }}
          >
            and Advisors
          </h2>

          {/* Pagination Dots */}
          <img
            src="https://static.igem.wiki/teams/5556/team/split-orange-1.webp"
            alt="decorative"
            style={{
              width: "150px",
              opacity: 0.7,
              marginBottom: "5rem",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          />

          {/* Advisors List */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3rem",

              margin: "0 auto",
            }}
          >
            {/* First Advisor Row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('https://static.igem.wiki/teams/5556/team/codruta-photo.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Dr. Codruta Ignea
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Principal Investigator
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.35rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Codruta Ignea is a professor in the Department of Bioengineering at 
                  McGill University. Her research focuses on synthetic biology engineering 
                  of metabolism to produce high-value compounds. As our primary PI, she has 
                  supported us in providing reagents, acquiring several grants that allowed 
                  the functioning of our team, providing lab space in the Department of 
                  Bioengineering, ensuring compliance with safety policies, and providing 
                  invaluable support with consultation on the project. Cohera would not be
                  possible without her.
                  <br></br><br></br>
                  <b>Favourite Scientist:</b> George Emil Palade
                </p>
              </div>
            </div>

            {/* Second Advisor Row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('https://static.igem.wiki/teams/5556/team/lisa-munter.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Dr. Lisa Münter
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Principal Investigator
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.35rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Lisa Münter is an associate professor in the Department 
                  of Pharmacology at McGill University. Her area of research 
                  is prevention of onset of Alzheimer’s disease. As our 
                  secondary PI, she supported our team in helping acquire 
                  space to safely run our educational workshops (SynBio 
                  Collective) and provided us lab space through the 
                  department of Pharmacology. She also extensively 
                  supported us by consulting with us about the various 
                  aspects of our project, and helped us give a more formal 
                  structure to the existence of the team at McGill. This 
                  would not have been possible without her support.
                  <br></br><br></br>
                  <b>Favourite Scientists:</b> Christiane Nüsslein-Volhard 
                  and Gertrude Elion
                </p>
              </div>
            </div>

            {/* Attia Row */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('https://static.igem.wiki/teams/5556/team/attia-iram.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Dr. Attia Iram
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Instructor
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.35rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Attia Iram is a postdoctoral fellow at McGill University 
                  in the Ignea Lab. She has a Ph.D. in Biorenewable Systems, 
                  and her research focuses on bioprocess engineering. Thanks
                  to her deep Dry Lab expertise, she has provided us with 
                  useful feedback at project presentations throughout 
                  the year. She also served as a great contact in the 
                  lab of our PI, Dr. Codruta Ignea.
                  <br></br><br></br>
                  <b>Favourite Scientist:</b> Alexander Fleming
                </p>
              </div>
            </div>

            {/* Lee-Marie Row */}
           <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('https://static.igem.wiki/teams/5556/team/lee-marie.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Lee Marie Raytek
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Grad Advisor
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.35rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Lee Marie Raytek is a Ph.D. candidate at McGill 
                  University working on applying synthetic biology
                  with plant biochemistry. She has provided us with 
                  useful feedback on the project’s development throughout 
                  the year. In addition, she introduced the team to some 
                  SynBio basics early on in the season, and heavily 
                  helped us troubleshoot bacterial cloning and yeast 
                  work through weekly meetings with our wet lab leads.

                  <br></br><br></br>
                  <b>Favourite Scientist:</b> Andrew D. Hanson
                  </p>
              </div>
            </div>

           {/* Dustin Row */}
           <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('https://static.igem.wiki/teams/5556/team/dustin-myskiw.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Dustin Myskiw
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Grad Advisor
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.35rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Dustin Myskiw is a Masters in Biotechnology student
                  at McGill University. He has provided us with useful 
                  feedback on the project’s development throughout the 
                  year. He also was a key resource on the front of 
                  protein expression and purification in E. coli, 
                  helping us achieve a level of success in the 
                  purification of the proteins needed for our 
                  project that would otherwise have been inaccessible.

                  <br></br><br></br>
                  <b>Favourite Scientist:</b> Rosalind Franklin
                </p>
              </div>
            </div>

           {/* Natalya Row */}
           <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "5rem",
              }}
            >
              {/* Circular image */}
              <div
                style={{
                  width: "20rem",
                  height: "20rem",
                  borderRadius: "50%",
                  backgroundColor: "#E8EBF0",
                  backgroundImage:
                    "url('https://static.igem.wiki/teams/5556/team/natalya-watson.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  flexShrink: 0,
                }}
              />

              {/* Text content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "3.2rem",
                    fontWeight: 700,
                    color: "#374D82",
                    margin: 0,
                    fontFamily: "Onest, sans-serif",
                  }}
                >
                  Natalya Watson
                </h3>
                <div
                  style={{
                    color: "#F29807",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    fontFamily: "Onest, sans-serif",
             
                  }}
                >
                  Grad Advisor
                </div>
                <p
                  style={{
                    color: "#31373F",
                    fontFamily: "Onest",
                    fontSize: "1.35rem",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                  }}
                >
                  Natalya Watson is a Ph.D. student at Concordia University who
                  researches Protein Biophysics in the Department of Physics. She
                  was our main advisor for implementing molecular dynamics into our 
                  dry lab work. Through multiple consultations, she provided 
                  guidance for navigating, troubleshooting and interpreting the 
                  results of the GROMACS platform.

                  <br></br><br></br>
                  <b>Favourite Scientist:</b> Commander Geordi Laforge
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
