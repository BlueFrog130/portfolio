export interface Experience {
	company: string;
	role: string;
	location?: string;
	period: string;
	/** One line for the landing page. The résumé PDF uses `description`. */
	summary: string;
	description: string[];
	current?: boolean;
}

export interface Education {
	institution: string;
	degree: string;
	field: string;
	startDate: string;
	endDate: string;
	location: string;
	highlight?: string;
	activities?: string[];
	skills?: string[];
}

export interface Research {
	institution: string;
	role: string;
	period: string;
	location: string;
	description: string;
}

export interface Publication {
	title: string;
	date: string;
	url: string;
}

export const profile = {
	name: 'Adam Grady',
	title: 'Senior Software Engineer',
	location: 'Wichita, Kansas',
	tagline: 'Front end, back end, and the people in between.',
	summary:
		'I’m a senior software engineer from South Dakota, now in Wichita, Kansas. I build web products from the first sketch to the server, and I help the teams around me do it too.',
	email: 'adam.grady@live.com',
};

/** Things Adam brought to a team and got people using */
export const introductions = [
	{
		title: 'React and TypeScript',
		description:
			'Led the move to both for new front-end work, and set the patterns for it.',
	},
	{
		title: 'Figma',
		description:
			'Got several development teams designing in it, then ran the workshops.',
	},
	{
		title: 'API testing',
		description:
			'Introduced Postman, for both the testing and the documentation.',
	},
	{
		title: 'AI tools',
		description:
			'Leading adoption and practices at VaxCare now, after building internal tools and coaching the team at Solarity.',
	},
];

export const experiences: Experience[] = [
	{
		company: 'VaxCare',
		role: 'Senior Software Engineer',
		period: 'Apr 2026 - Present',
		current: true,
		summary:
			'On the application architecture team, spearheading AI adoption and the practices around it.',
		description: [
			'Work on the application architecture team',
			'Spearhead AI adoption and practices',
		],
	},
	{
		company: 'Solarity',
		role: 'Senior Software Engineer',
		location: 'Sioux Falls, SD',
		period: 'Jun 2025 - Apr 2026',
		summary:
			'Led AI adoption in development, built internal MCP tools for developers and QA, and coached the team on using them well.',
		description: [
			'Led the adoption of AI in software development',
			'Created internal MCP tools to speed up development and QA',
			'Integrated agentic AI into existing systems',
			'Mentored team members on AI technologies and best practices',
		],
	},
	{
		company: 'Solarity',
		role: 'Software Engineer II',
		location: 'Sioux Falls, SD',
		period: 'Apr 2023 - Jun 2025',
		summary:
			'Led the move to React and TypeScript, and designed a replacement .NET back end for a critical component.',
		description: [
			'Led the adoption of React and TypeScript for new front-end development, and set the patterns for it',
			'Designed a replacement backend system for a critical component using .NET Core and state machine patterns',
			'Led the adoption of Postman for API testing and documentation',
			'Created Figma training materials and led design workshops',
			'Mentored junior developers and interns',
			'Maintained legacy WPF applications',
		],
	},
	{
		company: 'Solarity',
		role: 'Software Engineer',
		location: 'Sioux Falls, SD',
		period: 'Jan 2022 - Apr 2023',
		summary:
			'Brought Figma to several development teams, and modern JavaScript to a legacy ASP.NET MVC app.',
		description: [
			'Led the adoption of Figma for UI/UX design across multiple development teams',
			'Contributed UI/UX design prototypes',
			'Introduced modern JavaScript practices to a legacy ASP.NET MVC application',
			'Maintained legacy WPF applications',
		],
	},
	{
		company: 'Solarity',
		role: 'Software Engineer Intern',
		location: 'Sioux Falls, SD',
		period: 'May 2019 - Jan 2022',
		summary:
			'The only intern. Designed, built and deployed a full web app with Vue, ASP.NET Core and SQL Server.',
		description: [
			'Solo internship with growing responsibilities',
			'Designed and built a full-stack web application using Vue.js and ASP.NET Core with a SQL Server database',
			'Containerized the application and automated deployment with Docker and GitLab CI/CD',
		],
	},
];

export const research: Research[] = [
	{
		institution: 'University of South Dakota',
		role: 'Graduate Assistant',
		period: 'Jan 2021 - Jun 2022',
		location: 'Vermillion, SD',
		description:
			'Built CodingStub, a full-stack online coding environment using containerized microservices. Taught lectures and mentored students.',
	},
	{
		institution: 'University of South Dakota',
		role: 'Research Assistant',
		period: 'Jan 2019 - May 2020',
		location: 'Vermillion, SD',
		description:
			'Researched Software-Defined Networking in cloud environments. Presented findings at 2020 IETC Conference and USD Research Fair.',
	},
];

export const education: Education[] = [
	{
		institution: 'University of South Dakota',
		degree: 'Master of Science',
		field: 'Computer Science',
		startDate: 'Aug 2020',
		endDate: 'Dec 2021',
		location: 'Vermillion, SD',
		highlight: '4+1 Accelerated Program',
		activities: ['ACM', 'eSports'],
		skills: [
			'Machine Learning',
			'Artificial Intelligence',
			'Databases',
			'Mentoring',
			'Teaching',
		],
	},
	{
		institution: 'University of South Dakota',
		degree: 'Bachelor of Science',
		field: 'Computer Science',
		startDate: 'Aug 2017',
		endDate: 'May 2021',
		location: 'Vermillion, SD',
		activities: ['ACM', 'Research', 'eSports'],
		skills: [
			'Web Development',
			'Core Java',
			'Databases',
			'Machine Learning',
			'Programming',
		],
	},
];

export const publications: Publication[] = [
	{
		title:
			'Experimental Study of Network Traffic Overhead in Cloud Environments',
		date: 'Oct 3, 2020',
		url: 'https://ieeexplore.ieee.org/document/9249222',
	},
];

export interface SkillCategory {
	title: string;
	skills: string[];
}

export const skills: SkillCategory[] = [
	{
		title: 'Front end',
		skills: [
			'React',
			'TypeScript',
			'Tailwind CSS',
			'Vue',
			'Svelte',
			'HTML and CSS',
			'UI and UX design',
		],
	},
	{
		title: 'Back end',
		skills: [
			'C# and .NET',
			'ASP.NET Core',
			'Node.js',
			'REST APIs',
			'GraphQL',
			'Rust',
			'Python',
			'Java',
		],
	},
	{
		title: 'Data',
		skills: [
			'SQL Server',
			'PostgreSQL',
			'MySQL',
			'Firestore',
			'MongoDB',
			'Redis',
		],
	},
	{
		title: 'Infrastructure',
		skills: ['Cloudflare', 'Azure', 'AWS', 'Google Cloud', 'Docker', 'CI/CD'],
	},
	{
		title: 'AI',
		skills: ['MCP tools', 'Agentic workflows', 'Team adoption and training'],
	},
];

export const links = {
	github: 'https://github.com/BlueFrog130',
	linkedin: 'https://www.linkedin.com/in/adam-grady/',
	website: 'https://adamgrady.dev/',
	email: 'mailto:adam.grady@live.com',
	resume: '/adam-grady-resume.pdf',
};
