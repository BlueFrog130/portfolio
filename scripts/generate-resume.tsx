import React from 'react';
import {
	Document,
	Font,
	Link,
	Page,
	StyleSheet,
	Text,
	View,
	renderToFile,
} from '@react-pdf/renderer';
import { join, resolve } from 'path';
import {
	education,
	experiences,
	links,
	profile,
	publications,
	research,
	skills,
} from '../src/lib/data';

const FONTS = resolve(process.cwd(), 'fonts');

Font.register({
	family: 'Overpass',
	fonts: [
		{ src: join(FONTS, 'Overpass-Regular.ttf'), fontWeight: 400 },
		{ src: join(FONTS, 'Overpass-Bold.ttf'), fontWeight: 700 },
	],
});
Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
	page: {
		fontFamily: 'Overpass',
		fontSize: 9.5,
		lineHeight: 1.4,
		color: '#1d2b27',
		paddingVertical: 36,
		paddingHorizontal: 44,
	},
	name: { fontSize: 24, fontWeight: 700, lineHeight: 1.2, color: '#12332c' },
	contact: { flexDirection: 'row', gap: 16, marginTop: 4 },
	link: { color: '#1c4a40' },
	heading: {
		fontSize: 13,
		fontWeight: 700,
		color: '#12332c',
		marginTop: 14,
		marginBottom: 5,
	},
	row: { flexDirection: 'row', justifyContent: 'space-between' },
	bold: { fontWeight: 700 },
	job: { marginBottom: 7 },
	bullet: { flexDirection: 'row', gap: 6, paddingLeft: 4 },
	bulletText: { flex: 1 },
});

const bare = (url: string) =>
	url.replace(/^(mailto:|https?:\/\/(www\.)?)/, '').replace(/\/$/, '');

/** The résumé, made from the same data as the site. It leaves out the phone number. */
function Resume() {
	return (
		<Document title={`${profile.name}, résumé`} author={profile.name}>
			<Page size="LETTER" style={s.page}>
				<Text style={s.name}>{profile.name}</Text>
				<Text>
					{profile.title}, {profile.location}
				</Text>
				<View style={s.contact}>
					{[links.email, links.linkedin, links.github].map((href) => (
						<Link key={href} src={href} style={s.link}>
							{bare(href)}
						</Link>
					))}
				</View>

				<Text style={s.heading}>Experience</Text>
				{experiences.map((job) => (
					<View key={job.company + job.role} style={s.job} wrap={false}>
						<View style={s.row}>
							<Text style={s.bold}>
								{job.role}, {job.company}
							</Text>
							<Text>{job.period}</Text>
						</View>
						{job.description.map((line) => (
							<View key={line} style={s.bullet}>
								<Text>•</Text>
								<Text style={s.bulletText}>{line}</Text>
							</View>
						))}
					</View>
				))}

				<Text style={s.heading}>Skills</Text>
				{skills.map((group) => (
					<Text key={group.title}>
						<Text style={s.bold}>{group.title}: </Text>
						{group.skills.join(', ')}
					</Text>
				))}

				<Text style={s.heading}>Education and research</Text>
				{education.map((school) => (
					<View key={school.degree} style={s.row}>
						<Text>
							<Text style={s.bold}>
								{school.degree}, {school.field}
							</Text>
							, {school.institution}
						</Text>
						<Text>
							{school.startDate} - {school.endDate}
						</Text>
					</View>
				))}
				{research.map((post) => (
					<View key={post.role} style={{ marginTop: 5 }} wrap={false}>
						<View style={s.row}>
							<Text style={s.bold}>
								{post.role}, {post.institution}
							</Text>
							<Text>{post.period}</Text>
						</View>
						<Text>{post.description}</Text>
					</View>
				))}
				{publications.map((paper) => (
					<Text key={paper.url} style={{ marginTop: 5 }}>
						<Text style={s.bold}>Publication: </Text>
						<Link src={paper.url} style={s.link}>
							{paper.title}
						</Link>
						, {paper.date}
					</Text>
				))}
			</Page>
		</Document>
	);
}

export async function generateResume(outputDir: string): Promise<void> {
	await renderToFile(<Resume />, join(outputDir, bare(links.resume)));
	console.log(`  -> Generated ${bare(links.resume)}`);
}
