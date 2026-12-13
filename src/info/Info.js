import self from "../img/self.png"
import khutSareeWatcher from "../img/khut-saree-watcher.png"
import unileedsApp from "../img/unileeds-app.png"
 
export let colors = ["rgb(255,150,70)", "rgb(166,104,255)"];
 
export const info = {
    firstName: "Sabid",
    lastName: "Hossain",
    initials: "sh",
    position: "A Full Stack Developer",
    selfPortrait: self,
    gradient: `-webkit-linear-gradient(135deg, ${colors})`, // don't change this
    baseColor: colors[0],
    miniBio: [
        {
            emoji: '📍',
            text: 'Based in Leeds, England'
        },
        {
            emoji: "💼",
            text: "2nd Year Computer Science (Artificial Intelligence) Student"
        },
        {
            emoji: "🏫",
            text: "University of Leeds"
        },
        {
            emoji: "📧",
            text: "shabid.hossain@outlook.com"
        }
    ],
    socials: [
        {
            link: "https://www.facebook.com/sabidhossain.me/",
            icon: 'fa fa-facebook',
            label: 'facebook'
        },
        {
            link: "https://www.instagram.com/saabidd/",
            icon: 'fa fa-instagram',
            label: 'instagram'
        },
        {
            link: "https://github.com/hossainsabid",
            icon: "fa fa-github",
            label: 'github'
        },
        {
            link: "https://www.linkedin.com/in/mdsabidhossain/",
            icon: "fa fa-linkedin",
            label: 'linkedin'
        },
    ],
    bio: "Hello! I'm Sabid, a second-year Computer Science (Artificial Intelligence) student at the University of Leeds. " +
        "I enjoy building practical software, from backend services in Kotlin and Ktor to small Python tools that automate " +
        "everyday tasks, and I'm especially interested in how AI can make software smarter and more useful. " +
        "I like working close to the metal in C and C++ just as much as I like shipping something people can use. " +
        "Away from the keyboard you'll find me gaming, editing videos, following Formula 1 or cooking something spicy.",
    skills: [
        {
            heading: 'Proficient With: Languages',
            items: ['python', 'java', 'kotlin', 'c', 'c++', 'javascript', 'html5', 'css3']
        },
        {
            heading: 'Proficient With: Frameworks & Tools',
            items: ['ktor', 'git', 'github', 'github actions']
        },
        {
            heading: 'Exposed To',
            items: ['react', 'nodejs', 'beautifulsoup', 'figma']
        }
    ],
    hobbies: [
        {
            label: 'rainbow6siege',
            emoji: '🎮'
        },
        {
            label: 'videoProduction',
            emoji: '🎬'
        },
        {
            label: 'formula1',
            emoji: '🏎'
        },
        {
            label: 'cooking',
            emoji: '🌶'
        }
    ],
    portfolioNote: "Thank you for visiting! This page is still under construction, so the projects below are only a " +
        "small selection of my recent work and do not yet reflect my full portfolio. I'm adding more projects " +
        "regularly, so please check back soon.",
    portfolio: [
        {
            title: "Khut Saree Watcher",
            description: "A restock alert bot for an online saree shop. It scans every page of the shop's saree " +
                "section, remembers each product's stock status, and emails a list of recipients as soon as a " +
                "watched saree goes from Sold Out to available. It runs entirely on GitHub Actions on a schedule, " +
                "so it needs no server.",
            tech: ['python', 'beautifulsoup', 'github actions', 'smtp'],
            source: "https://github.com/hossainsabid/khut-saree-watcher",
            live: null, // add a link here if a project has a live demo
            image: khutSareeWatcher
        },
        {
            title: "UniLeeds App Replacement",
            description: "A lightweight web version of the University of Leeds student app, built for the COMP2850 " +
                "Software Engineering module. Students see a timetable of lectures and personal to-dos that they can " +
                "filter by weekday and search by module or room. When a lecture is added, moved or cancelled, the " +
                "Kotlin and Ktor backend automatically sends a notification that lists exactly what changed. It also " +
                "has unread counts, dark mode and a responsive layout, and is covered by automated integration tests.",
            tech: ['kotlin', 'ktor', 'rest api', 'javascript', 'html5', 'css3', 'gradle'],
            source: null, // add the GitHub link here once the repo is public
            live: null,
            image: unileedsApp
        }
    ]
}