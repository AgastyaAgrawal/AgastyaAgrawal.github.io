// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-about-me",
          title: "About Me",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/about-me/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "Notes on mathematics, machine learning, AI alignment and quantum computing, plus ideas on methodology and research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "Here is a collection of my independent publications, ongoing collaborations, and academic course projects focused on AI alignment and interpretability.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-talks",
          title: "Talks",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "post-an-optimal-data-dependent-stopping-rule-for-gradient-descent",
        
          title: "An Optimal Data dependent stopping rule for Gradient Descent",
        
        description: "Early stopping of kernel gradient descent as regularisation — the bias–variance computation, local Rademacher complexity, and the Raskutti–Wainwright–Yu stopping rule.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/early-stopping/";
          
        },
      },{id: "post-quantum-computing",
        
          title: "Quantum Computing",
        
        description: "A descriptive tour of quantum computing — the four postulates, entanglement and its consequences, density operators, and the toy query algorithms from Deutsch to Simon.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/quantum-computing/";
          
        },
      },{id: "post-making-sense-of-the-boomer-theory",
        
          title: "Making Sense of the Boomer Theory",
        
        description: "Classical statistical learning theory rebuilt from high-dimensional probability — concentration, chaining, symmetrization, and VC combinatorics.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/classical-learning-theory/";
          
        },
      },{id: "post-the-kolmogorov-series-theorems",
        
          title: "The Kolmogorov Series Theorems",
        
        description: "The three Kolmogorov series theorems for almost-sure convergence of sums of independent random variables, the Strong Law of Large Numbers, and the 0-1 Law.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/kolmogorov-series-theorems/";
          
        },
      },{id: "post-sheaf-neural-networks",
        
          title: "Sheaf Neural Networks",
        
        description: "I describe Sheaf Neural Networks in this blog, which are a type of Graph Neural Networks.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Sheaf_Neural_Networks/";
          
        },
      },{id: "post-electrical-networks-and-random-walks",
        
          title: "Electrical Networks and Random Walks",
        
        description: "Today I will mainly talk about how to connect the notion of electrical networks and random walks. It gives a new perspective on an important and a very interesting subject in Probability and Statistics. I also solve an olympiad problem with it.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/electrical_walk/";
          
        },
      },{id: "post-welcome-to-my-universe",
        
          title: "Welcome to my universe",
        
        description: "A quick introduction to my new blog.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/welcome/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-uncovering-unfaithful-cot-in-deceptive-models",
          title: 'Uncovering Unfaithful CoT in Deceptive Models',
          description: "Independent research featured on the front page of LessWrong.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_lesswrong/";
            },},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-reinforcement-learning-project",
          title: 'Reinforcement Learning Project',
          description: "Analysis of continuous state systems and a comparison of Monte Carlo vs TD methods.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_yufeng_zhao/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-phase-transitions-in-rl",
          title: 'Phase Transitions in RL',
          description: "A statistical learning perspective on reinforcement learning.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_rl_phase/";
            },},{id: "projects-singular-learning-theory",
          title: 'Singular Learning Theory',
          description: "I am not satisfied with any of the material on SLT online, so I decided to write my own. I have made an attempt to make it very comprehensive and very self contained.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Agastya_Agrawal_Resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%67%61%73%74%79%61.%61%67%72@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/agastyaagrawal", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
